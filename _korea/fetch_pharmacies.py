#!/usr/bin/env python3
"""Pharmacies in Seoul with weekly opening hours (National Medical Center pharmacy API,
data.go.kr 15000576, license: no restrictions) + Korean public holidays for the next year.
Writes site/data/pharmacies.json. Key: DATA_GO_KR_KEY (or TOUR_API_KEY). Usage: [--sample]"""
import datetime as dt
import json
import os
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "pharmacies.json"
URL = "https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire"


def page(key, n, rows=1000):
    q = urllib.parse.urlencode({"serviceKey": key, "Q0": "서울특별시", "pageNo": n, "numOfRows": rows})
    with urllib.request.urlopen(urllib.request.Request(f"{URL}?{q}", headers={"User-Agent": "korea-this-week/1.0"}), timeout=60) as r:
        return ET.fromstring(r.read())


def norm(it):
    g = lambda k: (it.findtext(k) or "").strip()
    try:
        lat, lng = round(float(g("wgs84Lat")), 5), round(float(g("wgs84Lon")), 5)
    except ValueError:
        return None
    hours = []
    for d in range(1, 9):  # 1=Mon ... 7=Sun, 8=public holiday
        s, c = g(f"dutyTime{d}s"), g(f"dutyTime{d}c")
        hours.append([s, c] if s and c else None)
    return {"n": g("dutyName"), "a": g("dutyAddr"), "t": g("dutyTel1"), "lat": lat, "lng": lng, "h": hours}


def holidays_next_year():
    try:
        import holidays
    except ImportError:
        return []
    today = dt.date.today()
    kr = holidays.KR(years=[today.year, today.year + 1])
    return sorted(d.isoformat() for d in kr if today <= d <= today + dt.timedelta(days=370))


def main():
    if "--sample" in sys.argv:
        roots = [ET.parse(ROOT / "fixtures" / "pharmacy_sample.xml").getroot()]
    else:
        key = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY")
        if not key:
            print("no data.go.kr key, skipping"); return
        roots, n = [], 1
        while n <= 15:
            r = page(key, n)
            roots.append(r)
            total = int(r.findtext(".//totalCount") or 0)
            if n * 1000 >= total:
                break
            n += 1
    ph = [p for r in roots for p in map(norm, r.iter("item")) if p]
    if not ph:
        print("no pharmacies parsed; keeping the previous file"); return
    OUT.write_text(json.dumps({"updated": dt.date.today().isoformat(), "holidays": holidays_next_year(),
                               "pharmacies": ph}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote {len(ph)} pharmacies")


if __name__ == "__main__":
    main()
