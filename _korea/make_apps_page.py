#!/usr/bin/env python3
"""Build korea/apps.html (English) and korea/apps-ko.html (Korean) from _korea/data/apps.json.

The /korea/ pages are hand-written static HTML, so this script writes finished
files that are committed as they are. Edit the JSON (facts, links, dates) or the
text below, then run:  python3 _korea/make_apps_page.py
"""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "_korea" / "data" / "apps.json").read_text(encoding="utf-8"))
SITE = "https://navaltool.com"
E = html.escape

T = {
    "en": {
        "file": "apps.html",
        "title": "Apps to install before you visit Korea (2026): what works with a foreign phone and card",
        "desc": "Which Korea travel apps work with a foreign phone number, in English and with an overseas card. Maps, taxis, translation, trains, payments and food, checked December 2026, with picks for each step of your trip.",
        "h1": "Apps to install before you fly to Korea",
        "checked": "Checked {d}. Apps change often, so tap an app to see the source and date.",
        "short": "Short version",
        "short_txt": "Install these five before you leave home. Everything else you can add when you need it.",
        "tiles": [("{nfn} of {n}", "apps work with a foreign phone number or need no number"), ("{ncd} of {n}", "apps take overseas cards or need no payment"), ("Transit only", "Google Maps still gives no walking or driving directions in Korea")],
        "s_find": "Which apps work for you",
        "s_find_sub": "Tick what matters to you. Tap any app for tips, what to do if it fails, store links and the source.",
        "search": "Search apps (taxi, 택시, KTX, Naver…)",
        "nomatch": "No app matches. Try a category such as taxi, map or food.",
        "all": "All",
        "f_fn": "Works with a foreign number",
        "f_cd": "Takes overseas cards",
        "os_any": "Any phone", "os_ios": "iPhone", "os_and": "Android",
        "share": "Share this view", "copied": "Link copied",
        "cols": ["App", "Foreign number", "English", "Overseas card"],
        "lab": {"y": "Yes", "p": "Partly", "n": "No", "u": "Not confirmed", "x_phone": "Not needed", "x_card": "No payment", "x_en": "—"},
        "legend": "✓ yes · △ partly or sometimes fails · ✕ no · ? not confirmed by the company · — not needed",
        "count": "{k} of {n} apps shown",
        "tip": "Tip", "fallback": "If it doesn't work", "note": "Note", "source": "Source", "checked_on": "checked", "store_ios": "App Store", "store_and": "Google Play", "store_and_search": "Google Play (search)", "ios_only": "iPhone only", "nostore": "Nothing to install: use the wallet app you already have.",
        "must": "Must have", "limited": "Limited",
        "s_trip": "Your trip, step by step",
        "s_trip_sub": "The first pick for each moment, with a backup if it fails.",
        "pick": "Use", "backup": "Backup", "see": "See also",
        "s_check": "Before you fly: 8-point checklist",
        "s_check_sub": "Ticks are saved on this device.",
        "check_done": "{k} of {n} done", "copy_list": "Copy list", "reset": "Clear ticks",
        "s_changes": "What changed in 2026",
        "s_skip": "Apps you can skip",
        "s_more": "More Korea guides",
        "s_src": "Sources",
        "disclaimer": "This page is a free guide, not advice from any app company. Facts were checked on the date shown from official pages and recent reports; a few are marked as not confirmed. Payment and sign-up rules change without notice, so check inside the app before you rely on it. Store links go to the official App Store and Google Play pages; there are no affiliate links.",
        "nav_map": "← Korea this week map", "nav_lang": "한국어",
        "rel": [("transport-guide.html", "🚇", "Getting around", "T-money, subway, buses, taxis"), ("booking-guide.html", "📱", "Booking without a Korean number", "Naver passport verification, restaurants, KTX"), ("scams-guide.html", "💸", "Don't overpay", "Taxi meters, tax refunds, tourist traps"), ("phrases.html", "🗣", "Phrase cards", "Show your phone to the driver or waiter"), ("pharmacies.html", "💊", "Pharmacies open now", "Night and weekend pharmacies")],
        "send": "Sending this to a friend who is visiting Korea? Use Share this view above.",
    },
    "ko": {
        "file": "apps-ko.html",
        "title": "한국 여행 필수 앱 2026: 외국 번호·해외 카드로 되는 앱 비교",
        "desc": "외국인 여행자가 한국에서 쓸 앱을 외국 번호 가입, 영어 지원, 해외 카드 결제 기준으로 비교했어요. 지도, 택시, 번역, 기차, 결제, 배달까지 2026년 12월 확인, 여행 단계별 추천 포함.",
        "h1": "한국 오기 전에 깔아 둘 앱",
        "checked": "{d} 확인. 앱 정책은 자주 바뀌니, 앱을 눌러 출처와 확인 날짜를 보세요.",
        "short": "한 줄 요약",
        "short_txt": "출국 전에 이 다섯 개만 깔아 두세요. 나머지는 필요할 때 받으면 돼요.",
        "tiles": [("{n}개 중 {nfn}개", "외국 번호로 가입되거나 번호가 필요 없는 앱"), ("{n}개 중 {ncd}개", "해외 카드로 결제되거나 결제가 필요 없는 앱"), ("대중교통만", "구글 지도는 한국에서 아직 도보·자동차 길찾기가 안 돼요")],
        "s_find": "나에게 맞는 앱 찾기",
        "s_find_sub": "필요한 조건을 고르세요. 앱을 누르면 팁, 안 될 때 대안, 스토어 링크, 출처가 나와요.",
        "search": "앱 검색 (택시, taxi, KTX, ㄴㅇㅂ…)",
        "nomatch": "맞는 앱이 없어요. 택시, 지도, 배달 같은 분류로 찾아보세요.",
        "all": "전체",
        "f_fn": "외국 번호로 되는 앱",
        "f_cd": "해외 카드 되는 앱",
        "os_any": "모든 폰", "os_ios": "아이폰", "os_and": "안드로이드",
        "share": "이 화면 공유", "copied": "링크를 복사했어요",
        "cols": ["앱", "외국 번호", "영어", "해외 카드"],
        "lab": {"y": "돼요", "p": "일부", "n": "안 돼요", "u": "미확인", "x_phone": "필요 없음", "x_card": "결제 없음", "x_en": "—"},
        "legend": "✓ 돼요 · △ 일부만 되거나 가끔 실패 · ✕ 안 돼요 · ? 회사가 확인해 주지 않음 · — 필요 없음",
        "count": "{n}개 중 {k}개 표시",
        "tip": "팁", "fallback": "안 될 때", "note": "참고", "source": "출처", "checked_on": "확인", "store_ios": "App Store", "store_and": "Google Play", "store_and_search": "Google Play (검색)", "ios_only": "아이폰 전용", "nostore": "설치할 건 없어요. 쓰던 지갑 앱을 그대로 쓰면 돼요.",
        "must": "필수", "limited": "제한적",
        "s_trip": "여행 순서별 추천",
        "s_trip_sub": "상황마다 먼저 쓸 앱과, 안 될 때 쓸 대안이에요.",
        "pick": "추천", "backup": "대안", "see": "함께 보기",
        "s_check": "출국 전 체크리스트 8가지",
        "s_check_sub": "체크한 내용은 이 기기에 저장돼요.",
        "check_done": "{n}개 중 {k}개 완료", "copy_list": "목록 복사", "reset": "체크 지우기",
        "s_changes": "2026년에 바뀐 것",
        "s_skip": "안 받아도 되는 앱",
        "s_more": "다른 한국 여행 안내",
        "s_src": "출처",
        "disclaimer": "이 페이지는 무료 안내이며 앱 회사의 공식 안내가 아니에요. 표시한 날짜에 공식 페이지와 최근 보도로 확인했고, 확인되지 않은 내용은 따로 표시했어요. 결제·가입 규정은 예고 없이 바뀌니 앱 안에서 다시 확인하세요. 스토어 링크는 공식 App Store와 Google Play 페이지이며 제휴 링크는 없어요.",
        "nav_map": "← Korea this week 지도", "nav_lang": "English",
        "rel": [("transport-guide.html", "🚇", "교통 안내 (영문)", "티머니, 지하철, 버스, 택시"), ("booking-guide.html", "📱", "한국 번호 없이 예약하기 (영문)", "네이버 여권 인증, 식당, KTX"), ("scams-guide.html", "💸", "바가지 주의 (영문)", "택시 미터기, 택스 리펀드, 관광지 함정"), ("phrases.html", "🗣", "보여 주는 한국어 카드", "기사님이나 점원에게 화면을 보여 주세요"), ("pharmacies.html", "💊", "지금 문 연 약국", "야간·주말 약국")],
        "send": "한국에 오는 외국인 친구에게 보내려면 위의 '이 화면 공유'를 누르세요. 친구에게는 영어 페이지 링크를 보내는 게 좋아요.",
    },
}

