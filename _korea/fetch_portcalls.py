#!/usr/bin/env python3
"""Korean port arrivals and departures (Ministry of Oceans and Fisheries, vessel entry/departure reports filed in
Port-MIS, data.go.kr 15006353, free, no usage restriction). Writes korea/data/portcalls/calls.json for
/korea-port-schedule/. Only ocean-going calls are kept; crew numbers in the source are never stored.
Key: DATA_GO_KR_KEY (falls back to TOUR_API_KEY)."""
import collections
import datetime as dt
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import datago
import portcalls_stats

OUT = Path(__file__).resolve().parent.parent / "korea" / "data" / "portcalls"
KST = dt.timezone(dt.timedelta(hours=9))
NOW = dt.datetime.now(KST)
KEY = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY") or ""
URL = "https://apis.data.go.kr/1192000/VsslEtrynd5/Info5"
# port office code -> key used on the page (the three Gwangyang Bay offices are shown as one port)
CODES = {"020": "busan", "030": "incheon", "031": "pyeongtaek", "300": "daesan", "500": "gunsan", "610": "mokpo",
         "620": "yeosu", "621": "yeosu", "622": "yeosu", "820": "ulsan", "810": "masan",
         "200": "donghae", "900": "jeju"}
BACK, AHEAD = 2, 5   # days before and after today


def clean(s):
    return str(s).replace(KEY, "***") if KEY else str(s)


def page(code, gb, a, b, n):
    t = datago.fetch(URL, {"serviceKey": KEY, "prtAgCd": code, "sde": a, "ede": b, "deGb": gb, "pageNo": n,
                           "numOfRows": 50}, "navaltool-portcalls/1.0").decode("utf-8", "replace")
    r = ET.fromstring(t)
    if (r.findtext(".//resultCode") or "").strip() not in ("00", "0"):
        raise RuntimeError("API: " + clean(r.findtext(".//resultMsg") or t[:200]))
    return int(r.findtext(".//totalCount") or 0), r.findall(".//item")


def stamp(s):
    m = re.match(r"(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d)", s or "")
    return f"{m[1]}T{m[2]}" if m else ""


def read(item):
    g = lambda e, k: re.sub(r"\s+", " ", (e.findtext(k) or "")).strip()
    c = {"id": "|".join(g(item, k) for k in ("prtAgCd", "etryptYear", "etryptCo", "clsgn")), "p": CODES[g(item, "prtAgCd")],
         "n": g(item, "vsslNm"), "cs": g(item, "clsgn"), "f": g(item, "vsslNltyCd"), "k": g(item, "vsslKndNm"), "u": g(item, "etryptPurpsNm"),
         "pc": g(item, "prvsDpmprtNatPrtCd"), "pn": g(item, "prvsDpmprtPrtNm"), "nc": g(item, "nxlnptNatPrtCd"), "nn": g(item, "nxlnptPrtNm"),
         "a": "", "d": "", "e": "", "b": "", "ab": "", "g": 0, "ag": "", "oc": False, "ft": [0, 0]}
    for x in item.findall(".//detail"):
        arr, dep = stamp(g(x, "etryptDt")), stamp(g(x, "tkoffDt"))
        if g(x, "etryndNm") == "입항" and arr:
            c["a"], c["e"], c["ab"] = arr, stamp(g(x, "tkoffPrrrnDt")), g(x, "laidupFcltyNm")   # ab: where the ship arrives (often an anchorage)
        elif dep:
            c["d"] = dep
        c["b"] = g(x, "laidupFcltyNm") or c["b"]
        c["ag"] = g(x, "satmntEntrpsNm") or c["ag"]
        c["oc"] = c["oc"] or g(x, "ibobprtNm") == "외항"
        num = lambda k: int(float(g(x, k) or 0)) if re.fullmatch(r"[\d.]+", g(x, k) or "0") else 0
        c["g"] = max(c["g"], num("grtg"), num("intrlGrtg"))
        c["ft"] = [max(c["ft"][0], num("landngFrghtTon")), max(c["ft"][1], num("ldFrghtTon"))]
    return c


def main():
    a, b = ((NOW + dt.timedelta(days=x)).strftime("%Y%m%d") for x in (-BACK, AHEAD))
    calls, failed, count = {}, set(), collections.Counter()

    def one(job):
        code, gb, n = job
        for i in range(3):
            try:
                return job, page(code, gb, a, b, n)
            except (datago.Unreachable, ET.ParseError, RuntimeError, OSError, ValueError) as e:
                err = clean(e)
                if isinstance(e, datago.Unreachable):
                    break
                time.sleep(2)
        print(code, gb, n, "failed:", err[:200], flush=True)
        failed.add(CODES[code])
        return job, (0, [])

    with ThreadPoolExecutor(5) as ex:
        first = list(ex.map(one, [(c, g, 1) for c in CODES for g in "IO"]))
        more = [(c, g, n) for (c, g, _), (total, _i) in first for n in range(2, min(total, 3000) // 50 + (2 if total % 50 else 1))]
        for (c, gb, _), (total, items) in first + list(ex.map(one, more)):
            for it in items:
                x = read(it)
                count[CODES[c]] += 1
                old = calls.get(x["id"])
                calls[x["id"]] = x if not old else {**old, **{k: v for k, v in x.items() if v not in ("", 0, False)}}
    # a port that failed this time keeps what the last run found
    f = OUT / "calls.json"
    old = json.loads(f.read_text()) if f.exists() else {}
    rows = [x for x in calls.values() if x["oc"] and x["g"] >= 300 and x["p"] not in failed]
    print("calls", len(calls), "ocean-going", len(rows), dict(count), "failed", failed, flush=True)
    if not rows:
        return
    at = {**old.get("at", {}), **{p: NOW.strftime("%Y-%m-%dT%H:%M") for p in set(CODES.values()) - failed}}
    portcalls_stats.update(rows, NOW.replace(tzinfo=None))
    for x in rows:
        del x["oc"], x["id"]
        if x["ab"] == x["b"]:
            del x["ab"]
        for k in [k for k, v in x.items() if v in ("", 0, [0, 0])]:
            del x[k]
    rows += [x for x in old.get("rows", []) if x["p"] in failed]
    rows.sort(key=lambda x: (x.get("a") or x.get("d") or "", x.get("n", "")))
    OUT.mkdir(parents=True, exist_ok=True)
    f.write_text(json.dumps({"updated": NOW.strftime("%Y-%m-%dT%H:%M"), "at": at, "rows": rows}, ensure_ascii=False, separators=(",", ":")) + "\n")


if __name__ == "__main__":
    main()
    datago.report()
