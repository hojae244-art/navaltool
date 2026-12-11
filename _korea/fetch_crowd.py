#!/usr/bin/env python3
"""Quiet days finder data (korea/quiet-days.html).

1. Forecast (default run): Korea Tourism Organization "tourist spot concentration rate
   forecast" (관광지 집중률 방문자 추이 예측, data.go.kr 15128555). Each tourist spot gets a
   0-100 score for each of the next 30 days (100 = its peak). Free, no limit on reuse.
   Key: DATA_GO_KR_KEY (falls back to TOUR_API_KEY). Same data.go.kr account as the
   weather data; this API needs its own 활용신청 on data.go.kr.
   Writes korea/data/crowd.json.
2. Right now (--now): Seoul real-time city data, population (서울 실시간 인구데이터,
   data.seoul.go.kr OA-21778): 4-level crowd level and a 12-hour forecast for the
   places in _korea/data/crowd_places.json that have an "rt" name. Source must be
   credited. Key: SEOUL_API_KEY. Writes korea/data/crowd-now.json.

No key, or the API fails: the file keeps its last good data; if there is none, a file
with the place list only is written and the page shows the typical weekly pattern.

Usage: python fetch_crowd.py [--now] [--sample]
  --sample writes made-up numbers (marked "sample") for local testing only. Never commit them.
"""
import datetime as dt
import json
import math
import os
import random
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "crowd.json"
OUT_NOW = ROOT.parent / "korea" / "data" / "crowd-now.json"
PLACES = json.loads((ROOT / "data" / "crowd_places.json").read_text("utf-8"))["places"]
KST = dt.timezone(dt.timedelta(hours=9))
API = "https://apis.data.go.kr/B551011/TatsCnctrRateService/tatsCnctrRatedList"

# Districts to ask for (legal district codes). All 25 Seoul districts, plus the
# districts of the curated places outside Seoul and a few more tourist cities.
SEOUL = ["11110", "11140", "11170", "11200", "11215", "11230", "11260", "11290", "11305",
         "11320", "11350", "11380", "11410", "11440", "11470", "11500", "11530", "11545",
         "11560", "11590", "11620", "11650", "11680", "11710", "11740"]
EXTRA = ["26110", "26140", "26200", "26230", "26260", "26290", "26350", "26380", "26440",
         "26500", "26710",            # Busan
         "50110", "50130",            # Jeju
         "47130", "47170",            # Gyeongju, Andong
         "52111", "52113",            # Jeonju
         "41111", "41113", "41115", "41117", "41290", "41461", "41820",  # Suwon, Gwacheon, Yongin, Gapyeong
         "51110", "51150", "51210",   # Chuncheon, Gangneung, Sokcho
         "28110",                     # Incheon Jung-gu
         "46130", "48220", "48250"]   # Yeosu, Tongyeong, Gimhae
REGION = {"11": "seoul", "26": "busan", "50": "jeju"}
# English and Korean district names for the curated places, so a search for "Jongno" or "종로" finds them.
DIST = {"11110": "Jongno-gu / 종로구", "11140": "Jung-gu, Seoul / 서울 중구", "11170": "Yongsan-gu / 용산구",
        "11200": "Seongdong-gu / 성동구", "11440": "Mapo-gu / 마포구", "11560": "Yeongdeungpo-gu / 영등포구",
        "11650": "Seocho-gu / 서초구", "11680": "Gangnam-gu / 강남구", "11710": "Songpa-gu / 송파구",
        "41290": "Gwacheon / 과천시", "26350": "Haeundae-gu, Busan / 부산 해운대구", "26500": "Suyeong-gu, Busan / 부산 수영구",
        "26380": "Saha-gu, Busan / 부산 사하구", "26710": "Gijang, Busan / 부산 기장군", "26110": "Jung-gu, Busan / 부산 중구",
        "26200": "Yeongdo-gu, Busan / 부산 영도구", "50110": "Jeju City / 제주시", "50130": "Seogwipo / 서귀포시",
        "47130": "Gyeongju / 경주시", "52111": "Jeonju / 전주시", "41115": "Suwon / 수원시", "41461": "Yongin / 용인시",
        "41820": "Gapyeong / 가평군", "51110": "Chuncheon / 춘천시", "51150": "Gangneung / 강릉시", "51210": "Sokcho / 속초시", "28110": "Incheon Jung-gu / 인천 중구"}


