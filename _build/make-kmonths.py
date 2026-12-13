#!/usr/bin/env python3
"""Korea month-by-month guides: korea/<month>.html (12 pages) and korea/months.html (hub).
Connects typical weather (korea/kclimate.js), seasons, public holidays (assets/holidays/kr.json), a hand-checked
list of yearly festivals and other visitors' holidays, sunrise/sunset, live events (korea/data/events.json, loaded in
the page) and the trip planner. Run: python3 _build/make-kmonths.py  (the head and Klook block are copied from
korea/trip-planner.html, so restyle that page first if the look changes)."""
import json, math, re, subprocess, datetime as dt
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
K = ROOT / "korea"
TODAY = dt.date.today()
MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
MS = [m[:3] for m in MN]

clim = json.loads(subprocess.check_output(["node", "-e", "const f=require('fs').readFileSync(process.argv[1],'utf8');const w={};new Function('window',f+';window.C={KCLIMATE,KSEASONS}')(w);console.log(JSON.stringify(w.C))", str(K / "kclimate.js")]))
KC, KS = clim["KCLIMATE"], clim["KSEASONS"]
HOL = json.loads((ROOT / "assets/holidays/kr.json").read_text())["years"]
CITY = {"seoul": "Seoul", "busan": "Busan", "jeju": "Jeju"}


def year_of(m):
    """The next time this month comes round (this month counts)."""
    return TODAY.year if m >= TODAY.month else TODAY.year + 1


def sun(m, lat=37.5665, lon=126.978, tz=9):
    """Sunrise and sunset (NOAA approximation) on the 15th of month m, local time."""
    d = dt.date(2027, m, 15); n = d.timetuple().tm_yday
    g = 2 * math.pi / 365 * (n - 1)
    eq = 229.18 * (0.000075 + 0.001868 * math.cos(g) - 0.032077 * math.sin(g) - 0.014615 * math.cos(2 * g) - 0.040849 * math.sin(2 * g))
    de = 0.006918 - 0.399912 * math.cos(g) + 0.070257 * math.sin(g) - 0.006758 * math.cos(2 * g) + 0.000907 * math.sin(2 * g) - 0.002697 * math.cos(3 * g) + 0.00148 * math.sin(3 * g)
    la = math.radians(lat)
    ha = math.degrees(math.acos(math.cos(math.radians(90.833)) / (math.cos(la) * math.cos(de)) - math.tan(la) * math.tan(de)))
    f = lambda x: f"{int(x // 60) % 24:02d}:{int(round(x % 60)) % 60:02d}"
    rise = 720 - 4 * (lon + ha) - eq + tz * 60; sett = 720 - 4 * (lon - ha) - eq + tz * 60
    return f(rise), f(sett), (sett - rise) / 60


