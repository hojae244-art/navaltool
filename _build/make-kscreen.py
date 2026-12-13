#!/usr/bin/env python3
"""K-drama & K-pop places map: korea/kdrama-kpop.html (+ korea/kscreen.js for the map, filters, search and the saved list).
No photos: names, what happened there, how to get there and manners. Facts checked December 2026; pins marked
approx are within about a kilometre (outside the cities), so every place also has a Naver Map search link.
Run: python3 _build/make-kscreen.py"""
import json, math
from kpage import K, NAV, FOOT, BK, head, esc
from kplaces_data import A_LIST

from kscreen_data import P

SEOUL = {"lat": 37.5663, "lng": 126.9779}


def km(a, b):
    return math.hypot((b["lng"] - a["lng"]) * 111.32 * math.cos(math.radians(a["lat"])), (b["lat"] - a["lat"]) * 110.57)


rows = []
for (i, kind, en, ko, area, lat, lng, approx, frm, what, go, note) in P:
    p = {"lat": lat, "lng": lng}
    nb = min(A_LIST, key=lambda a: km(p, a))
    d = km(p, nb)
    rows.append(dict(id=i, k=kind, en=en, ko=ko, a=area, lat=lat, lng=lng, ap=approx, fr=frm, w=what, go=go, n=note,
                     nb=[nb["slug"], nb["en"], round(d, 1)] if d <= 3 else None, sd=round(km(SEOUL, p)) if area == "trip" else None))

CSS = """
.ks-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 4px}
.ks-top input{flex:1 1 220px;min-width:0;font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0 6px}
.chips button{flex:0 0 auto;font:inherit;font-size:14px;border:1.5px solid var(--line);border-radius:999px;background:var(--bg);color:var(--ink);padding:5px 11px;cursor:pointer}
.chips button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.ks{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
#ksMap{height:calc(100vh - 120px);max-height:720px;min-height:420px;border-radius:14px;position:sticky;top:12px;border:1px solid var(--line)}
.lg{display:flex;gap:14px;font-size:14px;margin:4px 0 8px}.lg span{display:inline-flex;align-items:center;gap:6px}
.dot{width:12px;height:12px;border-radius:50%;display:inline-block}
.pin{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}
.pin.sel{transform:scale(1.25)}
.ksl{list-style:none;padding:0;margin:0}
.ksl li{border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 10px;scroll-margin-top:12px}
.ksl li.on{border-color:var(--ink)}
.ksl h3{margin:0;font-size:17px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}.ksl h3 .ko{font-family:'Noto Sans KR',sans-serif;font-weight:500;color:var(--mut);font-size:14px}
.ksl .fr{font-size:14px;font-weight:700;margin:3px 0 0}.ksl .fr.drama{color:light-dark(#b9480f,#f7a06c)}.ksl .fr.kpop{color:light-dark(#1a62b5,#7fb5f2)}
.ksl p{margin:6px 0 0;font-size:15px}.ksl .go,.ksl .nt{font-size:14.5px;color:var(--mut)}
.ksl .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ksl .acts a,.ksl .acts button{font:inherit;font-size:14px;text-decoration:none;border:1.5px solid var(--line);border-radius:999px;padding:4px 10px;color:var(--ink);background:var(--bg);cursor:pointer}
.ksl .acts button[aria-pressed=true]{background:light-dark(#fff3d6,#3a2f12);border-color:light-dark(#e2b649,#8a6a1c)}
.ksl .meta{font-size:13px;color:var(--mut);margin-left:auto;align-self:center}
.saved{font-size:13.5px;margin:2px 0 8px}
.cnt{font-size:14px;color:var(--mut);margin:0 0 6px}
@media(max-width:860px){.ks{grid-template-columns:minmax(0,1fr)}.ks>div:last-child{order:-1}#ksMap{position:relative;top:0;height:300px;min-height:300px}}
"""

url = "https://navaltool.com/korea/kdrama-kpop.html"
title = "K-drama & K-pop places in Korea: filming spots, agencies and concert halls on one map | Korea this week"
desc = ("Goblin's breakwater, Nami Island, the Itaewon Class bridge, HYBE, SM, JYP and YG, KSPO Dome and the BTS bus stop: "
        f"{len(P)} K-drama and K-pop places on a map with how to get there and fan manners.")
nav = NAV
b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "K-drama & K-pop places", "item": url}], CSS)
b = b.replace("</style>", "</style>\n<link rel=\"stylesheet\" href=\"vendor/leaflet.css\">", 1)
b += nav + "\n"
b += ('<h1>K-drama &amp; K-pop places</h1>\n<p class="mut">Where famous drama scenes were filmed, where the big agencies are, '
      'and the halls where K-pop concerts happen, with how to get there and how to behave. Tap ☆ to keep your own list.</p>\n')
b += ('<div class="ks-top"><input id="ksQ" type="search" placeholder="Search a drama, group or place: Goblin, BTS, 남이섬…" aria-label="Search places" autocomplete="off"></div>'
      '<div class="chips" id="ksF"><button type="button" data-f="" aria-pressed="true">All</button>'
      '<button type="button" data-f="drama" aria-pressed="false">🎬 K-drama</button><button type="button" data-f="kpop" aria-pressed="false">🎤 K-pop</button>'
      '<button type="button" data-f="seoul" aria-pressed="false">In Seoul</button><button type="button" data-f="trip" aria-pressed="false">Day trips</button>'
      '<button type="button" data-f="bj" aria-pressed="false">Busan &amp; Jeju</button>'
      '<button type="button" data-f="my" aria-pressed="false" id="ksMy">☆ My list <span id="ksMyN"></span></button></div>\n')
b += ('<div class="ks"><div><p class="saved mut" id="ksSaved" hidden>💾 Your list is saved on this device. <a href="trip-planner.html">Plan the days →</a></p>'
      '<p class="cnt" id="ksN"></p><ul class="ksl" id="ksL"></ul></div>'
      '<div><div class="lg" aria-hidden="true"><span><i class="dot" style="background:#f47230"></i>K-drama</span><span><i class="dot" style="background:#257de0"></i>K-pop</span></div>'
      '<div id="ksMap" role="region" aria-label="Map of the places"></div></div></div>\n')
b += ('<section class="sec"><h2>Fan manners that matter</h2><ul>'
      '<li>Agency buildings are working offices with no tours. Take your photo and move on; waiting for artists or following them is not welcome.</li>'
      '<li>Many filming spots are in villages where people live. Do not go into houses or yards, keep quiet, and take your rubbish with you.</li>'
      '<li>Concert tickets are sold on Korean sites (Interpark/NOL, Melon Ticket, Yes24), often with a global page. Buy only from official sellers.</li></ul>'
      '<p class="more"><a href="booking-guide.html">Booking without a Korean phone →</a> · <a href="neighborhoods.html">Neighborhoods →</a> · <a href="now.html">Near me now →</a></p></section>\n')
b += BK + "\n"
b += ('<p class="mut">Written by NavalTool, December 2026. Pins marked "approx." are within about a kilometre; use the Naver Map link for exact directions. '
      'Agency addresses change when companies move. Map © OpenStreetMap contributors.</p>\n</main>\n')
b += f'<script>window.KS={json.dumps(rows, ensure_ascii=False, separators=(",", ":"))};</script>\n<script src="vendor/leaflet.js"></script>\n<script src="kscreen.js"></script>\n'
b += FOOT
(K / "kdrama-kpop.html").write_text(b)
print(f"wrote korea/kdrama-kpop.html with {len(P)} places")
