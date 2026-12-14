#!/usr/bin/env python3
"""korea/where-to-stay.html: answer a few taps (and tap photos you like) and get the 3 neighborhoods that suit you best.
Area facts come from kplaces_data.py (tags, stations, place) and kstay_data.py (calm, nightlife, price, airport...).
Photos come from korea/data/stay-photos.json, filled by _korea/fetch_stay_photos.py in GitHub Actions.
Head, analytics and footer are copied from korea/quiet-days.html so the page matches the other tools.
Run from the repo root: python3 _build/make-kstay.py"""
import json
from urllib.parse import quote
from pathlib import Path
from kplaces_data import A_LIST, TAGS
from kstay_data import S_LIST, AIR, KTX

ROOT = Path(__file__).resolve().parent.parent
K = ROOT / "korea"
QD = (K / "quiet-days.html").read_text()
HEAD_TAIL = QD[QD.index("</style>") + 8:QD.index("</head>")]  # favicon + consent + analytics
NTFOOT = QD[QD.index('<p class="nt-foot"'):QD.index("</body>")]
URL = "https://navaltool.com/korea/where-to-stay.html"
PH = json.loads((K / "data" / "stay-photos.json").read_text("utf-8")).get("photos", {}) if (K / "data" / "stay-photos.json").exists() else {}
PICKS = {"seoul": ["bukchon", "hongdae", "seongsu", "myeongdong", "gangnam", "namsan", "mangwon", "itaewon", "ikseon", "jamsil", "euljiro", "yeouido"]}
TAG_KO = {"shop": "쇼핑", "food": "맛집", "night": "밤 문화", "history": "역사·궁궐", "art": "카페·예술", "nature": "공원·자연",
          "kpop": "K팝", "market": "시장", "view": "전망", "beach": "해변"}
KLOOK = "https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642486&k_site="


def klook(area):
    q = f"{area['en'].split(' (')[0]} {'Busan' if area['city'] == 'busan' else 'Jeju' if area['city'] == 'jeju' else 'Seoul'} hotel"
    return KLOOK + quote(f"https://www.klook.com/search/result/?query={quote(q)}&search_scope=main_search", safe="")


def areas():
    st = {s["slug"]: s for s in S_LIST}
    out = []
    for a in A_LIST:
        s = st[a["slug"]]
        p = PH.get(a["slug"])
        out.append({"s": a["slug"], "en": a["en"], "ko": a["ko"], "c": a["city"], "lat": a["lat"], "lng": a["lng"], "t": a["tags"],
                    "q": s["quiet"], "n": s["night"], "p": s["price"], "f": s["first"], "fam": s["family"],
                    "air": s["air"], "ktx": a["slug"] in KTX, "st": a["stations"][0][0] if a["stations"] else "",
                    "why": [s["why_en"], s["why_ko"]], "con": [s["con_en"], s["con_ko"]],
                    "img": p["f"] if p else "", "pt": p.get("title", "").split(" (")[0] if p else "", "k": klook(a)})
    return out


def faq():
    q = [("What is the best area to stay in Seoul for a first visit?",
          "Myeongdong, Insadong, Ikseon-dong and the Dongdaemun (DDP) area are central and close to the palaces and shopping. Hongdae and Seoul Station have a direct airport train. Answer the questions above to see which suits you."),
         ("Where should I stay in Seoul for nightlife?",
          "Hongdae, Itaewon, Gangnam and Sinchon have the most bars and late food. Euljiro has hidden bars and an outdoor beer alley in the middle of the old town."),
         ("Where should I stay in Seoul with children?",
          "Jamsil (Lotte World), COEX (aquarium and indoor mall), Insadong and Namsan are good with children: calmer streets and lots to do nearby."),
         ("Which area in Busan is best to stay in?",
          "Haeundae for the beach and sea-view hotels, Seomyeon for the cheapest central hotels and two metro lines, Gwangalli for beach bars facing the lit-up bridge, and Busan Station if you arrive by KTX."),
         ("Where should I stay in Jeju?",
          "Jeju City is close to the airport and cheapest; Seogwipo and Jungmun are on the warmer south coast near waterfalls and beaches; Aewol has sea-view cafés; Seongsan is for sunrise and Udo island.")]
    ld = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": a, "acceptedAnswer": {"@type": "Answer", "text": b}} for a, b in q]}
    html = "".join(f"<h3>{a}</h3><p>{b}</p>" for a, b in q)
    return ld, html