# Hand-written guide. Festivals: usual month only; dates move every year, so pages say to check the official site.
# crowd: 1 quiet .. 5 very busy, a rough guide from Korean holidays, school breaks and visitors' holidays.
G = {
    1: dict(lead="Korea's coldest month: dry, clear and icy, with ski slopes open, ice-fishing festivals and quiet sights outside the New Year days.",
            good=["Skiing and snowboarding in Gangwon (Pyeongchang, Jeongseon)", "Ice-fishing and snow festivals", "Fewer visitors and clear skies for city views"],
            watch=["Seoul nights around −6°C, and the wind makes it feel colder", "Korean school winter break: ski resorts are busy at weekends", "In some years Seollal (Korean New Year) falls in late January, as on 26 January 2028"],
            fest=[("Hwacheon Sancheoneo Ice Festival", "Hwacheon, Gangwon", "Ice fishing for mountain trout on a frozen river, usually most of January."),
                  ("Pyeongchang Trout Festival", "Jinbu, Pyeongchang", "Ice fishing, sledding and snow play, late December to early February."),
                  ("Taebaeksan Snow Festival", "Taebaek, Gangwon", "Snow sculptures and a snowy mountain hike, usually late January to early February."),
                  ("Seoul Lantern Festival", "Cheonggyecheon, Seoul", "Lanterns along the stream from mid-December; in 2025-26 it ran until 18 January.")],
            tags=["snow", "quiet", "festival"], crowd=2),
    2: dict(lead="Still winter, but the days get longer. In 2027 Seollal, the Korean New Year, falls on 6 to 9 February, when families travel home and many shops close.",
            good=["The last weeks of the ski season", "Seollal traditions: folk games, hanbok and holiday events at palaces and folk villages", "Camellias and the first plum blossom in Jeju late in the month"],
            watch=["Seollal week: KTX trains and buses sell out, and many restaurants and markets close for one to three days", "Still cold in Seoul (−3 to 5°C)"],
            fest=[("Seollal holiday events", "Gyeongbokgung, Namsangol Hanok Village, National Folk Museum", "Folk games, rice-cake soup and performances over the holiday."),
                  ("Jeongwol Daeboreum", "Nationwide (21 February 2027)", "The first full moon of the lunar year: moon-viewing, bonfires and cracking nuts (bureom) for good luck."),
                  ("Pyeongchang Trout Festival", "Jinbu, Pyeongchang", "Ice fishing usually continues into early February.")],
            tags=["snow", "festival"], crowd=3),
    3: dict(lead="Spring arrives from the south: plum and early cherry blossoms in Busan, Jeju and the south coast, mild days, cold nights and the first yellow dust.",
            good=["Plum and yellow cornelian cherry (sansuyu) blossoms in the south", "Cherry blossoms in Jinhae, Busan and Jeju at the end of the month", "Seoul is still quiet before its blossom crowds"],
            watch=["Yellow dust and fine dust days: check the air and carry a KF94 mask", "Big swing between day and night (2 to 11°C in Seoul)", "1 March, Independence Movement Day, is a public holiday"],
            fest=[("Gwangyang Maehwa (Plum) Festival", "Gwangyang, South Jeolla", "Hillsides of white plum blossom by the Seomjin River, usually mid-March."),
                  ("Gurye Sansuyu Festival", "Gurye, South Jeolla", "Villages covered in yellow cornelian cherry blossom, usually mid-March."),
                  ("Jinhae Gunhangje Festival", "Changwon (Jinhae)", "Korea's biggest cherry blossom festival, late March to early April."),
                  ("Jeju Fire Festival", "Saebyeol Oreum, Jeju", "A spring fire festival on a volcanic hill in March; the programme depends on the wind.")],
            tags=["blossom", "mild", "quiet"], crowd=2),
    4: dict(lead="Cherry blossom month: Seoul turns pink in the first half, days are mild and mostly dry, and it is one of the busiest and prettiest times to visit.",
            good=["Cherry blossoms in Seoul and Gyeongju in early April", "Yellow canola fields in Jeju", "Comfortable 8 to 18°C for walking all day"],
            watch=["Blossom spots, hotels and trains fill up: book early", "Fine dust days are common", "Japan's Golden Week starts on 29 April and brings many visitors"],
            fest=[("Yeouido Spring Flower Festival", "Yeouido, Seoul", "Over a thousand cherry trees along Yunjungno, usually early April."),
                  ("Seokchon Lake Cherry Blossom Festival", "Jamsil, Seoul", "Blossoms around the lake by Lotte World Tower, usually early April."),
                  ("Jeju Canola Flower Festival", "Seogwipo, Jeju", "Yellow canola fields with cherry blossom roads, usually April."),
                  ("Gyeongju cherry blossoms", "Bomun Lake and Daereungwon, Gyeongju", "Blossoms around the old royal tombs, usually early April.")],
            tags=["blossom", "mild", "festival"], crowd=5),
    5: dict(lead="Warm, green and sunny, with lanterns for Buddha's Birthday and little rain. Many people think it is the best month to visit.",
            good=["The Lotus Lantern Festival parade in central Seoul", "Pleasant 14 to 24°C with little rain", "Green tea fields and bamboo forests in the south"],
            watch=["A cluster of holidays: Labor Day (1), Children's Day (5) and Buddha's Birthday (13 May 2027) fill family spots and highways", "Japan's Golden Week runs to 5 May", "Some fine dust early in the month"],
            fest=[("Lotus Lantern Festival (Yeondeunghoe)", "Jongno and Jogyesa, Seoul", "A night parade of lanterns the weekend before Buddha's Birthday, listed by UNESCO."),
                  ("Jeonju International Film Festival", "Jeonju", "Independent film festival around the hanok village, late April to early May."),
                  ("Boseong Green Tea Festival", "Boseong, South Jeolla", "Terraced green tea fields at their freshest, usually May."),
                  ("Seoul Rose Festival", "Jungnang Stream, Seoul", "Kilometres of roses along the stream, usually mid to late May.")],
            tags=["mild", "festival"], crowd=4),
    6: dict(lead="Early summer: long days and warm weather before the monsoon, which usually reaches the south in the last week or so of the month.",
            good=["The longest days of the year: sunset after 19:50 in Seoul", "Haeundae and Songjeong beaches in Busan open in June", "Hiking and islands before the rain starts"],
            watch=["The monsoon (jangma) usually starts around 20 to 25 June", "Warm and humid: 19 to 28°C in Seoul", "6 June, Memorial Day, is a public holiday"],
            fest=[("Gangneung Danoje Festival", "Gangneung, Gangwon", "A UNESCO-listed spring rite with shamanic rituals, wrestling and swings, around the 5th day of the 5th lunar month (often June)."),
                  ("Busan beach opening", "Haeundae and Songjeong, Busan", "Lifeguards and beach facilities start in June; the full season is July and August.")],
            tags=["beach"], crowd=3),
    7: dict(lead="Monsoon, then heat: the rainy season usually ends in late July and the hottest, most humid weeks begin. Beach season and the Boryeong Mud Festival.",
            good=["Beach season in Busan and Jeju", "The Boryeong Mud Festival on the west coast", "Rainy days suit Seoul's museums, cafés and shopping"],
            watch=["Heavy rain in early July: Seoul gets about 410 mm this month", "Heat and humidity above 30°C from late July", "Korean summer holidays start in late July: beaches and flights get busy"],
            fest=[("Boryeong Mud Festival", "Daecheon Beach, Boryeong", "Mud slides, mud wrestling and beach parties, usually mid to late July."),
                  ("Haeundae and Gwangalli beaches", "Busan", "Full beach season with night events from July.")],
            tags=["beach", "festival"], crowd=3),
    8: dict(lead="Peak summer: hot, humid and the busiest beach weeks, with typhoons possible from mid-month.",
            good=["Beaches, night markets and river parks after dark", "Mountain valleys and water parks to cool down", "Late sunsets for evening walks by the Han River"],
            watch=["Heat waves above 33°C", "Typhoons can cancel Jeju flights and ferries at short notice", "Korean summer holiday peak in early August; 15 August is Liberation Day"],
            fest=[("Busan Sea Festival", "Haeundae and other Busan beaches", "Concerts and beach events, usually early to mid August."),
                  ("Incheon Pentaport Rock Festival", "Songdo, Incheon", "Korea's best-known rock festival, usually early August.")],
            tags=["beach", "festival"], crowd=4),
    9: dict(lead="The heat eases, skies clear and Chuseok (14 to 16 September 2027) brings Korea's biggest family holiday. Early typhoons are still possible.",
            good=["Comfortable 18 to 26°C later in the month", "Chuseok: traditional games and hanbok at palaces and folk villages, which often waive entry fees", "The start of festival season"],
            watch=["Chuseok week: trains sell out, many shops and restaurants close, roads jam", "Typhoon risk through September in Busan and Jeju"],
            fest=[("Chuseok holiday events", "Palaces, Namsangol Hanok Village, Korean Folk Village", "Folk games, songpyeon rice cakes and performances over the holiday."),
                  ("Andong Mask Dance Festival", "Andong, North Gyeongsang", "Mask dances from Korea and abroad near Hahoe Village, late September to early October."),
                  ("Seoul International Fireworks Festival", "Yeouido Hangang Park, Seoul", "A huge free fireworks show on a Saturday in late September or early October.")],
            tags=["mild", "festival"], crowd=3),
    10: dict(lead="Many people's favourite month: crisp, dry, sunny days, festivals almost every weekend and the first autumn colours late in the month.",
             good=["Dry, sunny weather around 11 to 20°C", "Festivals almost every weekend", "Autumn leaves in the mountains (Seoraksan in mid-October), reaching Seoul late in the month"],
             watch=["China's National Day holiday (1 to 7 October): Myeongdong, Jeju and duty-free shops are very busy", "National Foundation Day (3) and Hangul Day (9) are holidays, with Mondays off in 2027", "Hotels near big festivals fill early"],
             fest=[("Busan International Film Festival", "Centum City and Haeundae, Busan", "Asia's leading film festival, usually early to mid October."),
                   ("Jinju Namgang Yudeung Festival", "Jinju, South Gyeongsang", "Thousands of lanterns floating on the Namgang River, October."),
                   ("Jarasum Jazz Festival", "Gapyeong, Gyeonggi", "Outdoor jazz on a river island, usually October."),
                   ("Seoul International Fireworks Festival", "Yeouido Hangang Park, Seoul", "Some years it falls in early October.")],
             tags=["leaves", "mild", "festival"], crowd=5),
    11: dict(lead="Autumn colours peak in Seoul early in the month, then it turns cold fast. Quieter after the middle of the month.",
             good=["Autumn leaves at the palaces, Namsan and Bukhansan in early November", "Kimjang season, when families make winter kimchi", "The Busan Fireworks Festival"],
             watch=["Temperatures fall from about 12°C to near freezing by the end of the month", "Suneung (college entrance exam), 18 November 2027: offices open late and planes stop during the English listening test", "Shorter days: sunset around 17:20"],
             fest=[("Busan Fireworks Festival", "Gwangalli Beach, Busan", "Fireworks over Gwangan Bridge on a Saturday in mid-November in recent years (15 November 2025)."),
                   ("Autumn leaves", "Seoul palaces, Naejangsan, Juwangsan", "Not a festival, but the main reason to come: peak in Seoul is usually early November.")],
             tags=["leaves", "quiet"], crowd=3),
    12: dict(lead="Winter begins: cold, dry and festive, with Christmas lights in Myeongdong, the Seoul Lantern Festival and the ski season opening.",
             good=["Christmas lights and window displays in Myeongdong", "The Seoul Lantern Festival on Cheonggyecheon", "Ski resorts open from mid-December"],
             watch=["About 4°C by day and −3°C at night in Seoul, colder late in the month", "Christmas Day is a public holiday, and New Year's Eve brings big crowds to the Bosingak bell", "Korean school winter break starts late in the month"],
             fest=[("Seoul Lantern Festival", "Cheonggyecheon and Ui Stream, Seoul", "Lantern art along the stream from mid-December into January."),
                   ("Myeongdong Christmas lights", "Shinsegae and Lotte department stores", "Building-size light shows from November to the end of December."),
                   ("Bosingak bell ringing", "Jongno, Seoul", "The bell is struck 33 times at midnight on 31 December.")],
             tags=["snow", "festival"], crowd=3),
}
VISIT = {1: [], 2: [], 3: [], 4: ["Japan's Golden Week (29 April to 5 May)"], 5: ["Japan's Golden Week (to 5 May)"], 6: [], 7: ["Korean school summer holidays (from late July)"],
         8: ["Korean school summer holidays", "Chinese summer holidays"], 9: [], 10: ["China's National Day holiday (1 to 7 October)"], 11: [], 12: ["Korean school winter break (from late December)"]}