# Steps of a trip: pick ids, backup ids, and links to other /korea/ pages.
TRIP = [
    ("✈", {"en": "Before you fly", "ko": "출국 전"}, ["kakaotalk", "papago", "naver-map"], ["emergency-ready"],
     {"en": "Sign up for KakaoTalk and Naver while your home SIM can get SMS codes. Download Papago's offline Korean pack.", "ko": "본국 유심으로 문자를 받을 수 있을 때 카카오톡과 네이버에 가입하고, 파파고 한국어 오프라인 팩을 받아 두세요."}, [("booking-guide.html", {"en": "Naver passport verification", "ko": "네이버 여권 인증 (영문)"})]),
    ("🛬", {"en": "At the airport", "ko": "공항 도착"}, ["mobiletmoney", "wowpass"], ["namane"],
     {"en": "Get a transit card first. iPhone: add T-money to Apple Wallet. Otherwise buy a T-money card at a convenience store, or a WOWPASS or NAMANE card at the kiosks.", "ko": "교통카드부터 준비하세요. 아이폰은 애플 지갑에 티머니를 넣고, 아니면 편의점 티머니 카드나 키오스크의 와우패스·나마네 카드를 사세요."}, [("transport-guide.html", {"en": "Which transit card", "ko": "교통카드 고르기 (영문)"})]),
    ("🚇", {"en": "Getting around the city", "ko": "시내 이동"}, ["naver-map", "kakaometro"], ["kakaomap", "google-maps"],
     {"en": "Naver Map shows the exit number and walking route. Tap your card when you get off the bus too.", "ko": "네이버 지도에서 출구 번호와 도보 경로를 보세요. 버스는 내릴 때도 카드를 찍어야 환승 할인이 돼요."}, [("transport-guide.html", {"en": "Getting around", "ko": "교통 안내 (영문)"})]),
    ("🚕", {"en": "Taking a taxi", "ko": "택시 타기"}, ["k-ride", "uber"], ["taba", "kakao-t"],
     {"en": "Calling through an app puts the fare and route on record. On the street, check the meter is running.", "ko": "앱으로 부르면 요금과 경로가 기록돼요. 길에서 탈 때는 미터기가 켜졌는지 확인하세요."}, [("scams-guide.html", {"en": "Don't overpay", "ko": "바가지 주의 (영문)"}), ("phrases.html", {"en": "Taxi phrase cards", "ko": "택시 표현 카드"})]),
    ("🍜", {"en": "Eating", "ko": "식사"}, ["catchtable", "baemin"], ["shuttle", "naver-map"],
     {"en": "Book popular places on CATCHTABLE Global or Naver. For delivery, use your hotel's Korean address.", "ko": "인기 식당은 캐치테이블 글로벌이나 네이버로 예약하세요. 배달은 숙소의 한글 주소로 주문하세요."}, [("phrases.html", {"en": "Restaurant phrase cards", "ko": "식당 표현 카드"})]),
    ("🚄", {"en": "Between cities", "ko": "도시 간 이동"}, ["korail-plus", "klook"], ["bustago"],
     {"en": "KTX, including the former SRT from Suseo, is sold in KORAIL+. If your card fails, use Klook, Korail's English site or the station counter. Bus terminal counters take overseas cards.", "ko": "수서발 옛 SRT를 포함한 KTX는 KORAIL+에서 팔아요. 카드가 안 되면 클룩, 코레일 영문 사이트, 역 창구를 쓰세요. 버스 터미널 창구는 해외 카드를 받아요."}, [("booking-guide.html", {"en": "Booking guide", "ko": "예약 안내 (영문)"})]),
    ("🎟", {"en": "Concerts and tours", "ko": "공연·투어"}, ["nol-world", "klook"], ["creatrip"],
     {"en": "Make your account and test payment well before tickets go on sale.", "ko": "티켓 오픈 전에 가입과 결제 시험을 미리 해 두세요."}, [("./", {"en": "What's on this week", "ko": "이번 주 행사 지도"})]),
    ("🆘", {"en": "If something goes wrong", "ko": "문제가 생기면"}, ["emergency-ready", "visitkorea"], [],
     {"en": "119 fire and ambulance, 112 police, 1330 tourist help line with interpreters.", "ko": "화재·구급 119, 경찰 112, 통역이 되는 관광 안내 1330."}, [("pharmacies.html", {"en": "Pharmacies open now", "ko": "지금 문 연 약국"})]),
]

