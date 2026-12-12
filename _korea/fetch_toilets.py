#!/usr/bin/env python3
"""Public toilets in Seoul for the "Toilets near me" page (korea/toilets.html).

Source: Seoul Open Data Plaza, 서울시 공중화장실 위치정보 (OA-22586, OpenAPI service mgisToiletPoi,
WGS84 coordinates, licence: 이용허락범위 제한 없음). The national standard dataset (data.go.kr 15012892)
dropped its coordinates in February 2025, so Seoul's own dataset is used.

Writes korea/data/toilets.json: hours and closed days parsed into numbers, an approximate English name
(romanised Korean with common words translated), Korean public holidays for the next year.
Key: SEOUL_API_KEY (the same key the events map uses). Usage: fetch_toilets.py [--sample]
"""
import datetime as dt
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "toilets.json"
SERVICE = "mgisToiletPoi"

# ---------------------------------------------------------------- romanisation (Revised Romanization, simplified)
CHO = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"]
JUNG = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi",
        "yu", "eu", "ui", "i"]
JONG = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t",
        "ng", "t", "t", "k", "t", "p", "t"]
# final consonant carried to the next syllable when it starts with a vowel (ㅇ): 한국어 -> hangugeo
JONG_LINK = ["", "g", "kk", "ks", "n", "nj", "nh", "d", "r", "lg", "lm", "lb", "ls", "lt", "lp", "lh", "m", "b",
             "bs", "s", "ss", "", "j", "ch", "k", "t", "p", "h"]


def romanize(s):
    out, syl = [], [ord(c) - 0xAC00 if "가" <= c <= "힣" else None for c in s]
    for i, c in enumerate(s):
        k = syl[i]
        if k is None:
            out.append(c)
            continue
        cho, jung, jong = k // 588, (k % 588) // 28, k % 28
        nxt = syl[i + 1] if i + 1 < len(s) else None
        lead = CHO[cho]
        if cho == 5 and i > 0 and syl[i - 1] is not None:
            if syl[i - 1] % 28 == 8:            # ㄹ + ㄹ -> ll
                lead = "l"
            elif syl[i - 1] % 28 in (16, 21):   # ㅁ/ㅇ + ㄹ -> n (종로 -> Jongno)
                lead = "n"
        if nxt is not None and nxt // 588 == 11 and jong not in (0, 21):  # liaison
            tail = JONG_LINK[jong]
        else:
            tail = JONG[jong]
            if jong == 8 and nxt is not None and nxt // 588 == 5:   # ㄹㄹ -> ll
                tail = "l"
        out.append(lead + JUNG[jung] + tail)
    return "".join(out)