TAGS = {"blossom": "🌸 Cherry blossoms", "leaves": "🍁 Autumn leaves", "beach": "🏖 Beaches", "snow": "⛷ Snow and skiing", "festival": "🎉 Festivals", "quiet": "🤫 Fewer crowds", "mild": "🌤 Mild weather"}
CROWD = ["", "Quiet", "Fairly quiet", "Moderate", "Busy", "Very busy"]
HOLNOTE = {"Korean New Year": "Seollal: families travel home; many shops and restaurants close; palaces and big department stores usually stay open.",
           "Chuseok": "Chuseok: the harvest holiday; trains sell out weeks ahead and many small businesses close.",
           "Children's Day": "Amusement parks, zoos and museums are packed.",
           "Buddha's Birthday": "Temples hang lanterns and serve free meals; Jogyesa in Seoul is beautiful at night.",
           "Christmas Day": "Shops stay open; central Seoul is crowded in the evening.",
           "Liberation Day": "Ceremonies and flags; most shops open.", "Hangul Day": "Celebrates the Korean alphabet; most shops open.",
           "Labor Day": "A public holiday from 2026; most shops open."}


def pack(m):
    hi, lo, rain = KC["seoul"]["hi"][m - 1], KC["seoul"]["lo"][m - 1], KC["seoul"]["rain"][m - 1]
    p = []
    if lo <= -3: p.append("Padded winter coat, thermal layers, hat, gloves and scarf (hand warmers are sold at convenience stores)")
    elif lo <= 4: p.append("Warm coat, sweater and scarf")
    elif lo <= 12: p.append("Light jacket or coat and layers for cool evenings")
    elif hi <= 26: p.append("T-shirts with a light layer for air-conditioning and evenings")
    else: p.append("Light, breathable clothes, a hat and sunscreen")
    if rain >= 130: p.append("Umbrella or rain jacket and shoes that dry fast")
    if m in (3, 4, 5): p.append("A few KF94 masks for dusty days")
    if m in (7, 8): p.append("Water bottle and a small fan; buildings are strongly air-conditioned, so a thin layer too")
    if m in (12, 1, 2): p.append("Lip balm and moisturiser: the air is very dry")
    p.append("Comfortable walking shoes: you will walk a lot, often on hills and stairs")
    return p