CHECK = [
    ("kakao", {"en": "KakaoTalk installed and signed up with your home number", "ko": "카카오톡 설치, 본국 번호로 가입"}),
    ("naver", {"en": "Naver account made; passport verification done if you want to book", "ko": "네이버 가입, 예약하려면 여권 인증까지"}),
    ("papago", {"en": "Papago offline Korean pack downloaded", "ko": "파파고 한국어 오프라인 팩 받기"}),
    ("taxi", {"en": "Card added in one taxi app (k.ride, Uber or TABA)", "ko": "택시 앱 하나(k.ride·우버·TABA)에 카드 등록"}),
    ("tmoney", {"en": "Transit card plan: Apple Wallet T-money, or buy a card on arrival", "ko": "교통카드 준비: 애플 지갑 티머니 또는 도착 후 구매"}),
    ("address", {"en": "Hotel's Korean address and phone number saved in your phone", "ko": "숙소의 한글 주소와 전화번호 저장"}),
    ("cash", {"en": "Some cash in won for top-ups and small shops", "ko": "충전과 작은 가게용 원화 현금 조금"}),
    ("emergency", {"en": "Emergency Ready App installed, language and region set", "ko": "Emergency Ready App 설치, 언어·지역 설정"}),
]

SYM = {"y": "✓", "p": "△", "n": "✕", "u": "?", "x": "—"}


def label(t, col, v):
    if v == "x":
        return t["lab"]["x_" + col]
    return t["lab"][v]


def cell(t, col, v):
    return f'<span class="st s-{v}" title="{E(label(t, col, v))}"><b aria-hidden="true">{SYM[v]}</b>{E(label(t, col, v))}</span>'


def stores(t, a, lang):
    if a.get("nostore"):
        return f'<p class="mut">{E(t["nostore"])}</p>'
    out = []
    if a.get("ios"):
        out.append(f'<a class="store" href="{E(a["ios"])}" target="_blank" rel="noopener">{E(t["store_ios"])}</a>')
    if a.get("android"):
        lab = t["store_and_search"] if "/store/search" in a["android"] else t["store_and"]
        out.append(f'<a class="store" href="{E(a["android"])}" target="_blank" rel="noopener">▶ {E(lab)}</a>')
    if a.get("ios_only"):
        out.append(f'<span class="mut">{E(t["ios_only"])}</span>')
    return '<div class="stores">' + "".join(out) + "</div>"


def app_row(t, a, lang):
    cats = DATA["categories"]
    c = cats[a["cat"]]
    nm = a["name"]
    sub = a["ko"] if lang == "en" else (a["ko"] if a["ko"] != a["name"] else "")
    badge = ""
    if a.get("must"):
        badge = f'<span class="bdg must">{E(t["must"])}</span>'
    elif a.get("limited"):
        badge = f'<span class="bdg lim">{E(t["limited"])}</span>'
    title = f'{E(nm)}' if lang == "en" else f'{E(a["ko"])}' if a["ko"] != a["name"] else E(nm)
    second = E(a["ko"]) if lang == "en" else (E(nm) if a["ko"] != a["name"] else "")
    srcs = "".join(f'<li><a href="{E(u)}" target="_blank" rel="noopener">{E(n)}</a> <span class="mut">({E(d)})</span></li>' for n, u, d in a["src"])
    note = f'<p><b>{E(t["note"])}:</b> {E(a["note"][lang])}</p>' if a.get("note") else ""
    return f'''<details class="app" id="app-{a["id"]}" data-id="{a["id"]}">
<summary><span class="nm"><span class="ic" aria-hidden="true">{c["icon"]}</span><span><b>{title}</b>{badge}<small>{second}{" · " if second else ""}{E(c[lang])}</small></span></span>
<span class="c c1"><i>{E(t["cols"][1])}</i>{cell(t, "phone", a["phone"])}</span><span class="c c2"><i>{E(t["cols"][2])}</i>{cell(t, "en", a["en"])}</span><span class="c c3"><i>{E(t["cols"][3])}</i>{cell(t, "card", a["card"])}</span></summary>
<div class="det"><p>{E(a["what"][lang])}</p>
<p><b>{E(t["tip"])}:</b> {E(a["tip"][lang])}</p>
<p><b>{E(t["fallback"])}:</b> {E(a["fallback"][lang])}</p>{note}
{stores(t, a, lang)}
<p class="srcl"><b>{E(t["source"])}</b></p><ul class="srcs">{srcs}</ul></div>
</details>'''