# Common words, longest first. Applied before romanising, so "어린이공원" becomes "Children's Park".
WORDS = [
    ("개방화장실", " Open Restroom "), ("공중화장실", " Public Restroom "), ("간이화장실", " Portable Restroom "),
    ("이동화장실", " Mobile Restroom "), ("화장실", " Restroom "),
    ("행정복지센터", " Community Center "), ("주민센터", " Community Center "), ("어린이공원", " Children's Park "),
    ("근린공원", " Neighborhood Park "), ("한강공원", " Hangang Park "), ("도시자연공원", " Urban Nature Park "),
    ("자연공원", " Nature Park "), ("소공원", " Small Park "), ("공원", " Park "), ("119안전센터", " Fire Station "),
    ("안전센터", " Fire Station "), ("소방서", " Fire Station "), ("소방파출소", " Fire Station "),
    ("파출소", " Police Box "), ("지구대", " Police Station "), ("경찰서", " Police Station "),
    ("구청", " District Office "), ("시청", " City Hall "), ("보건소", " Health Center "),
    ("도서관", " Library "), ("타워", " Tower "), ("포스트", " Post "), ("주유소", " Gas Station "), ("충전소", " Charging Station "),
    ("전통시장", " Traditional Market "), ("시장", " Market "), ("체육센터", " Sports Center "),
    ("문화체육센터", " Culture & Sports Center "), ("체육관", " Gym "), ("운동장", " Sports Ground "),
    ("배드민턴장", " Badminton Court "), ("테니스장", " Tennis Court "), ("축구장", " Football Pitch "),
    ("야구장", " Baseball Field "), ("수영장", " Swimming Pool "), ("놀이터", " Playground "),
    ("복지관", " Welfare Center "), ("복지센터", " Welfare Center "), ("문화센터", " Culture Center "),
    ("문화회관", " Arts Center "), ("박물관", " Museum "), ("미술관", " Art Museum "), ("기념관", " Memorial Hall "),
    ("교회", " Church "), ("성당", " Catholic Church "), ("사찰", " Temple "), ("빌딩", " Building "),
    ("상가", " Shopping Arcade "), ("아파트", " Apartments "), ("오피스텔", " Officetel "),
    ("주차장", " Parking Lot "), ("광장", " Plaza "), ("터미널", " Terminal "), ("국내선", " Domestic "),
    ("국제선", " International "), ("공항", " Airport "), ("병원", " Hospital "), ("의원", " Clinic "),
    ("약수터", " Spring "), ("등산로", " Hiking Trail "), ("둘레길", " Trail "), ("산책로", " Walking Path "),
    ("정문", " Main Gate "), ("후문", " Back Gate "), ("관리사무소", " Management Office "),
    ("유수지", " Retention Pond "), ("주민", " Residents "), ("마을회관", " Village Hall "),
    ("경로당", " Senior Center "), ("어린이집", " Daycare "), ("유치원", " Kindergarten "),
    ("초등학교", " Elementary School "), ("중학교", " Middle School "), ("고등학교", " High School "),
    ("대학교", " University "), ("시민", " Citizens "), ("서울", " Seoul "),
    ("백화점", " Department Store "), ("우체국", " Post Office "), ("치안센터", " Police Box "),
    ("관리소", " Management Office "), ("공영주차장", " Public Parking Lot "), ("지하상가", " Underground Shopping Center "),
    ("스타벅스", " Starbucks "), ("롯데", " Lotte "), ("신세계", " Shinsegae "), ("현대", " Hyundai "),
    ("이마트", " Emart "), ("홈플러스", " Homeplus "), ("다이소", " Daiso "), ("올리브영", " Olive Young "),
    ("맥도날드", " McDonald's "), ("투썸플레이스", " Twosome Place "), ("이디야", " Ediya "), ("메가커피", " Mega Coffee "),
    ("한옥마을", " Hanok Village "), ("고궁", " Palace "), ("식물원", " Botanical Garden "),
    ("지하층", " Basement "), ("지하", " Basement "), ("출입구", " Entrance "), ("시민청", " Citizens Hall "),
    ("메디컬센터", " Medical Center "), ("센터", " Center "), ("시네마", " Cinema "), ("영화관", " Cinema "),
    ("농협", " NongHyup "), ("은행", " Bank "), ("지점", " Branch "), ("본점", " Head Office "), ("본관", " Main Building "),
    ("별관", " Annex "), ("관리실", " Management Office "), ("공중화장질", " Public Restroom "), ("노인", " Senior "),
    ("종합", " Complex "), ("체육공원", " Sports Park "), ("하단부", " Lower Area "), ("상부", " Upper Area "),
    ("휴게소", " Rest Area "), ("휴게실", " Lounge "), ("편의점", " Convenience Store "),
    ("호텔", " Hotel "), ("마트", " Mart "), ("대학", " University "), ("학교", " School "), ("공사", " Corporation "),
    ("다리", " Bridge "), ("대교", " Bridge "), ("나들목", " Access Point "), ("선착장", " Pier "), ("하천", " Stream "),
    ("매점", " Kiosk "), ("안내소", " Information Center "), ("관광안내소", " Tourist Information "),
]
WORDS.sort(key=lambda kv: -len(kv[0]))
FLOOR = re.compile(r"지하\s*(\d+)\s*층")
FLOOR2 = re.compile(r"(\d+)\s*층")
STATION = re.compile(r"역(?=$|[\s(\d_\-/·,.]|지하|광장|사거리|앞|출구|환승|대합실|역사)")


