#!/usr/bin/env python3
"""Korean port arrivals and departures (Ministry of Oceans and Fisheries, vessel entry/departure reports filed in
Port-MIS, data.go.kr 15006353, free, no usage restriction). Writes korea/data/portcalls/*.json.
Key: DATA_GO_KR_KEY (falls back to TOUR_API_KEY); the API needs its own 활용신청 on data.go.kr.
Usage: python fetch_portcalls.py probe   -> tries the port codes and writes one raw sample to debug.json"""
import datetime as dt
import json
import os
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import datago

OUT = Path(__file__).resolve().parent.parent / "korea" / "data" / "portcalls"
KST = dt.timezone(dt.timedelta(hours=9))
NOW = dt.datetime.now(KST)
KEY = os.environ.get("DATA_GO_KR_KEY") or os.environ.get("TOUR_API_KEY") or ""
URL = "https://apis.data.go.kr/1192000/VsslEtrynd5/Info5"


def clean(s):
    return str(s).replace(KEY, "***") if KEY else str(s)


def raw(code, a, b, page=1, rows=50, gb="I"):
    return datago.fetch(URL, {"serviceKey": KEY, "prtAgCd": code, "sde": a, "ede": b, "deGb": gb,
                              "pageNo": page, "numOfRows": rows}, "navaltool-portcalls/1.0").decode("utf-8", "replace")


def probe():
    d = {"updated": NOW.strftime("%Y-%m-%d %H:%M KST"), "codes": {}, "sample": None}
    day = (NOW - dt.timedelta(days=1)).strftime("%Y%m%d")
    codes = ["020"] + [f"{i:03d}" for i in range(30, 1000, 10)] + ["021", "022", "031", "032", "035", "621", "622"]
    for c in codes:
        try:
            t = raw(c, day, day, rows=3)
        except Exception as e:
            d["codes"][c] = "ERR " + clean(e)[:200]
            if c == "020":
                break
            continue
        if d["sample"] is None:
            d["sample"] = clean(t)[:6000]
        try:
            r = ET.fromstring(t)
        except ET.ParseError:
            d["codes"][c] = "not XML: " + clean(t)[:200]
            if c == "020":
                break
            continue
        n, name = r.findtext(".//totalCount"), r.findtext(".//prtAgNm")
        if c == "020" and n is None:
            d["codes"][c] = "no totalCount"
            break
        if n not in (None, "0"):
            d["codes"][c] = f"{name} {n}"
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "debug.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    probe()
    datago.report()
