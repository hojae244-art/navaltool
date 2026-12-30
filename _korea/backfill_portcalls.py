#!/usr/bin/env python3
"""One-off: past port calls for the congestion baseline. backfill_portcalls.py START END OUT (YYYYMMDD, by day filed)."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor

import datago
import fetch_portcalls as fp

a, b, out = sys.argv[1:4]


def one(job):
    for i in range(3):
        try:
            return page(job)
        except (fp.ET.ParseError, RuntimeError, OSError, ValueError) as e:
            err = fp.clean(e)
            if isinstance(e, datago.Unreachable):
                sys.exit("unreachable: " + err)
    sys.exit(f"{job} failed: {err[:200]}")


def page(job):
    code, gb, n = job
    return job, fp.page(code, gb, a, b, n)


rows = {}
with ThreadPoolExecutor(4) as ex:
    first = list(ex.map(one, [(c, g, 1) for c in fp.CODES for g in "IO"]))
    more = [(c, g, n) for (c, g, _), (t, _i) in first for n in range(2, -(-t // 50) + 1)]
    for _, (_, items) in first + list(ex.map(one, more)):
        for it in items:
            x = fp.read(it)
            if not x["oc"] or x["g"] < 300:
                continue
            g = lambda e, k: (e.findtext(k) or "").strip()
            x["ev"] = [[g(d, "reqstSeNm"), g(d, "etryndNm"), fp.stamp(g(d, "etryptDt") or g(d, "tkoffDt")), g(d, "laidupFcltyNm")] for d in it.findall(".//detail")]
            rows[x["id"]] = x
json.dump(list(rows.values()), open(out, "w"), ensure_ascii=False, separators=(",", ":"))
print(a, b, len(rows))