def minus(h):
    return re.sub(r'(?<![\w-])-(\d+°)', '−\\1', h)


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def fmt_date(iso):
    d = dt.date.fromisoformat(iso); return f"{d.strftime('%a')} {d.day} {MS[d.month - 1]}"


tp = (K / "trip-planner.html").read_text()
HEAD_REST = tp[tp.index("</style>"):tp.index("<main>") + 6]
CSS = tp[tp.index("<style>") + 7:tp.index("</style>")]
NAV = re.search(r'<p class="mut"><a href="\./">← Korea this week map</a>.*?</p>', tp).group(0)
BK = re.search(r'<div class="card bk">.*?</div>', tp).group(0)
FOOT = tp[tp.index("</main>") + 7:]
FOOT = re.sub(r'<script src="(kclimate|trip-planner)\.js"></script>\s*', "", FOOT)
EXTRA = """
.mnav{display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:4px 0 8px;margin:6px 0 4px;scrollbar-width:thin}
.mnav a{flex:0 0 auto;text-decoration:none;color:var(--ink);border:1.5px solid var(--line);border-radius:999px;padding:6px 12px;font-size:14px}
.mnav a[aria-current]{background:#16181d;color:#fff;border-color:#16181d}
@media (prefers-color-scheme:dark){.mnav a[aria-current]{background:#eceef2;color:#111418}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.two .box{margin:0}.two h3{margin:0 0 6px;font-size:16px}.two ul{margin:0;padding-left:18px}.two li{margin:4px 0;font-size:15.5px}
.box.w{background:light-dark(#fdecee,#3a1d22)}
.rc{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;height:170px;margin:14px 0 4px;position:relative}
.rc a{position:relative;display:block;height:100%;text-decoration:none}
.rc a i{position:absolute;left:18%;right:18%;border-radius:4px;background:light-dark(#c9ced6,#4a525e)}
.rc a.on i{background:var(--red)}
.rc a b{position:absolute;left:0;right:0;text-align:center;font-size:11px;font-weight:700;color:var(--ink)}
.rc a:hover i{filter:brightness(.9)}
.rcx{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;font-size:12px;color:var(--mut);text-align:center}
.rcx .on{color:var(--ink);font-weight:700}
.fest{list-style:none;padding:0;margin:8px 0}.fest li{border-top:1px solid var(--line);padding:10px 0}.fest li:first-child{border-top:0}.fest b{display:block}.fest .pl{display:block;font-size:15px}.fest small{display:block;color:var(--mut);font-size:14px;margin:2px 0 0}
.tile .dots{display:inline;color:var(--red);font-size:20px;letter-spacing:1px}
.rc .z{position:absolute;left:0;right:0;border-top:1px dashed var(--line)}.rc .z span{position:absolute;right:100%;top:-8px;font-size:10px;color:var(--mut);padding-right:2px}
@media(max-width:600px){.wt thead{display:table-header-group}.wt tr{display:table-row;padding:0}.wt td{border-bottom:1px solid var(--line);padding:8px 5px;font-size:14px}.wt th{padding:6px 5px}}
.tg{display:inline-block;font-size:13.5px;border-radius:999px;padding:3px 10px;margin:3px 4px 3px 0;background:var(--soft)}
.dots{letter-spacing:2px;color:var(--red)}
.mg{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin:12px 0}
.mg a{display:block;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--ink);background:var(--bg)}
.mg a b{font-size:18px;display:block}.mg a .t{font-size:14px;color:var(--mut);display:block;margin:2px 0 6px}.mg a p{margin:4px 0 6px;font-size:14.5px}
.mg a.dim{opacity:.35}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
#live li{font-size:15px}
@media(max-width:600px){.two{grid-template-columns:1fr}.rc{height:140px}.rc a b{font-size:10px}.rcx{font-size:10.5px}}
"""