def by_id(i):
    return next(a for a in DATA["apps"] if a["id"] == i)


def chip_app(a, lang):
    nm = a["name"] if lang == "en" else (a["ko"] if a["ko"] != a["name"] else a["name"])
    nm = nm.split(" (")[0]
    return f'<a class="ap" href="#app={a["id"]}" data-app="{a["id"]}">{E(nm)}</a>'


def build(lang):
    t = T[lang]
    apps = DATA["apps"]
    n = len(apps)
    nfn = sum(1 for a in apps if a["phone"] in ("y", "x"))
    ncd = sum(1 for a in apps if a["card"] in ("y", "x"))
    checked = DATA["checked"]
    d_disp = "11 December 2026" if lang == "en" else "2026년 12월 11일"
    other = T["ko" if lang == "en" else "en"]
    url = f"{SITE}/korea/{t['file']}"
    url_other = f"{SITE}/korea/{other['file']}"
    url_en = f"{SITE}/korea/{T['en']['file']}"

    musts = [a for a in apps if a.get("must")]
    must_html = "".join(
        f'<a class="mc" href="#app={a["id"]}" data-app="{a["id"]}"><span class="ic" aria-hidden="true">{DATA["categories"][a["cat"]]["icon"]}</span><span><b>{E(a["name"] if lang == "en" else a["ko"].split(" (")[0])}</b><small>{E(DATA["categories"][a["cat"]][lang])}{(" · " + t["os_ios"]) if a.get("ios_only") else ""}</small></span></a>'
        for a in musts)
    tiles = "".join(
        f'<div class="tile"><b>{E(v.format(n=n, nfn=nfn, ncd=ncd))}</b><span>{E(s)}</span></div>' for v, s in t["tiles"])

    cats = DATA["categories"]
    chips = f'<button type="button" class="chip on" data-cat="">{E(t["all"])}</button>' + "".join(
        f'<button type="button" class="chip" data-cat="{k}"><span aria-hidden="true">{v["icon"]}</span> {E(v[lang])}</button>' for k, v in cats.items())

    rows = "\n".join(app_row(t, a, lang) for a in apps)

    trip = []
    for i, (ic, ttl, picks, backs, txt, links) in enumerate(TRIP, 1):
        p = "".join(chip_app(by_id(x), lang) for x in picks)
        b = "".join(chip_app(by_id(x), lang) for x in backs)
        ln = " · ".join(f'<a href="{h}">{E(l[lang])}</a>' for h, l in links)
        trip.append(f'''<li class="step"><span class="dot" aria-hidden="true">{ic}</span><div><h3><span class="num">{i}</span> {E(ttl[lang])}</h3>
<p>{E(txt[lang])}</p><p class="row"><span class="k">{E(t["pick"])}</span>{p}</p>{f'<p class="row"><span class="k">{E(t["backup"])}</span>{b}</p>' if b else ""}<p class="mut see">{E(t["see"])}: {ln}</p></div></li>''')
    trip_html = "\n".join(trip)

    check_html = "".join(
        f'<li><label><input type="checkbox" data-ck="{k}"> <span>{E(v[lang])}</span></label></li>' for k, v in CHECK)

    changes = "".join(f'<li><time datetime="{c["d"]}">{c["d"]}</time><span>{E(c[lang])}</span></li>' for c in DATA["changes"])
    skip = "".join(f"<li>{s[lang]}</li>" for s in DATA["skip"])
    rel = "".join(f'<a class="rel" href="{h}"><span aria-hidden="true">{ic}</span><b>{E(a)}</b><small>{E(b)}</small></a>' for h, ic, a, b in t["rel"])

    seen, srcs = set(), []
    for a in apps:
        for nme, u, d in a["src"]:
            if u not in seen and "listing (checked)" not in nme:
                seen.add(u)
                srcs.append(f'<li><a href="{E(u)}" target="_blank" rel="noopener">{E(nme)}</a> ({E(d)})</li>')
    for nme, u, d in [("Seoul City: Climate Pass Q&A (short-term passes continue)", "https://mediahub.seoul.go.kr/archives/2019060", "2026-09"),
                      ("Seoul Economic Daily: Korail merges KTX and SRT on 1 Sept", "https://en.sedaily.com/finance/2026/08/05/korail-to-merge-ktx-and-srt-on-sept-1-cutting-fares-10", "2026-08-05"),
                      ("Asia Economy: subway kiosks take overseas cards", "https://view.asiae.co.kr/en/article/2026031609113223115", "2026-03-16")]:
        srcs.append(f'<li><a href="{E(u)}" target="_blank" rel="noopener">{E(nme)}</a> ({E(d)})</li>')
    src_html = "".join(srcs)

    # data for the filter script (no long text)
    js_data = [{k: a.get(k) for k in ("id", "name", "ko", "cat", "alias", "phone", "card", "ios", "android", "nostore")} for a in apps]
    js_text = {k: t[k] for k in ("count", "copied", "check_done", "nomatch")}
    js_text["checklist"] = [v[lang] for _, v in CHECK]
    js_text["title"] = t["s_check"]
    js_text["cats"] = {k: v[lang] for k, v in cats.items()}

    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "name": t["title"], "url": url, "description": t["desc"], "inLanguage": lang, "dateModified": checked,
         "isPartOf": {"@type": "WebSite", "name": "NavalTool", "url": SITE + "/"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "NavalTool", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Korea this week", "item": SITE + "/korea/"},
            {"@type": "ListItem", "position": 3, "name": t["h1"], "item": url}]},
        {"@type": "ItemList", "name": t["h1"], "itemListElement": [
            {"@type": "ListItem", "position": i, "name": a["name"]} for i, a in enumerate(apps, 1)]}]}

    page = f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(t["title"])}</title>
