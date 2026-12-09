"""Generates the site's HTML pages. Run from repo root: python3 _build/build.py
(Jekyll on GitHub Pages ignores folders starting with "_", so this is not published.)"""
import os, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "navaltool.com"
GA_ID = "G-J9FYN22C56"  # Google Analytics 4 measurement ID
NAV = {"en": [("eca-route-planner/", "ECA Route Planner"), ("hull-coefficients/", "Hull Coefficients"),
              ("swept-path/", "Swept Path"), ("admiralty-coefficient/", "Speed & Power"), ("marine-unit-converter/", "Units")],
       "ko": [("eca-route-planner/", "ECA 항로 계획"), ("hull-coefficients/", "선형 계수"),
              ("swept-path/", "회전 궤적"), ("admiralty-coefficient/", "속력·마력"), ("marine-unit-converter/", "단위 변환")]}
FOOT = {"en": ("About", "Privacy Policy", "Contact",
               "All calculations run in your browser; nothing you enter is sent to a server. Results are estimates for preliminary design and planning only. Always verify against approved stability booklets, sea trial data and class rules."),
        "ko": ("소개", "개인정보처리방침", "문의",
               "모든 계산은 브라우저 안에서만 이루어지며 입력값은 서버로 전송되지 않습니다. 결과는 초기 설계와 계획용 추정치입니다. 승인된 복원성 자료, 시운전 결과, 선급 규칙으로 반드시 확인하세요.")}
PAGES = {}
AS_OF = re.search(r"asOf:\s*'([^']+)'", (ROOT / "assets/js/navaltool-data.js").read_text()).group(1)

LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0e9aa7"/>'
        '<path d="M5 17h22l-3.2 6.2a2 2 0 0 1-1.8 1.1H10a2 2 0 0 1-1.8-1.1z" fill="#fff"/>'
        '<path d="M11 17v-5h7v5M18 14h4v3M13 12V8.5h3V12" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>'
        '<path d="M4 27.5c2 0 2-1.3 4-1.3s2 1.3 4 1.3 2-1.3 4-1.3 2 1.3 4 1.3 2-1.3 4-1.3 2 1.3 4 1.3" fill="none" stroke="#0b2545" stroke-width="1.6" stroke-linecap="round"/></svg>')

# category label and breadcrumb section for each tool page (English path -> key)
CATS = {"eca-route-planner/": "reg", "eca-fuel-planner/": "reg", "hull-coefficients/": "design",
        "admiralty-coefficient/": "design", "swept-path/": "roro", "marine-unit-converter/": "util"}
T = {"en": {"menu": "Menu", "cookies": "Cookie settings", "tools": "Tools", "home": "Home", "site": "Site",
            "cats": {"reg": "Voyage & regulations", "design": "Ship design", "roro": "Ro-Ro & cargo", "util": "Utilities"},
            "badges": ["Free, no sign-up", "Runs in your browser", "Formulas shown"],
            "data": "Regulation & price data as of", "blurb": "Free calculators for naval architects, marine engineers and ship operators. Built and checked by a naval architect."},
     "ko": {"menu": "메뉴", "cookies": "쿠키 설정", "tools": "도구", "home": "홈", "site": "사이트",
            "cats": {"reg": "항해·규정", "design": "선박 설계", "roro": "로로·화물", "util": "유틸리티"},
            "badges": ["무료, 가입 없음", "브라우저에서 계산", "공식 공개"],
            "data": "규정·가격 데이터 기준", "blurb": "조선 설계자, 기관사, 선박 운항자를 위한 무료 계산기. 조선공학 전공자가 만들고 검토합니다."}}
HEAD_RE = re.compile(r'^\s*<h1>(.*?)</h1>\s*(?:<p class="lead">(.*?)</p>)?', re.S)

def url_of(path):
    return "https://" + SITE + "/" + (path[:-10] if path.endswith("index.html") else path)

