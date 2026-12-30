#!/usr/bin/env python3
"""Fail the run (GitHub then sends the alert mail) only when data on the site has become too old.
A single failed refresh is not worth a mail, because the next run usually catches up.
Usage: check-age.py FILE:DAYS [FILE:DAYS...]   (reads "updated" or "checked", which start with YYYY-MM-DD, Korean time)"""
import datetime as dt
import json
import re
import sys

now = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).replace(tzinfo=None)
old = 0
for arg in sys.argv[1:]:
    path, limit = arg.rsplit(":", 1)
    try:
        d = json.load(open(path, encoding="utf-8"))
        day, h, m = re.match(r"(\d{4}-\d\d-\d\d)(?: (\d\d):(\d\d))?", d.get("updated") or d["checked"]).groups()
        age = (now - dt.datetime.fromisoformat(day) - dt.timedelta(hours=int(h or 0), minutes=int(m or 0))).total_seconds() / 86400
    except Exception as e:
        print(f"::error::{path}: could not read its date ({e})")
        old += 1
        continue
    late = age > float(limit)
    old += late
    print(f"{'::error::' if late else ''}{path}: {age:.1f} days old (limit {limit})")
sys.exit(1 if old else 0)