def districts():
    seen, out = set(), []
    for c in SEOUL + EXTRA + [p["sg"] for p in PLACES]:
        if c not in seen:
            seen.add(c)
            out.append(c)
    return out


# ---- Revised Romanization of Korean (simple, syllable by syllable, with a few
# common sound changes) so places without a hand-written English name are readable.
L = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"]
V = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi",
     "yu", "eu", "ui", "i"]
T = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t",
     "ng", "t", "t", "k", "t", "p", "t"]
def romanize(s):
    out = []
    syl = [ord(c) - 0xAC00 for c in s]
    for i, c in enumerate(s):
        k = syl[i]
        if not 0 <= k < 11172:
            out.append(c)
            continue
        lead, vow, tail = k // 588, (k % 588) // 28, k % 28
        nxt = syl[i + 1] if i + 1 < len(s) and 0 <= syl[i + 1] < 11172 else None
        prev = syl[i - 1] if i > 0 and 0 <= syl[i - 1] < 11172 else None
        ini = L[lead]
        if lead == 5:   # ㄹ: l after an ㄹ or ㄴ final, r otherwise
            ini = "l" if prev is not None and prev % 28 in (4, 8) else "r"
        fin = T[tail]
        if nxt is not None:
            nl = nxt // 588
            if tail in (1, 2, 3, 9, 24) and nl == 11:    # ㄱ before vowel -> g
                fin = "g"
            elif tail == 8 and nl == 11:                  # ㄹ before vowel -> r
                fin = "r"
            elif tail in (7, 19, 20, 22, 23, 25) and nl == 11:
                fin = "t" if tail != 19 else "s"
            elif tail in (17, 26) and nl == 11:
                fin = "b"
            elif tail == 1 and nl in (2, 6):              # ㄱ+ㄴ/ㅁ -> ng
                fin = "ng"
            elif tail == 4 and nl == 5:                   # ㄴ+ㄹ -> ll
                fin = "l"
        out.append(ini + V[vow] + fin)
    w = "".join(out)
    return w[:1].upper() + w[1:]


def english_name(ko):
    for suffix, en in (("문화마을", "Culture Village"), ("도서관", "Library"), ("광장", "Square"), ("거리", "Street"),
                       ("해수욕장", "Beach"), ("시장", "Market"), ("박물관", "Museum"), ("미술관", "Art Museum"),
                       ("공원", "Park"), ("한옥마을", "Hanok Village"), ("마을", "Village"), ("폭포", "Falls"),
                       ("타워", "Tower"), ("수목원", "Arboretum"), ("해변", "Beach")):
        if ko.endswith(suffix) and len(ko) > len(suffix):
            return romanize(ko[: -len(suffix)]) + " " + en
    return romanize(ko)


def norm(s):
    return re.sub(r"[^0-9a-z가-힣]", "", str(s).lower())


# ---- forecast
def get(url, params, tries=3):
    q = urllib.parse.urlencode(params, safe="%")
    req = urllib.request.Request(f"{url}?{q}", headers={"User-Agent": "korea-this-week/1.0"})
    for n in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as err:
            if n == tries - 1:
                raise
            print("  retry", n + 1, err)
            time.sleep(3 * (n + 1))


def kto_rows(key, sg):
    rows, page = [], 1
    while True:
        d = get(API, {"serviceKey": key, "MobileOS": "ETC", "MobileApp": "navaltool", "_type": "json",
                      "areaCd": sg[:2], "signguCd": sg, "numOfRows": 1000, "pageNo": page})
        head = d.get("response", {}).get("header", {})
        if head.get("resultCode") not in ("0000", "00", None):
            raise RuntimeError(f"{head.get('resultCode')} {head.get('resultMsg')}")
        body = d["response"]["body"]
        items = body.get("items") or {}
        it = items.get("item", []) if isinstance(items, dict) else []
        if isinstance(it, dict):
            it = [it]
        rows += it
        total = int(body.get("totalCount") or 0)
        if not it or page * 1000 >= total or page >= 6:
            return rows
        page += 1


