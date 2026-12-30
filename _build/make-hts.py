#!/usr/bin/env python3
"""Fetch the current Harmonized Tariff Schedule of the United States from the USITC and write a compact
copy for the HTS code lookup page (assets/data/hts.json).

Source: U.S. International Trade Commission, https://hts.usitc.gov (REST API: /reststop/exportList and
/reststop/releaseList). The schedule is a U.S. Government work and is not covered by copyright in the
United States. Run by .github/workflows/hts-data.yml; uses only the Python standard library.

If anything looks wrong (download fails, too few lines, a well-known heading missing) the script stops
with an error and leaves the existing data file untouched, so the page keeps the last good edition.
When the USITC server itself is down (it answers 503 at times) that is only a warning: the workflow runs daily
with --if-older-days 3, so the next day tries again. .github/scripts/check-age.py raises the alarm if that goes on.
"""
import datetime, json, os, re, sys, time, urllib.request

BASE = "https://hts.usitc.gov/reststop/"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "data", "hts.json")
UA = {"User-Agent": "Mozilla/5.0 (compatible; tariff-schedule-refresh; GitHub Actions)", "Accept": "application/json"}


START, MAX_SECONDS = time.monotonic(), 20 * 60  # a normal run takes under a minute


class NotAnswering(RuntimeError):
    pass