def head(title, desc, url, crumb, ldtype="Article"):
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": ldtype, "headline" if ldtype == "Article" else "name": title.split(" | ")[0][:110], "description": desc, "url": url, "inLanguage": "en",
         "author": {"@type": "Organization", "name": "NavalTool", "url": "https://navaltool.com/"}, "publisher": {"@type": "Organization", "name": "NavalTool", "url": "https://navaltool.com/"},
         "isPartOf": {"@type": "WebSite", "name": "NavalTool", "url": "https://navaltool.com/"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "NavalTool", "item": "https://navaltool.com/"},
            {"@type": "ListItem", "position": 2, "name": "Korea this week", "item": "https://navaltool.com/korea/"}] + crumb}]}
    return (f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{esc(title)}</title>\n<meta name="description" content="{esc(desc)}">\n<link rel="canonical" href="{url}">\n'
            f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
            f'<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{url}"><meta property="og:type" content="article">\n'
            '<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">\n'
            f'<style>{CSS}{EXTRA}{HEAD_REST}\n')


def nav():
    if "months.html" in NAV: return NAV
    return NAV.replace('<a href="trip-planner.html">Trip planner</a>', '<a href="trip-planner.html">Trip planner</a> · <a href="months.html">Month by month</a>', 1)


def mnav(cur):
    return '<nav class="mnav" aria-label="Months">' + "".join(
        f'<a href="{MN[i].lower()}.html"{" aria-current=page" if i + 1 == cur else ""}>{MS[i]}</a>' for i in range(12)) + '</nav>'