def page(path, title, desc, body, lang="en"):
    """path is the English path; Korean pages live under ko/."""
    out = path if lang == "en" else "ko/" + path
    depth = out.count("/")
    p = "../" * depth
    home = p if lang == "en" else p + "ko/"
    other = ("ko/" + path) if lang == "en" else path
    t = T[lang]
    sect = path.replace("index.html", "")
    nav = "".join(f'<a href="{home}{h}"{" class=\"on\"" if h == sect else ""}>{n}</a>' for h, n in NAV[lang])
    toggle = f'<a class="lang" href="{p}{other.replace("index.html", "")}" hreflang="{"ko" if lang == "en" else "en"}">{"한국어" if lang == "en" else "English"}</a>'
    a, pr, c, note = FOOT[lang]
    body = body.replace('{{P}}', p).replace('{{ASOF}}', AS_OF)
    if body.lstrip().startswith("<!--full-->"):
        main = body
    else:
        head = ""
        m = HEAD_RE.match(body)
        if m:
            body = body[m.end():]
            cat = CATS.get(sect)
            badges = (f'<span class="badge cat">{t["cats"][cat]}</span>' if cat else "") + "".join(f'<span class="badge">{b}</span>' for b in t["badges"]) if cat else ""
            crumbs = f'<div class="crumbs"><a href="{home}index.html">NavalTool</a> / ' + (f'{t["cats"][cat]}' if cat else t["site"]) + '</div>'
            head = (f'<section class="pagehead"><div class="wrap">{crumbs}<h1>{m.group(1)}</h1>'
                    + (f'<p class="lead">{m.group(2)}</p>' if m.group(2) else "")
                    + (f'<div class="badges">{badges}</div>' if badges else "") + '</div></section>\n')
        main = head + f'<div class="wrap">\n{body}\n</div>'
    toollinks = "".join(f'<a href="{home}{h}">{n}</a>' for h, n in NAV[lang])
    PAGES[out] = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0b2545">
