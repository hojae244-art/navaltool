#!/usr/bin/env python3
"""Port congestion figures for /korea-port-congestion/, worked out from the filed port calls.

The reports name the place a ship arrives at and the place it leaves from. A cargo ship whose arrival place is an
anchorage did not go straight to a berth, so the page counts those ships. The reports do not say when a ship moved
from the anchorage to the berth, so "still waiting" is never claimed.

store: _korea/data/portcalls-store.jsonl, one call per line for the last KEEP days (cargo ships only)
out:   korea/data/portcalls/congestion.json"""
import datetime as dt
import json
import re
import statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "_korea" / "data" / "portcalls-store.jsonl"
OUT = ROOT / "korea" / "data" / "portcalls" / "congestion.json"
KEEP = 60          # days of calls kept
WINDOW = 42        # days used for "usual" and for the figures by ship type
STALE_OPEN = 21    # a call with no departure on file is dropped after this many days
CARGO = ("양하", "적하", "양적하")
TYPES = ((r"컨테이너", "cont"), (r"유조|원유|석유|케미|LNG|LPG|가스", "tank"), (r"자동차", "car"), (r"여객|카페리|크루즈", ""),
         (r"산물|벌크|화물|광석|시멘트|냉동", "bulk"))
SHIP = ("n", "cs", "f", "k", "u", "g", "ft", "pc", "pn", "e", "ab", "b")


def anchorage(b):
    return bool(re.search("박지|구역|묘지", b or ""))


def kind(k):
    return next((t for r, t in TYPES if re.search(r, k or "")), "")


def line(x):
    """A fetched call (fetch_portcalls.read) as a store entry, or None when it is not a cargo call."""
    t = kind(x["k"])
    if not t or x["u"] not in CARGO or not x["a"]:
        return None
    s = {"i": x["id"], "p": x["p"], "t": t, "a": x["a"], "d": x["d"], "A": int(anchorage(x["ab"]))}
    if s["A"]:
        s["s"] = {k: x[k] for k in SHIP if x.get(k) not in ("", 0, None, [0, 0])}
    return s


def q(v, f):
    v = sorted(v)
    i = (len(v) - 1) * f
    return v[int(i)] + (v[min(int(i) + 1, len(v) - 1)] - v[int(i)]) * (i - int(i))


def update(calls, now):
    """calls: fetched calls (id -> dict). now: datetime, Korean time without zone."""
    iso = lambda t: t.strftime("%Y-%m-%dT%H:%M")
    store = {}
    if STORE.exists():
        for l in STORE.read_text(encoding="utf-8").splitlines():
            r = json.loads(l)
            store[r["i"]] = r
    for x in calls:
        store.pop(x["id"], None)
        r = line(x)
        if r:
            store[r["i"]] = r
    cut, old = iso(now - dt.timedelta(days=KEEP)), iso(now - dt.timedelta(days=STALE_OPEN))
    n = iso(now)
    keep = []
    for r in store.values():
        if (r["d"] and r["d"] < cut) or (not r["d"] and r["a"] < old) or r["a"] < iso(now - dt.timedelta(days=KEEP * 2)):
            continue
        if r["d"] and r["d"] <= n:
            r.pop("s", None)      # ship details are needed only while the ship is in port
        keep.append(r)
    keep.sort(key=lambda r: (r["a"], r["i"]))
    STORE.parent.mkdir(parents=True, exist_ok=True)
    STORE.write_text("".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) + "\n" for r in keep), encoding="utf-8")

    inside = lambda r, t: r["a"] <= t and (not r["d"] or r["d"] > t)
    ports = {}
    for p in sorted({r["p"] for r in keep}):
        rows = [r for r in keep if r["p"] == p]
        days = []
        for i in range(WINDOW, 0, -1):
            day = (now - dt.timedelta(days=i)).strftime("%Y-%m-%d")
            at = [f"{day}T{h}" for h in ("03:00", "09:00", "15:00", "21:00")]
            days.append([day, round(sum(inside(r, t) and r["A"] for r in rows for t in at) / 4), round(sum(inside(r, t) for r in rows for t in at) / 4)])
        here = [r for r in rows if inside(r, n)]
        w = [r for r in here if r["A"]]
        v = [d[1] for d in days]
        lo, med, hi = q(v, .25), q(v, .5), q(v, .75)
        # few ships ever anchor here: a level would only be noise. The last days are still being corrected in the
        # reports, so a level needs a margin of 5% (at least one ship) outside the usual range.
        m = max(1, .05 * med)
        level = "" if med < 3 else "high" if len(w) > hi + m else "low" if len(w) < lo - m else "mid"
        since = iso(now - dt.timedelta(days=WINDOW))
        types = {}
        for t in ("cont", "tank", "bulk", "car"):
            r = [x for x in rows if x["t"] == t and since <= x["a"] <= n]
            if len(r) < 10:
                continue
            st = lambda a: [(dt.datetime.fromisoformat(x["d"]) - dt.datetime.fromisoformat(x["a"])).total_seconds() / 3600 for x in r if x["A"] == a and x["d"] and x["a"] < x["d"] <= n]
            one, two = st(0), st(1)
            types[t] = {"n": len(r), "w": sum(x["A"] for x in r)}
            if len(one) >= 8:
                types[t]["direct"] = round(statistics.median(one), 1)
            if len(two) >= 8:
                types[t]["via"] = round(statistics.median(two), 1)
        soon = iso(now + dt.timedelta(days=3))
        ports[p] = {"now": len(w), "in": len(here), "lo": round(lo), "med": round(med), "hi": round(hi), "level": level,
                    "next": [sum(1 for r in rows if n < r["a"] <= soon), sum(r["A"] for r in rows if n < r["a"] <= soon)],
                    "days": days, "types": types,
                    "ships": [{"a": r["a"], **({"d": r["d"]} if r["d"] else {}), "t": r["t"], **r.get("s", {})} for r in w]}
    OUT.write_text(json.dumps({"updated": n, "ports": ports}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    return ports