def english_name(ko):
    s = re.sub(r"(\d)가(?=역|\s|$|\()", r"\1-ga ", ko)
    s = re.sub(r"(?<=[A-Za-z0-9])(?=[가-힣])|(?<=[가-힣])(?=[A-Za-z])", " ", s)
    s = re.sub(r"(\d+)\s*번\s*(출입구|출구)", r" Exit \1 ", s)
    s = re.sub(r"(\d+)\s*번", r" No.\1 ", s)
    s = s.replace("출입구", " Entrance ").replace("옆", " side")
    s = re.sub(r"입구(?!역)", " Entrance ", s)
    s = re.sub(r"([가-힣]{1,4})구(?=\s|$)", lambda m: romanize(m.group(1)).capitalize() + "-gu", s)
    s = re.sub(r"㈜|\(주\)|주식회사", "", s)
    s = re.sub(r"([가-힣]{1,4})(\d+)\s*동", lambda m: romanize(m.group(1)).capitalize() + " " + m.group(2) + "-dong ", s)
    s = re.sub(r"제(\d+)", r"No.\1 ", s)
    s = FLOOR.sub(r" B\1F ", s)
    s = FLOOR2.sub(r" \1F ", s)
    s = STATION.sub(" Station ", s)
    for k, v in WORDS:
        s = s.replace(k, v)
    s = s.replace("(남", "(M").replace("(여", "(W").replace("남:", "M:").replace("여:", "W:")
    s = re.sub(r"[가-힣]+", lambda m: romanize(m.group(0)).capitalize(), s)
    s = re.sub(r"\s+", " ", s).replace("( ", "(").replace(" )", ")").strip()
    return s


# ---------------------------------------------------------------- parsing the facility fields
CAT = {"공공시설": "pub", "공원 및 하천변": "park", "업무시설": "office", "근생시설": "shop",
       "주유소 및 충전소": "gas", "지하철": "metro", "공중화장실": "toilet", "체육시설": "sport", "병의원": "med",
       "종교시설": "rel", "교통시설": "trans", "교육시설": "edu", "문화시설": "cult", "주거시설": "home"}
DAYS = {"월요일": 0, "화요일": 1, "수요일": 2, "목요일": 3, "금요일": 4, "토요일": 5, "일요일": 6, "공휴일": 7}
TIME = r"(\d{1,2}):(\d{2})\s*~\s*(익일\s*)?(\d{1,2}):(\d{2})"


def span(m):
    a = int(m.group(1)) * 60 + int(m.group(2))
    b = int(m.group(4)) * 60 + int(m.group(5))
    if m.group(3) or b <= a:  # past midnight
        b += 1440
    return [a, b]


def hours(v):
    """-> dict: {"a":1} always open, {"w":[a,b]} every day, {"wd":[a,b]} weekdays only,
    {"wd":[a,b],"we":[c,d]} different weekend hours, {"biz":1} the building's business hours,
    {"x":text} anything else (shown as written)."""
    v = (v or "").strip().strip("|").replace("| ", "|")
    if not v:
        return {}
    if v.startswith("상시"):
        return {"a": 1}
    if "영업시작" in v or "영업시간" in v or "운영시간내" in v:
        return {"biz": 1}
    m = re.search(r"평일\s*" + TIME + r".*?주말\s*" + TIME, v)
    if m:
        a = span(re.search(TIME, v[m.start():]))
        rest = v[m.start():][re.search(TIME, v[m.start():]).end():]
        return {"wd": a, "we": span(re.search(TIME, rest))}
    ms = list(re.finditer(TIME, v))
    if len(ms) == 1:
        t = span(ms[0])
        if t == [0, 1440]:
            return {"a": 1}
        return {"wd": t} if "평일" in v else {"w": t}
    txt = re.sub(r"^(정시|기타)\|?", "", v).replace("|", " ").strip()
    return {"x": txt} if txt else {}


def closed(v):
    v = (v or "").strip()
    mask, head = 0, v.split("기타", 1)[0]
    for k, b in DAYS.items():
        if k in head:
            mask |= 1 << b
    note = ""
    if "기타" in v:
        note = re.sub(r"\s+", " ", v.split("기타", 1)[1].replace("|", " ")).strip(" -")
    return mask, note[:120]


def facilities(r):
    sexes, acc, dia, safe = r.get("VALUE_04") or "", r.get("VALUE_05") or "", r.get("VALUE_06") or "", r.get("VALUE_07") or ""
    f = 0
    if "공용" in sexes:
        f |= 1        # unisex / shared toilet
    if acc.strip():
        f |= 2        # accessible toilet
    if "기저귀" in dia:
        f |= 4        # baby changing table
        if re.search(r"교환대\s*\(남\)", dia):
            f |= 8    # ... also in the men's room
    if "비상벨" in safe:
        f |= 16       # emergency bell
    if "CCTV" in safe:
        f |= 32       # CCTV at the entrance
    return f


def clean(s):
    return re.sub(r"\s+", " ", (s or "").strip())


