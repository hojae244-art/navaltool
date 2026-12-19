#!/usr/bin/env python3
"""Korea neighborhood pages: korea/<slug>.html for each area in kplaces_data.py, plus korea/neighborhoods.html.
Static parts (stations, what to do, sights nearby with their closing days, pharmacy and toilet counts, nearby areas,
seasons) are written here; the live parts (events this week, crowds now, closed today) come from korea/area.js.
Run after the weekly pharmacy/toilet data changes if you want fresh counts: python3 _build/make-kplaces.py"""
import json, math
from urllib.parse import quote
from kpage import K, NAV, FOOT, BK, head, esc
from kplaces_data import A_LIST, TAGS
from kscreen_data import P as KPL

CITY = {"seoul": "Seoul", "busan": "Busan", "jeju": "Jeju"}
MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
DAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"]
NOW_AREAS = {"myeongdong", "insadong", "hongdae", "gangnam", "itaewon", "seongsu", "ddp", "jamsil", "yeouido", "haeundae", "seomyeon", "nampo", "jejucity", "seogwipo"}
NOW_KEY = {"seochon": None, "nampo": "nampo", "jejucity": "jejucity"}


def km(a, b):
    return math.hypot((b["lng"] - a["lng"]) * 111.32 * math.cos(math.radians(a["lat"])), (b["lat"] - a["lat"]) * 110.57)


def lines(l):  # "2, 5, AREX" -> "Lines 2, 5 · AREX"
    if "Busan" in l:
        return l
    toks = [t.strip() for t in l.split(",")]
    nums = [t for t in toks if t.isdigit()]
    parts = ([("Line " if len(nums) == 1 else "Lines ") + ", ".join(nums)] if nums else []) + [t for t in toks if not t.isdigit()]
    return " · ".join(parts)


def dtxt(d):
    return f"{max(50, round(d * 20) * 50)} m" if d < 1 else f"{d:.1f} km"


def walk(d):
    m = round(d * 1000 * 1.3 / 80)
    return f"{max(1, m)} min walk" if m <= 30 else "subway, bus or taxi"


data = lambda n: json.loads((K / "data" / n).read_text())
CR = [p for p in data("crowd.json")["places"] if p.get("lat") and p.get("lng")]
CL = {c["name"]: c for c in data("closures.json")["places"]}
PH = data("pharmacies.json")["pharmacies"]
WC = data("toilets.json")["toilets"]
UPD = data("pharmacies.json").get("updated", "")[:10]


def sights(a):
    r = 2.2 if a["city"] == "seoul" else 4.5
    out = sorted(((km(a, p), p) for p in CR), key=lambda x: x[0])
    return [(d, p) for d, p in out if d <= r][:6]


def late(h):  # open after 22:00 on any weekday, or past midnight
    for x in (h or [])[:5]:
        if x and (x[1] >= "2200" or x[1] <= x[0]):
            return True
    return False


def practical(a):
    if a["city"] != "seoul":
        return None
    ph = [p for p in PH if km(a, p) <= 1.0]
    wc = [t for t in WC if km(a, {"lat": t[1], "lng": t[2]}) <= 0.5]
    return dict(ph=len(ph), late=sum(late(p["h"]) for p in ph), sun=sum(1 for p in ph if p["h"][6]),
                hol=sum(1 for p in ph if p["h"][7]), wc=len(wc), wc24=sum(1 for t in wc if t[9] == 1))


