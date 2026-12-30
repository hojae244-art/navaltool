#!/usr/bin/env python3
"""Today in Seoul: weather (KMA short-term forecast, KOGL Type 1) and fine dust
(AirKorea real-time, KOGL Type 3: shown as published, with attribution).
Writes site/data/today.json. Key: DATA_GO_KR_KEY (falls back to TOUR_API_KEY; same data.go.kr account,
each API needs its own 활용신청). Usage: python fetch_today.py [--sample]
When data.go.kr does not answer, today's earlier weather and a fine dust reading under 12 hours old are kept."""
import datetime as dt
import json
import os
import sys
from pathlib import Path

import datago

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "today.json"
KST = dt.timezone(dt.timedelta(hours=9))
NX, NY = 60, 127          # KMA grid cell for central Seoul
STATION = "중구"          # AirKorea station in central Seoul


def get(url, params):
    return json.loads(datago.fetch(url, params, "korea-this-week/1.0").decode("utf-8"))


def weather(key, now):
    base = now if now.hour >= 3 else now - dt.timedelta(days=1)
    d = get("https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst",
            {"serviceKey": key, "dataType": "JSON", "numOfRows": 1000, "pageNo": 1,
             "base_date": base.strftime("%Y%m%d"), "base_time": "0200", "nx": NX, "ny": NY})
    return d["response"]["body"]["items"]["item"]


def air(key):
    d = get("https://apis.data.go.kr/B552584/ArpltnInforInqireSvc/getMsrstnAcctoRltmMesureDnsty",
            {"serviceKey": key, "returnType": "json", "numOfRows": 1, "pageNo": 1,
             "stationName": STATION, "dataTerm": "DAILY", "ver": "1.3"})
    items = d["response"]["body"]["items"]
    return items[0] if items else {}


def summarize_weather(items, day):
    f = [i for i in items if i.get("fcstDate") == day]
    val = lambda cat: [i["fcstValue"] for i in f if i["category"] == cat]
    num = lambda v: float(v) if v not in (None, "") else None
    tmn, tmx = val("TMN"), val("TMX")
    temps = [num(v) for v in val("TMP")]
    temps = [t for t in temps if t is not None]
    lo = num(tmn[0]) if tmn else (min(temps) if temps else None)
    hi = num(tmx[0]) if tmx else (max(temps) if temps else None)
    pops = [int(v) for v in val("POP") if str(v).isdigit()]
    pty = [i for i in f if i["category"] == "PTY" and i["fcstValue"] not in ("0", 0)]
    kind = {"1": "rain", "2": "rain or snow", "3": "snow", "4": "showers"}
    return {"low": lo, "high": hi, "rain_chance": max(pops) if pops else None,
            "precip": kind.get(str(pty[0]["fcstValue"]), "") if pty else "",
            "precip_from": pty[0]["fcstTime"][:2] + ":00" if pty else ""}


def advice(w, a):
    tips = []
    hi = w.get("high")
    if hi is not None:
        if hi <= 0: tips.append("Below freezing: heavy coat, hat and gloves.")
        elif hi <= 8: tips.append("Cold: warm coat and layers.")
        elif hi <= 16: tips.append("Cool: light jacket or sweater.")
        elif hi <= 25: tips.append("Mild: long sleeves are enough.")
        else: tips.append("Hot: light clothes and water.")
    if w.get("precip"): tips.append(f"Expect {w['precip']} from about {w['precip_from']}. Bring an umbrella.")
    elif (w.get("rain_chance") or 0) >= 60: tips.append("Good chance of rain. Bring an umbrella.")
    g = str(a.get("pm25Grade1h") or a.get("pm25Grade") or "")
    if g in ("3", "4"): tips.append("Fine dust is high: wear a KF94 mask outside, sold at convenience stores.")
    return tips


def recent(a, now, hours=12):
    try:
        day, hm = a["time"].split()  # AirKorea writes midnight as 24:00
        t = dt.datetime.fromisoformat(day) + dt.timedelta(hours=int(hm[:2]), minutes=int(hm[3:5]))
        return now.replace(tzinfo=None) - t <= dt.timedelta(hours=hours)
    except Exception:  # no earlier reading
        return False


def main():
    now = dt.datetime.now(KST)
    if "--sample" in sys.argv:
        s = json.loads((ROOT / "fixtures" / "today_sample.json").read_text("utf-8"))
        items, a, day = s["weather"], s["air"], s["day"]
    else:
        key = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY")
        if not key:
            print("no data.go.kr key, skipping")
            return
        day = now.strftime("%Y%m%d")
        try:
            items = weather(key, now)
        except Exception as err:
            print("weather failed:", err); items = []
        a = {}
        try:
            a = air(key)
        except Exception as err:
            print("air failed:", err)
        datago.report()
        if not items and not a:
            print("nothing fetched; keeping the previous file")
            return
    try:
        old = json.loads(OUT.read_text("utf-8"))
    except Exception:
        old = {}
    w = summarize_weather(items, day) if items else {}
    if not w and old.get("day") == day:
        w = old.get("weather") or {}
    GR = {"1": "Good", "2": "Moderate", "3": "Bad", "4": "Very bad"}
    airout = {"station": "Jung-gu (central Seoul)", "time": a.get("dataTime", ""),
              "pm25": a.get("pm25Value", ""), "pm10": a.get("pm10Value", ""),
              "pm25_grade": GR.get(str(a.get("pm25Grade1h") or a.get("pm25Grade") or ""), ""),
              "pm10_grade": GR.get(str(a.get("pm10Grade1h") or a.get("pm10Grade") or ""), "")} if a else {}
    if not airout and recent(old.get("air") or {}, now):
        airout = {**old["air"], "stale": True}
    OUT.write_text(json.dumps({"updated": now.strftime("%Y-%m-%d %H:%M KST"), "day": day, "weather": w,
                               "air": airout, "tips": advice(w, a)}, ensure_ascii=False, indent=1), "utf-8")
    print("wrote today.json", w, airout.get("pm25_grade"))


if __name__ == "__main__":
    main()
