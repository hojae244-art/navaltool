#!/usr/bin/env python3
"""Pharmacies in Seoul with weekly opening hours (National Medical Center pharmacy API,
data.go.kr 15000576, license: no restrictions) + Korean public holidays for the next year.
Writes site/data/pharmacies.json. Key: DATA_GO_KR_KEY (or TOUR_API_KEY).
Usage: [--sample] | --due (is the file a week old? sets the step output "due"). When data.go.kr does not answer,
the previous file stays and the next run of the workflow tries again."""
import datetime as dt
import json
import os
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import datago

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "pharmacies.json"
URL = "https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire"


def page(key, n, rows=1000):
    return ET.fromstring(datago.fetch(URL, {"serviceKey": key, "Q0": "서울특별시", "pageNo": n, "numOfRows": rows},
                                      "korea-this-week/1.0", timeout=60))


def previous():
    try:
        return json.loads(OUT.read_text("utf-8"))
    except Exception:
        return {}


def due(days=7):
    try:
        return (dt.date.today() - dt.date.fromisoformat(previous()["updated"])).days >= days
    except Exception:
        return True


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
    if "--due" in sys.argv:
        line = f"due={'true' if due() else 'false'}"
        print(line)
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a") as f:
                f.write(line + "\n")
        return
    if "--sample" in sys.argv:
        roots = [ET.parse(ROOT / "fixtures" / "pharmacy_sample.xml").getroot()]
    else:
        key = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY")
        if not key:
            print("no data.go.kr key, skipping"); return
        roots, n = [], 1
        while n <= 15:
            try:
                r = page(key, n)
            except Exception as err:  # not answering, or an error page instead of data
                print("pharmacies failed; keeping the previous file:", err)
                datago.report()
                return
            roots.append(r)
            total = int(r.findtext(".//totalCount") or 0)
            if n * 1000 >= total:
                break
            n += 1
    ph = [p for r in roots for p in map(norm, r.iter("item")) if p]
    old = previous()
    if len(ph) < 0.8 * len(old.get("pharmacies", [])) and "--sample" not in sys.argv or not ph:
        print(f"::warning::only {len(ph)} pharmacies received; keeping the previous file"); return
    OUT.write_text(json.dumps({"updated": dt.date.today().isoformat(), "holidays": holidays_next_year() or old.get("holidays", []),
                               "pharmacies": ph}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote {len(ph)} pharmacies")


if __name__ == "__main__":
    main()