CSS = """
h1 .ko{font-family:'Noto Sans KR',sans-serif;font-size:.55em;font-weight:500;color:var(--mut);margin-left:6px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tags span{font-size:13.5px;font-weight:700;background:var(--soft);border-radius:999px;padding:3px 10px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.facts>div{min-width:0}.facts small{display:block;color:var(--mut);font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.03em}
.facts b{display:block;font-size:15.5px;margin-top:2px}.facts .st{font-size:15px;line-height:1.5}.facts .st i{font-style:normal;color:var(--mut);font-size:13.5px}
.li{list-style:none;padding:0;margin:6px 0}.li li{border-top:1px solid var(--line);padding:10px 0;display:flex;gap:10px;align-items:flex-start}.li li:first-child{border-top:0}
.li .ic{flex:0 0 28px;font-size:20px;line-height:1.3;text-align:center}.li .tx{flex:1;min-width:0}.li .tx b{display:block;font-size:16px}
.li .tx small{display:block;color:var(--mut);font-size:14px;margin-top:1px}
.li .go{flex:0 0 auto;font-size:14px;text-decoration:none;border:1.5px solid var(--line);border-radius:999px;padding:4px 10px;color:var(--ink);white-space:nowrap}
.dist{font-weight:700;color:var(--ink)}
.tg2{display:inline-block;font-size:12.5px;font-weight:700;border-radius:999px;padding:1px 8px;margin:3px 4px 0 0;background:var(--soft)}
.tg2.free{background:light-dark(#e3f4e6,#18301d);color:light-dark(#1d6b2c,#9fe0ab)}.tg2.now{background:light-dark(#fdecee,#3a1d22);color:var(--red)}
.lv{display:inline-block;font-size:12.5px;font-weight:700;border-radius:999px;padding:1px 9px;margin-left:4px}
.lv1{background:light-dark(#e3f4e6,#18301d);color:light-dark(#1d6b2c,#9fe0ab)}.lv2{background:light-dark(#eef1f5,#222a33);color:var(--ink)}
.lv3{background:light-dark(#fff3d6,#3a2f12);color:light-dark(#8a5a00,#ffd27a)}.lv4{background:light-dark(#fdecee,#3a1d22);color:var(--red)}
.todo{margin:6px 0;padding-left:20px}.todo li{margin:5px 0}
.tip{background:light-dark(#fff8e6,#2a2414);border-radius:12px;padding:10px 14px;margin:10px 0}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:8px 0}
.nums a{display:block;text-decoration:none;color:var(--ink);background:var(--soft);border-radius:12px;padding:10px 12px}.nums a b{display:block;font-size:22px}.nums a small{color:var(--mut)}
.nb{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:8px 0}
.nb a{display:block;text-decoration:none;color:var(--ink);border:1.5px solid var(--line);border-radius:12px;padding:9px 12px}.nb a small{display:block;color:var(--mut)}
.more{font-size:14.5px;margin:6px 0 0}.empty{color:var(--mut);font-size:15px}
.ss{display:flex;flex-direction:column;gap:6px;margin:6px 0}.ss p{margin:0}
@media(max-width:700px){.facts{grid-template-columns:1fr 1fr}.facts>div:first-child{grid-column:1/-1}}
"""

INDEX_CSS = """
.find{display:flex;gap:8px;align-items:center;margin:10px 0}.find input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0 6px}.chips button{flex:0 0 auto;font:inherit;font-size:14px;border:1.5px solid var(--line);border-radius:999px;background:var(--bg);color:var(--ink);padding:5px 11px;cursor:pointer}
.chips button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin:8px 0}
.grid a{display:block;text-decoration:none;color:var(--ink);border:1.5px solid var(--line);border-radius:14px;padding:12px 14px}
.grid a b{font-size:17px}.grid a .ko{font-family:'Noto Sans KR',sans-serif;color:var(--mut);font-size:14px;margin-left:4px}
.grid a small{display:block;color:var(--mut);font-size:14px;margin-top:4px;line-height:1.45}.grid a .tg{display:block;font-size:13px;margin-top:6px}
.cnt{font-size:14px;color:var(--mut);margin:4px 0}
.city{margin:18px 0 4px}
"""


def nav_with_links():
    n = NAV
    if "neighborhoods.html" not in n:
        n = n.replace('<a href="months.html">Month by month</a>', '<a href="months.html">Month by month</a> · <a href="neighborhoods.html">Neighborhoods</a>', 1)
    return n


def now_link(a):
    if a["slug"] in NOW_AREAS:
        return f'now.html#a={a["slug"]}'
    return f'now.html#ll={a["lat"]},{a["lng"]}&amp;n={quote(a["en"])}'


# Neighborhood pages share most of their layout, so only the best-known areas stay in search results (2026-12-19);
# the rest still open and stay linked from neighborhoods.html but carry noindex and leave the sitemap.
INDEXED = {"myeongdong", "hongdae", "gangnam", "itaewon", "insadong", "bukchon", "seongsu", "gwangjang", "namsan", "jamsil", "yeouido",
           "haeundae", "gamcheon", "nampo", "gwangalli", "jejucity", "seogwipo", "seongsan"}


