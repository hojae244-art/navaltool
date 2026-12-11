#!/usr/bin/env python3
"""Korea this week: fetch public event data and write site/data/events.json.

Sources (both free, need a key):
  - Seoul Open Data Plaza "문화행사 정보" (culturalEventInfo), KOGL Type 1
    (attribution required, commercial use and modification allowed). Env: SEOUL_API_KEY
  - Korea Tourism Organization TourAPI, English service (EngService2 searchFestival2). Env: TOUR_API_KEY
  - KOPIS (Korea Performing Arts Box Office Information System) performances in Seoul. Env: KOPIS_API_KEY
Optional: ANTHROPIC_API_KEY translates Korean titles to English (cached in data/translations.json).

Usage:  python fetch_data.py            # live
        python fetch_data.py --sample   # offline, uses fixtures/
"""
import datetime as dt
import hashlib
import json
import os
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "events.json"
CURATED = ROOT / "data" / "curated.json"
TRANS = ROOT / "data" / "translations.json"
PLACES = ROOT / "data" / "kopis_places.json"
KST = dt.timezone(dt.timedelta(hours=9))
KOREA_BOX = (33.0, 38.7, 124.5, 131.0)  # South Korea: lat min/max, lng min/max

CAT = {  # Seoul CODENAME -> English
    "전시/미술": "Exhibition", "콘서트": "Concert", "클래식": "Classical", "국악": "Korean traditional music",
    "뮤지컬/오페라": "Musical / opera", "연극": "Theatre", "무용": "Dance", "영화": "Film",
    "축제-문화/예술": "Festival", "축제-자연/경관": "Festival", "축제-전통/역사": "Festival",
    "축제-시민화합": "Festival", "축제-기타": "Festival", "교육/체험": "Class / hands-on",
    "독주/독창회": "Recital", "기타": "Other",
}
GU = {"종로구": "Jongno", "중구": "Jung", "용산구": "Yongsan", "성동구": "Seongdong", "광진구": "Gwangjin",
      "동대문구": "Dongdaemun", "중랑구": "Jungnang", "성북구": "Seongbuk", "강북구": "Gangbuk", "도봉구": "Dobong",
      "노원구": "Nowon", "은평구": "Eunpyeong", "서대문구": "Seodaemun", "마포구": "Mapo", "양천구": "Yangcheon",
      "강서구": "Gangseo", "구로구": "Guro", "금천구": "Geumcheon", "영등포구": "Yeongdeungpo", "동작구": "Dongjak",
      "관악구": "Gwanak", "서초구": "Seocho", "강남구": "Gangnam", "송파구": "Songpa", "강동구": "Gangdong"}


def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "korea-this-week/1.0"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read().decode("utf-8"))


def latlng(a, b):
    """The Seoul dataset has swapped LAT/LOT in some rows; pick by value range."""
    try:
        a, b = float(a), float(b)
    except (TypeError, ValueError):
        return None, None
    lat, lng = (a, b) if a < 90 else (b, a)
    if not (KOREA_BOX[0] <= lat <= KOREA_BOX[1] and KOREA_BOX[2] <= lng <= KOREA_BOX[3]):
        return None, None
    return round(lat, 5), round(lng, 5)


def d10(s):
    """'2026-12-11 00:00:00.0' or '20261211' -> '2026-12-11'."""
    s = (s or "").strip()
    if len(s) >= 10 and s[4] == "-":
        return s[:10]
    if len(s) >= 8 and s[:8].isdigit():
        return f"{s[:4]}-{s[4:6]}-{s[6:8]}"
    return None


def seoul_rows(sample):
    if sample:
        return json.loads((ROOT / "fixtures" / "seoul_sample.json").read_text("utf-8"))["culturalEventInfo"]["row"]
    key = os.environ.get("SEOUL_API_KEY")
    if not key:
        print("SEOUL_API_KEY not set, skipping Seoul data")
        return []
    rows, start = [], 1
    while start <= 5000:
        url = f"http://openapi.seoul.go.kr:8088/{urllib.parse.quote(key)}/json/culturalEventInfo/{start}/{start + 999}/"
        data = get_json(url).get("culturalEventInfo", {})
        batch = data.get("row", [])
        rows += batch
        if len(batch) < 1000:
            break
        start += 1000
    return rows


def tour_items(sample, today):
    if sample:
        body = json.loads((ROOT / "fixtures" / "tour_sample.json").read_text("utf-8"))
    else:
        key = os.environ.get("TOUR_API_KEY")
        if not key:
            print("TOUR_API_KEY not set, skipping TourAPI data")
            return []
        q = urllib.parse.urlencode({"serviceKey": key, "MobileOS": "ETC", "MobileApp": "SeoulThisWeek",
                                    "_type": "json", "numOfRows": 500, "pageNo": 1,
                                    "eventStartDate": (today - dt.timedelta(days=120)).strftime("%Y%m%d")})
        body = get_json("https://apis.data.go.kr/B551011/EngService2/searchFestival2?" + q)
    items = body.get("response", {}).get("body", {}).get("items") or {}
    items = items.get("item", []) if isinstance(items, dict) else []
    return items if isinstance(items, list) else [items]