def sample_rows():
    """Made-up rows for local testing: weekday pattern + noise. Marked as sample."""
    rnd = random.Random(7)
    start = dt.datetime.now(KST).date()
    rows = []
    for p in PLACES:
        base = rnd.uniform(25, 60)
        for i in range(30):
            d = start + dt.timedelta(days=i)
            w = d.weekday()
            v = base + (28 if w == 5 else 22 if w == 6 else 8 if w == 4 else -6 if w in (1, 2) else 0)
            if d.month == 12 and d.day in (24, 25, 31):
                v += 25
            v += rnd.uniform(-8, 8)
            rows.append({"baseYmd": d.strftime("%Y%m%d"), "areaCd": p["sg"][:2], "signguCd": p["sg"],
                         "areaNm": "", "signguNm": "", "tAtsNm": p["kto"][0], "cnctrRate": f"{max(3, min(100, v)):.2f}"})
        rows.append({"baseYmd": start.strftime("%Y%m%d"), "areaCd": "11", "signguCd": "11110", "areaNm": "서울특별시",
                     "signguNm": "종로구", "tAtsNm": "청와대", "cnctrRate": "51.0"})
    return rows


def build(rows, source):
    dates = sorted({r["baseYmd"] for r in rows if re.fullmatch(r"\d{8}", str(r.get("baseYmd", "")))})
    if not dates:
        return None
    start = dt.datetime.strptime(dates[0], "%Y%m%d").date()
    n = (dt.datetime.strptime(dates[-1], "%Y%m%d").date() - start).days + 1
    n = min(n, 40)
    spots = {}
    for r in rows:
        try:
            i = (dt.datetime.strptime(r["baseYmd"], "%Y%m%d").date() - start).days
            v = float(r["cnctrRate"])
        except (KeyError, ValueError, TypeError):
            continue
        if not 0 <= i < n:
            continue
        key = (str(r.get("signguCd")), str(r.get("tAtsNm", "")).strip())
        s = spots.setdefault(key, {"ko": key[1], "sg": key[0], "sgn": r.get("signguNm", ""), "an": r.get("areaNm", ""),
                                   "r": [None] * n})
        s["r"][i] = int(round(max(0, min(100, v))))
    out, used = [], set()
    for p in PLACES:  # curated places first, matched by name in the same district
        cands = [norm(c) for c in p["kto"]]
        hit = None
        for c in cands:
            hit = next((k for k in spots if k[0] == p["sg"] and norm(k[1]) == c and k not in used), None)
            if hit:
                break
        if not hit:
            for c in cands:
                hit = next((k for k in spots if k[0] == p["sg"] and len(c) >= 2 and c in norm(k[1]) and k not in used), None)
                if hit:
                    break
        rec = {k: p[k] for k in ("id", "en", "ko", "al", "r", "lat", "lng", "cl", "top") if k in p}
        rec["reg"] = rec.pop("r")
        rec["area"] = DIST.get(p["sg"], "")
        if hit:
            used.add(hit)
            rec["f"] = spots[hit]["r"]
            rec["kto"] = hit[1]
        out.append(rec)
    for key, s in sorted(spots.items()):
        if key in used or not s["ko"] or sum(v is not None for v in s["r"]) < n // 2:
            continue
        out.append({"id": "k" + key[0] + "-" + norm(s["ko"])[:24], "en": english_name(s["ko"]), "ko": s["ko"],
                    "area": " ".join(x for x in (s["an"], s["sgn"]) if x), "reg": REGION.get(key[0][:2], "more"),
                    "f": s["r"]})
    return {"updated": dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST"), "source": source,
            "start": start.isoformat(), "days": n,
            "note": "Concentration rate forecast, 0-100 where 100 is the busiest level for that place. Model estimate from mobile data.",
            "places": out}


def place_list_only():
    out = []
    for p in PLACES:
        rec = {k: p[k] for k in ("id", "en", "ko", "al", "r", "lat", "lng", "cl", "top") if k in p}
        rec["reg"] = rec.pop("r")
        rec["area"] = DIST.get(p["sg"], "")
        out.append(rec)
    return {"updated": dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST"), "source": "none", "start": None,
            "days": 0, "places": out}