def page(a):
    c = CITY[a["city"]]
    url = f'https://navaltool.com/korea/{a["slug"]}.html'
    title = f'{a["en"]}, {c}: what to do, what\'s on this week, how to get there | Korea this week'
    desc = f'{a["blurb"]} What\'s on this week, how busy it is now, the nearest stations and practical tips.'[:300]
    b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "Neighborhoods", "item": "https://navaltool.com/korea/neighborhoods.html"},
                                {"@type": "ListItem", "position": 4, "name": a["en"], "item": url}], CSS, "TouristDestination",
             noindex=a["slug"] not in INDEXED)
    b += nav_with_links() + "\n"
    b += f'<p class="mut"><a href="neighborhoods.html">Neighborhoods</a> › {c}</p>\n'
    b += f'<h1>{esc(a["en"])}<span class="ko" lang="ko">{esc(a["ko"])}</span></h1>\n<p>{esc(a["blurb"])}</p>\n'
    b += '<div class="tags">' + "".join(f'<span>{TAGS[t][0]} {TAGS[t][1]}</span>' for t in a["tags"]) + '</div>\n'
    st = "".join(f'<div>{esc(n)}{f" <i>{esc(lines(l))}</i>" if l else ""}</div>' for n, l in a["stations"])
    b += (f'<div class="card facts"><div><small>Best time</small><b>{esc(a["best"])}</b></div>'
          f'<div><small>{"Stations" if a["stations"][0][1] else "Getting there"}</small><div class="st">{st}</div></div>'
          f'<div><small>Right now</small><b><a href="{now_link(a)}">📍 What\'s on and open around here →</a></b></div></div>\n')
    # live
    b += (f'<section class="sec" id="live" data-lat="{a["lat"]}" data-lng="{a["lng"]}" data-city="{a["city"]}" data-r="{1.5 if a["city"] == "seoul" else 4}">'
          '<h2>This week here <small class="mut" id="wkN"></small></h2><ul class="li" id="wk"><li class="empty">Loading events…</li></ul>'
          f'<p class="more"><a href="./#near={a["lat"]},{a["lng"]}">See them on the map →</a></p>'
          '<h2>Right now</h2><ul class="li" id="rn"><li class="empty">Loading…</li></ul></section>\n')
    # what to do
    b += '<section class="sec"><h2>What to do</h2><ul class="todo">' + "".join(f"<li>{esc(t)}</li>" for t in a["todo"]) + "</ul>"
    b += f'<p class="tip">💡 {esc(a["tip"])}</p></section>\n'
    # sights
    ss = sights(a)
    if ss:
        rows = []
        for d, p in ss:
            cl = CL.get(p.get("cl") or "")
            cls = f' · closed {" and ".join(DAYS[x] for x in cl["closed"])}' if cl and cl.get("closed") else ""
            rows.append(f'<li><span class="ic" aria-hidden="true">🏛</span><span class="tx"><b>{esc(p["en"])}</b>'
                        f'<small><span class="dist">{dtxt(d)}</span> · {walk(d)}{cls}</small></span>'
                        f'<a class="go" href="quiet-days.html#p={p["id"]}">Quiet days</a></li>')
        ids = ",".join(p["id"] for _, p in ss[:4])
        b += ('<section class="sec"><h2>Sights nearby</h2><p class="mut">With the days they are closed. "Quiet days" shows the least crowded days in the next month.</p>'
              f'<ul class="li">{"".join(rows)}</ul><p class="more"><a href="quiet-days.html#p={ids}">Compare their quiet days side by side →</a></p></section>\n')
    # practical
    pr = practical(a)
    b += '<section class="sec"><h2>Practical</h2>'
    if pr:
        b += ('<div class="nums">'
              f'<a href="pharmacies.html"><b>{pr["ph"]}</b>pharmacies within 1 km<small><br>{pr["late"]} open after 22:00 on weekdays, {pr["sun"]} open on Sundays</small></a>'
              f'<a href="toilets.html?lat={a["lat"]}&amp;lng={a["lng"]}"><b>{pr["wc"]}</b>public toilets within 500 m<small><br>{pr["wc24"]} open 24 hours</small></a>'
              '<a href="phrases.html"><b>🗣</b>Phrase cards<small><br>Show them at the pharmacy or to a taxi driver</small></a></div>'
              f'<p class="mut">Counts from the city\'s pharmacy and toilet lists ({esc(UPD) or "weekly"}). Open them for what is open right now.</p>')
    else:
        b += ('<div class="nums">'
              f'<a href="https://map.naver.com/p/search/{esc("약국")}?c={a["lng"]},{a["lat"]},15,0,0,0,dh" target="_blank" rel="noopener"><b>💊</b>Pharmacies nearby<small><br>Naver Map search, with today\'s hours</small></a>'
              f'<a href="https://map.naver.com/p/search/{esc("화장실")}?c={a["lng"]},{a["lat"]},15,0,0,0,dh" target="_blank" rel="noopener"><b>🚻</b>Toilets nearby<small><br>Naver Map search</small></a>'
              '<a href="phrases.html"><b>🗣</b>Phrase cards<small><br>Show them at the pharmacy or to a taxi driver</small></a></div>')
    b += '<p class="more"><a href="transport-guide.html">Getting around: T-money, subway and taxis →</a> · <a href="scams-guide.html">Avoid overpaying →</a></p></section>\n'
    # seasons
    if a["season"]:
        b += '<section class="sec"><h2>When to go</h2><div class="ss">'
        for ms, note in a["season"]:
            links = ", ".join(f'<a href="{MONTHS[m - 1]}.html">{MONTHS[m - 1][:3].title()}</a>' for m in ms)
            b += f"<p>📆 <b>{links}</b>: {esc(note)}</p>"
        b += f'</div><p class="more"><a href="trip-planner.html">Plan your days with holidays, crowds and events →</a></p></section>\n'
    else:
        b += '<p class="more"><a href="trip-planner.html">🗓 Plan your days with holidays, crowds and events →</a></p>\n'
    # K-drama and K-pop places close by
    kp = sorted(((km(a, {"lat": q[5], "lng": q[6]}), q) for q in KPL), key=lambda t: t[0])
    kp = [(d, q) for d, q in kp if d <= 2.5][:4]
    if kp:
        b += '<section class="sec"><h2>K-drama &amp; K-pop spots nearby</h2><ul class="li">' + "".join(
            f'<li><span class="ic" aria-hidden="true">{"🎬" if q[1] == "drama" else "🎤"}</span><span class="tx"><b>{esc(q[2])}</b>'
            f'<small><span class="dist">{dtxt(d)}</span> · {esc(q[8])}</small></span><a class="go" href="kdrama-kpop.html#{q[0]}">On the map</a></li>' for d, q in kp) + '</ul></section>\n'
    # neighbours
    nb = sorted(((km(a, x), x) for x in A_LIST if x is not a and x["city"] == a["city"]), key=lambda t: t[0])[:4]
    b += '<section class="sec"><h2>Nearby neighborhoods</h2><div class="nb">' + "".join(
        f'<a href="{x["slug"]}.html"><b>{esc(x["en"])}</b><small>{dtxt(d)} · {walk(d)}</small></a>' for d, x in nb) + "</div></section>\n"
    b += f'<p class="more"><a href="where-to-stay.html#c={a["city"]}&amp;p={a["slug"]}">🛏 Thinking of staying here? See whether it suits you, or which area would →</a></p>\n'
    b += BK + "\n"
    b += ('<p class="mut">Written by NavalTool, December 2026. Events: Seoul Open Data Plaza, Korea Tourism Organization, KOPIS and our own checks. '
          'Crowds: Seoul real-time city data and the Korea Tourism Organization forecast. Distances are straight-line; opening hours change, so check before you go.</p>\n')
    b += '</main>\n<script src="area.js"></script>\n' + FOOT
    (K / f'{a["slug"]}.html').write_text(b)