def range_chart(cur, link=True):
    """Seoul typical daily low-high for each month, this month highlighted (one series, so no legend)."""
    lo, hi = KC["seoul"]["lo"], KC["seoul"]["hi"]
    a, b = min(lo) - 2, max(hi) + 4
    pct = lambda v: (v - a) / (b - a) * 100
    h = f'<div class="rc" role="img" aria-label="Typical daily low and high in Seoul for each month"><div class="z" style="bottom:{pct(0):.1f}%"><span>0°</span></div>'
    for i in range(12):
        on = i + 1 == cur
        lab = f'<b style="bottom:calc({pct(hi[i]):.1f}% + 2px)">{hi[i]}°</b><b style="bottom:calc({pct(lo[i]):.1f}% - 16px)">{lo[i]}°</b>' if on else ""
        h += (f'<a href="{MN[i].lower()}.html" class="{"on" if on else ""}" title="{MN[i]}: {lo[i]} to {hi[i]}°C">'
              f'<i style="bottom:{pct(lo[i]):.1f}%;height:{pct(hi[i]) - pct(lo[i]):.1f}%"></i>{lab}</a>')
    h += '</div><div class="rcx">' + "".join(f'<span class="{"on" if i + 1 == cur else ""}">{MS[i][0] if True else ""}</span>' for i in range(12)) + '</div>'
    return h


def holidays(m, y):
    rows = [h for h in HOL.get(str(y), []) if int(h[0][5:7]) == m]
    if not rows:
        return f'<p>No public holidays in {MN[m - 1]} {y}. Shops, sights and transport run as usual (palaces still close one weekday a week).</p>'
    li = ""
    for d, en, *_ in rows:
        base = re.sub(r"^(The day preceding|The second day of|Alternative holiday for) ", "", en)
        note = HOLNOTE.get(base, "")
        li += f'<li><b>{fmt_date(d)}</b><span class="pl">{esc(en)}</span>{f"<small>{esc(note)}</small>" if note and base == en else ""}</li>'
    return f'<ul class="fest">{li}</ul>'


def seasons(m):
    out = []
    for sid, ic, fr, to, cities, note in KS:
        f, t = int(fr[:2]), int(to[:2])
        if (f <= m <= t) if f <= t else (m >= f or m <= t):
            out.append(f'<li><b>{ic} {", ".join(CITY[c] for c in cities)}: {fmt_date("2027-" + fr)[4:]} to {fmt_date("2027-" + to)[4:]}</b><small>{esc(note)}</small></li>')
    return out


