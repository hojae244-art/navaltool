#!/usr/bin/env python3
"""Island sea info: tides (KHOA, KOGL Type 1), coastal ferry status and daily route statistics (KOMSA, no
restriction), wave height forecast (KMA short-term forecast, KOGL Type 1).
Reads korea/data/sea/islands.json. Writes korea/data/sea/{tides,ferry,stats,waves,debug}.json and keeps the
raw daily statistics in _korea/data/sea-daily.json (not served).
Key: DATA_GO_KR_KEY (falls back to TOUR_API_KEY). Each API needs its own 활용신청 on data.go.kr.
Usage: python fetch_sea.py [all|auto|tides|waves|ferry|stats] [--days-back N]   (first run backfills 400 days of
statistics). "auto" refreshes ferries and waves, plus tides and statistics when their last refresh was missed.
When data.go.kr does not answer, the files on the site stay as they are."""
import datetime as dt
import json
import math
import os
import sys
import time
from pathlib import Path

import datago

ROOT = Path(__file__).resolve().parent
SITE = ROOT.parent / "korea" / "data" / "sea"
DAILY = ROOT / "data" / "sea-daily.json"
ROUTES = ROOT / "data" / "sea-routes.json"
KST = dt.timezone(dt.timedelta(hours=9))
NOW = dt.datetime.now(KST)
KEY = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY") or ""
DEBUG = {"updated": NOW.strftime("%Y-%m-%d %H:%M KST"), "errors": [], "samples": {}}


def get(url, params):
    txt = datago.fetch(url, {"serviceKey": KEY, **params}, "navaltool-sea/1.0").decode("utf-8", "replace")
    try:
        return json.loads(txt)
    except json.JSONDecodeError:
        raise RuntimeError("not JSON: " + txt[:300])


def items_of(d):
    """data.go.kr wraps results as {response:{header,body}} or {header,body}; items may be a list or one dict."""
    r = d.get("response", d)
    head = r.get("header", {})
    code = str(head.get("resultCode", "00"))
    if code not in ("00", "0", "200"):
        raise RuntimeError(f"{code} {head.get('resultMsg')}")
    body = r.get("body", {}) or {}
    it = body.get("items", [])
    if isinstance(it, dict):
        it = it.get("item", [])
    if isinstance(it, dict):
        it = [it]
    return it or [], int(body.get("totalCount") or 0)


def paged(url, params, size=1000, cap=20):
    out, page = [], 1
    while page <= cap:
        it, total = items_of(get(url, {**params, "pageNo": page, "numOfRows": size}))
        out += it
        if not it or len(out) >= total:
            break
        page += 1
    return out


def note(name, e):
    if isinstance(e, datago.Unreachable) and any(x.endswith(str(e)[:300]) for x in DEBUG["errors"]):
        return  # once is enough
    DEBUG["errors"].append(f"{name}: {e}"[:400])
    print("ERROR", name, e, file=sys.stderr)


def load(p, default):
    try:
        return json.loads(Path(p).read_text())
    except Exception:
        return default


def save(p, data, indent=None):
    Path(p).parent.mkdir(parents=True, exist_ok=True)
    Path(p).write_text(json.dumps(data, ensure_ascii=False, indent=indent, separators=None if indent else (",", ":")))


ISL = load(SITE / "islands.json", {"islands": []})["islands"]


def tides():
    # Tide tables are predictions: days fetched earlier stay correct. They are not asked for again (175 calls took
    # over 15 minutes, now it is one new day per station), and a failed call never removes them
    old = load(SITE / "tides.json", {}).get("stations", {})
    today = NOW.strftime("%Y%m%d")
    out, fresh, full = {}, 0, True
    codes = sorted({i["tide"] for i in ISL})
    for c in codes:
        days = {}
        for k in range(7):
            day = (NOW + dt.timedelta(days=k)).strftime("%Y%m%d")
            if old.get(c, {}).get("days", {}).get(day):
                continue
            try:
                it, _ = items_of(get("https://apis.data.go.kr/1192136/tideFcstHghLw/GetTideFcstHghLwApiService",
                                     {"type": "json", "numOfRows": 10, "pageNo": 1, "obsCode": c, "reqDate": day}))
            except Exception as e:
                note(f"tide {c} {day}", e)
                full = False
                break
            fresh += 1
            if "tide" not in DEBUG["samples"]:
                DEBUG["samples"]["tide"] = it[:3]
            days[day] = [[x.get("predcDt", "")[-5:], float(x.get("predcTdlvVl") or 0), int(x.get("extrSe") or 0)] for x in it]
            if it and c not in out:
                out[c] = {"name": it[0].get("obsvtrNm"), "lat": it[0].get("lat"), "lon": it[0].get("lot"), "days": {}}
        if c not in out and c in old:
            out[c] = {**old[c]}
        if c in out:
            out[c]["days"] = {d: v for d, v in sorted({**old.get(c, {}).get("days", {}), **{d: v for d, v in days.items() if v}}.items()) if d >= today}
    if fresh or full:
        save(SITE / "tides.json", {"updated": DEBUG["updated"], "complete": full, "stations": out})