<meta name="description" content="{E(t["desc"])}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{url_en}">
<link rel="alternate" hreflang="ko" href="{SITE}/korea/{T["ko"]["file"]}">
<link rel="alternate" hreflang="x-default" href="{url_en}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(t["title"])}"><meta property="og:description" content="{E(t["desc"])}"><meta property="og:url" content="{url}"><meta name="twitter:card" content="summary">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#111418);--ink:light-dark(#16181d,#eceef2);--mut:light-dark(#5d6470,#9aa3b0);--soft:light-dark(#f3f1ea,#1b2027);--red:#d7263d;--jade:light-dark(#0b7a5c,#3fc29b);--amber:light-dark(#9a5b00,#f0b450);--bad:light-dark(#b8202f,#ff7a85);--line:light-dark(#e3e1da,#2a313a);--card:light-dark(#fff,#161b21)}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 "Noto Sans KR",system-ui,sans-serif}}
main{{max-width:1080px;margin:0 auto;padding:clamp(16px,3.5vw,40px) 16px}}
a{{color:var(--red)}}h1{{font:400 clamp(28px,5.5vw,44px)/1.12 "Black Han Sans",sans-serif;margin:8px 0 8px}}
h2{{font-size:22px;margin:38px 0 4px}}h3{{font-size:17px;margin:0 0 4px}}.mut{{color:var(--mut);font-size:14px}}
.top{{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}}.lang{{margin-left:auto;font-weight:700;text-decoration:none;border:1px solid var(--line);border-radius:16px;padding:3px 11px}}
.hero{{display:grid;gap:14px;grid-template-columns:1fr;margin-top:12px}}@media(min-width:880px){{.hero{{grid-template-columns:1.35fr 1fr}}}}
.box{{background:var(--soft);border-radius:16px;padding:14px 16px}}.box h2{{margin:0 0 2px;font-size:17px}}
.musts{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}}
.mc{{display:flex;gap:9px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px 10px;color:var(--ink);text-decoration:none;min-height:48px}}.mc:hover{{border-color:var(--red)}}
.mc b{{display:block;line-height:1.2}}.mc small,.nm small{{display:block;color:var(--mut);font-size:12.5px;line-height:1.3}}.ic{{font-size:22px;line-height:1}}
.tiles{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}}@media(min-width:880px){{.tiles{{grid-template-columns:1fr}}}}
.tile{{background:var(--soft);border-radius:14px;padding:10px 12px}}.tile b{{display:block;font-size:20px;line-height:1.2}}.tile span{{font-size:13px;color:var(--mut);line-height:1.35;display:block}}
@media(max-width:520px){{.tiles{{grid-template-columns:1fr}}.tile{{display:flex;gap:10px;align-items:baseline}}.tile b{{font-size:17px;white-space:nowrap}}}}
.tools{{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0 8px;border-bottom:1px solid var(--line)}}
.srch{{position:relative;max-width:460px}}.srch input{{width:100%;font:inherit;padding:10px 38px 10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);min-height:44px}}
.srch .x{{position:absolute;right:4px;top:4px;width:36px;height:36px;border:0;background:none;color:var(--mut);font-size:20px;cursor:pointer;display:none}}
.dd{{position:absolute;left:0;right:0;top:100%;margin:4px 0 0;padding:4px;list-style:none;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.15);display:none;z-index:9}}
.dd li{{padding:9px 10px;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;gap:8px}}.dd li small{{color:var(--mut)}}.dd li.on,.dd li:hover{{background:var(--soft)}}.dd li.none{{cursor:default;color:var(--mut)}}
.chips{{display:flex;gap:6px;overflow-x:auto;padding:8px 0 2px;scrollbar-width:none}}.chip,.seg button,.tg{{font:inherit;font-size:14px;white-space:nowrap;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:18px;padding:6px 12px;cursor:pointer;min-height:36px}}
.chip.on,.seg button.on{{background:var(--ink);color:var(--bg);border-color:var(--ink)}}
.opts{{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding-top:6px}}.tg{{display:inline-flex;gap:6px;align-items:center}}.tg input{{width:17px;height:17px;accent-color:var(--jade);margin:0}}
.seg{{display:inline-flex;gap:0}}.seg button{{border-radius:0;margin-left:-1px}}.seg button:first-child{{border-radius:18px 0 0 18px}}.seg button:last-child{{border-radius:0 18px 18px 0}}
.share{{margin-left:auto;font:inherit;font-size:14px;background:none;border:0;color:var(--red);cursor:pointer;font-weight:700;min-height:36px}}
.legend{{font-size:13px;color:var(--mut);margin:8px 0 0}}.cnt{{font-size:13px;color:var(--mut);margin:4px 0 6px}}
.hd,.app summary{{display:grid;grid-template-columns:minmax(0,1fr) 120px 120px 120px;gap:8px;align-items:center}}
.hd{{font-size:12.5px;color:var(--mut);padding:8px 10px;border-bottom:1px solid var(--line)}}
.app{{border-bottom:1px solid var(--line)}}.app summary{{list-style:none;cursor:pointer;padding:10px;border-radius:10px}}.app summary::-webkit-details-marker{{display:none}}
.app summary:hover{{background:var(--soft)}}.app[open] summary{{background:var(--soft)}}.app:target summary,.app.flash summary{{outline:2px solid var(--red)}}
.nm{{display:flex;gap:10px;align-items:center;min-width:0}}.nm b{{margin-right:6px}}
.c i{{display:none}}.st{{display:inline-flex;gap:5px;align-items:center;font-size:13.5px;font-weight:500}}.st b{{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;font-size:13px;flex:none}}
.s-y{{color:var(--jade)}}.s-y b{{background:color-mix(in srgb,var(--jade) 16%,transparent)}}.s-p{{color:var(--amber)}}.s-p b{{background:color-mix(in srgb,var(--amber) 18%,transparent)}}
.s-n{{color:var(--bad)}}.s-n b{{background:color-mix(in srgb,var(--bad) 15%,transparent)}}.s-u,.s-x{{color:var(--mut)}}.s-u b{{border:1.5px dashed var(--mut)}}.s-x b{{background:var(--soft)}}
.bdg{{font-size:11.5px;font-weight:700;border-radius:8px;padding:1px 7px;vertical-align:2px}}.bdg.must{{background:var(--red);color:#fff}}.bdg.lim{{border:1px solid var(--amber);color:var(--amber)}}
.det{{padding:4px 12px 14px 46px;font-size:15px}}.det p{{margin:6px 0}}
.stores{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 4px}}.store{{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border-radius:10px;background:var(--ink);color:var(--bg);text-decoration:none;font-weight:700;font-size:14px}}
.srcl{{margin-top:10px!important;font-size:13px}}.srcs{{margin:2px 0 0;padding-left:18px;font-size:13px}}
@media(max-width:700px){{.hd{{display:none}}.app summary{{grid-template-columns:repeat(3,1fr);gap:4px 6px}}.nm{{grid-column:1/-1}}.c{{display:flex;flex-direction:column;gap:1px}}.c i{{display:block;font-style:normal;font-size:11.5px;color:var(--mut)}}.st{{font-size:13px}}.det{{padding:4px 6px 14px}}}}
.empty{{padding:20px 10px;color:var(--mut);display:none}}
.trip{{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:12px}}@media(min-width:880px){{.trip{{grid-template-columns:1fr 1fr}}}}
.step{{display:flex;gap:12px;background:var(--soft);border-radius:16px;padding:14px}}.step .dot{{font-size:24px;width:44px;height:44px;flex:none;display:grid;place-items:center;background:var(--card);border-radius:50%}}
.num{{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:12px;vertical-align:2px}}.step p{{margin:4px 0;font-size:15px}}
.row{{display:flex;flex-wrap:wrap;gap:6px;align-items:center}}.row .k{{font-size:12.5px;color:var(--mut);min-width:52px}}.ap{{font-size:14px;font-weight:700;text-decoration:none;background:var(--card);border:1px solid var(--line);color:var(--ink);border-radius:16px;padding:4px 11px}}.ap:hover{{border-color:var(--red)}}.see{{font-size:13.5px}}
.ck{{list-style:none;padding:0;margin:12px 0 8px;display:grid;gap:6px}}@media(min-width:760px){{.ck{{grid-template-columns:1fr 1fr}}}}
.ck label{{display:flex;gap:10px;align-items:flex-start;background:var(--soft);border-radius:12px;padding:10px 12px;cursor:pointer;min-height:48px}}.ck input{{width:20px;height:20px;margin:2px 0 0;accent-color:var(--jade);flex:none}}.ck input:checked+span{{color:var(--mut);text-decoration:line-through}}
.bar{{height:8px;background:var(--soft);border-radius:4px;overflow:hidden;max-width:420px}}.bar i{{display:block;height:100%;width:0;background:var(--jade);transition:width .25s}}
.ckb{{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:8px}}.ckb button{{font:inherit;font-size:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:6px 12px;cursor:pointer;min-height:38px}}
.chg{{list-style:none;padding:0;margin:12px 0;border-left:3px solid var(--line)}}.chg li{{position:relative;padding:4px 0 10px 18px}}.chg li::before{{content:"";position:absolute;left:-7.5px;top:11px;width:12px;height:12px;border-radius:50%;background:var(--red)}}.chg time{{display:block;font-size:13px;color:var(--mut);font-weight:700}}
.skip li{{margin:4px 0}}.rels{{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px;margin-top:10px}}.rel{{display:block;background:var(--soft);border-radius:14px;padding:12px;text-decoration:none;color:var(--ink)}}.rel span{{font-size:20px}}.rel b{{display:block}}.rel small{{color:var(--mut);font-size:13px}}
.toast{{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:8px 16px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none}}.toast.on{{opacity:1}}
@media print{{.tools,.toast,.ckb,.rels,.lang{{display:none}}.app .det{{display:block}}}}
</style><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<script>
window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}
gtag('consent','default',{{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}});
gtag('consent','default',{{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],wait_for_update:500}});
try{{var c=localStorage.getItem('nt_consent');if(c)gtag('consent','update',{{analytics_storage:c,ad_storage:c,ad_user_data:c,ad_personalization:c}});}}catch(e){{}}
gtag('js',new Date());gtag('config','G-J9FYN22C56');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-J9FYN22C56"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5115778350829365" crossorigin="anonymous"></script>
</head><body><main>
<p class="mut top"><a href="./">{E(t["nav_map"])}</a> · <a href="booking-guide.html">Booking</a> · <a href="transport-guide.html">Getting around</a> · <a href="scams-guide.html">Don't overpay</a> · <a href="phrases.html">Phrases</a><a class="lang" href="{other["file"]}" hreflang="{"ko" if lang == "en" else "en"}" lang="{"ko" if lang == "en" else "en"}">{E(t["nav_lang"])}</a></p>
<h1>{E(t["h1"])}</h1>
<p class="mut">{E(t["checked"].format(d=d_disp))}</p>
<div class="hero"><div class="box"><h2>{E(t["short"])}</h2><p class="mut" style="margin:0">{E(t["short_txt"])}</p><div class="musts">{must_html}</div></div>
<div class="tiles">{tiles}</div></div>