def norm_seoul(r):
    lat, lng = latlng(r.get("LAT"), r.get("LOT"))
    s, e = d10(r.get("STRTDATE")), d10(r.get("END_DATE"))
    if not (lat and s and e):
        return None
    free = (r.get("IS_FREE") or "").strip() == "무료"
    return {"id": "seoul-" + hashlib.sha1(f'{r.get("TITLE")}|{s}'.encode()).hexdigest()[:10], "src": "seoul",
            "title_ko": (r.get("TITLE") or "").strip(), "title": None,
            "cat": CAT.get(r.get("CODENAME", ""), "Other"), "area": GU.get(r.get("GUNAME", ""), r.get("GUNAME", "")),
            "place_ko": (r.get("PLACE") or "").strip(), "start": s, "end": e, "lat": lat, "lng": lng,
            "free": free, "fee_ko": "" if free else (r.get("USE_FEE") or "").strip(),
            "link": (r.get("ORG_LINK") or r.get("HMPG_ADDR") or "").strip(), "book": None, "tip": "",
            "img": (r.get("MAIN_IMG") or "").strip().replace("http://", "https://")}


# TourAPI content type codes (cat3) and keywords -> our categories
TOUR_CAT3 = {"A02080100": "Korean traditional music", "A02080200": "Theatre", "A02080300": "Musical / opera",
             "A02080400": "Musical / opera", "A02080500": "Exhibition", "A02080600": "Exhibition",
             "A02080800": "Dance", "A02080900": "Classical", "A02081000": "Concert", "A02081100": "Film"}
TOUR_KW = [("Exhibition", r"exhibition|museum|gallery|art show|biennale|expo"), ("Market", r"market|bazaar|fair\b"),
           ("Lights", r"light|lantern|illumination"), ("Concert", r"concert|live|busking|street performance"),
           ("Theatre", r"performance|show|theater|theatre|musical|painters|nanta|jump")]


def tour_cat(it):
    c = TOUR_CAT3.get(str(it.get("cat3") or ""))
    if c:
        return c
    t = (it.get("title") or "").lower()
    for cat, rx in TOUR_KW:
        if re.search(rx, t):
            return cat
    return "Festival"


def norm_tour(it):
    try:
        lng, lat = float(it.get("mapx")), float(it.get("mapy"))
    except (TypeError, ValueError):
        return None
    lat, lng = latlng(lat, lng)
    s, e = d10(it.get("eventstartdate")), d10(it.get("eventenddate"))
    if not (lat and s and e):
        return None
    return {"id": "kto-" + str(it.get("contentid")), "src": "kto", "title": (it.get("title") or "").strip(),
            "title_ko": "", "cat": tour_cat(it), "area": "", "place_ko": "", "place": (it.get("addr1") or "").strip(),
            "start": s, "end": e, "lat": lat, "lng": lng, "free": None, "fee_ko": "",
            "link": "", "book": None, "tip": "",
            "img": (it.get("firstimage2") or it.get("firstimage") or "").replace("http://", "https://")}


KOPIS_GENRE = {"연극": "Theatre", "뮤지컬": "Musical / opera", "서양음악(클래식)": "Classical",
               "한국음악(국악)": "Korean traditional music", "대중음악": "Concert", "무용": "Dance",
               "대중무용": "Dance", "서커스/마술": "Circus / magic", "복합": "Other"}
KOPIS_BASE = "http://www.kopis.or.kr/openApi/restful"