def ferry():
    routes = load(ROUTES, {})
    res = {}
    for k in (0,):
        day = (NOW + dt.timedelta(days=k)).strftime("%Y%m%d")
        try:
            it = paged("https://apis.data.go.kr/B554035/ferry-route-info-v4/get-ferry-route-info-v4", {"dataType": "JSON", "rlvtYmd": day})
        except Exception as e:
            note(f"ferry {day}", e)
            continue
        DEBUG["samples"]["ferry"] = it[:5]
        DEBUG["samples"]["ferry_status_names"] = sorted({str(x.get("nvg_stts_nm")) + "|" + str(x.get("nvg_stts_cd")) for x in it})[:40]
        # the feed is an event log (departing, under way, arriving, done): keep the latest event per sailing
        last = {}
        for x in it:
            lc, nc = x.get("lcns_seawy_cd"), x.get("nvg_seawy_cd")
            if lc and nc:
                routes[f"{lc}-{nc}"] = x.get("lcns_seawy_nm") or x.get("nvg_seawy_nm") or ""
            key = (x.get("sail_tm"), x.get("psnshp_nm"), lc, nc, x.get("nvg_drc_cd"))
            prev = last.get(key)
            if prev is None or str(x.get("nvg_stts_chg_dt") or "") >= str(prev.get("nvg_stts_chg_dt") or ""):
                if prev is not None and not x.get("portcl_nm"):
                    x = {**x, "portcl_nm": prev.get("portcl_nm")}
                last[key] = x
        rows = []
        for x in last.values():
            rows.append([str(x.get("sail_tm") or "").zfill(4), x.get("psnshp_nm"), x.get("lcns_seawy_nm") or x.get("nvg_seawy_nm"), x.get("nvg_seawy_nm"),
                         x.get("portcl_nm"), x.get("nvg_stts_nm"), x.get("nvg_stts_chg_dt"), x.get("lcns_seawy_cd"), x.get("nvg_seawy_cd")])
        rows.sort(key=lambda r: r[0])
        res[day] = rows
    if res:
        save(SITE / "ferry.json", {"updated": DEBUG["updated"], "cols": ["time", "ship", "route", "subroute", "port", "status", "changed", "lcode", "ncode"], "days": res})
    save(ROUTES, routes, indent=0)
    return routes


def stats(routes, back):
    daily = load(DAILY, {})
    have = {d for r in daily.values() for d in r}
    budget = 60 if back <= 4 else back  # new past days fetched per run (API rate limit)
    fresh = 0
    for k in range(1, 401):
        day = (NOW - dt.timedelta(days=k)).strftime("%Y%m%d")
        if day in have and k > 3:
            continue
        if k > 3:
            if budget <= 0:
                break
            budget -= 1
        try:
            it = paged("https://apis.data.go.kr/B554035/daily/route-pt-oprt-stts/get-daily/route-pt-oprt-stts", {"dataType": "JSON", "nvgYmd": day})
        except Exception as e:
            note(f"stats {day}", e)
            if "429" in str(e) or isinstance(e, datago.Unreachable):
                break
            continue
        fresh += 1
        time.sleep(0.4)
        if "stats" not in DEBUG["samples"] and it:
            DEBUG["samples"]["stats"] = it[:3]
        for x in it:
            c = str(x.get("seawy_cd"))
            daily.setdefault(c, {})[day] = [int(float(x.get("plan_nvg_nocs") or 0)), int(float(x.get("nvg_nocs") or 0)),
                                            int(float(x.get("nvg_rtrcn_swthrt_nocs") or 0)), int(float(x.get("trnspt_nope") or 0))]
    if not fresh:
        return
    save(DAILY, daily)
    # aggregate per route: month-of-year rates over all data, last 30 days, worst recent days
    cut = (NOW - dt.timedelta(days=30)).strftime("%Y%m%d")
    agg = {}
    for c, days in daily.items():
        m = [[0, 0, 0] for _ in range(12)]
        l30 = [0, 0, 0]
        for d, (plan, run, wx, ppl) in days.items():
            mm = int(d[4:6]) - 1
            m[mm][0] += plan; m[mm][1] += run; m[mm][2] += wx
            if d >= cut:
                l30[0] += plan; l30[1] += run; l30[2] += wx
        if sum(x[0] for x in m) == 0:
            continue
        y = days.get(max(days))
        agg[c] = {"name": routes.get(c) or routes.get(c.split("-")[0], ""), "yday": [max(days)] + y[:3], "months": m, "last30": l30, "days": len(days), "from": min(days), "to": max(days)}
    save(SITE / "stats.json", {"updated": DEBUG["updated"], "routes": agg})