<h2 id="find">{E(t["s_find"])}</h2>
<p class="mut">{E(t["s_find_sub"])}</p>
<div class="tools">
<div class="srch"><input id="q" type="search" autocomplete="off" placeholder="{E(t["search"])}" aria-label="{E(t["search"])}" role="combobox" aria-expanded="false" aria-controls="dd"><button type="button" class="x" id="qx" aria-label="Clear">×</button><ul class="dd" id="dd" role="listbox"></ul></div>
<div class="chips" id="chips">{chips}</div>
<div class="opts"><label class="tg"><input type="checkbox" id="ffn"> {E(t["f_fn"])}</label><label class="tg"><input type="checkbox" id="fcd"> {E(t["f_cd"])}</label>
<span class="seg" id="os"><button type="button" class="on" data-os="">{E(t["os_any"])}</button><button type="button" data-os="ios">{E(t["os_ios"])}</button><button type="button" data-os="and">{E(t["os_and"])}</button></span>
<button type="button" class="share" id="share">↗ {E(t["share"])}</button></div>
</div>
<p class="legend">{E(t["legend"])}</p>
<p class="cnt" id="cnt" aria-live="polite">{E(t["count"].format(k=n, n=n))}</p>
<div class="hd" aria-hidden="true"><span>{E(t["cols"][0])}</span><span>{E(t["cols"][1])}</span><span>{E(t["cols"][2])}</span><span>{E(t["cols"][3])}</span></div>
<div id="list">
{rows}
</div>
<p class="empty" id="empty">{E(t["nomatch"])}</p>
<p class="mut">{E(t["send"])}</p>