def get_xml(url):
    req = urllib.request.Request(url, headers={"User-Agent": "korea-this-week/1.0"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return ET.fromstring(r.read())


def kopis_events(sample, today, limit=150):
    """Performances running in Seoul (signgucode=11). Venue coordinates are cached per venue id."""
    if sample:
        root = ET.parse(ROOT / "fixtures" / "kopis_sample.xml").getroot()
        places = {"FC000001": [37.5826, 127.0019]}
        details = {d.findtext("mt20id"): d for d in root.iter("detail")}
    else:
        key = os.environ.get("KOPIS_API_KEY")
        if not key:
            print("KOPIS_API_KEY not set, skipping KOPIS data")
            return []
        q = urllib.parse.urlencode({"service": key, "stdate": today.strftime("%Y%m%d"),
                                    "eddate": (today + dt.timedelta(days=30)).strftime("%Y%m%d"),
                                    "cpage": 1, "rows": limit, "signgucode": 11})
        root = get_xml(f"{KOPIS_BASE}/pblprfr?{q}")
        places = json.loads(PLACES.read_text("utf-8")) if PLACES.exists() else {}
        details = {}
    out = []
    for db in root.iter("db"):
        pid = db.findtext("mt20id") or ""
        if not pid:
            continue
        det = details.get(pid)
        if det is None and not sample:
            try:
                det = get_xml(f"{KOPIS_BASE}/pblprfr/{pid}?service={urllib.parse.quote(key)}").find("db")
            except Exception as err:  # one bad record should not stop the run
                print("kopis detail failed", pid, err)
                continue
        if det is None:
            continue
        venue = det.findtext("mt10id") or ""
        if venue and venue not in places and not sample:
            try:
                v = get_xml(f"{KOPIS_BASE}/prfplc/{venue}?service={urllib.parse.quote(key)}").find("db")
                places[venue] = [float(v.findtext("la")), float(v.findtext("lo"))]
            except Exception as err:
                print("kopis venue failed", venue, err)
                places[venue] = None
        ll = places.get(venue)
        lat, lng = latlng(*ll) if ll else (None, None)
        s = d10((db.findtext("prfpdfrom") or "").replace(".", "-"))
        e = d10((db.findtext("prfpdto") or "").replace(".", "-"))
        if not (lat and s and e):
            continue
        fee = (det.findtext("pcseguidance") or "").strip()
        out.append({"id": "kopis-" + pid, "src": "kopis", "title_ko": (db.findtext("prfnm") or "").strip(),
                    "title": None, "cat": KOPIS_GENRE.get(db.findtext("genrenm") or "", "Other"),
                    "area": "", "place_ko": (db.findtext("fcltynm") or "").strip(), "start": s, "end": e,
                    "lat": lat, "lng": lng, "free": fee == "전석무료" or None, "fee_ko": fee,
                    "times_ko": (det.findtext("dtguidance") or "").strip(),
                    "link": f"https://www.kopis.or.kr/por/db/pblprfr/pblprfrView.do?mt20Id={pid}",
                    "book": None, "tip": ""})
    if not sample:
        PLACES.write_text(json.dumps(places, ensure_ascii=False, indent=1, sort_keys=True), "utf-8")
    return out


def translate(events):
    """Translate Korean titles/places that are not cached yet. Skipped without ANTHROPIC_API_KEY."""
    cache = json.loads(TRANS.read_text("utf-8")) if TRANS.exists() else {}
    todo = sorted({t for e in events for t in (e.get("title_ko"), e.get("place_ko")) if t and t not in cache})
    if todo and os.environ.get("ANTHROPIC_API_KEY"):
        import anthropic
        client = anthropic.Anthropic()
        for i in range(0, len(todo), 60):
            chunk = todo[i:i + 60]
            prompt = ("Translate these Korean event titles and venue names into short natural English for "
                      "foreign visitors. Keep proper names romanized (Revised Romanization). Return only a JSON "
                      "object mapping each original string to its English version.\n\n" + json.dumps(chunk, ensure_ascii=False))
            try:
                resp = client.messages.create(model="claude-opus-5-5", max_tokens=16000,
                                              output_config={"effort": "low"},
                                              messages=[{"role": "user", "content": prompt}])
            except anthropic.APIError as err:
                print("translation failed:", err)
                break
            if resp.stop_reason == "refusal":
                continue
            text = "".join(b.text for b in resp.content if b.type == "text")
            try:
                got = json.loads(text[text.find("{"):text.rfind("}") + 1])
                cache.update({k: v for k, v in got.items() if k in chunk and isinstance(v, str)})
            except ValueError:
                print("could not parse translation batch", i)
        TRANS.write_text(json.dumps(cache, ensure_ascii=False, indent=1, sort_keys=True), "utf-8")
    for e in events:
        if not e.get("title"):
            e["title"] = cache.get(e["title_ko"])
        if e.get("place_ko") and not e.get("place"):
            e["place"] = cache.get(e["place_ko"])
    return events


def main():
    sample = "--sample" in sys.argv
    today = dt.datetime.now(KST).date()
    horizon = today + dt.timedelta(days=60)
    def safe(name, fn):
        try:
            return fn()
        except Exception as err:  # one failing source must not stop the others
            print(f"{name} failed: {err}")
            return []
    ev = ([x for x in map(norm_seoul, safe("seoul", lambda: seoul_rows(sample))) if x]
          + [x for x in map(norm_tour, safe("tourapi", lambda: tour_items(sample, today))) if x]
          + safe("kopis", lambda: kopis_events(sample, today)))
    ev = [e for e in ev if e["end"] >= today.isoformat() and e["start"] <= horizon.isoformat()]
    curated = json.loads(CURATED.read_text("utf-8")) if CURATED.exists() else []
    ev = translate(ev) + [dict(c, src="curated") for c in curated if c["end"] >= today.isoformat()]
    ev.sort(key=lambda e: (e["src"] != "curated", e["start"]))
    OUT.write_text(json.dumps({"updated": dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST"),
                               "count": len(ev), "events": ev}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote {len(ev)} events -> {OUT}")


if __name__ == "__main__":
    main()