def get(path, tries=4, timeout=180):
    last = "out of time for this run"
    for i in range(tries):
        if time.monotonic() - START > MAX_SECONDS:
            break
        try:
            with urllib.request.urlopen(urllib.request.Request(BASE + path, headers=UA), timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8-sig"))
        except Exception as e:  # network hiccup or a slow export: wait and try again
            last = e
            time.sleep(5 * (i + 1))
    raise NotAnswering(f"could not fetch {path}: {last}")


def rows_of(data):
    """The export is a list of tariff lines; accept a wrapper object too."""
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for v in data.values():
            if isinstance(v, list) and v and isinstance(v[0], dict):
                return v
    raise RuntimeError("unexpected export shape: " + str(type(data)))


TAG = re.compile(r"<[^>]{1,40}>")
clean = lambda s: re.sub(r"\s+", " ", TAG.sub("", str(s or ""))).strip()


def field(r, *names):
    for n in names:
        if n in r and r[n] not in (None, ""):
            return r[n]
    low = {k.lower().replace(" ", ""): v for k, v in r.items()}
    for n in names:
        v = low.get(n.lower().replace(" ", ""))
        if v not in (None, ""):
            return v
    return ""


def compact(r):
    hts = clean(field(r, "htsno", "HTS Number"))
    try:
        indent = int(field(r, "indent", "Indent") or 0)
    except ValueError:
        indent = 0
    units = field(r, "units", "Unit of Quantity")
    units = ", ".join(clean(u) for u in units) if isinstance(units, list) else clean(units)
    notes = []
    for f in field(r, "footnotes") or []:
        v = clean(f.get("value") if isinstance(f, dict) else f)
        if v and v not in notes:
            notes.append(v)
    row = [hts, indent, clean(field(r, "description", "Description")), clean(field(r, "general", "General Rate of Duty")),
           clean(field(r, "special", "Special Rate of Duty")), clean(field(r, "other", "Column 2 Rate of Duty")), units, " ".join(notes)]
    while len(row) > 3 and row[-1] == "":
        row.pop()
    return row


def fetch_all():
    try:  # one request for the whole schedule
        rows = rows_of(get("exportList?from=0101&to=9999&format=JSON&styles=false", tries=2, timeout=600))
        if len(rows) > 15000:
            return rows
        print("whole-schedule export returned only", len(rows), "lines; fetching chapter by chapter", file=sys.stderr)
    except Exception as e:
        print("whole-schedule export failed:", e, "- fetching chapter by chapter", file=sys.stderr)
    rows, seen = [], set()
    for c in range(1, 100):
        if c == 77:  # chapter 77 is reserved
            continue
        part = rows_of(get(f"exportList?from={c:02d}00&to={c:02d}99&format=JSON&styles=false"))
        for r in part:
            hts = clean(field(r, "htsno", "HTS Number"))
            if hts and not hts.startswith(f"{c:02d}"):
                continue  # a neighbouring chapter leaked into the range
            key = (hts, clean(field(r, "description", "Description")), str(field(r, "indent", "Indent")))
            if hts and key in seen:
                continue
            seen.add(key)
            rows.append(r)
        time.sleep(1)
    return rows


def checked_days_ago():
    try:
        with open(os.path.join(os.path.dirname(OUT), "hts-check.json"), encoding="utf-8") as f:
            return (datetime.date.today() - datetime.date.fromisoformat(json.load(f)["checked"])).days
    except Exception:
        return 999


def main():
    if "--if-older-days" in sys.argv:
        n = checked_days_ago()
        if n < int(sys.argv[sys.argv.index("--if-older-days") + 1]):
            print("last compared with the official site", n, "days ago; nothing to do today")
            return
    rel = {}
    try:
        cur = [x for x in get("releaseList") if x.get("status") == "current"]
        if cur:
            m = re.match(r"(\d\d)/(\d\d)/(\d{4})", cur[0].get("releaseStartDate") or "")
            rel = {"name": cur[0].get("name", ""), "title": clean(cur[0].get("description")), "start": f"{m.group(3)}-{m.group(1)}-{m.group(2)}" if m else ""}
    except NotAnswering as e:
        print("::warning::the USITC server did not answer; keeping the last good copy.", e)
        return
    except Exception as e:
        print("release list not available:", e, file=sys.stderr)
    try:
        raw = fetch_all()
    except NotAnswering as e:
        print("::warning::the USITC server did not answer; keeping the last good copy.", e)
        return
    rows = [compact(r) for r in raw]
    rows = [r for r in rows if r[0] or r[2]]
    main_rows = [r for r in rows if not r[0].startswith(("98", "99"))]
    ch99 = {r[0]: [r[2], r[3] if len(r) > 3 else ""] for r in rows if r[0].startswith("99") and len(r[0]) >= 10}
    # keep only the chapter 99 provisions that a tariff line's footnote points to
    refs = set(re.findall(r"99\d\d\.\d\d\.\d\d", " ".join(r[7] for r in main_rows if len(r) > 7)))
    extra = {k: v for k, v in ch99.items() if k in refs}
    chapters = {r[0][:2] for r in main_rows if r[0]}
    rated = sum(1 for r in main_rows if len(r) > 3 and r[3])
    if len(main_rows) < 15000 or len(chapters) < 90 or rated < 8000 or not any(r[0] == "8712.00.15" for r in main_rows):
        raise SystemExit(f"refusing to write: {len(main_rows)} lines, {len(chapters)} chapters, {rated} lines with a rate")
    if not rel.get("title"):
        raise SystemExit("refusing to write: the current edition name is not known")
    out = {"release": rel, "fetched": datetime.date.today().isoformat(), "source": "U.S. International Trade Commission, hts.usitc.gov",
           "n": len(main_rows), "rows": main_rows, "ch99": extra}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    # A small file that changes on every successful run, so the page can say when the copy was last compared
    # with the official site without the large data file being rewritten each time.
    with open(os.path.join(os.path.dirname(OUT), "hts-check.json"), "w", encoding="utf-8") as f:
        json.dump({"checked": datetime.date.today().isoformat(), "release": rel.get("title")}, f)
    try:
        old = json.load(open(OUT, encoding="utf-8"))
        if old.get("rows") == main_rows and old.get("ch99") == extra and old.get("release") == rel:
            print("no change:", rel.get("title"), len(main_rows), "lines")
            return
    except Exception:
        pass
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("wrote", OUT, rel.get("title"), len(main_rows), "lines,", len(extra), "chapter 99 references,", os.path.getsize(OUT) // 1024, "KB")


if __name__ == "__main__":
    main()