# KMA short-term forecast grid (Lambert conformal conic, 5 km)
def grid(lat, lon):
    RE, G, S1, S2, OLON, OLAT, XO, YO = 6371.00877, 5.0, 30.0, 60.0, 126.0, 38.0, 43, 136
    d = math.pi / 180
    re = RE / G
    s1, s2, ol, oa = S1 * d, S2 * d, OLON * d, OLAT * d
    sn = math.log(math.cos(s1) / math.cos(s2)) / math.log(math.tan(math.pi / 4 + s2 / 2) / math.tan(math.pi / 4 + s1 / 2))
    sf = math.tan(math.pi / 4 + s1 / 2) ** sn * math.cos(s1) / sn
    ro = re * sf / math.tan(math.pi / 4 + oa / 2) ** sn
    ra = re * sf / math.tan(math.pi / 4 + lat * d / 2) ** sn
    th = lon * d - ol
    th = (th + math.pi) % (2 * math.pi) - math.pi
    th *= sn
    return int(ra * math.sin(th) + XO + 0.5), int(ro - ra * math.cos(th) + YO + 0.5)


def waves():
    t = NOW - dt.timedelta(minutes=15)
    hours = [h for h in (2, 5, 8, 11, 14, 17, 20, 23) if h <= t.hour]
    if hours:
        base = t.replace(hour=hours[-1], minute=0)
    else:
        base = (t - dt.timedelta(days=1)).replace(hour=23, minute=0)
    # an island whose call failed keeps its earlier forecast, as long as that is less than a day old
    old = load(SITE / "waves.json", {})
    old_base = old.get("base", "")
    limit = (NOW - dt.timedelta(days=1)).strftime("%Y-%m-%d %H:00")
    out, fresh = {}, 0
    for i in ISL:
        nx, ny = grid(*i["sea"])
        try:
            it, _ = items_of(get("https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst",
                                 {"dataType": "JSON", "numOfRows": 1000, "pageNo": 1, "base_date": base.strftime("%Y%m%d"),
                                  "base_time": base.strftime("%H00"), "nx": nx, "ny": ny}))
        except Exception as e:
            note(f"wave {i['id']}", e)
            prev = old.get("islands", {}).get(i["id"])
            if prev and prev.get("base", old_base) >= limit:
                out[i["id"]] = {**prev, "base": prev.get("base", old_base)}
            continue
        fresh += 1
        w = {}
        for x in it:
            cat = x.get("category")
            if cat in ("WAV", "WSD", "SKY", "PTY"):
                k = x["fcstDate"] + x["fcstTime"][:2]
                w.setdefault(k, {})[cat] = x.get("fcstValue")
        out[i["id"]] = {"nx": nx, "ny": ny, "f": [[k, float(v.get("WAV") or -1), float(v.get("WSD") or -1)] for k, v in sorted(w.items())]}
        if "wave" not in DEBUG["samples"]:
            DEBUG["samples"]["wave"] = [x for x in it if x.get("category") == "WAV"][:2]
    if fresh:
        save(SITE / "waves.json", {"updated": DEBUG["updated"], "base": base.strftime("%Y-%m-%d %H:00"), "islands": out})


def missed():
    """Tides are refreshed once a day and statistics cover the day before: which of them did the last full run miss?"""
    t = load(SITE / "tides.json", {})
    try:
        age = NOW - dt.datetime.strptime(t["updated"][:16], "%Y-%m-%d %H:%M").replace(tzinfo=KST)
    except Exception:
        age = dt.timedelta(days=99)
    have = max((d for r in load(DAILY, {}).values() for d in r), default="")
    out = set()
    if age > dt.timedelta(hours=26) or not t.get("complete", True) or {i["tide"] for i in ISL} - set(t.get("stations", {})):
        out.add("tides")
    if have < (NOW - dt.timedelta(days=1)).strftime("%Y%m%d"):
        out.add("stats")
    return out


if __name__ == "__main__":
    if not KEY:
        sys.exit("DATA_GO_KR_KEY is not set")
    back = int(sys.argv[sys.argv.index("--days-back") + 1]) if "--days-back" in sys.argv else 4
    which = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "all"
    if which == "all":
        todo = {"tides", "waves", "ferry", "stats"}
    elif which == "auto":
        todo = {"waves", "ferry"} | missed()
    else:
        todo = {which}
    print("refreshing:", ", ".join(sorted(todo)))
    r = {}
    for name in ("ferry", "waves", "tides", "stats"):  # what goes out of date first, first
        if name not in todo:
            continue
        try:
            if name == "ferry":
                r = ferry()
            elif name == "stats":
                stats(r or load(ROUTES, {}), back)
            else:
                {"waves": waves, "tides": tides}[name]()
        except Exception as e:
            note(name, e)
    if not datago.DOWN:
        save(SITE / "debug.json", DEBUG, indent=1)
    datago.report()
    print("done;", len(DEBUG["errors"]), "errors")