<h2 id="trip">{E(t["s_trip"])}</h2>
<p class="mut">{E(t["s_trip_sub"])}</p>
<ol class="trip">
{trip_html}
</ol>

<h2 id="checklist">{E(t["s_check"])}</h2>
<p class="mut">{E(t["s_check_sub"])}</p>
<div class="bar" aria-hidden="true"><i id="ckbar"></i></div>
<ul class="ck" id="ck">{check_html}</ul>
<div class="ckb"><span id="ckn" class="mut" aria-live="polite"></span><button type="button" id="ckcopy">{E(t["copy_list"])}</button><button type="button" id="ckreset">{E(t["reset"])}</button></div>

<h2>{E(t["s_changes"])}</h2>
<ol class="chg">{changes}</ol>

<h2>{E(t["s_skip"])}</h2>
<ul class="skip">{skip}</ul>

<h2>{E(t["s_more"])}</h2>
<div class="rels">{rel}</div>

<h2>{E(t["s_src"])}</h2>
<ul class="mut">{src_html}</ul>
<p class="mut">{E(t["disclaimer"])}</p>
</main><div class="toast" id="toast" role="status"></div>
<p class="nt-foot" style="text-align:center;font-size:13px;color:#7a8594;margin:28px 0 18px">Korea this week is part of <a href="/">NavalTool</a>, free marine and travel tools · <a href="/privacy.html">Privacy</a> · <a href="/contact.html">Contact</a></p>
<script id="appdata" type="application/json">{json.dumps({"apps": js_data, "t": js_text}, ensure_ascii=False)}</script>
<script>{SCRIPT}</script>
</body></html>
'''
    (ROOT / "korea" / t["file"]).write_text(page, encoding="utf-8")
    return t["file"]


SCRIPT = r"""
(function(){
var D=JSON.parse(document.getElementById('appdata').textContent),A=D.apps,T=D.t;
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var st={cat:'',fn:0,cd:0,os:'',q:''};
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
function cho(s){var o='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i)-44032;o+=(c>=0&&c<11172)?CHO[Math.floor(c/588)]:s[i];}return o;}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[\s.\-+·()/']/g,'');}
A.forEach(function(a){a.keys=[norm(a.name),norm(a.ko),norm(T.cats[a.cat])].concat((a.alias||'').split(' ').map(norm));a.cho=norm(cho(a.ko+' '+(a.alias||'')));});
function score(a,q){if(!q)return 1;var best=0;a.keys.forEach(function(k){if(!k)return;if(k===q)best=Math.max(best,100);else if(k.indexOf(q)===0)best=Math.max(best,70);else if(k.indexOf(q)>0)best=Math.max(best,40);});
 if(!best&&/^[ㄱ-ㅎ]+$/.test(q)&&a.cho.indexOf(q)>=0)best=30;return best;}
function pass(a){if(st.cat&&a.cat!==st.cat)return false;if(st.fn&&!(a.phone==='y'||a.phone==='x'))return false;if(st.cd&&!(a.card==='y'||a.card==='x'))return false;
 if(st.os==='ios'&&!a.ios&&!a.nostore)return false;if(st.os==='and'&&!a.android&&!a.nostore)return false;return true;}
function apply(){var q=norm(st.q),k=0;A.forEach(function(a){var el=document.getElementById('app-'+a.id);var ok=pass(a)&&score(a,q)>0;el.hidden=!ok;if(ok)k++;});
 $('#cnt').textContent=T.count.replace('{k}',k).replace('{n}',A.length);$('#empty').style.display=k?'none':'block';
 $$('.chip').forEach(function(b){b.classList.toggle('on',b.dataset.cat===st.cat)});$$('#os button').forEach(function(b){b.classList.toggle('on',b.dataset.os===st.os)});
 $('#ffn').checked=!!st.fn;$('#fcd').checked=!!st.cd;$('#qx').style.display=st.q?'block':'none';save();}
function save(){var p=[];if(st.cat)p.push('cat='+st.cat);if(st.fn)p.push('fn=1');if(st.cd)p.push('cd=1');if(st.os)p.push('os='+st.os);
 var h=p.length?'#'+p.join('&'):'';if(location.hash!==h)history.replaceState(null,'',h||location.pathname);}
function load(){var h=location.hash.slice(1);if(!h||h.indexOf('=')<0)return null;var o={};h.split('&').forEach(function(kv){var p=kv.split('=');o[p[0]]=decodeURIComponent(p[1]||'')});
 if(o.cat&&T.cats[o.cat])st.cat=o.cat;st.fn=o.fn?1:0;st.cd=o.cd?1:0;if(o.os==='ios'||o.os==='and')st.os=o.os;return o.app||null;}
function openApp(id){var el=document.getElementById('app-'+id);if(!el)return;if(el.hidden){st={cat:'',fn:0,cd:0,os:'',q:''};$('#q').value='';apply();}
 el.open=true;el.classList.add('flash');setTimeout(function(){el.classList.remove('flash')},1600);
 var y=el.getBoundingClientRect().top+window.scrollY-($('.tools').offsetHeight+12);window.scrollTo({top:y,behavior:'smooth'});
 try{gtag('event','korea_app_open',{app:id})}catch(e){}}
$$('.chip').forEach(function(b){b.addEventListener('click',function(){st.cat=b.dataset.cat;apply()})});
$$('#os button').forEach(function(b){b.addEventListener('click',function(){st.os=b.dataset.os;apply()})});
$('#ffn').addEventListener('change',function(e){st.fn=e.target.checked?1:0;apply()});
$('#fcd').addEventListener('change',function(e){st.cd=e.target.checked?1:0;apply()});
document.addEventListener('click',function(e){var a=e.target.closest('a[data-app]');if(!a)return;e.preventDefault();openApp(a.dataset.app);});
// search with dropdown
var q=$('#q'),dd=$('#dd'),sel=-1,hits=[];
function drop(){var v=norm(q.value);hits=[];if(v){hits=A.map(function(a){return {a:a,s:score(a,v)}}).filter(function(x){return x.s>0}).sort(function(x,y){return y.s-x.s}).slice(0,6);}
 sel=hits.length?0:-1;if(!v){dd.style.display='none';q.setAttribute('aria-expanded','false');return;}
 dd.innerHTML=hits.length?hits.map(function(x,i){return '<li role="option" data-i="'+i+'"'+(i===sel?' class="on"':'')+'><span>'+x.a.name+'</span><small>'+x.a.ko+' · '+T.cats[x.a.cat]+'</small></li>'}).join(''):'<li class="none">'+T.nomatch+'</li>';
 dd.style.display='block';q.setAttribute('aria-expanded','true');}
function hl(){$$('#dd li').forEach(function(li,i){li.classList.toggle('on',i===sel)})}
function pick(i){var x=hits[i];if(!x)return;dd.style.display='none';q.setAttribute('aria-expanded','false');st.q=q.value;apply();openApp(x.a.id);}
q.addEventListener('input',function(){st.q=q.value;apply();drop()});
q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=Math.min(sel+1,hits.length-1);hl();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);hl();e.preventDefault()}
 else if(e.key==='Enter'){if(sel>=0){pick(sel);e.preventDefault()}}else if(e.key==='Escape'){dd.style.display='none'}});
dd.addEventListener('mousedown',function(e){var li=e.target.closest('li[data-i]');if(li){e.preventDefault();pick(+li.dataset.i)}});
q.addEventListener('blur',function(){setTimeout(function(){dd.style.display='none'},150)});
$('#qx').addEventListener('click',function(){q.value='';st.q='';apply();drop();q.focus()});
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
function copy(s){if(navigator.clipboard)navigator.clipboard.writeText(s).then(function(){toast(T.copied)},function(){prompt('',s)});else prompt('',s);}
$('#share').addEventListener('click',function(){save();var u=location.href;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});}else copy(u);});
// checklist
var KEY='nt_kapps_check',ck={};try{ck=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
var boxes=$$('#ck input');
function ckdraw(){var k=0;boxes.forEach(function(b){b.checked=!!ck[b.dataset.ck];if(b.checked)k++;});$('#ckn').textContent=T.check_done.replace('{k}',k).replace('{n}',boxes.length);$('#ckbar').style.width=(100*k/boxes.length)+'%';}
boxes.forEach(function(b){b.addEventListener('change',function(){ck[b.dataset.ck]=b.checked?1:0;try{localStorage.setItem(KEY,JSON.stringify(ck))}catch(e){}ckdraw();})});
$('#ckreset').addEventListener('click',function(){ck={};try{localStorage.removeItem(KEY)}catch(e){}ckdraw()});
$('#ckcopy').addEventListener('click',function(){var s=T.title+'\n'+T.checklist.map(function(x,i){return (ck[boxes[i].dataset.ck]?'[x] ':'[ ] ')+x}).join('\n')+'\n'+location.href.split('#')[0];copy(s)});
ckdraw();
var start=load();apply();if(!start&&/^#app-/.test(location.hash))start=location.hash.slice(5);if(start)setTimeout(function(){openApp(start)},50);
})();
"""

if __name__ == "__main__":
    for lg in ("en", "ko"):
        print("wrote korea/" + build(lg))