def pack_hours(h):
    """Compact form for the browser: None, 1 (24 h), "b" (building's business hours),
    [a, b] every day, [a, b, 0] weekdays only, [a, b, c, d] weekdays / weekends, or the text as written."""
    if not h:
        return None
    if "a" in h:
        return 1
    if "biz" in h:
        return "b"
    if "w" in h:
        return h["w"]
    if "wd" in h and "we" in h:
        return h["wd"] + h["we"]
    if "wd" in h:
        return h["wd"] + [0]
    return h.get("x")


# row fields, in order: id, lat, lng, name (Korean), name (approx. English), address, district, private building (0/1),
# category, hours (see pack_hours), facility bits, closed-day bits (Mon..Sun, holiday), closed-day note, phone
FIELDS = ["i", "lat", "lng", "n", "e", "a", "g", "k", "c", "h", "f", "cd", "cn", "t"]


def pack(t):
    row = [t["i"], t["lat"], t["lng"], t["n"], t["e"], t["a"], t["g"], t["k"], t["c"], pack_hours(t["h"]), t["f"],
           t.get("cd", 0), t.get("cn", ""), t.get("t", "")]
    while row and row[-1] in ("", 0, None) and len(row) > 11:
        row.pop()
    return row


def norm(r):
    try:
        lat, lng = round(float(r["COORD_Y"]), 5), round(float(r["COORD_X"]), 5)
    except (KeyError, TypeError, ValueError):
        return None
    if not (37.3 < lat < 37.8 and 126.6 < lng < 127.3):
        return None
    name = clean(r.get("CONTS_NAME"))
    if not name:
        return None
    mask, note = closed(r.get("VALUE_03"))
    t = {"i": int(float(r.get("OBJECTID") or 0)), "lat": lat, "lng": lng, "n": name, "e": english_name(name),
         "a": clean(r.get("ADDR_NEW")) or clean(r.get("ADDR_OLD")), "g": clean(r.get("GU_NAME")) or (re.findall(r"서울특별시\s+(\S+구)", clean(r.get("ADDR_NEW")) + " " + clean(r.get("ADDR_OLD"))) or [""])[0],
         "k": 1 if "민간" in (r.get("VALUE_01") or "") else 0,
         "c": CAT.get(clean(r.get("VALUE_08")).strip("|"), ""), "h": hours(r.get("VALUE_02")),
         "f": facilities(r)}
    if mask:
        t["cd"] = mask
    if note:
        t["cn"] = note
    tel = clean(r.get("TEL_NO"))
    if re.fullmatch(r"[0-9\-]{7,14}", tel):
        t["t"] = tel
    return t


def holidays_next_year():
    try:
        import holidays
    except ImportError:
        return []
    today = dt.date.today()
    kr = holidays.KR(years=[today.year, today.year + 1])
    return sorted(d.isoformat() for d in kr if today <= d <= today + dt.timedelta(days=370))


def fetch(key):
    rows, start = [], 1
    while start <= 20000:
        url = f"http://openapi.seoul.go.kr:8088/{key}/json/{SERVICE}/{start}/{start + 999}/"
        req = urllib.request.Request(url, headers={"User-Agent": "korea-this-week/1.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            d = json.loads(resp.read().decode("utf-8")).get(SERVICE, {})
        got = d.get("row", [])
        rows += got
        total = int(d.get("list_total_count") or 0)
        if not got or start + 999 >= total:
            break
        start += 1000
    return rows


def main():
    if "--sample" in sys.argv:
        rows = json.loads((ROOT / "fixtures" / "toilet_sample.json").read_text("utf-8"))[SERVICE]["row"]
    else:
        key = os.environ.get("SEOUL_API_KEY")
        if not key:
            print("no SEOUL_API_KEY, skipping"); return
        rows = fetch(key)
    seen, out = set(), []
    for t in map(norm, rows):
        if not t:
            continue
        sig = (t["n"], t["lat"], t["lng"])
        if sig in seen:
            continue
        seen.add(sig)
        out.append(t)
    if len(out) < (5 if "--sample" in sys.argv else 1000):
        print(f"only {len(out)} toilets parsed; keeping the previous file"); return
    out.sort(key=lambda t: (t["g"], t["n"]))
    OUT.write_text(json.dumps({"updated": dt.date.today().isoformat(), "source": "Seoul Open Data Plaza OA-22586",
                               "fields": FIELDS, "holidays": holidays_next_year(), "toilets": [pack(t) for t in out]},
                              ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote {len(out)} toilets to {OUT.relative_to(ROOT.parent)}")


if __name__ == "__main__":
    main()