def main():
    data = areas()
    fld, fhtml = faq()
    title = "Where to stay in Seoul, Busan & Jeju: find your neighborhood in 30 seconds"
    desc = ("Not sure where to stay in Korea? Tap the photos you like and answer a few quick questions to see the 3 neighborhoods "
            "in Seoul, Busan or Jeju that suit you, with why, the trade-off and how to get there from the airport.")
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebApplication", "name": "Where to stay in Korea", "alternateName": "숙소 동네 찾기", "url": URL, "description": desc,
         "applicationCategory": "TravelApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
         "inLanguage": ["en", "ko"], "isPartOf": {"@type": "WebSite", "name": "NavalTool", "url": "https://navaltool.com/"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "NavalTool", "item": "https://navaltool.com/"},
            {"@type": "ListItem", "position": 2, "name": "Korea this week", "item": "https://navaltool.com/korea/"},
            {"@type": "ListItem", "position": 3, "name": "Where to stay", "item": URL}]}, fld]}
    page = TEMPLATE.replace("%TITLE%", title).replace("%DESC%", desc).replace("%URL%", URL) \
        .replace("%LD%", json.dumps(ld, ensure_ascii=False)).replace("%HEAD_TAIL%", HEAD_TAIL).replace("%NTFOOT%", NTFOOT) \
        .replace("%FAQ%", fhtml) \
        .replace("%DATA%", json.dumps({"areas": data, "picks": PICKS, "air": {k: [v[0], v[1], v[2]] for k, v in AIR.items()},
                                       "tags": {k: [v[0], v[1], TAG_KO[k]] for k, v in TAGS.items()}}, ensure_ascii=False, separators=(",", ":")))
    (K / "where-to-stay.html").write_text(page)
    print(f"korea/where-to-stay.html: {len(data)} areas, {sum(1 for a in data if a['img'])} with photos")