<link rel="canonical" href="{url_of(out)}">
<link rel="alternate" hreflang="en" href="{url_of(path)}">
<link rel="alternate" hreflang="ko" href="{url_of("ko/" + path)}">
<link rel="alternate" hreflang="x-default" href="{url_of(path)}">
<link rel="icon" href="{p}assets/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url_of(out)}">
<meta property="og:type" content="website">
<link rel="stylesheet" href="{p}assets/style.css">
<script>
window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}
gtag('consent','default',{{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'}});
gtag('consent','default',{{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],wait_for_update:500}});
try{{var c=localStorage.getItem('nt_consent');if(c)gtag('consent','update',{{analytics_storage:c}});}}catch(e){{}}
gtag('js',new Date());gtag('config','{GA_ID}');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
<!-- AdSense: paste the AdSense <script> here after approval -->
</head>
<body>
<header class="site"><div class="wrap">
<a class="logo" href="{home}index.html">{LOGO}<span>Naval<b>Tool</b></span></a>
<button class="menu-btn" aria-label="{t["menu"]}" aria-expanded="false">&#9776;</button>
<nav>{nav}{toggle}</nav>
</div></header>
<main>
{main}
</main>
<footer class="site"><div class="wrap">
<div class="fgrid">
<div><a class="logo" href="{home}index.html" style="display:flex;align-items:center;gap:8px;color:#fff;font-weight:800;font-size:1.05rem">{LOGO.replace('<svg ', '<svg width="26" height="26" ')}<span>NavalTool</span></a><p>{t["blurb"]}</p><p class="small">{note}</p></div>
<div><h4>{t["tools"]}</h4>{toollinks}</div>
<div><h4>{t["site"]}</h4><a href="{home}about.html">{a}</a><a href="{home}privacy.html">{pr}</a><a href="{home}contact.html">{c}</a><a href="#" class="cookie-link">{t["cookies"]}</a></div>
</div>
<div class="copy"><span>&copy; 2026 NavalTool. All rights reserved.</span><span>{t["data"]} {AS_OF}</span></div>
</div></footer>
<script src="{p}assets/js/ui.js"></script>
</body>
</html>
'''

def load(name):
    return (ROOT / "_build" / "content" / name).read_text()

page("index.html", "NavalTool - Free Naval Architecture & Marine Engineering Calculators",
     "Free online calculators for naval architects, marine engineers and ship operators: ECA fuel planning (MGO/HFO), hull form coefficients, Admiralty coefficient speed-power and marine unit conversion.",
     load("index.html"))
page("eca-fuel-planner/index.html", "ECA Fuel Planner - MGO vs HFO Voyage Fuel & Cost Calculator",
     "Plan voyage fuel by leg inside and outside Emission Control Areas. Estimates MGO and HFO/VLSFO consumption, bunker cost and CO2 with the cubic speed law.",
     load("eca.html"))
page("eca-route-planner/index.html", "ECA Route Planner - Emission Control Area Distance, MGO & Scrubber Cost Calculator",
     "Pick two ports and see the sea route, distance inside SOx and NOx Emission Control Areas, MGO and VLSFO consumption, fuel cost, CO2, scrubber payback and canal fit.",
     load("eca-route.html"))
page("swept-path/index.html", "Tractor-Trailer Swept Path Simulator - Turning Radius & Off-tracking for Ro-Ro Decks",
     "Simulate a tractor-semitrailer turn: turning radius, off-tracking, swept path width, articulation angle and ramp grade check for Ro-Ro deck and terminal layout.",
     load("swept.html"))
page("hull-coefficients/index.html", "Hull Form Coefficients Calculator - Cb, Cp, Cm, Cwp & Displacement",
     "Calculate block coefficient, prismatic coefficient, midship coefficient, waterplane coefficient, displacement and TPC from main dimensions.",
     load("hull.html"))
page("admiralty-coefficient/index.html", "Admiralty Coefficient Calculator - Ship Speed, Power & Fuel",
     "Estimate required engine power and fuel consumption at a new speed or displacement with the Admiralty coefficient. Slow steaming fuel savings table.",
     load("admiralty.html"))
page("marine-unit-converter/index.html", "Marine Unit Converter - Knots, Nautical Miles, Long Tons, kW to HP",
     "Convert maritime units: knots, km/h, m/s, nautical miles, long tons, metric tonnes, kW, metric and imperial horsepower, barrels and cubic metres.",
     load("units.html"))
page("about.html", "About - NavalTool", "About NavalTool", load("about.html"))
page("privacy.html", "Privacy Policy - NavalTool", "NavalTool privacy policy", load("privacy.html"))
page("contact.html", "Contact - NavalTool", "Contact NavalTool", load("contact.html"))

KO = [
 ("index.html", "NavalTool - 무료 조선·해양 공학 계산기", "조선 설계자, 기관사, 선박 운항자를 위한 무료 온라인 계산기. ECA 연료 계획(MGO/HFO), 선형 계수, 어드미럴티 계수 속력·마력, 해양 단위 변환.", "ko/index.html"),
 ("eca-fuel-planner/index.html", "ECA 연료 계획 - MGO·HFO 항해 구간별 연료량과 비용 계산", "배출규제해역(ECA) 안팎의 항해 구간별로 MGO와 HFO/VLSFO 소모량, 벙커 비용, CO2를 추정합니다.", "ko/eca.html"),
 ("eca-route-planner/index.html", "ECA 항로 계획 - 배출규제해역 거리, MGO·스크러버 비용 계산", "두 항구를 고르면 항로, SOx·NOx 배출규제해역 통과 거리, MGO·VLSFO 소모량, 연료비, CO2, 스크러버 회수 기간, 운하 통과 여부를 보여 줍니다.", "ko/eca-route.html"),
 ("swept-path/index.html", "트레일러 회전 궤적 시뮬레이터 - 로로선 데크 회전 반경·오프트래킹", "트랙터-세미트레일러 회전을 시뮬레이션해 회전 반경, 오프트래킹, 스웹트 패스 폭, 굴절각, 램프 구배를 검토합니다.", "ko/swept.html"),
 ("hull-coefficients/index.html", "선형 계수 계산기 - 방형계수 Cb, 주형계수 Cp, 중앙단면계수 Cm, 배수량", "주요 치수로 방형계수, 주형계수, 중앙단면계수, 수선면계수, 배수량, TPC를 계산합니다.", "ko/hull.html"),
 ("admiralty-coefficient/index.html", "어드미럴티 계수 계산기 - 선박 속력, 마력, 연료 소모량", "어드미럴티 계수로 새 속력이나 배수량에서 필요한 마력과 연료 소모량을 추정하고 감속 운항 절감 효과를 봅니다.", "ko/admiralty.html"),
 ("marine-unit-converter/index.html", "해양 단위 변환기 - 노트, 해리, 롱톤, kW·마력 변환", "노트, km/h, 해리, 롱톤, 톤, kW, 마력, 배럴, 세제곱미터 등 해양 단위를 변환합니다.", "ko/units.html"),
 ("about.html", "소개 - NavalTool", "NavalTool 소개", "ko/about.html"),
 ("privacy.html", "개인정보처리방침 - NavalTool", "NavalTool 개인정보처리방침", "ko/privacy.html"),
 ("contact.html", "문의 - NavalTool", "NavalTool 문의", "ko/contact.html"),
]
for path, t, d, src in KO:
    page(path, t, d, load(src), "ko")

for path, html in PAGES.items():
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(html)

urls = ["https://%s/%s" % (SITE, p[:-10] if p.endswith("index.html") else p) for p in PAGES]
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"<url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n")
print("built", len(PAGES), "pages")