def month_page(m):
    g = G[m]; y = year_of(m); name = MN[m - 1]
    S = {c: (KC[c]["hi"][m - 1], KC[c]["lo"][m - 1], KC[c]["rain"][m - 1]) for c in KC}
    rise, sett, day = sun(m)
    f = lambda c: round(c * 9 / 5 + 32)
    title = f"Korea in {name}: Weather, What to Wear, Festivals and Holidays ({y}) | Korea this week"
    desc = f"Visiting Korea in {name}? Typical weather in Seoul, Busan and Jeju, what to pack, festivals, {y} public holidays and crowds, seasons and what's on now, with a link to plan your dates."
    url = f"https://navaltool.com/korea/{name.lower()}.html"
    b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "Month by month", "item": "https://navaltool.com/korea/months.html"},
                                {"@type": "ListItem", "position": 4, "name": f"Korea in {name}", "item": url}])
    b += nav() + "\n" + mnav(m)
    b += f'\n<h1>Korea in {name}</h1>\n<p class="mut">{esc(g["lead"])}</p>\n'
    b += '<div>' + "".join(f'<span class="tg">{TAGS[t]}</span>' for t in g["tags"]) + '</div>\n'
    hi, lo, rain = S["seoul"]
    b += (f'<div class="tiles"><div class="tile hl"><small>Seoul, typical day</small><b>{lo}° to {hi}°C</b><span>{f(lo)} to {f(hi)}°F</span></div>'
          f'<div class="tile"><small>Rain in Seoul</small><b>{rain} mm</b><span>{"very wet" if rain > 300 else "wet" if rain > 120 else "some rain" if rain > 45 else "mostly dry"}</span></div>'
          f'<div class="tile"><small>Sunset in Seoul (mid-month)</small><b>{sett}</b><span>sunrise {rise} · {day:.1f} h of daylight</span></div>'
          f'<div class="tile"><small>Crowds</small><b><span class="dots" aria-hidden="true">{"●" * g["crowd"]}{"○" * (5 - g["crowd"])}</span></b><span>{CROWD[g["crowd"]]}</span></div></div>\n')
    b += ('<div class="two"><div class="box"><h3>Good for</h3><ul>' + "".join(f"<li>{esc(x)}</li>" for x in g["good"]) + '</ul></div>'
          '<div class="box w"><h3>Watch out for</h3><ul>' + "".join(f"<li>{esc(x)}</li>" for x in g["watch"]) + '</ul></div></div>\n')
    # plan button: a week from the second Wednesday of the month
    d0 = dt.date(y, m, 8); d0 += dt.timedelta(days=(2 - d0.weekday()) % 7)
    if d0 < TODAY: d0 = TODAY + dt.timedelta(days=7)
    d1 = d0 + dt.timedelta(days=6)
    b += (f'<div class="acts"><a class="b" href="trip-planner.html#a={d0}&amp;b={d1}">🗓 Plan my {name} dates</a>'
          f'<a class="b" href="quiet-days.html">🕒 Quietest days for sights</a><a class="b" href="budget.html">💰 Trip budget</a></div>\n')
    # weather
    b += f'<h2>Weather in {name}</h2>{range_chart(m)}<p class="mut" style="font-size:13px;margin:4px 0 0">Seoul, typical daily low to high for each month. Tap a month to open it.</p>'
    b += '<table class="wt"><thead><tr><th>City</th><th>High</th><th>Low</th><th>Rain</th></tr></thead><tbody>' + "".join(
        f'<tr><td><b>{CITY[c]}</b></td><td>{S[c][0]}°C / {f(S[c][0])}°F</td><td>{S[c][1]}°C / {f(S[c][1])}°F</td><td>{S[c][2]} mm</td></tr>' for c in ("seoul", "busan", "jeju")) + '</tbody></table>'
    warm = max(("busan", "jeju"), key=lambda c: S[c][1])
    if S[warm][1] - lo >= 4:
        b += f'<p class="small">{CITY[warm]} is about {S[warm][1] - lo}°C milder than Seoul at night this month.</p>'
    b += '<h2>What to pack</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in pack(m)) + '</ul>\n'
    se = seasons(m)
    if se:
        b += f'<h2>Seasons in {name}</h2><ul class="fest">' + "".join(se) + '</ul><p class="mut" style="font-size:13px">Usual dates; blossoms and leaves move a week or two each year with the weather.</p>\n'
    b += f'<h2>Public holidays in {name} {y}</h2>' + holidays(m, y)
    vis = VISIT[m]
    if vis:
        b += '<p class="small"><b>Also busy because of:</b> ' + "; ".join(vis) + '.</p>'
    b += f'<h2>Festivals usually in {name}</h2><ul class="fest">' + "".join(
        f'<li><b>{esc(n)}</b><span class="pl">{esc(p)}</span><small>{esc(t)}</small></li>' for n, p, t in g["fest"]) + '</ul>'
    b += '<p class="mut" style="font-size:13px">Dates change every year. Check the official festival site before you book.</p>\n'
    # live events (filled by the script when the month is within the data window)
    b += (f'<div id="liveBox" hidden><h2>On in {name} {y}, from our live listings</h2><ul class="ev fest" id="live"></ul>'
          f'<p class="small"><a href="./#all/all">See them all on the map →</a></p></div>\n')
    b += BK + "\n"
    nb = [(m - 2) % 12 + 1, m % 12 + 1]
    b += (f'<p class="acts"><a class="b" href="{MN[nb[0] - 1].lower()}.html">← {MN[nb[0] - 1]}</a><a class="b" href="months.html">All months</a>'
          f'<a class="b" href="{MN[nb[1] - 1].lower()}.html">{MN[nb[1] - 1]} →</a></p>\n')
    b += ('<p class="mut">Weather: Korea Meteorological Administration 1991-2020 normals, rounded; long-term averages, not a forecast. Holidays: python-holidays. '
          'Sunrise and sunset are for Seoul. Crowd level is our rough guide from Korean holidays, school breaks and visitors\' holidays.</p>\n')
    b += "</main>\n" + live_js(m, y) + FOOT
    return b


def live_js(m, y):
    a, z = f"{y}-{m:02d}-01", f"{y}-{m:02d}-{(dt.date(y + (m == 12), m % 12 + 1, 1) - dt.timedelta(days=1)).day:02d}"
    return f"""<script>
(function(){{var A='{a}',Z='{z}';if(new Date(A+'T00:00')-Date.now()>45*864e5)return;var P={{Festival:3,Lights:3,Winter:3,Market:2,Concert:1,'Korean traditional music':1}};
fetch('data/events.json').then(function(r){{return r.json()}}).then(function(j){{
 var e=(j.events||[]).filter(function(x){{return x.start<=Z&&(x.end||x.start)>=A&&!/class|모집|강좌|online/i.test(x.cat+' '+x.title)}});
 e.sort(function(p,q){{function s(x){{return (P[x.cat]||0)+(x.src==='curated'?3:x.src==='kto'?2:0)+(x.img?1:0)+(x.free?.5:0)}}return s(q)-s(p)}});
 e=e.slice(0,8);if(!e.length)return;
 var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],f=function(d){{return +d.slice(8)+' '+M[+d.slice(5,7)-1]}};
 var es=function(s){{return String(s).replace(/[&<>"]/g,function(c){{return {{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}}[c]}})}};
 document.getElementById('live').innerHTML=e.map(function(x){{var t=es(x.title),u=/^https?:/.test(x.link||'')?x.link:'';return '<li>'+(u?'<a href="'+es(u)+'" target="_blank" rel="noopener">'+t+'</a>':t)+'<small>'+es(x.place||'')+' · '+f(x.start)+(x.end&&x.end!==x.start?' – '+f(x.end):'')+(x.free?' · free':'')+'</small></li>'}}).join('');
 document.getElementById('liveBox').hidden=false;}}).catch(function(){{}});}})();
</script>
"""


