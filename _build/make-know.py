#!/usr/bin/env python3
"""Korea "Near me now" page: korea/now.html. Everything on it is worked out in the visitor's browser by korea/now.js
from the live data files (events, crowd now and forecast, closures, today's weather, pharmacies, toilets, holidays).
Run: python3 _build/make-know.py"""
from kpage import K, NAV, FOOT, head, esc

AREAS = [  # key, name, lat, lng, city
    ("myeongdong", "Myeongdong", 37.5609, 126.9858, "seoul"), ("insadong", "Insadong & palaces", 37.5740, 126.9850, "seoul"),
    ("hongdae", "Hongdae", 37.5563, 126.9236, "seoul"), ("gangnam", "Gangnam Station", 37.4979, 127.0276, "seoul"),
    ("itaewon", "Itaewon", 37.5345, 126.9946, "seoul"), ("seongsu", "Seongsu", 37.5446, 127.0559, "seoul"),
    ("ddp", "Dongdaemun (DDP)", 37.5665, 127.0092, "seoul"), ("jamsil", "Jamsil", 37.5133, 127.1001, "seoul"),
    ("yeouido", "Yeouido", 37.5219, 126.9245, "seoul"), ("haeundae", "Busan: Haeundae", 35.1587, 129.1604, "busan"),
    ("seomyeon", "Busan: Seomyeon", 35.1578, 129.0600, "busan"), ("nampo", "Busan: Nampo", 35.0979, 129.0337, "busan"),
    ("jejucity", "Jeju City", 33.4996, 126.5312, "jeju"), ("seogwipo", "Seogwipo", 33.2531, 126.5600, "jeju"),
]
CSS = """
.here{margin-top:8px}
.here .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
.here .b.p{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:700}
.here .nm{font-weight:700;font-size:16px}
.areas{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 0 2px;margin:4px 0 0}
.areas button{flex:0 0 auto;font:inherit;font-size:14px;border:1.5px solid var(--line);border-radius:999px;background:var(--bg);color:var(--ink);padding:5px 11px;cursor:pointer}
.areas button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.saved{font-size:13.5px;margin:6px 0 0}
.stat{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:15px;margin:10px 0 0}.stat b{font-weight:700}
.sec h2{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.sec h2 small{font-size:14px;font-weight:500;color:var(--mut)}
.li{list-style:none;padding:0;margin:6px 0}.li li{border-top:1px solid var(--line);padding:10px 0;display:flex;gap:10px;align-items:flex-start}.li li:first-child{border-top:0}
.li .ic{flex:0 0 28px;font-size:20px;line-height:1.3;text-align:center}.li .tx{flex:1;min-width:0}.li .tx b{display:block;font-size:16px}
.li .tx small{display:block;color:var(--mut);font-size:14px;margin-top:1px}
.li .go{flex:0 0 auto;font-size:14px;text-decoration:none;border:1.5px solid var(--line);border-radius:999px;padding:4px 10px;color:var(--ink);white-space:nowrap}
.dist{font-weight:700;color:var(--ink)}
.tg2{display:inline-block;font-size:12.5px;font-weight:700;border-radius:999px;padding:1px 8px;margin:3px 4px 0 0;background:var(--soft)}
.tg2.free{background:light-dark(#e3f4e6,#18301d);color:light-dark(#1d6b2c,#9fe0ab)}
.tg2.now{background:light-dark(#fdecee,#3a1d22);color:var(--red)}
.lv{display:inline-block;font-size:12.5px;font-weight:700;border-radius:999px;padding:1px 9px;margin-left:4px}
.lv1{background:light-dark(#e3f4e6,#18301d);color:light-dark(#1d6b2c,#9fe0ab)}.lv2{background:light-dark(#eef1f5,#222a33);color:var(--ink)}
.lv3{background:light-dark(#fff3d6,#3a2f12);color:light-dark(#8a5a00,#ffd27a)}.lv4{background:light-dark(#fdecee,#3a1d22);color:var(--red)}
.hr6{display:flex;gap:3px;margin:6px 0 0;max-width:340px}.hr6 span{flex:1;min-width:0;text-align:center;font-size:11px;color:var(--mut);background:none}
.hr6 span i{display:block;height:8px;border-radius:3px;margin-bottom:2px;background:var(--line)}
.hr6 .fq1 i{background:#7cc68a}.hr6 .fq2 i{background:#b9c2cc}.hr6 .fq3 i{background:#f2b33d}.hr6 .fq4 i{background:var(--red)}
.two2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.two2>div{min-width:0}
.help{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:8px 0}
.help a{display:block;text-decoration:none;color:var(--ink);background:var(--soft);border-radius:12px;padding:10px 12px}.help a b{display:block;font-size:20px}
.more{font-size:14.5px;margin:6px 0 0}
.empty{color:var(--mut);font-size:15px}
.linkish{font:inherit;font-size:13.5px;background:none;border:0;padding:0;color:var(--ink);text-decoration:underline;cursor:pointer}
.warn{flex-basis:100%;color:light-dark(#8a5a00,#ffd27a);font-weight:600}
.ok{color:light-dark(#1d6b2c,#9fe0ab);font-weight:600}
.gos{flex:0 0 auto;display:flex;gap:6px}
.li li.more{display:block;font-size:14.5px;padding-top:8px}
@media(max-width:700px){.two2{grid-template-columns:1fr}.li .go{padding:4px 8px}}
"""

