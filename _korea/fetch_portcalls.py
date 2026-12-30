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
    from concurrent.futures import ThreadPoolExecutor
    import time
    d = {"updated": NOW.strftime("%Y-%m-%d %H:%M KST"), "codes": {}, "samples": {}}
    day = (NOW - dt.timedelta(days=1)).strftime("%Y%m%d")

    def one(c, gb="I", rows=3):
        t0 = time.monotonic()
        try:
            t = clean(raw(c, day, day, rows=rows, gb=gb))
        except Exception as e:
            return c, "ERR " + clean(e)[:200], "", round(time.monotonic() - t0, 1)
        try:
            r = ET.fromstring(t)
            return c, f"{r.findtext('.//prtAgNm')} {r.findtext('.//totalCount')}", t, round(time.monotonic() - t0, 1)
        except ET.ParseError:
            return c, "not XML " + t[:200], t, round(time.monotonic() - t0, 1)

    c, n, t, s = one("020")
    d["codes"][c] = f"{n} ({s}s)"
    d["samples"]["020 I"] = t[:5000]
    if not n.startswith(("ERR", "not XML")):
        d["samples"]["020 O"] = one("020", "O")[2][:5000]
        codes = [f"{i:03d}" for i in range(30, 1000, 10)] + ["021", "022", "031", "032", "035", "621", "622"]
        with ThreadPoolExecutor(6) as ex:
            for c, n, t, s in ex.map(one, codes):
                if n != "None 0":
                    d["codes"][c] = f"{n} ({s}s)"
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "debug.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    probe()
    datago.report()
