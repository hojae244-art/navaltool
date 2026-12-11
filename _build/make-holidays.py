"""Generates the national public holiday data used by /port-holidays/ and the laytime calculator.
Needs the python-holidays library (pip install holidays) and node (for country names via Intl).
Run from repo root when years or the library change:  python3 _build/make-holidays.py
Output (committed, so the site build does not need the library):
  assets/holidays/<cc>.json   one file per country: weekend + holidays per year
  assets/holidays/all.json    compact file for the "coming up worldwide" list
  _build/holidays-meta.json   country names (en/ko), slugs and counts for build.py
"""
import json, pathlib, re, subprocess, unicodedata, holidays

ROOT = pathlib.Path(__file__).resolve().parent.parent
YEARS = [2026, 2027, 2028]
OUT = ROOT / "assets" / "holidays"
OUT.mkdir(parents=True, exist_ok=True)

SKIP = {"UK", "AQ", "TF", "GS", "UM", "BV", "HM"}  # UK = alias of GB; uninhabited territories
codes = sorted(k for k in holidays.list_supported_countries() if len(k) == 2 and k not in SKIP)
RENAME = {"HK": ("Hong Kong", "홍콩"), "MO": ("Macau", "마카오"), "MM": ("Myanmar", None), "CG": ("Republic of the Congo", "콩고 공화국"),
          "CD": ("DR Congo", "콩고민주공화국"), "PS": ("Palestine", "팔레스타인")}
names = json.loads(subprocess.check_output(["node", "-e", """
const c=JSON.parse(process.argv[1]),en=new Intl.DisplayNames(['en'],{type:'region'}),ko=new Intl.DisplayNames(['ko'],{type:'region'});
console.log(JSON.stringify(Object.fromEntries(c.map(k=>[k,[en.of(k),ko.of(k)]]))));""", json.dumps(codes)]))

for k, (e, o) in RENAME.items():
    if k in names: names[k] = [e, o or names[k][1]]

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = s.replace("&", "and").replace("St.", "Saint").replace("’", "").replace("'", "")
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

meta, allc = {}, {}
for cc in codes:
    probe = holidays.country_holidays(cc)
    langs = probe.supported_languages or ()
    lang = "en_US" if "en_US" in langs else None
    years = {}
    for y in YEARS:
        h = holidays.country_holidays(cc, years=y, language=lang) if lang else holidays.country_holidays(cc, years=y)
        rows = []
        for d, n in sorted(h.items()):
            for part in n.split("; "):  # two holidays on one day come joined by "; "
                rows.append([d.isoformat(), part])
        if "ko" in langs:  # Korean names for the Korean page
            hk = holidays.country_holidays(cc, years=y, language="ko")
            kmap = {d.isoformat(): n for d, n in hk.items()}
            rows = [r + [kmap.get(r[0], "")] for r in rows]
        years[str(y)] = rows
    if len(years["2026"]) < 3:
        continue  # uninhabited or no national list
    wk = sorted((d + 1) % 7 for d in probe.weekend)  # python Mon=0 -> JS Sun=0
    en, ko = names[cc]
    data = {"cc": cc, "name": en, "weekend": wk, "years": years}
    (OUT / f"{cc.lower()}.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    meta[cc] = {"en": en, "ko": ko, "slug": slug(en), "weekend": wk, "n": {y: len(v) for y, v in years.items()}}
    allc[cc] = [r[0][2:].replace("-", "") + "|" + r[1] for y in YEARS for r in years[str(y)]]

(OUT / "all.json").write_text(json.dumps(allc, ensure_ascii=False, separators=(",", ":")))
(ROOT / "_build" / "holidays-meta.json").write_text(json.dumps(
    {"years": YEARS, "lib": holidays.__version__, "countries": meta}, ensure_ascii=False, indent=0))
slugs = [m["slug"] for m in meta.values()]
assert len(slugs) == len(set(slugs)), "duplicate slug"
print(len(meta), "countries,", sum(len(v) for v in allc.values()), "holidays")