url = "https://navaltool.com/korea/now.html"
title = "Near me now in Seoul, Busan & Jeju: what's on, crowds, open pharmacy | Korea this week"
desc = "Open it wherever you are in Korea: events on today near you, how busy nearby sights are this hour, the nearest open pharmacy and toilet, what's closed today and the numbers to call."
nav = NAV.replace('<a href="./">← Korea this week map</a>', '<a href="./">← Korea this week map</a> · <a href="now.html">Near me now</a>', 1) if "now.html" not in NAV else NAV
chips = "".join(f'<button type="button" data-a="{k}" data-lat="{la}" data-lng="{ln}" data-city="{c}" aria-pressed="false">{esc(n)}</button>' for k, n, la, ln, c in AREAS)
b = head(title, desc, url, [{"@type": "ListItem", "position": 3, "name": "Near me now", "item": url}], CSS)
b += nav + "\n"
b += ('<h1>Near me, right now</h1>\n<p class="mut">Wherever you are in Seoul, Busan or Jeju: what\'s on near you today, how busy the sights around you are this hour, '
      'the nearest open pharmacy and toilet, and what\'s closed today.</p>\n')
b += ('<div class="card here" id="here"><div class="row"><button type="button" class="b p" id="gps">📍 Use my location</button>'
      '<span class="nm" id="hereName">Pick where you are</span><a id="hereAbout" href="neighborhoods.html" hidden>About this area →</a></div>'
      f'<div class="areas" id="areas" aria-label="Areas">{chips}</div>'
      '<p class="saved mut" id="hereSaved" hidden>💾 Your last place is remembered on this device. <button type="button" class="linkish" id="forget">Forget</button></p>'
      '<div class="stat" id="stat"></div></div>\n')
b += ('<section class="sec" id="evS"><h2>On today near you <small id="evN"></small></h2><ul class="li" id="ev"><li class="empty">Loading events…</li></ul>'
      '<p class="more"><a href="./" id="evMap">All events on the map →</a></p></section>\n')
b += ('<section class="sec" id="crS"><h2>How busy around you <small id="crN"></small></h2><ul class="li" id="cr"><li class="empty">Loading crowds…</li></ul>'
      '<p class="more"><a href="quiet-days.html">Quiet days for each sight →</a></p></section>\n')
b += ('<section class="sec" id="opS"><h2>Open now, nearest first</h2><div class="two2"><div><h3>💊 Pharmacies</h3><ul class="li" id="ph"><li class="empty">Pick a place first.</li></ul></div>'
      '<div><h3>🚻 Toilets</h3><ul class="li" id="wc"><li class="empty">Pick a place first.</li></ul></div></div>'
      '<p class="more"><a href="phrases.html">What to say at the pharmacy →</a></p></section>\n')
b += '<section class="sec" id="clS"><h2>Closed today</h2><ul class="li" id="cl"><li class="empty">Loading…</li></ul></section>\n'
b += ('<section class="sec"><h2>If you need help</h2><div class="help">'
      '<a href="tel:1330"><b>1330</b>Korea Travel Hotline: 24 hours, in English, Japanese, Chinese and more</a>'
      '<a href="tel:112"><b>112</b>Police</a><a href="tel:119"><b>119</b>Fire and ambulance</a></div>'
      '<p class="mut" id="late" hidden>🚇 Late at night: Seoul subway\'s last trains leave around midnight (it depends on the line and the direction). After that, take a night bus (N routes) or a taxi.</p>'
      '<div class="acts"><a class="b" href="trip-planner.html" id="tomorrow">🗓 Plan tomorrow</a><a class="b" href="months.html" id="month">📆 This month in Korea</a></div></section>\n')
b += ('<p class="mut">Distances are straight-line, and walking times assume about 5 km/h on city streets. Events: Seoul Open Data Plaza, Korea Tourism Organization, KOPIS and our own checks. '
      'Crowds now: Seoul real-time city data; daily crowd forecast: Korea Tourism Organization. Pharmacies: National Medical Center; toilets: Seoul Open Data Plaza. '
      'Opening hours change: call ahead when it matters.</p>\n</main>\n<script src="kclimate.js"></script>\n<script src="now.js"></script>\n')
b += FOOT
(K / "now.html").write_text(b)
print("wrote korea/now.html")