TEMPLATE = r"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>%TITLE%</title>
<meta name="description" content="%DESC%">
<link rel="canonical" href="%URL%">
<meta property="og:title" content="Where to stay in Korea: find your neighborhood">
<meta property="og:description" content="Tap the photos you like and answer a few questions: the 3 areas of Seoul, Busan or Jeju that suit you, with the trade-offs.">
<meta property="og:url" content="%URL%">
<meta property="og:type" content="website">
<script type="application/ld+json">%LD%</script>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="vendor/leaflet.css">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#111418);--ink:light-dark(#16181d,#eceef2);--mut:light-dark(#5d6470,#9aa3b0);--soft:light-dark(#f3f1ea,#1b2027);--red:#d7263d;--jade:light-dark(#0f8a6a,#3fc29b);--line:light-dark(#e3e1da,#2a313a);--card:light-dark(#fff,#171b21);
/* match ramp: one hue, light = weak match, dark = strong match (same validated ramp as Quiet days) */
--l1:#84b9f3;--l2:#519ced;--l3:#257de0;--l4:#1b64be;--l5:#0e3d7e}
@media (prefers-color-scheme:dark){:root{--l1:#1757ac;--l2:#2370cd;--l3:#338ced;--l4:#6aabf1;--l5:#b6d5f8}}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Noto Sans KR",system-ui,sans-serif;overflow-x:clip}
main{max-width:1240px;margin:0 auto;padding:clamp(14px,3vw,36px) max(4vw,14px) 90px}
a{color:var(--red)}
.top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.crumbs{color:var(--mut);font-size:14px;margin:0}
.lang{display:flex;border:1.5px solid var(--line);border-radius:20px;overflow:hidden}
.lang button{border:0;background:var(--card);color:var(--ink);font:500 14px "Noto Sans KR",sans-serif;padding:6px 12px;min-height:36px;cursor:pointer}
.lang button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
h1{font:400 clamp(30px,6vw,46px)/1.08 "Black Han Sans",sans-serif;margin:10px 0 4px}
.sub{color:var(--mut);margin:0 0 12px;max-width:70ch}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@media(min-width:960px){.grid{grid-template-columns:minmax(0,440px) minmax(0,1fr);align-items:start}.right{position:sticky;top:12px}}
.panel{border:1px solid var(--line);border-radius:16px;background:var(--card);padding:14px}
h2{font-size:18px;margin:0 0 8px}
.q{margin:0 0 14px}.q:last-child{margin-bottom:0}
.ql{font-weight:700;font-size:15px;margin:0 0 6px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.ql small{font-weight:400;color:var(--mut);font-size:12.5px}
.row{display:flex;flex-wrap:wrap;gap:6px}
.chip{font:500 14px "Noto Sans KR",sans-serif;min-height:38px;padding:0 12px;border-radius:20px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.chip:disabled{opacity:.4;cursor:default}
.chip:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.pics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.pic{position:relative;border:0;padding:0;border-radius:10px;overflow:hidden;aspect-ratio:4/3;cursor:pointer;background:var(--soft);color:#fff;font:inherit}
.pic img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s}
.pic .ph{position:absolute;inset:0 0 38%;display:grid;place-items:center;font-size:30px}
.pic span{position:absolute;left:0;right:0;bottom:0;padding:16px 6px 4px;font-size:12px;line-height:1.2;text-align:left;background:linear-gradient(transparent,#000b);font-weight:500}
.pic[aria-pressed=true]{outline:3px solid var(--red);outline-offset:-3px}
.pic[aria-pressed=true] img{transform:scale(1.04)}
.pic[aria-pressed=true]::after{content:"♥";position:absolute;top:5px;right:6px;width:24px;height:24px;border-radius:50%;background:var(--red);color:#fff;font-size:14px;display:grid;place-items:center}
.res h2{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.res h2 small{font-weight:400;color:var(--mut);font-size:13px}
.cards{display:grid;gap:12px}
@media(min-width:1180px){.cards{grid-template-columns:repeat(3,minmax(0,1fr))}.card .body .why{min-height:4.6em}}
.card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--card);display:flex;flex-direction:column}
.card .img{position:relative;aspect-ratio:16/9;background:var(--soft)}
.card .img img{width:100%;height:100%;object-fit:cover;display:block}
.card .img .ph{position:absolute;inset:0;display:grid;place-items:center;font-size:40px}
@media(max-width:600px){.card .img{aspect-ratio:2/1}}
.card .rk{position:absolute;top:8px;left:8px;background:var(--red);color:#fff;border-radius:14px;padding:2px 10px;font-weight:700;font-size:14px}
.card .cr{position:absolute;right:6px;bottom:4px;max-width:calc(100% - 12px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:10px;color:#fff;text-shadow:0 0 3px #000}
.card .body{padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px;flex:1}
.card h3{margin:0;font-size:19px;line-height:1.2}
.card h3 small{display:block;font-size:13px;color:var(--mut);font-weight:400;margin-top:2px}
.meter{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mut)}
.meter .bar{flex:1;height:8px;border-radius:4px;background:var(--soft);overflow:hidden}.meter .bar i{display:block;height:100%;background:var(--l4)}
.meter b{color:var(--ink);font-size:15px}
.tags{display:flex;flex-wrap:wrap;gap:4px}
.tag{font-size:12px;padding:2px 8px;border-radius:10px;background:var(--soft)}
.tag.ok{background:light-dark(#e2f4ee,#173a30);color:light-dark(#0b6b52,#7fe0c0)}
.why{margin:0;font-size:14.5px}
.con{margin:0;font-size:13.5px;color:var(--mut)}.con b{color:var(--ink);font-weight:500}
.fact{margin:0;font-size:13.5px}
.acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:4px}
.acts a,.acts button,.btn{display:inline-flex;align-items:center;gap:4px;min-height:38px;padding:0 12px;border-radius:19px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:500 14px "Noto Sans KR",sans-serif;text-decoration:none;cursor:pointer}
.acts a.pri,.btn.pri{background:var(--red);border-color:var(--red);color:#fff}
.hint{background:light-dark(#fff6df,#2d2614);border:1px solid light-dark(#f0d9a0,#5a4a1f);border-radius:12px;padding:8px 12px;font-size:14px;margin:0 0 10px}
.share{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}
#map{height:300px;border-radius:12px;margin-top:12px;border:1px solid var(--line);z-index:0}
.leaflet-container{font:13px "Noto Sans KR",sans-serif}
.mk{background:var(--red);color:#fff;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;font-weight:700;border:2px solid #fff;box-shadow:0 1px 4px #0006}
.all{margin-top:12px}
.all summary{cursor:pointer;font-weight:700}
.rl{display:grid;gap:4px;margin-top:8px;list-style:none;padding:0}
.rl li{display:grid;grid-template-columns:24px minmax(0,1fr) 46px;gap:8px;align-items:center;font-size:14px}
.rl .bar{height:8px;border-radius:4px;background:var(--soft);overflow:hidden;margin-top:2px}.rl .bar i{display:block;height:100%}
.rl small{color:var(--mut)}
.rl a{color:var(--ink);text-decoration:none}.rl a:hover{text-decoration:underline}
.mut{color:var(--mut);font-size:13.5px}
details.how{margin-top:16px;border:1px solid var(--line);border-radius:14px;padding:10px 14px;background:var(--card)}
details.how summary{cursor:pointer;font-weight:700}
details.how h3{font-size:15px;margin:12px 0 2px}details.how p{margin:0 0 6px;font-size:14.5px}
footer{color:var(--mut);font-size:13.5px;margin-top:20px}
.dock{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--line);box-shadow:0 -4px 16px #0002;padding:8px max(4vw,14px);display:flex;align-items:center;gap:10px}
.dock img,.dock .ph{width:44px;height:44px;border-radius:8px;object-fit:cover;flex:none;background:var(--soft);display:grid;place-items:center;font-size:22px}
.dock div{flex:1;line-height:1.25;font-size:14px}.dock b{font-size:16px}
.dock .btn{flex:none}
@media(min-width:960px){.dock{display:none}main{padding-bottom:36px}}
.toast{position:fixed;left:50%;bottom:80px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:20px;font-size:14px;z-index:50}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (forced-colors:active){.pic[aria-pressed=true]{outline:3px solid Highlight}}
</style>%HEAD_TAIL%</head><body><main>
<div class="top"><p class="crumbs"><a href="./" data-t="back">← Korea this week map</a> · <a href="neighborhoods.html" data-t="nav_nb">Neighborhoods</a> · <a href="trip-planner.html" data-t="nav_tp">Trip planner</a> · <a href="quiet-days.html" data-t="nav_qd">Quiet days</a> · <a href="transport-guide.html" data-t="nav_tr">Getting around</a></p>
<div class="lang" role="group" aria-label="Language"><button data-l="en" aria-pressed="true">EN</button><button data-l="ko" aria-pressed="false">한국어</button></div></div>
<h1 data-t="h1">Where should I stay?</h1>
<p class="sub" data-t="sub">Tap the photos you like and answer a few quick questions. You get the 3 neighborhoods that suit you, why, and what you give up.</p>
<div class="grid">
<section class="panel left" aria-labelledby="qh">
<h2 id="qh" class="sr" data-t="qh">Your trip</h2>
<div class="q"><p class="ql" id="q_city" data-t="q_city">Which city?</p><div class="row" id="city" role="group" aria-labelledby="q_city"></div></div>
<div class="q"><p class="ql"><span id="q_pic" data-t="q_pic">Tap the places you like the look of</span><small data-t="q_pic_s">as many as you like</small></p><div class="pics" id="pics" role="group" aria-labelledby="q_pic"></div></div>
<div class="q"><p class="ql"><span id="q_do" data-t="q_do">What do you want to do most?</span><small data-t="q_do_s">up to 3</small></p><div class="row" id="do" role="group" aria-labelledby="q_do"></div></div>
<div class="q"><p class="ql" id="q_eve" data-t="q_eve">Your evenings</p><div class="row" id="eve" role="group" aria-labelledby="q_eve"></div></div>
<div class="q"><p class="ql" id="q_who" data-t="q_who">Who's coming?</p><div class="row" id="who" role="group" aria-labelledby="q_who"></div></div>
<div class="q"><p class="ql" id="q_bud" data-t="q_bud">Budget for the room</p><div class="row" id="bud" role="group" aria-labelledby="q_bud"></div></div>
<div class="q"><p class="ql" id="q_first" data-t="q_first">First time in Korea?</p><div class="row" id="first" role="group" aria-labelledby="q_first"></div></div>
<div class="q"><p class="ql"><span id="q_x" data-t="q_x">Also important</span><small data-t="q_x_s">optional</small></p><div class="row" id="xtra" role="group" aria-labelledby="q_x"></div></div>
<p class="mut" style="margin:10px 0 0"><button class="btn" id="reset" type="button" data-t="reset">Start again</button></p>
</section>
<section class="panel right res" id="res" aria-labelledby="rh" aria-live="polite">
<h2><span id="rh" data-t="rh">Your best neighborhoods</span><small id="rsub"></small></h2>
<p class="hint" id="hint" hidden></p>
<div class="cards" id="cards"></div>
<div class="share"><button class="btn pri" id="sh" type="button" data-t="share">Share my result</button><button class="btn" id="img" type="button" data-t="save">Save as image</button></div>
<div id="map" role="img" aria-label="Map of the neighborhoods"></div>
<details class="all"><summary data-t="all">All neighborhoods, best match first</summary><ol class="rl" id="rl"></ol></details>
</section>
</div>
<details class="how"><summary data-t="how_h">How the match works, and common questions</summary><div id="how"></div><div id="faq" lang="en">%FAQ%</div></details>
<footer id="foot"></footer>
</main>
<div class="dock" id="dock" hidden></div>
<script src="vendor/leaflet.js"></script>
<script>
{
const D=%DATA%;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={en:{back:'← Korea this week map',nav_nb:'Neighborhoods',nav_tp:'Trip planner',nav_qd:'Quiet days',nav_tr:'Getting around',
h1:'Where should I stay?',sub:'Tap the photos you like and answer a few quick questions. You get the 3 neighborhoods that suit you, why, and what you give up.',qh:'Your trip',
q_city:'Which city?',q_pic:'Tap the places you like the look of',q_pic_s:'as many as you like',q_do:'What do you want to do most?',q_do_s:'up to 3',
q_eve:'Your evenings',q_who:"Who's coming?",q_bud:'Budget for the room',q_first:'First time in Korea?',q_x:'Also important',q_x_s:'optional',reset:'Start again',
city:{seoul:'Seoul',busan:'Busan',jeju:'Jeju'},eve:{early:'Early nights',drink:'Dinner and a drink',late:'Out late'},who:{solo:'Solo or friends',couple:'Couple',family:'With kids or parents'},
bud:{1:'Saving',2:'Mid-range',3:'Treat myself'},first:{y:'Yes',n:'Been before'},xtra:{air:'Easy from the airport',ktx:'KTX day trips'},
rh:'Your best neighborhoods',rh0:'Good first-time bases',hint0:'Popular bases to start with. Tap a few photos or answers and the list changes.',
of:n=>`of ${n} areas`,match:'match',give:'Trade-off:',air:'Airport:',ktx:'KTX trains stop here.',st:'Station:',guide:'Area guide',hotels:'Hotels here',
share:'Share my result',save:'Save as image',copied:'Link copied',all:'All neighborhoods, best match first',
r_like:'You liked this photo',r_tag:t=>t,r_calm:'Calm at night',r_late:'Late bars and food',r_cheap:'Cheaper rooms',r_lux:'Upscale hotels',r_mid:'Mid-range rooms',r_fam:'Easy with kids',
r_first:'Central for first-timers',r_local:'Local feel',r_air:'Easy from the airport',r_ktx:'KTX station',r_couple:'Good for couples',
photo:'Photo',card_t:'My best neighborhoods in',card_f:'Find yours: navaltool.com/korea/where-to-stay.html',
how_h:'How the match works, and common questions',
how:`<p><b>How we pick.</b> Each neighborhood has a short profile: what there is to do (shopping, food, history and so on), how calm it is at night, how much nightlife there is, typical room prices compared with the rest of the city, how good a base it is for a first visit and with children, and how easy it is to reach from the airport. Your answers and the photos you tap are scored against these profiles. Photos count for the place itself and for places like it.</p><p><b>It is a starting point.</b> The profiles are our own judgement from visiting and reading about each area, not a ranking of hotels. Read the area guide before you book. Room prices change with dates and events, so compare a few hotels.</p><p><b>Hotel links.</b> "Hotels here" opens a search on Klook. If you book through it, NavalTool may earn a small commission at no cost to you.</p>`,
foot:'Photos: Korea Tourism Organization (KOGL Type 1, free to reuse with credit). Map: © OpenStreetMap contributors. Neighborhood profiles: NavalTool, December 2026.'},
ko:{back:'← 이번 주 한국 지도',nav_nb:'동네 안내',nav_tp:'여행 계획표',nav_qd:'덜 붐비는 날',nav_tr:'교통 안내',
h1:'어디에 묵을까?',sub:'마음에 드는 사진을 누르고 몇 가지만 고르면, 나에게 맞는 동네 3곳과 이유, 아쉬운 점을 보여 줘요.',qh:'내 여행',
q_city:'어느 도시?',q_pic:'마음에 드는 곳을 눌러 보세요',q_pic_s:'몇 개든 좋아요',q_do:'가장 하고 싶은 것',q_do_s:'최대 3개',
q_eve:'저녁 시간',q_who:'누구와 가요?',q_bud:'숙소 예산',q_first:'한국은 처음인가요?',q_x:'이것도 중요해요',q_x_s:'선택',reset:'처음부터',
city:{seoul:'서울',busan:'부산',jeju:'제주'},eve:{early:'일찍 쉬어요',drink:'저녁에 한잔',late:'늦게까지 놀아요'},who:{solo:'혼자·친구',couple:'커플',family:'아이·부모님과'},
bud:{1:'아껴요',2:'보통',3:'좋은 곳'},first:{y:'처음이에요',n:'와 봤어요'},xtra:{air:'공항에서 가깝게',ktx:'KTX 당일치기'},
rh:'나에게 맞는 동네',rh0:'처음 가기 좋은 동네',hint0:'우선 많이 찾는 동네예요. 사진이나 답을 몇 개 누르면 바뀌어요.',
of:n=>`${n}곳 중`,match:'일치',give:'아쉬운 점:',air:'공항:',ktx:'KTX가 서요.',st:'역:',guide:'동네 안내',hotels:'이 동네 숙소',
share:'결과 공유',save:'이미지로 저장',copied:'링크를 복사했어요',all:'모든 동네 (잘 맞는 순)',
r_like:'고른 사진',r_tag:t=>t,r_calm:'밤에 조용함',r_late:'늦게까지 술집·야식',r_cheap:'숙소가 싼 편',r_lux:'고급 호텔',r_mid:'보통 가격대',r_fam:'아이와 편함',
r_first:'첫 여행에 좋은 위치',r_local:'현지 분위기',r_air:'공항에서 가까움',r_ktx:'KTX 역',r_couple:'커플에게 좋음',
photo:'사진',card_t:'나에게 맞는 동네',card_f:'나도 찾기: navaltool.com/korea/where-to-stay.html',
how_h:'고르는 방식과 자주 묻는 질문',
how:`<p><b>고르는 방식.</b> 동네마다 할 거리(쇼핑, 맛집, 역사 등), 밤에 얼마나 조용한지, 밤 문화, 도시 안에서의 숙소 가격대, 첫 여행과 아이 동반에 좋은지, 공항에서 가기 쉬운지를 적은 짧은 정보가 있어요. 고른 답과 사진을 이 정보와 비교해 점수를 매겨요. 사진은 그 동네와 비슷한 동네에 모두 점수를 줘요.</p><p><b>출발점으로 쓰세요.</b> 동네 정보는 직접 다니고 찾아본 저희 판단이고 호텔 순위가 아니에요. 예약 전에 동네 안내를 읽어 보세요. 숙소 가격은 날짜와 행사에 따라 바뀌니 여러 곳을 비교하세요.</p><p><b>숙소 링크.</b> "이 동네 숙소"는 클룩 검색을 열어요. 이 링크로 예약하면 NavalTool이 작은 수수료를 받을 수 있지만 내는 돈은 같아요.</p>`,
foot:'사진: 한국관광공사 (공공누리 제1유형, 출처 표시 후 자유 이용). 지도: © OpenStreetMap 기여자. 동네 정보: NavalTool, 2026년 12월.'}};
let lang=(()=>{const h=/[#&]lang=(en|ko)/.exec(location.hash);if(h)return h[1];try{const s=localStorage.getItem('nt_ws_lang');if(s)return s}catch(e){}return 'en'})();
const t=k=>T[lang][k];
const nm=a=>lang==='ko'?a.ko:a.en, nm2=a=>lang==='ko'?a.en:a.ko;
const byS={};D.areas.forEach(a=>byS[a.s]=a);
const EMO={shop:'🛍',food:'🍜',night:'🌙',history:'🏯',art:'🎨',nature:'🌳',kpop:'🎤',market:'🧺',view:'🌅',beach:'🏖'};
const tagL=k=>lang==='ko'?D.tags[k][2]:D.tags[k][1];
const S={city:'seoul',like:[],do:[],eve:'',who:'',bud:'',first:'',x:[]};
let map,layer,toastT;
const cityAreas=()=>D.areas.filter(a=>a.c===S.city);
const picks=()=>{const b=[...(D.picks[S.city]||cityAreas().map(a=>a.s))];S.like.forEach(s=>{if(!b.includes(s))b.push(s)});return b.map(s=>byS[s]).filter(Boolean)};
const tagsFor=()=>Object.keys(D.tags).filter(k=>cityAreas().some(a=>a.t.includes(k)));
const answered=()=>S.like.length||S.do.length||S.eve||S.who||S.bud||S.first||S.x.length;

// ---------- scoring: each answered question gives a 0..1 fit, weighted; the match is the weighted average
function score(a){
 const F=[];const R=[];const add=(w,f,r)=>{F.push([w,Math.max(0,Math.min(1,f))]);if(r&&f>=.75)R.push(r)};
 if(S.do.length){const hit=S.do.filter(k=>a.t.includes(k));add(3,hit.length/S.do.length);hit.forEach(k=>R.push(EMO[k]+' '+tagL(k)))}
 if(S.like.length){let f=0;if(S.like.includes(a.s))f=1;else S.like.forEach(s=>{const b=byS[s];const sh=b.t.filter(k=>a.t.includes(k)).length;f=Math.max(f,.85*sh/Math.max(b.t.length,a.t.length)+.1*(1-Math.abs(b.q-a.q)/3))});add(3,f,S.like.includes(a.s)?'♥ '+t('r_like'):'')}
 if(S.eve==='early')add(2,a.q/3*.7+(1-a.n/3)*.3,t('r_calm'));
 if(S.eve==='drink')add(2,1-Math.abs(a.n-1.8)/2.2);
 if(S.eve==='late')add(2,a.n/3,t('r_late'));
 if(S.who==='family')add(1.5,a.fam/2*.8+(1-a.n/3)*.2,t('r_fam'));
 if(S.who==='couple')add(1.5,.45+a.q/6+(a.t.includes('view')||a.t.includes('art')?.2:0),'');
 if(S.who==='solo')add(1.5,.5+a.n/6,'');
 if(S.bud==='1')add(2,1-(a.p-1)/2,t('r_cheap'));
 if(S.bud==='2')add(2,1-Math.abs(a.p-2)/2,'');
 if(S.bud==='3')add(2,.35+.65*(a.p-1)/2,t('r_lux'));
 if(S.first==='y')add(1.5,a.f/2,t('r_first'));
 if(S.first==='n')add(1.5,.55+(2-a.f)/4.4,a.f===0?t('r_local'):'');
 if(S.x.includes('air'))add(1.5,D.air[a.air][2]/3,t('r_air'));
 if(S.x.includes('ktx'))add(1.5,a.ktx?1:.15,a.ktx?t('r_ktx'):'');
 if(!F.length)add(1,.55+a.f/4.5);
 const w=F.reduce((s,x)=>s+x[0],0);return {a,pct:Math.round(100*F.reduce((s,x)=>s+x[0]*x[1],0)/w),why:[...new Set(R)].slice(0,4)};
}
function ranked(){return cityAreas().map(score).sort((x,y)=>y.pct-x.pct||y.a.f-x.a.f||x.a.en.localeCompare(y.a.en))}
const lvl=p=>p>=85?5:p>=72?4:p>=60?3:p>=45?2:1;

// ---------- questions
function chips(id,items,cur,multi){$(id).innerHTML=items.map(([v,l,dis])=>`<button type="button" class="chip" data-v="${esc(v)}" aria-pressed="${multi?cur.includes(v):cur===v}"${dis?' disabled':''}>${esc(l)}</button>`).join('')}
function drawQ(){
 chips('city',Object.keys(T.en.city).map(k=>[k,t('city')[k]]),S.city);
 $('pics').innerHTML=picks().map(a=>{const tg=a.t.slice(0,2).map(tagL).join(' · ');return `<button type="button" class="pic" data-v="${a.s}" aria-pressed="${S.like.includes(a.s)}" aria-label="${esc(nm(a)+', '+tg)}">${a.img?`<img src="${esc(a.img)}" alt="" loading="lazy" width="360" height="270">`:`<span class="ph" aria-hidden="true">${EMO[a.t[0]]}</span>`}<span>${esc(nm(a))}<br><small style="opacity:.85">${esc(tg)}</small></span></button>`}).join('');
 const tg=tagsFor();S.do=S.do.filter(k=>tg.includes(k));
 chips('do',tg.map(k=>[k,EMO[k]+' '+tagL(k),S.do.length>=3&&!S.do.includes(k)]),S.do,true);
 chips('eve',Object.keys(T.en.eve).map(k=>[k,t('eve')[k]]),S.eve);
 chips('who',Object.keys(T.en.who).map(k=>[k,t('who')[k]]),S.who);
 chips('bud',['1','2','3'].map(k=>[k,t('bud')[k]]),S.bud);
 chips('first',['y','n'].map(k=>[k,t('first')[k]]),S.first);
 chips('xtra',Object.keys(T.en.xtra).filter(k=>k!=='ktx'||S.city!=='jeju').map(k=>[k,t('xtra')[k]]),S.x,true);
}
function onChip(e){const b=e.target.closest('button');if(!b||b.disabled)return;const id=e.currentTarget.id,v=b.dataset.v;
 const tog=(arr,max)=>{const i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else if(!max||arr.length<max)arr.push(v)};
 if(id==='city'){if(S.city!==v){S.city=v;S.like=[];S.x=S.x.filter(k=>k!=='ktx'||v!=='jeju')}}
 else if(id==='pics')tog(S.like);else if(id==='do')tog(S.do,3);else if(id==='xtra')tog(S.x);
 else{const k={eve:'eve',who:'who',bud:'bud',first:'first'}[id];S[k]=S[k]===v?'':v}
 const focusV=v;drawQ();
 const nb=$(id).querySelector(`[data-v="${CSS.escape(focusV)}"]`);if(nb)nb.focus({preventScroll:true});
 update()}
['city','pics','do','eve','who','bud','first','xtra'].forEach(id=>$(id).addEventListener('click',onChip));

// ---------- results
function cardHTML(r,i,any){const a=r.a,ai=D.air[a.air];
 return `<article class="card"><div class="img">${a.img?`<img src="${esc(a.img)}" alt="${esc(nm(a))}" loading="lazy" width="720" height="405">`:`<span class="ph" aria-hidden="true">${a.t.slice(0,2).map(k=>EMO[k]).join(' ')}</span>`}<span class="rk">${i+1}</span>${a.pt?`<span class="cr">${esc(t('photo'))}: ${esc(a.pt)} · KTO</span>`:''}</div>
 <div class="body"><h3>${esc(nm(a))} <small>${esc(nm2(a))} · ${esc(t('city')[a.c])}</small></h3>
 ${any?`<div class="meter"><div class="bar"><i style="width:${r.pct}%"></i></div><b>${r.pct}%</b> ${esc(t('match'))}</div>`:''}
 ${r.why.length?`<div class="tags">${r.why.map(w=>`<span class="tag ok">${esc(w)}</span>`).join('')}</div>`:''}
 <p class="why">${esc(a.why[lang==='ko'?1:0])}</p>
 <p class="con"><b>${esc(t('give'))}</b> ${esc(a.con[lang==='ko'?1:0])}</p>
 <p class="fact">✈️ ${esc(ai[lang==='ko'?1:0])}${a.ktx?' · 🚄 '+esc(t('ktx')):''}</p>
 <div class="acts"><a href="${a.s}.html">${esc(t('guide'))} →</a><a class="pri" href="${esc(a.k)}" target="_blank" rel="sponsored noopener">🏨 ${esc(t('hotels'))}</a></div></div></article>`}
function update(){
 const R=ranked(),top=R.slice(0,3),any=answered();
 $('rh').textContent=any?t('rh'):t('rh0');$('rsub').textContent=t('of')(R.length);
 $('hint').hidden=!!any;$('hint').textContent=t('hint0');
 $('cards').innerHTML=top.map((r,i)=>cardHTML(r,i,any)).join('');
 $('rl').innerHTML=R.map((r,i)=>`<li><span>${i+1}</span><div><a href="${r.a.s}.html">${esc(nm(r.a))}</a> <small>${esc(r.a.t.map(k=>EMO[k]).join(''))}</small><div class="bar"><i style="width:${r.pct}%;background:var(--l${lvl(r.pct)})"></i></div></div><b>${any?r.pct+'%':''}</b></li>`).join('');
 const a=top[0].a;$('dock').hidden=false;
 $('dock').innerHTML=`${a.img?`<img src="${esc(a.img)}" alt="">`:`<span class="ph">${EMO[a.t[0]]}</span>`}<div><small>${esc(any?t('rh'):t('rh0'))}</small><br><b>1. ${esc(nm(a))}</b>${any?' · '+top[0].pct+'%':''}${top[1]?` <small>· 2. ${esc(nm(top[1].a))}</small>`:''}</div><a class="btn pri" href="#res">↓</a>`;
 drawMap(R);hash();
}
function drawMap(R){if(!window.L)return;
 if(!map){map=L.map('map',{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);layer=L.layerGroup().addTo(map)}
 layer.clearLayers();
 R.slice().reverse().forEach(r=>{const i=R.indexOf(r),a=r.a,tip=`${i+1}. ${nm(a)} · ${r.pct}%`;
  const m=i<3?L.marker([a.lat,a.lng],{icon:L.divIcon({className:'',html:`<span class="mk">${i+1}</span>`,iconSize:[26,26],iconAnchor:[13,13]}),title:tip,zIndexOffset:1000-i})
   :L.circleMarker([a.lat,a.lng],{radius:7,weight:1.5,color:'#fff',fillColor:getComputedStyle(document.documentElement).getPropertyValue('--l'+lvl(r.pct)).trim(),fillOpacity:.95});
  m.bindPopup(`<b>${esc(tip)}</b><br><a href="${a.s}.html">${esc(t('guide'))} →</a>`).addTo(layer)});
 const pts=R.slice(0,Math.min(6,R.length)).map(r=>[r.a.lat,r.a.lng]);map.fitBounds(pts,{padding:[28,28],maxZoom:13});
}
function hash(){const h=['c='+S.city];if(S.like.length)h.push('p='+S.like.join(','));if(S.do.length)h.push('t='+S.do.join(','));
 ['eve','who','bud','first'].forEach(k=>{if(S[k])h.push(k[0]+'='+S[k])});if(S.x.length)h.push('x='+S.x.join(','));h.push('lang='+lang);
 history.replaceState(null,'','#'+h.join('&'))}
function readHash(){const h=new URLSearchParams(location.hash.slice(1));if(T.en.city[h.get('c')])S.city=h.get('c');
 const ok=a=>byS[a]&&byS[a].c===S.city;S.like=(h.get('p')||'').split(',').filter(ok);S.do=(h.get('t')||'').split(',').filter(k=>D.tags[k]).slice(0,3);
 const pick=(k,vals)=>{const v=h.get(k[0]);return vals.includes(v)?v:''};S.eve=pick('eve',['early','drink','late']);S.who=pick('who',['solo','couple','family']);S.bud=pick('bud',['1','2','3']);S.first=pick('first',['y','n']);
 S.x=(h.get('x')||'').split(',').filter(k=>T.en.xtra[k])}
function toast(m){let e=document.querySelector('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>e.remove(),2200)}
$('sh').addEventListener('click',async()=>{const top=ranked().slice(0,3).map(r=>nm(r.a)).join(', ');const text=`${t('card_t')} ${t('city')[S.city]}: ${top}`;
 if(navigator.share){try{await navigator.share({title:document.title,text,url:location.href});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(location.href);toast(t('copied'))}catch(e){prompt('',location.href)}});
$('img').addEventListener('click',async()=>{const R=ranked().slice(0,3),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#fffdf7';g.fillRect(0,0,W,H);g.fillStyle='#d7263d';g.fillRect(0,0,W,14);
 g.fillStyle='#16181d';g.font='700 54px "Noto Sans KR",sans-serif';g.fillText(`${t('card_t')} ${t('city')[S.city]}`,60,110);
 const load=src=>new Promise(r=>{if(!src)return r(null);const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src});
 const ims=await Promise.all(R.map(r=>load(r.a.img)));
 R.forEach((r,i)=>{const y=160+i*380,x=60,w=W-120,h=340;g.save();g.beginPath();g.roundRect(x,y,w,h,28);g.clip();g.fillStyle='#e9e5da';g.fillRect(x,y,w,h);
  const im=ims[i];if(im){const s=Math.max(w/im.width,h/im.height),iw=im.width*s,ih=im.height*s;g.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih)}
  const gr=g.createLinearGradient(0,y+h*.35,0,y+h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.78)');g.fillStyle=gr;g.fillRect(x,y,w,h);g.restore();
  g.fillStyle='#d7263d';g.beginPath();g.arc(x+50,y+50,30,0,7);g.fill();g.fillStyle='#fff';g.font='700 34px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(i+1,x+50,y+62);g.textAlign='left';
  let fs=58;do{g.font=`700 ${fs}px "Noto Sans KR",sans-serif`;fs-=2}while(g.measureText(nm(r.a)).width>w-60&&fs>30);g.fillText(nm(r.a),x+30,y+h-80);g.font='500 30px "Noto Sans KR",sans-serif';g.fillText(`${r.pct}% ${t('match')} · ${r.a.t.map(k=>tagL(k)).slice(0,3).join(' · ')}`,x+30,y+h-32)});
 g.fillStyle='#5d6470';g.font='500 28px "Noto Sans KR",sans-serif';g.fillText(t('card_f'),60,H-40);if(ims.some(Boolean)){g.font='400 20px "Noto Sans KR",sans-serif';g.textAlign='right';g.fillText('Photos: KTO (KOGL Type 1)',W-60,H-40);g.textAlign='left'}
 c.toBlob(async b=>{const f=new File([b],'where-to-stay.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='where-to-stay.png';l.click();setTimeout(()=>URL.revokeObjectURL(u),4000)},'image/png')});
$('reset').addEventListener('click',()=>{Object.assign(S,{like:[],do:[],eve:'',who:'',bud:'',first:'',x:[]});drawQ();update()});
function i18n(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>{const v=t(e.dataset.t);if(typeof v==='string')e.textContent=v});
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));$('how').innerHTML=t('how');$('foot').textContent=t('foot');$('faq').hidden=lang==='ko'}
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;try{localStorage.setItem('nt_ws_lang',lang)}catch(_){}i18n();drawQ();update()});
readHash();i18n();drawQ();update();
}
</script>%NTFOOT%</body></html>
"""

if __name__ == "__main__":
    main()