def hub():
    title = "Best Time to Visit Korea: Month by Month Weather, Festivals and Crowds | Korea this week"
    desc = "When to visit Korea: every month at a glance with typical weather in Seoul, cherry blossoms, autumn leaves, beaches, skiing, festivals, holidays and crowds. Pick what you want and see the best months."
    url = "https://navaltool.com/korea/months.html"
    b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "Month by month", "item": url}], "WebPage")
    b += nav() + "\n<h1>Korea month by month</h1>\n"
    b += '<p class="mut">Pick what matters to you and the best months light up. Each month opens a guide with weather, what to pack, festivals, holidays and what\'s on.</p>\n'
    b += '<div class="chips" id="want">' + "".join(f'<button type="button" class="b sm" data-t="{k}" aria-pressed="false">{v}</button>' for k, v in TAGS.items()) + '</div>\n'
    b += '<p class="mut" id="wantS" style="font-size:14px;margin:4px 0 0"></p>'
    b += '<div class="mg" id="mg">'
    for m in range(1, 13):
        g = G[m]; hi, lo, rain = (KC["seoul"][k][m - 1] for k in ("hi", "lo", "rain"))
        b += (f'<a href="{MN[m - 1].lower()}.html" data-t="{" ".join(g["tags"])}"><b>{MN[m - 1]}</b><span class="t">Seoul {lo}° to {hi}°C · {rain} mm · '
              f'<span class="dots" title="Crowds: {CROWD[g["crowd"]]}">{"●" * g["crowd"]}{"○" * (5 - g["crowd"])}</span></span>'
              f'<p>{esc(g["lead"].split(":")[0].split(".")[0])}.</p>' + "".join(f'<span class="tg">{TAGS[t]}</span>' for t in g["tags"]) + '</a>')
    b += '</div>\n'
    b += f'<h2>Temperature through the year</h2>{range_chart(0)}<p class="mut" style="font-size:13px;margin:4px 0 0">Seoul, typical daily low to high. Busan and Jeju are milder in winter.</p>\n'
    b += ('<h2>Quick answers</h2><div class="box"><p style="margin-top:0"><b>Best overall:</b> late April to early June and mid-September to early November: mild, mostly dry, with blossoms or autumn leaves.</p>'
          '<p><b>Cheapest and quietest:</b> January to mid-March (outside Seollal) and late November, if you can take the cold.</p>'
          '<p><b>Avoid if you can:</b> Seollal and Chuseok weeks for travel between cities, and the monsoon from late June to late July if you want sunshine.</p>'
          '<p style="margin-bottom:0"><b>Already have dates?</b> The <a href="trip-planner.html">trip planner</a> shows every day with holidays, closed palaces, crowds, events and typical weather.</p></div>\n')
    b += BK + "\n"
    b += '<p class="mut">Weather: Korea Meteorological Administration 1991-2020 normals, rounded. Crowd dots are our rough guide from Korean holidays, school breaks and visitors\' holidays.</p>\n</main>\n'
    b += """<script>
(function(){var on=new Set(),bs=[].slice.call(document.querySelectorAll('#want button')),cs=[].slice.call(document.querySelectorAll('#mg a'));
function run(){var n=0;cs.forEach(function(c){var t=c.dataset.t.split(' '),ok=!on.size||[].every.call(Array.from(on),function(x){return t.indexOf(x)>=0});c.classList.toggle('dim',!ok);if(ok)n++});
document.getElementById('wantS').textContent=on.size?(n?(n===1?'1 month matches.':n+' months match.'):'No month has all of these. Try fewer.'):'';}
bs.forEach(function(b){b.addEventListener('click',function(){var t=b.dataset.t;on.has(t)?on.delete(t):on.add(t);b.setAttribute('aria-pressed',on.has(t));run()})});})();
</script>
""" + FOOT
    return b


for m in range(1, 13):
    (K / f"{MN[m - 1].lower()}.html").write_text(minus(month_page(m)))
(K / "months.html").write_text(minus(hub()))
print("wrote 12 month pages + months.html")