def index():
    url = "https://navaltool.com/korea/neighborhoods.html"
    title = "Seoul, Busan & Jeju neighborhoods: where to go and what each area is like | Korea this week"
    desc = "40 neighborhoods in Seoul, Busan and Jeju for first-time visitors: what each is like, the best time to go, stations, what's on this week and practical tips."
    b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "Neighborhoods", "item": url}], INDEX_CSS, "CollectionPage")
    b += nav_with_links() + "\n"
    b += ('<h1>Neighborhoods</h1>\n<p class="mut">40 areas in Seoul, Busan and Jeju: what each is like, when to go, how to get there, '
          'and what is on there this week.</p>\n')
    b += '<p class="more stay"><a href="where-to-stay.html">🛏 Not sure where to stay? Tap a few photos and answers and see the 3 areas that suit you →</a></p>\n'
    b += ('<div class="find"><input id="q" type="search" placeholder="Search: shopping, Hongdae, 명동, beach…" aria-label="Search neighborhoods" autocomplete="off"></div>'
          '<div class="chips" id="cc"><button type="button" data-c="" aria-pressed="true">All</button>' +
          "".join(f'<button type="button" data-c="{k}" aria-pressed="false">{v}</button>' for k, v in CITY.items()) +
          "".join(f'<button type="button" data-t="{k}" aria-pressed="false">{e} {n}</button>' for k, (e, n) in TAGS.items()) +
          '</div><p class="cnt" id="cnt"></p>\n')
    for ck, cn in CITY.items():
        b += f'<h2 class="city" data-city="{ck}">{cn}</h2><div class="grid" data-city="{ck}">'
        for a in A_LIST:
            if a["city"] != ck:
                continue
            key = " ".join([a["en"], a["ko"], a["aka"], " ".join(TAGS[t][1] for t in a["tags"]), cn]).lower()
            first = a["blurb"].split(": ")[0].split(". ")[0]
            b += (f'<a href="{a["slug"]}.html" data-k="{esc(key)}" data-c="{ck}" data-t="{" ".join(a["tags"])}"><b>{esc(a["en"])}</b><span class="ko" lang="ko">{esc(a["ko"])}</span>'
                  f'<small>{esc(first)}.</small><span class="tg">{" ".join(TAGS[t][0] for t in a["tags"])}</span></a>')
        b += "</div>\n"
    b += '<p class="mut">Pick an area to see what is on there this week, how busy it is now, nearby sights and their quiet days, and the nearest stations. Looking for drama scenes and K-pop spots? See <a href="kdrama-kpop.html">K-drama &amp; K-pop places</a>.</p>\n'
    b += BK + "\n</main>\n"
    b += """<script>(()=>{const q=document.getElementById('q'),cc=document.getElementById('cc'),cnt=document.getElementById('cnt');let city='',tag='';
const CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';const cho=s=>[...s].map(c=>{const n=c.charCodeAt(0)-44032;return n>=0&&n<11172?CH[Math.floor(n/588)]:c}).join('');
const cards=[...document.querySelectorAll('.grid a')];cards.forEach(a=>a.dataset.ch=cho(a.dataset.k));
function go(){const v=q.value.trim().toLowerCase(),isCho=/^[ㄱ-ㅎ\\s]+$/.test(v);let n=0;
cards.forEach(a=>{const ok=(!city||a.dataset.c===city)&&(!tag||a.dataset.t.split(' ').includes(tag))&&(!v||(isCho?a.dataset.ch.includes(v):a.dataset.k.includes(v)));a.hidden=!ok;if(ok)n++});
document.querySelectorAll('.grid').forEach(g=>{const any=[...g.children].some(a=>!a.hidden);g.hidden=!any;document.querySelector('h2.city[data-city='+g.dataset.city+']').hidden=!any});
cnt.textContent=n===cards.length?'':n?n+(n===1?' area':' areas'):'No area matches. Try a simpler word, like "food" or "beach".'}
q.addEventListener('input',go);cc.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if('c' in b.dataset){city=b.dataset.c;tag=''}else{tag=tag===b.dataset.t?'':b.dataset.t;if(!b.dataset.t)tag=''}
[...cc.children].forEach(x=>x.setAttribute('aria-pressed',String('c' in x.dataset?(x.dataset.c===city&&!(tag&&x.dataset.c==='')):x.dataset.t===tag)));go()});go()})();</script>
"""
    b += FOOT
    (K / "neighborhoods.html").write_text(b)


for a in A_LIST:
    page(a)
index()
print(f"wrote {len(A_LIST)} neighborhood pages + korea/neighborhoods.html")