def forecast(sample):
    if sample:
        data = build(sample_rows(), "sample")
    else:
        key = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY")
        data = None
        if not key:
            print("no data.go.kr key, skipping forecast")
        else:
            rows, ok, fail = [], 0, 0
            for sg in districts():
                try:
                    r = kto_rows(key, sg)
                    rows += r
                    ok += 1
                    print(sg, len(r))
                except Exception as err:
                    fail += 1
                    print(sg, "failed:", err)
                    if fail >= 4 and ok == 0:  # not approved yet, or the API is down
                        break
                time.sleep(0.2)
            data = build(rows, "kto") if rows else None
    if data is None:
        if OUT.exists():
            try:
                old = json.loads(OUT.read_text("utf-8"))
                if old.get("source") == "kto":
                    print("keeping last good forecast from", old.get("updated"))
                    return
            except Exception:
                pass
        data = place_list_only()
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf-8")
    matched = sum(1 for p in data["places"] if p.get("f"))
    print(f"wrote crowd.json: {len(data['places'])} places, {matched} with forecast, source {data['source']}")


# ---- right now (Seoul)
LEVELS = {"여유": 1, "보통": 2, "약간 붐빔": 3, "붐빔": 4}


def seoul_now(key, name):
    url = f"http://openapi.seoul.go.kr:8088/{urllib.parse.quote(key)}/json/citydata_ppltn/1/5/{urllib.parse.quote(name)}"
    req = urllib.request.Request(url, headers={"User-Agent": "korea-this-week/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        d = json.loads(r.read().decode("utf-8"))
    rows = d.get("SeoulRtd.citydata_ppltn") or []
    return rows[0] if rows else None


def now_record(row):
    lvl = LEVELS.get(str(row.get("AREA_CONGEST_LVL", "")).strip())
    if not lvl:
        return None
    fc = []
    for f in row.get("FCST_PPLTN") or []:
        fl = LEVELS.get(str(f.get("FCST_CONGEST_LVL", "")).strip())
        t = str(f.get("FCST_TIME", ""))
        if fl and len(t) >= 13:
            fc.append([t[:16], fl])
    return {"lvl": lvl, "t": str(row.get("PPLTN_TIME", ""))[:16], "area": row.get("AREA_NM", ""), "fc": fc[:12]}


def right_now(sample):
    out = {}
    if sample:
        rnd = random.Random(3)
        now = dt.datetime.now(KST).replace(minute=0, second=0, microsecond=0)
        for p in PLACES:
            if p.get("rt"):
                base = rnd.randint(1, 3)
                out[p["id"]] = {"lvl": base, "t": now.strftime("%Y-%m-%d %H:%M"), "area": p["rt"][0],
                                "fc": [[(now + dt.timedelta(hours=h)).strftime("%Y-%m-%d %H:%M"),
                                        max(1, min(4, base + (1 if 12 <= (now.hour + h) % 24 <= 18 else -1 if (now.hour + h) % 24 < 9 else 0)))]
                                       for h in range(1, 13)]}
        src = "sample"
    else:
        key = os.environ.get("SEOUL_API_KEY")
        if not key:
            print("SEOUL_API_KEY not set, skipping right-now data")
            return
        cache = {}
        for p in PLACES:
            for name in p.get("rt") or []:
                if name not in cache:
                    try:
                        row = seoul_now(key, name)
                        cache[name] = now_record(row) if row else None
                    except Exception as err:
                        print(name, "failed:", err)
                        cache[name] = None
                    time.sleep(0.15)
                if cache[name]:
                    out[p["id"]] = cache[name]
                    break
        bad = [n for n, v in cache.items() if v is None]
        if bad:
            print("no data for:", ", ".join(bad))
        if not out:
            print("no right-now data, keeping the old file")
            return
        src = "seoul"
    OUT_NOW.write_text(json.dumps({"updated": dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST"), "source": src,
                                   "places": out}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote crowd-now.json: {len(out)} places, source {src}")


if __name__ == "__main__":
    sample = "--sample" in sys.argv
    if "--now" in sys.argv:
        right_now(sample)
    else:
        forecast(sample)
