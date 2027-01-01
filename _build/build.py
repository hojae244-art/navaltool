"""Generates the site's HTML pages. Run from repo root: python3 _build/build.py
(Jekyll on GitHub Pages ignores folders starting with "_", so this is not published.)"""
import os, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "navaltool.com"
GA_ID = "G-J9FYN22C56"  # Google Analytics 4 measurement ID
ADSENSE_ID = "ca-pub-5115778350829365"  # Google AdSense publisher ID (also in /ads.txt)
AD_TAG = f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADSENSE_ID}" crossorigin="anonymous"></script>'
ICONS = {
 'queue': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V13M9 20V9M15 20V5M21 20v-9"/><path d="M2 20.5h20"/></svg>',
 'board': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h4M7 16.5h4M15 12v5M13 15l2 2 2-2"/></svg>',
 'rain': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a3.3 3.3 0 0 1 .5 6.5"/><path d="M8.5 17.5l-1 3M12.5 16l-1.5 4.5M16.5 17.5l-1 3"/></svg>',
 'tide': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v9M8.5 6.5L12 3l3.5 3.5"/><path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5S16 16 18 16s2-1.5 4-1.5M2 20.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/></svg>',
 'tariff': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/><path d="M11 16l5-5M11.5 11.5h.01M15.5 15.5h.01"/></svg>',
 'track': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="13" height="9" rx="1"/><path d="M5 8v9M8.5 8v9M12 8v9"/><circle cx="18.5" cy="7.5" r="3.5"/><path d="M21 10l2 2"/></svg>',
 'timeline': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h9M3 12h14M3 18h7"/><circle cx="15" cy="6" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></svg>',
 'calendar': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M14.5 13.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3"/></svg>',
 'portweek': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2"/><circle cx="16" cy="17" r="1.2" fill="currentColor"/></svg>',
 'anchor': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 11h8"/><path d="M4 14a8 8 0 0 0 16 0"/><path d="M4 14l-1.5 1.5M20 14l1.5 1.5"/></svg>',
 'prop': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 10c-1-3-.5-6 1.5-7 1.5 2 .5 5-1.5 7zM13.7 13c3 .5 5.3 2.5 5 4.7-2.4.3-4.6-2-5-4.7zM10.3 13c-2.4 1.8-5.4 2.2-6.8.4 1.4-2 4.5-2 6.8-.4z"/></svg>',
 'people': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="2.3"/><circle cx="16" cy="7" r="2.3"/><path d="M4 13a4 3 0 0 1 8 0M12 13a4 3 0 0 1 8 0"/><path d="M2 16h20l-2.5 4h-15z"/></svg>',
 'wave': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14l-2 4H7z"/><path d="M9 12V9h5v3"/><path d="M2 20c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/><path d="M19 4c-1 1-1 2 0 3M21 3c-1.6 1.6-1.6 3.4 0 5"/></svg>',
 'globe': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9"/></svg>',
 'quiz': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M10.3 7.6a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1"/><path d="M12 12.2v.1"/><path d="M3 18c2 1.6 4 1.6 6 0s4-1.6 6 0 4 1.6 6 0"/></svg>',
 'shipmap': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/><path d="M5.5 12.5l3-1.2 7 0 3 1.2-3 1.2h-7z" fill="currentColor" stroke="none"/></svg>',
 'distance': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7 7.5c6 1 1 7 10 9.2" stroke-dasharray="2.5 2.5"/></svg>',
 'ukc': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18M5 7l1.5 5h11L19 7"/><path d="M12 12v6M10 16l2 2 2-2"/><path d="M2 21h20" stroke-dasharray="2 2"/></svg>',
 'container': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-4 9 4v8l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v8M7.5 10v8M16.5 10v8"/></svg>',
 'draft': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9h20l-2.5 7.5a2 2 0 0 1-1.9 1.4H6.4a2 2 0 0 1-1.9-1.4z"/><path d="M5 9v9M12 9v9M19 9v9" stroke-width="1.4"/><path d="M1.5 13.5h21" stroke-dasharray="2 2"/></svg>',
 'route': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><path d="M7 17c5-1 3-7 8-9.5"/><path d="M3 9h5M3 6h3" opacity=".6"/></svg>',
 'fuel': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M3 21h13M7 8h5"/><path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/></svg>',
 'hull': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13h20l-2.5 5a2 2 0 0 1-1.8 1.1H6.3A2 2 0 0 1 4.5 18z"/><path d="M7 13V8h6v5M13 10h4v3"/><path d="M2 22c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/></svg>',
 'power': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15a9 9 0 0 1 18 0"/><path d="M12 15l4.5-5"/><circle cx="12" cy="15" r="1.4"/><path d="M3 19h18"/></svg>',
 'units': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
 'truck': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="6" width="12" height="9" rx="1"/><path d="M13.5 9h4l3 3v3h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
 'boat': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h18l-3 5H6z"/><path d="M12 3v11M12 4l6 8h-6"/><path d="M2 22c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/></svg>',
 'leaf': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/></svg>',
 'clock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M17 3.5l2.5 2.5"/></svg>',
 'rest': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16M13 13h5M13 16h3"/></svg>',
 'size': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9h14l-2 3H4z"/><path d="M2 17h20l-2.5 3H4.5z"/><path d="M5 6v3M9 4v5"/></svg>',
 'co2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6-1.2A4 4 0 0 1 17.5 18z"/><path d="M10.5 12.2a1.6 1.6 0 1 0 0 2.6M14 11.8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/></svg>',
 'book': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M8 7h7M8 10.5h5"/></svg>',
 'money': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18l-2.5 3.5h-13z"/><circle cx="12" cy="9" r="5.5"/><path d="M13.8 7.2c-.4-.6-1-.9-1.8-.9-1 0-1.8.5-1.8 1.3 0 1.8 3.7 1 3.7 2.8 0 .8-.8 1.4-1.9 1.4-.8 0-1.5-.3-1.9-.9M12 5.3v1M12 11.8v1"/></svg>',
 'fleet': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9h20l-2 3H4z"/><path d="M7 9V6h3v3M13 9V7h2"/><path d="M5 18h14l-1.5 3h-11z"/><path d="M9 18v-2.5h5V18M11.5 15.5V13"/></svg>',
 'ship3d': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15h20l-2.5 4H5z"/><path d="M6 15v-3h9v3M9 12V8h4v4M11 8V4M15 13l4-2"/></svg>',
}
# path, content file, category, icon, tint, new?, en=(menu name, card desc, <title>, meta description), ko=(...)
TOOLS = [
 ("game/", "island-voyage.html", "util", "ship3d", "s", True,
  ("The Last Voyage (Game)", "Sneak out in a sailboat, strip wrecks for scrap and come back with a gunboat. A free boat game about breaking a rogue harbour AI's blockade.",
   "The Last Voyage - Free Low-Poly Boat Action Game in Your Browser", "Play The Last Voyage free in your browser: hide from patrolling unmanned ships in a sailboat, salvage wrecks, upgrade a gunboat at the shipyard, snipe heavy ships and fight through to the Core. Works on phones."),
  ("마지막 항해 (게임)", "돛단배로 몰래 빠져나가고, 잔해로 총 달린 배를 지어 폭주한 항만 AI의 봉쇄를 뚫는 무료 로우폴리 보트 액션 게임.",
   "마지막 항해 - 브라우저로 하는 무료 보트 액션 게임", "브라우저에서 바로 하는 무료 보트 액션 게임. 돛단배로 순찰 무인선을 피해 잔해를 모으고, 조선소에서 배를 키워 강한 적을 저격하며 핵까지 돌파하세요. 휴대폰에서도 됩니다.")),
 ("container-tracking/", "container-track.html", "reg", "track", "n", True,
  ("Container Tracking", "Paste a container, B/L or booking number and it finds the shipping line, catches typos and opens that line's tracker. Shows port holidays around your ETA too.",
   "Container Tracking by Number - MSC, Maersk, CMA CGM, COSCO & More (Free) | NavalTool", "Free container tracking finder: paste one or many container, B/L or booking numbers to find the shipping line (MSC, Maersk, CMA CGM, COSCO, HMM, ONE...), validate the ISO 6346 check digit and open the carrier's own tracking page, plus port holidays around your ETA."),
  ("컨테이너 추적", "컨테이너·B/L·부킹 번호를 넣으면 선사를 찾아 오타를 검사하고 선사 추적 페이지를 열어 줘요. 도착 앞뒤 공휴일까지.",
   "컨테이너 추적·번호 조회 - 선사 찾기·추적 바로가기 (무료) | NavalTool", "무료 컨테이너 추적 도우미: 컨테이너·B/L·부킹 번호를 하나 또는 여러 개 넣으면 선사(MSC, 머스크, CMA CGM, COSCO, HMM, ONE 등)를 찾고 ISO 6346 체크 디지트로 오타를 검사한 뒤 선사 추적 페이지를 열어 줘요. 도착 예정일 앞뒤 항구 공휴일도 확인.")),
 ("ship-globe/", "ship-globe.html", "util", "globe", "", True,
  ("Ship Globe 3D", "A low-poly 3D world with ships on real trade routes. Name your ship, pick a voyage and watch it sail.",
   "Ship Globe 3D - Sail Your Ship Around the World (Free)", "Spin a cheerful low-poly 3D globe with ships moving on real trade routes. Pick a ship, name it, choose a voyage such as Busan to Rotterdam and watch it sail, with distance and days at sea."),
  ("세계 일주 항해 3D", "실제 무역 항로 위로 배들이 오가는 로우폴리 3D 지구본. 내 배에 이름을 붙이고 항로를 골라 항해시켜 보세요.",
   "세계 일주 항해 3D - 내 배를 지구본에 띄워 보기 (무료)", "실제 무역 항로를 따라 배들이 오가는 아기자기한 로우폴리 3D 지구본. 배를 고르고 이름을 붙여 부산~로테르담 같은 항로로 항해시키고, 거리와 항해 일수도 확인하세요.")),
 ("ship-personality/", "ship-personality.html", "util", "quiz", "s", True,
  ("Which Ship Are You?", "Twelve questions, sixteen possible ships. You might be an aircraft carrier. You might also be a tugboat.",
   "Which Ship Are You? Ship Personality Test (16 Types, Free)", "Take the free ship personality test: 12 quick questions match you to one of 16 ships, from aircraft carrier to tugboat, with your best match and a shareable result card. Works with MBTI types."),
  ("나는 어떤 배일까?", "질문 12개로 알아보는 선박 성격 테스트. 나는 항공모함일까, 예인선일까, 잠수함일까? 결과 카드를 공유해 보세요.",
   "나는 어떤 배일까? 선박 성격 테스트 (16유형, 무료)", "무료 선박 성격 테스트: 질문 12개로 항공모함부터 예인선까지 16가지 배 중 나와 닮은 배를 찾고, 찰떡궁합 배와 결과 카드를 공유하세요. MBTI 유형으로도 바로 확인.")),
 ("ship-on-map/", "ship-on-map.html", "util", "shipmap", "", True,
  ("Ship on Your Map", "Drop a real-size container ship, aircraft carrier or the Titanic on your street or city, turn it and share a picture.",
   "Ship on Your Map - How Big Is a Ship Compared to Your Street? (Free)", "Put a real-size ship on any place on the map: the largest container ship, cruise ship, aircraft carrier or the Titanic over your street, school or city. Drag, turn, save a picture and share."),
  ("우리 동네에 배 올려보기", "실제 크기의 컨테이너선, 항공모함, 타이타닉을 우리 동네 지도 위에 올리고 돌려 보고 사진으로 공유.",
   "우리 동네에 배 올려보기 - 배는 실제로 얼마나 클까? (무료)", "실제 크기의 배를 지도 위 어디든 올려 보세요. 초대형 컨테이너선, 크루즈선, 항공모함, 타이타닉을 우리 집, 학교, 도시 위에 겹쳐 보고 사진으로 저장·공유.")),
 ("island-ferry/", "island-sea.html", "util", "wave", "s", True,
  ("Island Ferry & Sea Today", "Korean island ferries today: sailing status, wave forecast, tides and how often each month is cancelled.",
   "Korean Island Ferry Status, Waves & Tides Today (Ulleungdo, Jeju, Udo) | NavalTool", "Free Korean island trip checker: today's ferry status, wave forecast, tide times and monthly cancellation rates for Ulleungdo, Udo, Baengnyeongdo, Heuksando and 20+ islands, with a plain go / rough / cancelled verdict."),
  ("섬 여객선·바다 날씨", "섬 가는 날 여객선 운항 상태, 파고 예보, 물때, 달별 결항 비율을 한눈에.",
   "섬 여객선 운항·파고·물때 오늘 (울릉도, 우도, 백령도) | NavalTool", "무료 섬 여행 바다 정보: 울릉도, 우도, 백령도, 흑산도 등 섬 26곳의 오늘 여객선 운항 상태, 파고 예보, 물때, 달별 결항 비율과 가기 좋은 날 판정.")),
 ("regulation-timeline/", "reg-timeline.html", "reg", "timeline", "n", True,
  ("Regulation Timeline", "Which IMO and EU rules apply to my ship, when they start, my next deadlines and the EU carbon cost each year to 2035.",
   "Shipping Regulation Timeline 2024-2035 - What Applies to My Ship? | NavalTool", "Free shipping regulation timeline: enter ship type, GT and trade to see which IMO and EU rules apply (EU ETS, FuelEU, CII, ECAs, Hong Kong Convention), your next deadlines and an estimate of EU carbon costs to 2035."),
  ("해운 규제 일정", "내 배에 적용되는 IMO·EU 규제, 시작일, 다음 기한, 2035년까지 연도별 EU 탄소 비용.",
   "해운 규제 일정 2024~2035 - 내 배에 적용되는 규제는? | NavalTool", "무료 해운 규제 일정표: 선종, 총톤수, 항로를 넣으면 EU ETS, FuelEU, CII, ECA, 홍콩협약 등 적용 규제와 다음 기한, 2035년까지 EU 탄소 비용 추정을 보여 줍니다.")),
 ("ports/", "ports.html", "reg", "anchor", "", True,
  ("Port Directory", "150 major ports: local time, next holidays, distances to the main hubs, ECA and EU rules, seasonal risks.",
   "Port Directory - Local Time, Holidays, Distances & Rules for 150 Ports | NavalTool", "Free port information pages for about 150 major ports: local time now, the next public holidays, sea distances to Shanghai, Singapore and Rotterdam, emission control area and EU rules, and seasonal weather risks."),
  ("항구 정보", "주요 항구 150곳: 현지 시각, 다가오는 공휴일, 주요 항구까지 거리, ECA·EU 규제, 계절 위험.",
   "항구 정보 - 주요 항구 150곳의 현지 시각, 공휴일, 거리, 규제 | NavalTool", "무료 항구 정보: 주요 항구 약 150곳의 지금 현지 시각, 다가오는 공휴일, 상하이·싱가포르·로테르담까지 해상 거리, 배출규제해역과 EU 규제, 계절 날씨 위험.")),
 ("port-week/", "port-week.html", "reg", "portweek", "", True,
  ("Port Week Ahead", "Which of 150 major ports close in the next 2 weeks: holidays, weekends, seasonal weather risks and rule dates. Save your ports.",
   "Port Week Ahead - Which Ports Are Closed in the Next 2 Weeks? | NavalTool", "Free port planner: public holidays and weekends at about 150 major ports for the next 1-4 weeks, seasonal risks (typhoon, monsoon, fog, ice) and upcoming IMO and EU rule dates. Save your ports, share the view, export to your calendar."),
  ("항구 2주 일정", "주요 항구 150곳 중 다음 2주에 쉬는 곳: 공휴일, 주말, 계절 날씨 위험, 규제 날짜. 내 항구 저장.",
   "항구 2주 일정 - 다음 2주에 쉬는 항구는? | NavalTool", "무료 항구 일정표: 주요 항구 약 150곳의 앞으로 1~4주 공휴일과 주말, 태풍·몬순·안개·결빙 같은 계절 위험, 다가오는 IMO·EU 규제 날짜. 내 항구 저장, 링크 공유, 달력 내보내기.")),
 ("port-holidays/", "port-holidays.html", "reg", "calendar", "", True,
  ("Port Holidays", "Public holidays and weekends in 240+ countries on one chart, the next two weeks at 150 ports, and a page for each port.",
   "Port Holiday Calendar 2026-2028 - Public Holidays in 240+ Countries | NavalTool", "Free port holiday calendar: national public holidays and weekend days for 240+ countries in 2026, 2027 and 2028. Compare the countries on your route on one chart, download calendars and plan laytime."),
  ("항구 공휴일", "240여 개 나라의 공휴일과 주말을 한 차트로. 주요 항구 150곳의 2주 일정과 항구별 정보까지 한곳에서.",
   "세계 항구 공휴일 달력 2026~2028 - 240여 개 나라 공휴일 | NavalTool", "무료 항구 공휴일 달력: 240여 개 나라의 2026, 2027, 2028년 법정 공휴일과 주말 요일. 항로의 나라를 한 차트로 비교하고, 달력 파일을 받고, 정박 기간을 계획하세요.")),
 ("beaufort-scale/", "beaufort.html", "util", "wave", "n", True,
  ("Beaufort Wind Scale", "Watch the sea build from force 0 to force 12. Each force lists the wind in knots, the wave height and the sea state.",
   "Beaufort Wind Scale - Animated Sea for Force 0 to 12 (Knots, Wave Height, Sea State)", "Beaufort wind scale with an animated sea for every force from 0 to 12: wind speed in knots, m/s, km/h and mph, wave height, sea state and what people often miss."),
  ("보퍼트 풍력계급", "풍력 0부터 12까지 바다가 어떻게 보이는지 움직이는 그림으로: 풍속, 파고, 해상 상태까지.",
   "보퍼트 풍력계급표 - 계급별 바다 모습 애니메이션 (풍속 m/s·노트, 파고, 해상 상태)", "보퍼트 풍력계급 0~12를 움직이는 바다 그림으로 봅니다. 계급별 풍속(m/s, 노트, km/h), 예상 파고, 해상 상태, 풍랑특보 기준과 놓치기 쉬운 점까지.")),
 ("seasickness/", "seasickness.html", "crew", "wave", "n", True,
  ("Seasickness Risk", "Will you get seasick? Pick the sea, month, ship and cabin and see the risk, the calmest cabin and the best month.",
   "Seasickness Risk Planner - Will I Get Seasick on a Cruise or Ferry? (Free)", "Free seasickness calculator for cruises and ferries: choose the sea area, month, ship size and cabin to see how many people feel queasy, the calmest cabin, the best month to go and tips."),
  ("뱃멀미 예측기", "뱃멀미를 할까? 바다, 달, 배, 객실을 고르면 멀미 위험, 가장 편한 객실, 덜 흔들리는 달을 알려 줘요.",
   "뱃멀미 예측기 - 크루즈·여객선에서 멀미할까? (무료)", "무료 뱃멀미 계산기: 바다, 달, 배 크기, 객실 위치를 고르면 울렁거리는 사람 비율, 가장 편한 객실, 덜 흔들리는 달, 멀미 줄이는 팁을 알려 줍니다.")),
 ("warship-builder/", "warship-builder.html", "design", "ship3d", "", True,
  ("Warship Builder 3D", "Shape a hull, fit guns, missiles, radar and a helicopter deck, then see what she weighs, how much power she needs and whether she stays upright.",
   "Warship Builder & Designer - Design Your Own Battleship in 3D (Free)", "Free 3D warship designer and battleship builder: shape a hull, fit guns, missiles, radars and a helicopter deck on a realistic ocean, and see displacement, draught, power, GM stability and range."),
  ("나만의 함정 만들기", "선체, 함포, 미사일, 레이더, 헬기 갑판을 골라 3D로 함정을 만들고 배수량·마력·복원성을 확인.",
   "나만의 함정 만들기 - 3D 군함·전함 설계 도구 (무료)", "무료 3D 함정 설계 도구: 선체를 만들고 함포, 미사일, 레이더, 헬기 갑판을 달아 실감 나는 바다 위에서 배수량, 흘수, 마력, GM, 항속 거리를 확인합니다.")),
 ("sea-distance/", "sea-distance.html", "reg", "distance", "", True,
  ("Sea Distance", "Distance between ports in nautical miles, sailing days at any speed and ETA. Compare Suez, Panama and the Cape.",
   "Sea Distance Calculator - Port to Port Distances & Sea Routes (Free)", "Free sea distance calculator for ships: nautical miles between ports, the sea route via Suez, Panama or the Cape, sailing time at any speed and ETA, plus a sea distance table for 145 major port pairs."),
  ("해상 거리", "항구 사이 거리(해리), 속력별 항해 일수와 도착 예정 시각. 수에즈·파나마·희망봉 비교.",
   "해상 거리 계산기 - 항구 간 거리·항로·항해 시간 (무료)", "무료 해상 거리 계산기: 항구 간 해리·km 거리, 수에즈·파나마·희망봉 경유 항로, 속력별 항해 시간과 ETA, 주요 항구 145쌍 해상 거리표.")),
 ("ukc-squat-calculator/", "ukc.html", "reg", "ukc", "n", True,
  ("UKC & Squat", "Under keel clearance for port entry: squat, heel and tide, the max safe speed, the lowest tide needed and when you can pass.",
   "UKC & Squat Calculator - Under Keel Clearance, Safe Speed & Tide Window (Free)", "Free under keel clearance calculator: ship squat by Barrass and Huuska (PIANC), heel, waves and water density, net UKC against the port rule, max safe speed, lowest tide needed, max draft and a tide window."),
  ("UKC·스쿼트", "입항·얕은 수로의 여유수심: 스쿼트, 횡경사, 조고를 넣으면 안전 최대 속력, 필요한 최소 조고, 통과 가능한 시간대까지.",
   "UKC·스쿼트 계산기 - 여유수심, 안전 속력, 조석 창 (무료)", "무료 여유수심(UKC) 계산기: Barrass·Huuska(PIANC) 스쿼트, 횡경사, 파랑, 수밀도를 반영한 순 UKC를 항만 기준과 비교하고 안전 최대 속력, 필요한 최소 조고, 최대 흘수, 통과 가능한 시간대를 보여 줍니다.")),
 ("container-load/", "container-load.html", "roro", "container", "s", True,
  ("Container Load", "CBM, weight and how many 20', 40' or high cube containers you need, with a 3D loading plan.",
   "Free Container Load Calculator - CBM, 20ft/40ft & 3D Plan", "Free container load calculator: total CBM and weight, number of 20ft, 40ft and 40ft high cube containers, pallets, stacking rules and a 3D loading plan."),
  ("컨테이너 적재", "CBM, 무게, 20피트·40피트·하이큐브가 몇 개 필요한지와 3D 적재도.",
   "무료 컨테이너 적재 계산기 - CBM, 20·40피트, 3D 적재도", "무료 컨테이너 적재 계산기: 총 CBM과 무게, 20피트·40피트·40피트 하이큐브 수량, 팔레트, 적층 조건, 3D 적재도.")),
 ("container-dimensions/", "container-sizes.html", "roro", "container", "n", True,
  ("Container Dimensions", "20ft, 40ft, high cube, reefer, open top and flat rack: sizes to one scale, what each carries, and whether your item fits.",
   "Shipping Container Dimensions & Types - 20ft, 40ft, High Cube Sizes Chart", "Shipping container dimensions for 12 types drawn to the same scale: 20ft, 40ft, 40ft high cube, 45ft, reefer, open top, hardtop and flat rack. Inside size, door opening, capacity and payload in metres and feet, what each type carries, a fit check for your item, and what to plan for on the road, on the ship and at arrival."),
  ("컨테이너 규격·종류", "20피트, 40피트, 하이큐브, 냉동, 오픈탑, 플랫랙: 같은 축척 그림, 종류별 쓰임, 내 짐이 들어가는지.",
   "컨테이너 규격과 종류 - 20피트·40피트·하이큐브 크기 한눈에 보기", "컨테이너 12종의 규격을 같은 축척으로 비교합니다: 20피트, 40피트, 40피트 하이큐브, 45피트, 냉동, 오픈탑, 하드탑, 플랫랙. 안쪽 크기, 문 열림, 용적, 최대 적재 무게, 종류별 쓰임, 내 짐이 들어가는지 확인, 도로·선박·도착 단계에서 챙길 것.")),
 ("hts-code-lookup/", "hts-lookup.html", "roro", "tariff", "n", True,
  ("HTS Code Lookup", "Find the US tariff code for a product, see the duty rate, and estimate duty and port fees on arrival.",
   "HTS Code Lookup - US Tariff Code Search & Import Duty Estimate (Free)", "Free HTS code lookup: search the current US tariff schedule by product or number, see general, Korea FTA and USMCA duty rates, and estimate duty, MPF and HMF. Updated twice a week."),
  ("HTS 코드 조회", "품목 이름으로 미국 관세 코드를 찾고, 세율과 도착할 때 낼 관세·항만 수수료를 어림해요.",
   "HTS 코드 조회 - 미국 관세율표 검색과 수입 관세 어림 계산 (무료)", "무료 HTS 코드 조회: 미국 관세율표 최신판을 품목 이름이나 번호로 검색하고, 기본 세율·한미 FTA 세율·2열 세율을 확인하고, 기본 관세와 물품 처리 수수료(MPF), 항만 유지 수수료(HMF)를 어림 계산합니다. 미국 국제무역위원회 공식 자료에서 일주일에 두 번 갱신합니다.")),
 ("draft-survey-calculator/", "draft-survey.html", "roro", "draft", "s", True,
  ("Draft Survey", "Cargo loaded or discharged from six drafts: perpendicular, quarter-mean, trim and density corrections from your hydrostatic table.",
   "Free Draft Survey Calculator - Cargo Quantity from Drafts", "Free draft survey calculator for bulk carriers: six draft readings, perpendicular corrections, quarter mean, 1st and 2nd (Nemoto) trim corrections, dock water density and deductibles, with a hull diagram, step table, B/L comparison and printable report."),
  ("드래프트 서베이", "여섯 곳 흘수로 적재·양하 화물량 계산. 수선 보정, 쿼터 민, 트림·밀도 보정을 내 배 수선표로.",
   "무료 드래프트 서베이 계산기 - 흘수로 화물량 계산", "무료 드래프트 서베이(흘수 검정) 계산기: 여섯 곳 흘수, 수선 보정, 쿼터 민, 1·2차(네모토) 트림 보정, 부두 해수 밀도, 공제 중량을 반영해 벌크선 화물량을 계산하고 선체 측면도, 단계표, B/L 비교, 인쇄용 보고서를 제공합니다.")),
 ("boat-fuel/", "boat-fuel.html", "crew", "boat", "s", True,
  ("Boat Calculator", "How far a tank of fuel will take you, whether your propeller suits the boat, and how many people you can carry.",
   "Free Boat Fuel & Range Calculator - Fuel Burn, MPG, Speed", "Free boat fuel calculator: gallons or litres per hour, range on a tank, trip fuel and cost, hull speed, rule of thirds and the most economical rpm for planing and displacement boats."),
  ("보트 계산기", "한 탱크 항속 거리와 연료비, 프로펠러 슬립·피치, 보트 정원까지 한곳에서.",
   "무료 보트 연료·항속 거리 계산기 - 시간당 연료, 연비", "무료 보트 연료 계산기: 시간당 연료(L/h), 한 탱크 항속 거리, 항해 연료와 비용, 선체 속도, 3분의 1 규칙, 경제 rpm.")),
 ("boat-propeller-calculator/", "prop-calc.html", "crew", "prop", "s", True,
  ("Propeller Calculator", "Prop slip, theoretical speed and whether your pitch suits the engine's full-throttle rpm, with the pitch to try next.",
   "Boat Propeller Calculator - Prop Slip, Pitch & RPM (Free)", "Free boat prop calculator: propeller slip from rpm, gear ratio, pitch and GPS speed, wide-open-throttle rpm check, and how a pitch change affects rpm and top speed."),
  ("프로펠러 계산기", "프로펠러 슬립, 이론 속력, 피치가 엔진 최대 rpm에 맞는지와 다음에 써 볼 피치.",
   "보트 프로펠러 계산기 - 슬립, 피치, rpm (무료)", "무료 보트 프로펠러 계산기: rpm, 기어비, 피치, GPS 속력으로 슬립을 계산하고 최대 스로틀 rpm을 점검하며, 피치를 바꾸면 rpm과 최고 속력이 어떻게 변하는지 보여 줍니다.")),
 ("boat-capacity/", "boat-capacity.html", "crew", "people", "s", True,
  ("Boat Capacity", "How many people your boat can carry and whether people, motor, fuel and gear fit the capacity plate.",
   "Boat Capacity Calculator - How Many People Can My Boat Carry? (Free)", "Free boat capacity calculator: USCG rule of thumb length × beam ÷ 15, persons from the plate's weight capacity, and a load check for people, motor, fuel and gear."),
  ("보트 정원", "보트에 몇 명까지 탈 수 있는지, 사람·엔진·연료·짐이 정원표 적재량 안에 드는지.",
   "보트 정원 계산기 - 내 보트에 몇 명 탈 수 있을까? (무료)", "무료 보트 정원 계산기: 미국 해안경비대 경험식(길이 × 폭 ÷ 15), 최대 적재량으로 계산한 인원, 사람·엔진·연료·짐 적재 점검.")),
 ("cii-calculator/", "cii.html", "reg", "leaf", "", True,
  ("CII Rating", "Attained and required CII, A to E rating for 2023-2030 and the CO2 or speed cut needed to stay at C.",
   "CII Calculator - Carbon Intensity Indicator Rating A-E (IMO, Free)", "Free IMO Carbon Intensity Indicator (CII) calculator for ships: attained and required CII, the A-E rating for 2023-2030 with the 2027-2030 reduction factors, and the CO2 or speed cut needed to stay at C."),
  ("CII 등급", "달성·요구 CII, 2023~2030년 A~E 등급, C 등급 유지에 필요한 CO2·속력 감축.",
   "CII 계산기 - 탄소집약도 지수(CII) A~E 등급 (IMO, 무료)", "무료 IMO 탄소집약도 지수(CII) 계산기: 달성 CII, 2027~2030 감축률을 반영한 요구 CII, 선종별 A~E 등급 경계, C 등급에 필요한 CO2 감축량.")),
 ("laytime-calculator/", "laytime.html", "reg", "clock", "", True,
  ("Laytime & Demurrage", "Laytime used, demurrage or despatch with SHINC/SHEX terms, turn time and stoppages.",
   "Laytime & Demurrage Calculator - How to Calculate Laytime (SHINC, SHEX, Free)", "Free laytime and demurrage calculator with a step-by-step guide to how laytime is calculated: laytime allowed and used, demurrage or despatch, SHINC, SHEX, SATPM and Friday exclusions, turn time, holidays, deductions and a daily statement."),
  ("정박 기간·체선료", "SHINC·SHEX 조건, 턴 타임, 작업 중단을 반영한 정박 기간과 체선료·조출료.",
   "무료 레이타임·체선료 계산기 - SHINC, SHEX, 조출료", "무료 레이타임 계산기: 허용·사용 정박 기간, 체선료와 조출료, SHINC·SHEX·SATPM·금요일 제외, 턴 타임, 공휴일, 공제 시간, 일별 계산서.")),
 ("korea-port-congestion/", "korea-congestion.html", "reg", "queue", "n", True,
  ("Korean Port Congestion", "Which Korean ports are busier than usual now, how long ships stay, and what the wait could cost.",
   "Busan & Korean Port Congestion Today - Anchorage and Time in Port (Free)", "Korean port congestion today: ships at anchorage first at Busan, Ulsan, Yeosu-Gwangyang, Daesan and Incheon compared with the usual level, time in port by ship type, a 42-day trend and the cost of waiting. Free, refreshed several times a day."),
  ("한국 항구 혼잡도", "지금 평소보다 붐비는 항구, 배가 머무는 시간, 기다리면 드는 돈.",
   "부산항 등 한국 항구 혼잡도 - 오늘 정박지 대기·체류 시간 (무료)", "오늘 한국 항구 혼잡도: 부산, 울산, 여수·광양, 대산, 인천에서 정박지로 먼저 간 배를 평소와 비교하고, 선종별 항구 체류 시간, 42일 흐름, 대기 비용까지 보여 줍니다. 하루 여러 번 갱신, 무료.")),
 ("korea-port-schedule/", "korea-ports.html", "reg", "board", "n", True,
  ("Korean Port Schedule", "Ships due in and out of Busan, Ulsan, Incheon, Gwangyang and more: berth, last port, next port and agent.",
   "Busan & Korean Port Arrivals and Departures - Vessel Schedule Today (Free)", "Vessel arrivals and departures at Busan, Incheon, Ulsan, Yeosu-Gwangyang, Pyeongtaek and other Korean ports, in English: time, berth, last and next port, ship type, gross tonnage and agent. Search any ship and follow it."),
  ("한국 항구 입출항 현황", "부산·울산·인천·광양 등에 드나드는 외항선의 시간, 선석, 직전·다음 항구, 대리점.",
   "부산항 등 한국 항구 입출항 현황 - 오늘 선박 입항·출항 시간 (무료)", "부산, 인천, 울산, 여수·광양, 평택 등 한국 항구에 드나드는 외항선을 한눈에: 입출항 시간, 선석, 직전 항구와 다음 항구, 선종, 총톤수, 대리점. 배 이름으로 찾고 별표로 계속 지켜보세요.")),
 ("port-weather-history/", "port-rain.html", "reg", "rain", "n", True,
  ("Port Weather History", "Hourly rain and wind at 148 ports. Check Statement of Facts stoppages and send them to laytime.",
   "Port Weather History - Hourly Rain & Wind Records for Laytime (Free)", "Free historical port weather: hourly rain and wind at 148 ports worldwide from NASA data. Check rain stoppages in a Statement of Facts, list likely weather delays and send them to a laytime and demurrage calculator."),
  ("항구 날씨 기록", "전 세계 항구 148곳의 시간별 비와 바람. SOF의 비 중단 시간을 확인하고 레이타임 계산기로 보내요.",
   "항구 날씨 기록 - 레이타임용 시간별 비·바람 조회 (무료)", "무료 항구 과거 날씨 조회: NASA 자료로 전 세계 항구 148곳의 시간별 비와 바람을 보여 줍니다. 작업 기록(SOF)의 비 중단 시간을 확인하고, 멈춘 시간을 레이타임·체선료 계산기로 보내세요.")),
 ("us-port-tides/", "us-tides.html", "reg", "tide", "n", True,
  ("US Port Tide Window", "When the tide is high enough for your draft at 49 US port stations, from NOAA predictions and live water levels.",
   "US Port Tide Window Calculator - NOAA Tides, Draft & Under Keel Clearance (Free)", "Free tide window calculator for US ports: enter draft, channel depth and under keel clearance to see every time your ship can pass, with NOAA tide predictions, the live water level, daylight limits and latest start time."),
  ("미국 항구 물때", "내 흘수로 들어갈 수 있는 시간. 미국 항구 관측소 49곳의 NOAA 물때 예보와 실시간 물높이.",
   "미국 항구 입항 가능 시간 계산기 - NOAA 물때·흘수·UKC (무료)", "무료 미국 항구 물때 계산기: 흘수, 수로 수심, 여유수심을 넣으면 통과할 수 있는 시간을 모두 보여 줍니다. NOAA 물때 예보, 실시간 물높이, 주간 통항 제한, 늦어도 출발해야 하는 시각까지.")),
 ("tce-calculator/", "tce.html", "reg", "money", "s", True,
  ("TCE Voyage Calculator", "Voyage earnings per day: break-even freight, where the freight goes, freight × bunker what-if table and best speed.",
   "TCE Calculator - Voyage Estimate, Break-Even Freight & Time Charter Equivalent (Free)", "Free TCE calculator for voyage charters: ballast and laden legs from real sea routes, ECA fuel, canal tolls, EU ETS, commissions and port time give TCE per day, break-even freight, a freight × bunker sensitivity table and the best speed. Links to laytime, CII and ECA tools."),
  ("TCE 항차 수익", "항차 일당 수익: 손익분기 운임, 운임이 어디로 가는지, 운임×연료값 변화표, 가장 좋은 속력.",
   "TCE 계산기 - 항차 손익·손익분기 운임·정기용선 환산 일당 (무료)", "무료 항해용선 TCE 계산기: 실제 항로로 공선·만선 거리, ECA 연료, 운하 통행료, EU ETS, 수수료, 항만 시간을 반영해 일당 TCE, 손익분기 운임, 운임×연료값 민감도 표, 최적 속력을 보여 줘요. 정박 기간·CII·ECA 계산기와 연결.")),
 ("voyage-carbon/", "voyage-carbon.html", "reg", "co2", "n", True,
  ("Voyage Carbon Cost", "EU ETS allowances, FuelEU Maritime penalty and CII rating for one voyage, with the 2025-2035 cost trend and fuel comparison.",
   "Voyage Carbon Cost Calculator - EU ETS, FuelEU Maritime Penalty & CII (Free)", "Free voyage carbon cost calculator: pick two ports and a ship, get CO2, EU ETS allowance cost, FuelEU Maritime penalty or surplus and the CII rating, with a 2025-2035 trend, fuel comparison (VLSFO, MGO, LNG) and links to TCE."),
  ("항차 탄소 비용", "한 항차의 EU ETS 배출권, FuelEU 해운 벌금, CII 등급을 한 번에. 2025~2035 비용 추이와 연료 비교까지.",
   "항차 탄소 비용 계산기 - EU ETS 배출권·FuelEU 벌금·CII 등급 (무료)", "무료 항차 탄소 비용 계산기: 두 항구와 선박을 고르면 CO2, EU ETS 배출권 비용, FuelEU 해운 벌금 또는 잉여, CII 등급과 2025~2035 추이, VLSFO·MGO·LNG 연료 비교, TCE 연결까지.")),
 ("glossary/", "glossary.html", "util", "book", "s", True,
  ("Shipping Glossary", "205 shipping, chartering and ship design terms in plain words, each linked to the calculator that uses it.",
   "Shipping Glossary - 205 Maritime, Chartering & Ship Design Terms Explained (Free)", "Free shipping glossary: laytime, demurrage, SHINC, TEU, DWT, GM, CII, EU ETS, FuelEU and 200 more maritime terms explained in plain words, with formulas, quick converters and links to free calculators."),
  ("해운 용어 사전", "해운·용선·선박 설계 용어 205개를 쉬운 말로. 용어마다 그 값을 계산하는 도구로 바로 연결돼요.",
   "해운 용어 사전 - 해운·용선·조선 용어 205개 쉬운 설명 (무료)", "무료 해운 용어 사전: 레이타임, 체선료, SHINC, TEU, DWT, GM, CII, EU ETS, FuelEU 등 해운·조선 용어 205개를 쉬운 말과 공식, 간단 변환, 무료 계산기 연결로 설명해요.")),
 ("rest-hours/", "rest-hours.html", "crew", "rest", "n", True,
  ("Rest Hours (MLC/STCW)", "Draw your week of watches and check the 10 h / 77 h rest rules for every 24-hour period.",
   "Free Seafarer Rest Hours Calculator - MLC 2006 & STCW Check", "Free MLC and STCW hours of rest checker: draw a week of watches and test 10 hours in any 24, 77 hours in any 7 days, two rest periods and the 14-hour interval."),
  ("선원 휴식시간", "일주일 당직을 그려 보고 어느 24시간에도 10시간, 7일 77시간 기준을 점검.",
   "무료 선원 휴식시간 계산기 - MLC 2006·STCW 점검", "무료 MLC·STCW 휴식시간 점검기: 일주일 당직을 그리면 24시간 10시간, 7일 77시간, 휴식 2회 분할, 14시간 간격 기준을 검사합니다.")),
 ("naval-ship-types/", "naval-types.html", "util", "fleet", "n", True,
  ("Types of Naval Ships", "Carrier, destroyer, frigate, corvette, submarine and more: what each does, drawn to one scale with photos.",
   "Types of Naval Ships - Carrier, Destroyer, Frigate, Corvette Compared (to Scale)", "15 types of naval ships explained and drawn to the same scale: aircraft carrier, cruiser, destroyer, frigate, corvette, submarine, landing ship and more, with size, hull codes (DDG, FFG, CVN), example classes and photos. Compare any two."),
  ("함정 종류 한눈에 보기", "항공모함, 구축함, 호위함, 초계함, 잠수함까지: 하는 일과 크기를 같은 축척 그림과 사진으로.",
   "함정 종류 한눈에 보기 - 항공모함·구축함·호위함·초계함 차이와 크기 비교", "함정 15종을 같은 축척으로 그려 비교합니다: 항공모함, 순양함, 구축함, 호위함, 초계함, 잠수함, 상륙함 등 종류별 임무, 크기, 함종 기호(DDG, FFG, CVN), 대표 함급과 사진. 두 함종 나란히 비교.")),
 ("largest-cruise-ships/", "cruise-size.html", "util", "size", "n", True,
  ("Largest Cruise Ships", "The 26 biggest cruise ships drawn to one scale: rank by size, guests or space, and compare with the Titanic.",
   "Largest Cruise Ships in the World 2026 - Size Comparison to Scale (vs Titanic)", "The 26 largest cruise ships in the world drawn to one scale. Rank by gross tonnage, length, guests or space per guest and compare any ship with the Titanic."),
  ("가장 큰 크루즈선", "가장 큰 크루즈선 26척을 같은 축척으로: 크기, 승객 수, 1명당 공간 순위와 타이타닉 비교.",
   "세계에서 가장 큰 크루즈선 순위 2026 - 같은 축척 크기 비교 (타이타닉 대비)", "세계에서 가장 큰 크루즈선 26척을 같은 축척으로 비교합니다. 아이콘 오브 더 시즈부터 디즈니 어드벤처까지 총톤수, 길이, 승객 수, 1명당 공간 순위와 타이타닉 비교.")),
 ("ship-size-comparison/", "ship-size.html", "util", "size", "n", True,
  ("Ship Size Comparison", "Container ships, tankers, carriers and the Titanic side by side, to scale, with canal fit.",
   "Ship Size Comparison: Cargo Ship, Aircraft Carrier, Titanic", "How big is a cargo ship next to an aircraft carrier or the Titanic? See container ships, tankers, LNG carriers and cruise ships drawn to the same scale."),
  ("선박 크기 비교", "컨테이너선, 탱커, 항공모함, 타이타닉을 같은 축척으로 나란히, 운하 통과 여부까지.",
   "무료 선박 크기 비교 - 컨테이너선 vs 타이타닉 vs 항공모함", "같은 축척으로 선박 크기 비교: 초대형 컨테이너선, VLCC, 광석선, LNG선, 크루즈선, 항공모함, 타이타닉, 축구장, 에펠탑.")),
 ("eca-route-planner/", "eca-route.html", "reg", "route", "", False,
  ("ECA Route Planner", "Route map, distance inside Emission Control Areas, MGO vs VLSFO, Suez vs Cape, scrubber payback, plus EU ETS and FuelEU carbon cost per voyage.",
   "Free ECA Route Planner - ECA Distance, MGO & Scrubber Cost", "Pick two ports and see the sea route, distance inside SOx and NOx Emission Control Areas, MGO and VLSFO consumption, fuel cost, CO2, scrubber payback and canal fit."),
  ("ECA 항로 계획", "항로 지도, 배출규제해역 거리, MGO·VLSFO, 수에즈·희망봉 비교, 스크러버 회수 기간에 항차별 EU ETS·FuelEU 탄소 비용까지.",
   "무료 ECA 항로 계획 - 배출규제해역 거리, 스크러버 비용", "두 항구를 고르면 항로, SOx·NOx 배출규제해역 통과 거리, MGO·VLSFO 소모량, 연료비, CO2, 스크러버 회수 기간, 운하 통과 여부를 보여 줍니다.")),
 ("eca-fuel-planner/", "eca.html", "reg", "fuel", "", False,
  ("ECA Fuel Planner", "Type in your own legs inside and outside ECAs and estimate MGO, HFO/VLSFO, bunker cost and CO2.",
   "Free ECA Fuel Planner - MGO vs HFO Fuel & Cost Calculator", "Plan voyage fuel by leg inside and outside Emission Control Areas. Estimates MGO and HFO/VLSFO consumption, bunker cost and CO2 with the cubic speed law."),
  ("ECA 연료 계획", "ECA 안팎 구간을 직접 입력해 MGO, HFO/VLSFO, 벙커 비용, CO2를 추정.",
   "무료 ECA 연료 계획 - MGO·HFO 연료량과 비용 계산", "배출규제해역(ECA) 안팎의 항해 구간별로 MGO와 HFO/VLSFO 소모량, 벙커 비용, CO2를 추정합니다.")),
 ("swept-path/", "swept.html", "roro", "truck", "s", False,
  ("Swept Path", "Drive a tractor-trailer through a deck DXF (or the sample deck) and check clearances to walls and pillars.",
   "Free Tractor-Trailer Swept Path Simulator - Turning Radius", "Simulate a tractor-semitrailer turn: turning radius, off-tracking, swept path width, articulation angle and ramp grade check for Ro-Ro deck and terminal layout."),
  ("회전 궤적", "데크 DXF(또는 샘플 데크)에서 트랙터-트레일러를 주행시키고 벽·기둥과의 여유거리를 검토.",
   "무료 트레일러 회전 궤적 시뮬레이터 - 로로선 회전 반경", "트랙터-세미트레일러 회전을 시뮬레이션해 회전 반경, 오프트래킹, 스웹트 패스 폭, 굴절각, 램프 구배를 검토합니다.")),
 ("hull-coefficients/", "hull.html", "design", "hull", "n", False,
  ("Hull Coefficients", "Cb, Cp, Cm, Cwp, Cvp, displacement and TPC from main dimensions.",
   "Free Hull Form Coefficients Calculator - Cb, Cp, Cm, Cwp", "Calculate block coefficient, prismatic coefficient, midship coefficient, waterplane coefficient, displacement and TPC from main dimensions."),
  ("선형 계수", "주요 치수로 Cb, Cp, Cm, Cwp, Cvp, 배수량, TPC 계산.",
   "무료 선형 계수 계산기 - Cb, Cp, Cm, Cwp, 배수량", "주요 치수로 방형계수, 주형계수, 중앙단면계수, 수선면계수, 배수량, TPC를 계산합니다.")),
 ("admiralty-coefficient/", "admiralty.html", "design", "power", "n", False,
  ("Speed & Power", "Power and daily fuel at a new speed or draught with the Admiralty coefficient, plus a slow-steaming table.",
   "Free Admiralty Coefficient Calculator - Speed, Power & Fuel", "Estimate required engine power and fuel consumption at a new speed or displacement with the Admiralty coefficient. Slow steaming fuel savings table."),
  ("속력·마력", "어드미럴티 계수로 새 속력·흘수의 마력과 일일 연료량, 감속 운항 표.",
   "무료 어드미럴티 계수 계산기 - 선박 속력, 마력, 연료", "어드미럴티 계수로 새 속력이나 배수량에서 필요한 마력과 연료 소모량을 추정하고 감속 운항 절감 효과를 봅니다.")),
 ("marine-unit-converter/", "units.html", "util", "units", "n", False,
  ("Units", "Knots, nautical miles, long tons, kW to hp, barrels to m³ and more.",
   "Free Marine Unit Converter - Knots, Nautical Miles, kW to HP", "Convert maritime units: knots, km/h, m/s, nautical miles, long tons, metric tonnes, kW, metric and imperial horsepower, barrels and cubic metres."),
  ("단위 변환", "노트, 해리, 롱톤, kW↔마력, 배럴↔m³ 등 변환.",
   "무료 해양 단위 변환기 - 노트, 해리, 롱톤, kW·마력", "노트, km/h, 해리, 롱톤, 톤, kW, 마력, 배럴, 세제곱미터 등 해양 단위를 변환합니다.")),
]
TOOL_BY = {t[0]: t for t in TOOLS}
# Tool families shown as one entry in menus, with tabs on each page (pages keep their own URLs for search).
GROUPS = [
    [("boat-fuel/", "Fuel & range", "연료·항속"), ("boat-propeller-calculator/", "Propeller", "프로펠러"), ("boat-capacity/", "Capacity", "정원")],
    [("eca-route-planner/", "Route planner (ports)", "항로 계획 (항구 선택)"), ("eca-fuel-planner/", "Manual legs", "구간 직접 입력"), ("voyage-carbon/", "Carbon cost (EU ETS, FuelEU)", "탄소 비용 (EU ETS·FuelEU)")],
    [("port-holidays/", "Holidays by country", "나라별 공휴일"), ("port-week/", "Next 2 weeks by port", "항구별 2주 일정"), ("ports/", "Port directory", "항구 정보")],
]
GROUP_OF = {p: g for g in GROUPS for p, _, _ in g}
HIDDEN = {p for g in GROUPS for p, _, _ in g[1:]}
LISTED = [t for t in TOOLS if t[0] not in HIDDEN]
def group_tabs(sect, lang):
    # A sub page of a grouped tool (one port, one country) shows the same tabs with its parent marked,
    # so the tools that left the menus stay linked from those pages too.
    top = sect if sect in GROUP_OF else sect.split("/")[0] + "/"
    g = GROUP_OF.get(top)
    if not g: return ""
    pre = "{{P}}" + ("" if lang == "en" else "ko/")
    cur = lambda p: ' aria-current="page"' if p == sect else (' aria-current="true"' if p == top else "")
    return '<nav class="gtabs" aria-label="Related calculators">' + "".join(
        f'<a href="{pre}{p}"{cur(p)}>{en if lang == "en" else ko}</a>' for p, en, ko in g) + '</nav>\n'
CATS = {t[0]: t[2] for t in TOOLS}
# Header menu = most-used tools (GA4 "Pages and screens", last checked 2026-12-12). Edit this list to change it.
TOPNAV = ["sea-distance/", "container-load/", "game/", "warship-builder/"]
NAVNAME = {"game/": ("Boat Game", "보트 게임")}
NAV = {lang: [(h, NAVNAME[h][lang != "en"] if h in NAVNAME else TOOL_BY[h][6 if lang == "en" else 7][0]) for h in TOPNAV] + [("tools/", "All tools" if lang == "en" else "전체 도구"), ("guides/", "Guides" if lang == "en" else "가이드"), ("excel/", "Excel" if lang == "en" else "엑셀")] for lang in ("en", "ko")}

# Extra search words for the tool finder (both languages; the name and description are searched too).
KEYS = {
 "container-tracking/": "container tracking track trace bl bill of lading booking number msc maersk cma cosco hmm one evergreen check digit iso 6346 컨테이너 추적 조회 번호 선사 비엘 선하증권 부킹",
 "warship-builder/": "navy frigate destroyer corvette 3d game design military 군함 함정 구축함 호위함 게임 설계",
 "ukc-squat-calculator/": "ukc under keel clearance squat barrass pianc tide draft depth channel shallow water pilot port entry 여유수심 스쿼트 조고 흘수 수심 수로 천수 도선 입항 물때",
 "korea-port-congestion/": "korea korean busan pusan ulsan yeosu gwangyang daesan incheon port congestion waiting time anchorage queue delay demurrage turnaround time in port berth wait 한국 부산항 울산항 여수 광양 대산 혼잡도 체선 정박지 대기 시간 체류 묘박지",
 "korea-port-schedule/": "korea korean busan pusan incheon ulsan gwangyang yeosu pyeongtaek port vessel ship schedule arrival arrivals departure departures berth agent eta etd port-mis line up lineup 한국 부산항 부산신항 인천항 울산항 광양항 여수 평택 입항 출항 입출항 선박 스케줄 선석 대리점",
 "port-weather-history/": "port weather history historical weather past rain rainfall hourly record statement of facts sof weather working day wwd laytime delay demurrage wind log nasa 항구 날씨 과거 날씨 비 강수량 바람 기록 하역 중단 레이타임 체선료 우천",
 "us-port-tides/": "tide tides tide table noaa us usa port tidal window high water low water draft depth ukc mllw channel transit pilot new york savannah houston los angeles seattle 물때 조석 조고 고조 저조 미국 항구 흘수 입항 통과 시간",
 "sea-distance/": "port route voyage nm nautical miles eta days suez panama cape 항구 거리 항로 항해 도착 수에즈 파나마",
 "hts-code-lookup/": "hts code lookup hs code harmonized tariff schedule search us import duty calculator tariff rate customs duty mpf merchandise processing fee hmf harbor maintenance fee korus fta usmca schedule classification 관세 코드 hs코드 hts코드 미국 관세율 관세율표 수입 관세 계산 품목 분류 세번 한미 fta 통관 수수료",
 "container-dimensions/": "shipping container dimensions sizes size chart 20ft 40ft 45ft high cube hc hq reefer open top hardtop flat rack internal door opening payload tare teu iso 6346 vgm 컨테이너 규격 크기 치수 사이즈 20피트 40피트 하이큐브 냉동 리퍼 오픈탑 플랫랙 내부 문 적재 무게",
 "container-load/": "cbm carton box pallet teu feu 20ft 40ft high cube freight shipping 박스 상자 팔레트 컨테이너 수출 물류",
 "draft-survey-calculator/": "draft survey draught survey cargo quantity bulk carrier displacement hydrostatic tables trim correction nemoto quarter mean mean of means density deductibles constant b/l figure tpc lcf mtc 드래프트 서베이 흘수 검정 화물량 벌크선 배수량 수선표 트림 보정 쿼터 민 밀도 공제 상수 비엘",
 "boat-fuel/": "yacht motorboat gallons litres range hull speed trip fuel cost planing 요트 보트 연료 리터 항속 비용 prop slip pitch rpm wot gear ratio outboard sterndrive stainless aluminum prop 프로펠러 피치 슬립 선외기 기어비 rpm boat capacity plate persons weight uscg how many people overload pontoon jon boat 정원 인원 몇 명 적재 과적 보트",
 "cii-calculator/": "carbon intensity imo emissions co2 rating aer 탄소 배출 등급 imo",
 "laytime-calculator/": "charter party demurrage despatch nor shinc shex voyage charter 용선 체선료 조출료 정박",
 "voyage-carbon/": "voyage carbon cost emissions co2 eu ets emission allowance eua fueleu fuel eu maritime penalty surplus ghg intensity well to wake cii rating carbon price per voyage lng vlsfo mgo decarbonisation 탄소 비용 배출권 배출 이산화탄소 벌금 퓨얼 연료 온실가스 집약도 항차 탄소세 탄소 가격 등급",
 "glossary/": "glossary dictionary terms terminology definitions meaning what is abbreviation acronym shipping terms maritime terms chartering terms 용어 사전 뜻 약어 해운 용어 조선 용어 선박 용어 용선 용어 무슨 뜻",
 "tce-calculator/": "time charter equivalent voyage estimate estimator calculation profit earnings freight break even breakeven bunker cost voyage charter tc rate worldscale capesize supramax panamax vlcc tanker dry bulk tce 항차 수익 손익 운임 손익분기 정기용선 환산 일당 용선료 연료비 항해용선 벌크 유조선 케이프 수프라 견적",
 "rest-hours/": "seafarer crew watch work hours fatigue mlc stcw 선원 당직 근무 휴식 피로",
 "island-ferry/": "korea korean island ferry boat status cancelled cancellation wave forecast tide times ulleungdo dokdo jeju udo baengnyeong heuksan hongdo 섬 여객선 배편 운항 결항 통제 파고 물때 조석 울릉도 독도 우도 백령도 흑산도 홍도 마라도 섬여행",
 "regulation-timeline/": "imo eu regulation rules deadline timeline compliance ets fueleu cii eexi eca sulphur hong kong convention ihm ballast d-2 solas net-zero mepc 규제 일정 기한 배출권 탄소 황 평형수 재활용 국제해사기구 넷제로",
 "ports/": "port directory port information local time port of busan shanghai singapore rotterdam holiday distance eca sulphur eu ets seasonal risk typhoon 항구 정보 항구 목록 현지 시각 부산항 공휴일 거리 배출규제 황 규제 계절 태풍",
 "port-week/": "port week ahead next two weeks 2 weeks closed ports holiday weekend this week next week typhoon monsoon fog ice season rule deadline schedule planner busan shanghai singapore rotterdam 항구 일정 2주 다음주 이번주 쉬는 항구 공휴일 주말 태풍 몬순 안개 결빙 계절 규제 기한 입항 계획",
 "port-holidays/": "public holiday bank holiday calendar port closed chinese new year eid ramadan christmas golden week weekend friday shex fhex laytime national day 공휴일 휴일 항구 춘절 설날 추석 이드 라마단 크리스마스 국경절 주말 달력 port week ahead next two weeks 2 weeks closed ports holiday weekend this week next week typhoon monsoon fog ice season rule deadline schedule planner busan shanghai singapore rotterdam 항구 일정 2주 다음주 이번주 쉬는 항구 공휴일 주말 태풍 몬순 안개 결빙 계절 규제 기한 입항 계획 port directory port information local time port of busan shanghai singapore rotterdam holiday distance eca sulphur eu ets seasonal risk typhoon 항구 정보 항구 목록 현지 시각 부산항 공휴일 거리 배출규제 황 규제 계절 태풍",
 "beaufort-scale/": "beaufort scale wind force table knots mph gale storm hurricane force sea state douglas scale wave height whitecaps wind speed 보퍼트 풍력계급 풍력 계급표 풍속 노트 파고 해상 상태 더글러스 해황 풍랑주의보 바람 세기 센바람 된바람",
 "seasickness/": "seasick motion sickness nausea cruise ferry cabin waves rough sea which cabin best month 멀미 뱃멀미 크루즈 여객선 객실 파도 울릉도 제주 배멀미",
 "boat-propeller-calculator/": "prop slip pitch rpm wot gear ratio outboard sterndrive stainless aluminum prop 프로펠러 피치 슬립 선외기 기어비 rpm",
 "boat-capacity/": "boat capacity plate persons weight uscg how many people overload pontoon jon boat 정원 인원 몇 명 적재 과적 보트",
 "game/": "game play free browser boat action stealth shooter rpg upgrade shipyard fun mobile 게임 플레이 무료 보트 액션 잠입 슈터 업그레이드 조선소 재미 모바일 마지막 항해 섬나라",
 "ship-globe/": "globe earth 3d world map shipping routes traffic voyage sail around the world game fun 지구본 세계 지도 항로 항해 3d 게임 재미 세계일주",
 "ship-personality/": "mbti personality test quiz type fun share which ship am i 16 types 성격 테스트 심리 유형 엠비티아이 재미 공유 나는 어떤 배",
 "ship-on-map/": "map city street overlay compare real size how big titanic carrier cruise container fun share 지도 동네 실제 크기 얼마나 큰지 타이타닉 항공모함 크루즈 재미 공유",
 "naval-ship-types/": "naval vessel navy ship warship types destroyer frigate corvette cruiser carrier submarine ddg ffg cvn 함정 군함 해군 구축함 호위함 초계함 순양함 항공모함 잠수함 함종",
 "largest-cruise-ships/": "largest biggest cruise ship ships in the world size comparison icon of the seas star legend wonder oasis royal caribbean msc world disney carnival norwegian princess titanic gross tonnage passengers 크루즈 크루즈선 가장 큰 제일 큰 유람선 크기 비교 순위 아이콘 오브 더 시즈 로열 캐리비안 타이타닉 총톤수 승객",
 "ship-size-comparison/": "panamax suezmax capesize vlcc ulcv titanic aircraft carrier length size 파나막스 크기 길이 타이타닉 항공모함",
 "eca-route-planner/": "emission control area map sulphur mgo vlsfo ets eu carbon cost route 배출규제 황 연료 지도 탄소 mgo hfo vlsfo bunker changeover fuel switch ets 벙커 연료 전환 voyage carbon cost emissions co2 eu ets emission allowance eua fueleu fuel eu maritime penalty surplus ghg intensity well to wake cii rating carbon price per voyage lng vlsfo mgo decarbonisation 탄소 비용 배출권 배출 이산화탄소 벌금 퓨얼 연료 온실가스 집약도 항차 탄소세 탄소 가격 등급",
 "eca-fuel-planner/": "mgo hfo vlsfo bunker changeover fuel switch ets 벙커 연료 전환",
 "swept-path/": "trailer truck turning ro-ro deck dxf ramp clearance 트레일러 트럭 회전 로로 데크",
 "hull-coefficients/": "block coefficient cb cp cm displacement tpc naval architecture 방형계수 배수량 조선",
 "admiralty-coefficient/": "slow steaming power speed fuel consumption draught 감속 운항 마력 속력 연료",
 "marine-unit-converter/": "knot nautical mile tonne kw hp barrel convert 노트 해리 톤 마력 배럴 변환",
}

def tool_cards(lang, paths=None, feature=None):
    pre = "{{P}}" + ("" if lang == "en" else "ko/")
    out = '<div class="tools">'
    order = paths if paths is not None else [t[0] for t in LISTED]
    for path in order:
        tl = TOOL_BY[path]
        if path in HIDDEN: continue
        name, d = tl[6 if lang == "en" else 7][:2]
        catl = lane_name(path, lang)
        feat = path == feature
        isnew = path in NEW_TOOLS
        tag = f'New<span class="tc"> · {catl}</span>' if isnew else catl
        k = " ".join([tl[6][0], tl[7][0], KEYS.get(path, "")]).lower().replace('"', "")
        img = THUMB[path].format(lang=lang)
        out += (f'<a href="{pre}{path}" data-cat="{LANE_OF[path]}" data-k="{k}" class="has-img{" feature" if feat else ""}"><span class="timg"><img src="{{{{P}}}}{img}" alt="" loading="lazy" width="640" height="400"></span><span class="tag{" new" if isnew else ""}">{tag}</span>'
                f'<span class="ticon {tl[4]}">{ICONS[tl[3]]}</span><b>{name}</b><span class="d">{d}</span><span class="go">{"Open tool →" if lang == "en" else "도구 열기 →"}</span></a>')
    return out + '</div>'

def finder(lang):
    """Search box and category chips; ui.js filters the .tools cards below it."""
    en = lang == "en"
    chips = f'<button type="button" class="chip on" data-cat="">{"All" if en else "전체"} <i>{len(LISTED)}</i></button>'
    for ln in LANES:
        n = sum(1 for p in LANE_OF if LANE_OF[p] == ln[0])
        chips += f'<button type="button" class="chip" data-cat="{ln[0]}">{(ln[1] if en else ln[2])[0]} <i>{n}</i></button>'
    ph = "Search: distance, container, fuel, CII, demurrage…" if en else "검색: 거리, 컨테이너, 연료, CII, 체선료…"
    empty = ("No tool matches yet. <a href=\"{{P}}contact.html\">Suggest it</a> and we may build it." if en
             else "맞는 도구가 아직 없습니다. <a href=\"{{P}}ko/contact.html\">제안해 주시면</a> 만들어 볼게요.")
    return (f'<div class="finder" role="search"><label class="fsearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'
            f'<input type="search" id="tfind" placeholder="{ph}" aria-label="{"Search tools" if en else "도구 검색"}" autocomplete="off"></label>'
            f'<div class="chips" role="group" aria-label="{"Category" if en else "분류"}">{chips}</div></div>'
            f'<p class="fempty" hidden>{empty}</p>')


# Home page: 4 featured tools with pictures, 4 audience "doors", then compact icon tiles for everything.
FEATURED = [
    ("container-tracking/", "assets/thumbs/container-tracking.svg", ("Where is my container?", "Paste the number: find the line, check typos, open its tracker."), ("내 컨테이너 어디쯤?", "번호만 넣으면 선사를 찾아 추적 페이지로 바로.")),
    ("ship-on-map/", "assets/thumbs/ship-on-map.svg", ("Put a real-size ship on your street", "Container ship, aircraft carrier or Titanic, to scale on any map."), ("우리 동네에 실제 크기 배 올리기", "컨테이너선, 항공모함, 타이타닉을 실제 크기로 지도 위에.")),
    ("island-ferry/", "assets/thumbs/island-ferry.svg", ("Will the island ferry sail today?", "Ferry status, waves, tides and cancellations for 26 Korean islands."), ("섬 가는 날, 배 뜰까?", "섬 26곳의 여객선 운항, 파고, 물때, 결항 비율을 한눈에.")),
    ("ship-globe/", "assets/thumbs/ship-globe-{lang}.jpg", ("Sail the world in 3D", "Ships on real trade routes. Name your ship and watch it sail."), ("3D 지구본에서 세계 일주", "실제 항로 위의 배들. 내 배 이름을 붙여 항해시켜 보세요.")),
    ("game/", "assets/img/island-voyage-{lang}.jpg", ("The Last Voyage: free boat game", "Sneak, salvage, build a gunboat and break the blockade."), ("무료 보트 게임 '마지막 항해'", "몰래 빠져나가고, 잔해를 모아 배를 키워 봉쇄를 뚫어요.")),
    ("sea-distance/", "assets/thumbs/sea-distance-{lang}.jpg", ("Shanghai to Rotterdam by sea", "Or any other two ports: distance and sailing days via Suez, Panama or the Cape."), ("상하이에서 로테르담까지 며칠?", "수에즈, 파나마, 희망봉 경유 해상 거리와 항해 일수.")),
    ("container-load/", "assets/thumbs/container-load-{lang}.jpg", ("Will my cargo fit in a container?", "Boxes packed into a 20 ft or 40 ft container, in 3D."), ("내 짐, 컨테이너에 다 들어갈까?", "20피트, 40피트 컨테이너에 상자를 3D로 쌓아 봐요.")),
    ("warship-builder/", "assets/thumbs/warship-builder-{lang}.jpg", ("Build your own warship in 3D", "Pick a hull, add guns and radar, and see it at sea."), ("나만의 함정 3D로 만들기", "선체를 고르고 함포와 레이더를 달아 바다에 띄워요.")),
    ("ship-size-comparison/", "assets/thumbs/ship-size-comparison-{lang}.jpg", ("The biggest ships, side by side", "Container ships, carriers and the Titanic next to a football pitch."), ("가장 큰 배는 얼마나 클까?", "컨테이너선, 항공모함, 타이타닉을 축구장과 나란히.")),
    ("seasickness/", "assets/thumbs/seasickness-{lang}.jpg", ("Find the calmest cabin", "Which cabin, deck and month to pick if you get seasick."), ("어느 객실이 멀미가 덜할까?", "덜 흔들리는 객실, 층, 달을 골라 드려요.")),
]
AUD = {
    "trip": (("🧳", "Travel & islands", "Ferries, seasickness, ship sizes"), ("🧳", "여행·섬", "배편, 뱃멀미, 배 크기"),
             ["island-ferry/", "seasickness/", "largest-cruise-ships/", "ship-on-map/", "ship-size-comparison/", "ship-personality/", "sea-distance/"]),
    "work": (("🚢", "Shipping work", "Distance, CII, laytime, rules"), ("🚢", "해운 실무", "거리, CII, 정박기간, 규제"),
             ["container-tracking/", "sea-distance/", "container-load/", "container-dimensions/", "hts-code-lookup/", "cii-calculator/", "laytime-calculator/", "tce-calculator/", "voyage-carbon/", "ports/", "port-week/", "port-holidays/", "regulation-timeline/", "rest-hours/", "glossary/",
              "eca-route-planner/", "eca-fuel-planner/", "swept-path/", "hull-coefficients/", "admiralty-coefficient/", "marine-unit-converter/"]),
    "boat": (("⛵", "Boat owners", "Fuel, propeller, capacity"), ("⛵", "보트", "연료, 프로펠러, 정원"),
             ["boat-fuel/", "boat-propeller-calculator/", "boat-capacity/", "beaufort-scale/", "seasickness/", "island-ferry/", "marine-unit-converter/"]),
    "fun": (("🎮", "Just for fun", "Game, 3D globe, quiz"), ("🎮", "재미로", "게임, 3D 지구본, 테스트"),
            ["game/", "ship-globe/", "ship-personality/", "warship-builder/", "naval-ship-types/", "ship-on-map/", "ship-size-comparison/", "largest-cruise-ships/"]),
}

AUD["work"][2][7:7] = ["korea-port-congestion/", "korea-port-schedule/", "port-weather-history/", "us-port-tides/"]  # live data tools
AUD["work"][2].insert(2, "ukc-squat-calculator/")  # UKC & squat sits next to sea distance in "Shipping work"

# Three lanes (used by the header menus, the home lane cards and the footer). Every listed tool sits in exactly one lane.
# Each lane: key, (en name, en kicker, en "all" link), (ko ...), picture, top tools shown first [(path, en note, ko note)], other tools.
LANES = [
    ("work", ("Shipping work", "For shipping people", "All shipping tools"), ("해운 실무", "해운·물류 실무자용", "해운 도구 전체"),
     "assets/thumbs/sea-distance-{lang}.jpg",
     [("sea-distance/", "ports, days, ETA", "항구·일수·도착"), ("cii-calculator/", "A to E, 2023-2030", "A~E 등급"),
      ("laytime-calculator/", "SHINC, SHEX", "체선료·조출료"), ("port-holidays/", "240+ countries", "240여 개국"),
      ("container-tracking/", "any shipping line", "선사 찾기")],
     ["korea-port-congestion/", "korea-port-schedule/", "port-weather-history/", "us-port-tides/", "container-load/", "container-dimensions/", "hts-code-lookup/", "tce-calculator/", "regulation-timeline/", "eca-route-planner/", "rest-hours/", "glossary/"]),
    ("design", ("Ship design", "For designers and students", "All design tools"), ("선박 설계", "설계자·학생용", "설계 도구 전체"),
     "assets/thumbs/ship-size-comparison-{lang}.jpg",
     [("warship-builder/", "hull to stability, 3D", "선체부터 복원성까지"), ("hull-coefficients/", "Cb, Cp, TPC", "방형계수·TPC"),
      ("admiralty-coefficient/", "Admiralty coefficient", "어드미럴티 계수"), ("ukc-squat-calculator/", "port entry", "입항 여유수심"),
      ("draft-survey-calculator/", "six drafts", "흘수 6점")],
     ["swept-path/", "marine-unit-converter/"]),
    ("fun", ("Travel, boats & fun", "For travellers and the curious", "All travel and fun tools"), ("여행·보트·재미", "여행객과 궁금한 분께", "여행·재미 도구 전체"),
     "assets/thumbs/ship-globe-{lang}.jpg",
     [("island-ferry/", "26 Korean islands", "섬 26곳"), ("seasickness/", "calmest cabin", "덜 흔들리는 객실"),
      ("ship-on-map/", "real size, any street", "실제 크기"), ("ship-globe/", "watch your ship sail", "내 배 항해"),
      ("game/", "free boat game", "무료 보트 게임")],
     ["ship-size-comparison/", "largest-cruise-ships/", "naval-ship-types/", "ship-personality/", "boat-fuel/"]),
]
LANES[2][5].append("beaufort-scale/")  # Beaufort wind scale sits in "Travel, boats & fun"
LANE_OF = {p: ln[0] for ln in LANES for p in [x[0] for x in ln[4]] + ln[5]}
assert sorted(LANE_OF) == sorted(t[0] for t in LISTED), sorted(set(t[0] for t in LISTED) ^ set(LANE_OF))

# Card picture for each tool on the All tools page and in Related tools. {lang} picks the English or Korean screenshot.
THUMB = {p: f"assets/thumbs/{p.strip('/')}.svg" for p in LANE_OF}
THUMB.update({"game/": "assets/img/island-voyage-{lang}.jpg", "ship-globe/": "assets/thumbs/ship-globe-{lang}.jpg",
              "sea-distance/": "assets/thumbs/sea-distance-{lang}.jpg", "container-load/": "assets/thumbs/container-load-{lang}.jpg",
              "seasickness/": "assets/thumbs/seasickness-{lang}.jpg", "warship-builder/": "assets/thumbs/warship-builder-{lang}.jpg",
              "ship-size-comparison/": "assets/thumbs/ship-size-comparison-{lang}.jpg"})
assert all((ROOT / THUMB[p].format(lang=l)).exists() for p in THUMB for l in ("en", "ko")), [p for p in THUMB if not (ROOT / THUMB[p].format(lang="en")).exists()]
# The "New" badge: only the latest additions. Edit this list when a tool is added (keep it to a few).
NEW_TOOLS = {"korea-port-congestion/", "korea-port-schedule/", "port-weather-history/", "us-port-tides/", "voyage-carbon/", "glossary/"}
def lane_name(path, lang):
    ln = next(l for l in LANES if l[0] == LANE_OF[path])
    return (ln[1] if lang == "en" else ln[2])[0]

def tname(path, lang): return TOOL_BY[path][6 if lang == "en" else 7][0]

def nav_html(lang, home, sect):
    """Header menu: three lane drop-downs, then Guides, Excel (and the Korean build log). ui.js opens them on tap."""
    en = lang == "en"
    out = ""
    for key, e, k, img, top, rest in LANES:
        name, _, allt = e if en else k
        on = LANE_OF.get(sect) == key
        links = "".join(f'<a href="{home}{p}"{" aria-current=\"page\"" if p == sect else ""}>{tname(p, lang)}</a>' for p in [x[0] for x in top] + rest)
        out += (f'<div class="dd{" on" if on else ""}"><button type="button" class="ddb" aria-expanded="false">{name}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'
                f'<div class="ddm">{links}<a class="ddall" href="{home}tools/#lane-{key}">{allt} →</a></div></div>')
    extra = [("guides/", "Guides" if en else "가이드"), ("excel/", "Excel" if en else "엑셀")]  # the Korean build log left the top menu on 2026-12-21 (footer link only)
    out += "".join(f'<a href="{home}{h}"{" class=\"on\"" if h == sect or (h == "guides/" and sect.startswith("guides/")) else ""}>{n}</a>' for h, n in extra)
    return out

def lane_cards(lang):
    """Home: one card per lane with a picture, its five most-used tools and the rest folded under More."""
    en = lang == "en"
    pre = "{{P}}" + ("" if en else "ko/")
    out = '<div class="lanes">'
    for key, e, k, img, top, rest in LANES:
        name, kick, allt = e if en else k
        def row(p, note=""):
            tl = TOOL_BY[p]
            kw = " ".join([tl[6][0], tl[7][0], KEYS.get(p, "")]).lower().replace('"', "")
            return (f'<a href="{pre}{p}" data-k="{kw}"><span class="ticon {tl[4]}">{ICONS[tl[3]]}</span><b>{tname(p, lang)}</b>'
                    + (f'<span class="ln">{note}</span>' if note else "") + '</a>')
        rows = "".join(row(p, ne if en else nk) for p, ne, nk in top)
        more = "".join(row(p) for p in rest)
        out += (f'<section class="lane" id="lane-{key}"><img src="{{{{P}}}}{img.format(lang=lang)}" alt="" loading="lazy" width="640" height="300">'
                f'<div class="lane-b"><span class="lane-k">{kick}</span><h3>{name}</h3><div class="lane-l">{rows}</div>'
                f'<details class="lane-more"><summary>{"More" if en else "더 보기"} ({len(rest)})</summary><div class="lane-l">{more}</div></details>'
                f'</div></section>')
    return out + '</div>'

# Home: four fixed picture cards (tools that have a real screenshot), the same on every visit.
POPULAR = ["sea-distance/", "container-load/", "seasickness/", "ship-size-comparison/"]

def hero_feature(lang):
    en = lang == "en"
    pre = "{{P}}" + ("" if en else "ko/")
    t, d, b = (("Warship Builder 3D", "Pick a hull, fit the guns and radar, then see what she weighs and whether she's stable.", "Start designing") if en else
               ("나만의 함정 만들기 3D", "선체를 고르고 함포와 레이더를 달면 배수량, 마력, 복원성이 바로 나와요.", "설계 시작하기"))
    return (f'<a class="hfeat" href="{pre}warship-builder/"><span class="hfeat-img"><img src="{{{{P}}}}assets/thumbs/warship-builder-{lang}.jpg" alt="'
            + ("A grey frigate designed in Warship Builder, sailing on a 3D ocean" if en else "Warship Builder로 만든 회색 호위함이 3D 바다를 항해하는 모습")
            + f'" width="664" height="811"><i>{"Most used" if en else "가장 많이 쓰는 도구"}</i></span>'
            f'<span class="hfeat-b"><span><b>{t}</b><span>{d}</span></span><span class="btn sea">{b}</span></span></a>')

def hero_chips(lang):
    en = lang == "en"
    pre = "{{P}}" + ("" if en else "ko/")
    picks = ["sea-distance/", "cii-calculator/", "laytime-calculator/", "container-load/", "island-ferry/"]
    return '<div class="hchips">' + "".join(f'<a href="{pre}{p}">{tname(p, lang)}</a>' for p in picks) + '</div>'

def home_blocks(lang):
    en = lang == "en"
    pre = "{{P}}" + ("" if en else "ko/")
    feat = '<div class="feat">'
    for path, img, e, k in [f for p in POPULAR for f in FEATURED if f[0] == p]:
        t, d = e if en else k
        feat += (f'<a href="{pre}{path}" class="fcard"><span class="fimg"><img src="{{{{P}}}}{img.format(lang=lang)}" alt="" loading="lazy" width="640" height="400"></span>'
                 f'<b>{t}</b><span>{d}</span></a>')
    feat += '</div>'
    doors = '<div class="doors" role="group" aria-label="' + ("Who are you?" if en else "누구세요?") + '">'
    for key, (de, dk, paths) in AUD.items():
        ic, name, sub = de if en else dk
        doors += f'<button type="button" class="door chip" data-aud="{key}"><i>{ic}</i><b>{name}</b><span>{sub}</span></button>'
    doors += '</div>'
    ph = "Search all tools: distance, CII, ferry, seasick…" if en else "도구 검색: 거리, CII, 여객선, 멀미…"
    hs = (f'<div class="hsearch" role="search"><label class="fsearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'
          f'<input type="search" id="hfind" placeholder="{ph}" aria-label="{"Search tools" if en else "도구 검색"}" autocomplete="off"></label><div class="hsugg" hidden></div></div>')
    tiles = (f'<div class="finder tfinder">{doors}<input type="hidden" id="tfind" value="">'
             f'<p class="tshow" hidden><span></span> <button type="button" class="linkish" data-aud="">{"Show all" if en else "전체 보기"}</button></p>'
             '<div class="tiles">')
    for tl in LISTED:
        name = tl[6 if en else 7][0]
        aud = " ".join(k for k, v in AUD.items() if tl[0] in v[2])
        kw = " ".join([tl[6][0], tl[7][0], KEYS.get(tl[0], "")]).lower().replace('"', "")
        tiles += f'<a href="{pre}{tl[0]}" data-k="{kw}" data-cat="{tl[2]}" data-aud="{aud}"><span class="ticon {tl[4]}">{ICONS[tl[3]]}</span><b>{name}</b></a>'
    empty = ("No tool matches. <a href=\"{{P}}contact.html\">Suggest it</a>." if en else "맞는 도구가 없어요. <a href=\"{{P}}ko/contact.html\">제안해 주세요</a>.")
    tiles += f'</div></div><p class="fempty" hidden>{empty}</p>'
    return feat, tiles, hs

# ---- Sources & review box under every calculator (2026-12-21, after the AdSense "low value content" review) ----
# Plain-text references to the public rules, standards and textbooks each tool follows. Keep them honest: list only
# what the page's formulas really use. REVIEWED is the month the formulas were last checked by hand.
REVIEWED = {"en": "December 2026", "ko": "2026년 12월"}
REFS = {
    "admiralty-coefficient/": ["MAN Energy Solutions, Basic Principles of Ship Propulsion (2011)", "A.F. Molland, S.R. Turnock, D.A. Hudson, Ship Resistance and Propulsion, Cambridge University Press (2nd ed., 2017)"],
    "hull-coefficients/": ["E.V. Lewis (ed.), Principles of Naval Architecture, Vol. I: Stability and Strength, SNAME (1988)", "C.B. Barrass, D.R. Derrett, Ship Stability for Masters and Mates, 7th ed., Butterworth-Heinemann (2012)"],
    "ukc-squat-calculator/": ["C.B. Barrass, Ship Squat and Interaction, Witherby (2009)", "PIANC Report No. 121, Harbour Approach Channels: Design Guidelines (2014)"],
    "draft-survey-calculator/": ["UN ECE, Code of Uniform Standards and Procedures for the Performance of Draught Surveys of Coal Cargoes (1992)", "The ship's own hydrostatic tables (approved trim and stability booklet)"],
    "cii-calculator/": ["IMO MARPOL Annex VI, Regulation 28 (operational carbon intensity)", "IMO resolutions MEPC.352(78) and MEPC.353(78) (CII calculation and reference lines), MEPC.354(78) (rating boundaries)", "IMO resolution MEPC.338(76) as amended by MEPC.400(83) (reduction factors to 2030)", "IMO resolution MEPC.364(79) (fuel carbon factors and calorific values)"],
    "voyage-carbon/": ["Directive (EU) 2023/959 amending the EU ETS Directive 2003/87/EC to include maritime transport", "Regulation (EU) 2023/1805 (FuelEU Maritime), Annexes I and II", "IMO MARPOL Annex VI, Regulation 28 (CII)"],
    "regulation-timeline/": ["IMO MARPOL Annex VI and MEPC resolutions (dates checked on imo.org)", "Directive (EU) 2023/959 (EU ETS for shipping) and Regulation (EU) 2023/1805 (FuelEU Maritime)"],
    "eca-route-planner/": ["IMO MARPOL Annex VI, Regulations 13 and 14 (NOx Tier III and sulphur limits in ECAs)", "IMO resolutions MEPC.392(82) and MEPC.407(84) (new Emission Control Areas)", "Directive (EU) 2023/959 (EU ETS for shipping)", "Coastlines: Natural Earth (public domain)"],
    "eca-fuel-planner/": ["IMO MARPOL Annex VI, Regulation 14 (0.10% sulphur in ECAs)", "IMO CO2 conversion factors for fuel oil (EEDI and CII guidelines)"],
    "sea-distance/": ["Route network built for this site: great-circle legs between about 150 ports and 60 strait and canal waypoints", "Coastlines: Natural Earth (public domain)", "Canal limits: Suez Canal Authority and Panama Canal Authority published vessel requirements"],
    "container-load/": ["ISO 668, Series 1 freight containers: classification, dimensions and ratings", "Typical inside dimensions and payloads published by major container lines"],
    "container-tracking/": ["ISO 6346, Freight containers: coding, identification and marking (check digit method)", "BIC (Bureau International des Containers) owner code register"],
    "laytime-calculator/": ["BIMCO, Laytime Definitions for Charter Parties 2013", "J. Schofield, Laytime and Demurrage, 7th ed., Informa Law (2016)"],
    "tce-calculator/": ["Standard voyage estimate practice as taught in shipbroking courses (Institute of Chartered Shipbrokers, Dry Cargo Chartering)", "Bunker CO2 and EU ETS rules as in the Voyage Carbon Cost tool"],
    "rest-hours/": ["ILO Maritime Labour Convention 2006, Regulation 2.3 and Standard A2.3", "IMO STCW Convention, Regulation VIII/1 and Code Section A-VIII/1 (as amended 2010)"],
    "boat-fuel/": ["Propeller law (power varies with rpm cubed), as used by engine makers' fuel curves", "Typical specific fuel consumption of marine gasoline and diesel engines"],
    "boat-propeller-calculator/": ["Standard slip and theoretical speed formulas used by outboard and sterndrive makers", "Engine makers' recommended wide-open-throttle rpm ranges"],
    "boat-capacity/": ["US Code of Federal Regulations, 33 CFR Part 183, Subpart C (safe loading)", "EU Recreational Craft Directive 2013/53/EU and ISO 14946 (maximum load capacity)"],
    "swept-path/": ["Low-speed kinematic model of an articulated vehicle (tractor-semitrailer) without tyre slip", "Typical tractor and trailer dimensions from ISO 612 and road vehicle regulations"],
    "seasickness/": ["ISO 2631-1:1997, Mechanical vibration and shock: evaluation of human exposure to whole-body vibration (motion sickness dose value)", "A. Lawther, M.J. Griffin, Prediction of the incidence of motion sickness from the magnitude, frequency and duration of vertical oscillation, JASA (1987)"],
    "marine-unit-converter/": ["International definitions of the nautical mile (1,852 m), the pound and the gallon", "International Convention on Tonnage Measurement of Ships, 1969"],
    "port-holidays/": ["Public holiday data from the open-source python-holidays project (MIT licence)"],
    "port-week/": ["Public holiday data from the open-source python-holidays project (MIT licence)", "IMO and EU official pages for rule dates"],
    "ports/": ["Port positions and time zones from public sources; distances from this site's sea route network", "Public holiday data from the open-source python-holidays project (MIT licence)"],
    "hts-code-lookup/": ["Harmonized Tariff Schedule of the United States, U.S. International Trade Commission (hts.usitc.gov): the current edition is downloaded twice a week; a US government work in the public domain",
                        "Merchandise Processing Fee: 19 CFR 24.23 and CBP Dec. 26-14, Customs User Fees to Be Adjusted for Inflation in Fiscal Year 2027 (Federal Register, 31 July 2026)",
                        "Harbor Maintenance Fee: 19 CFR 24.24. Informal entry limit: 19 CFR 143.21",
                        "Special program symbols: U.S. Census Bureau reference table of special program indicators"],
    "beaufort-scale/": ["UK Met Office: Beaufort wind force scale (wind in knots, probable wave heights, sea state) and marine forecast glossary (gale warnings, sea state terms)", "US National Weather Service and Hong Kong Observatory Beaufort tables (cross-check; km/h ranges and land and sea criteria)", "WMO code table 3700, sea state, as published by NOAA NCEI", "NOAA: significant wave height; Bureau of Meteorology, Australia: gusts; Korea Meteorological Administration: high seas advisory and warning criteria", "NASA Glenn Research Center: the drag equation"],
    "container-dimensions/": ["Hapag-Lloyd container specification pages for each container type (example inside sizes, door openings and weights; checked December 2026) and its Container Specification brochure (2017) for what each type is built for",
                              "IMO: SOLAS regulation VI/2 on the verified gross mass of packed containers, and the IMDG Code under SOLAS chapter VII",
                              "IMO/ILO/UNECE CTU Code, as summarised in the Cargo Integrity Group quick guide (2022)",
                              "Road limits: US Federal Highway Administration (23 CFR Part 658), EU Directive 96/53/EC Annex I, Korean Road Act article 77 and Enforcement Decree article 79",
                              "Outside sizes and stowage practice: Wikipedia articles on intermodal containers and on stowage plans for container ships; demurrage and detention as defined by DHL Global Forwarding"],
    "largest-cruise-ships/": ["English Wikipedia article of each ship and Wikipedia's List of largest cruise ships for gross tonnage, length, beam, guests and crew (checked December 2026)", "Norwegian Cruise Line fact sheet for Norwegian Aqua (January 2025)", "Trade press delivery reports for MSC World Asia (delivered 25 November 2026)", "Wikipedia's Timeline of largest passenger ships for the record chart", "Photos: Wikimedia Commons, each shown with the author and licence that Commons reports"],
    "naval-ship-types/": ["English Wikipedia article of each ship class for length, displacement and crew (rounded; checked December 2026)", "Photos: Wikimedia Commons, each shown with the author and licence that Commons reports"],
    "warship-builder/": ["J. Holtrop, G.G.J. Mennen, An approximate power prediction method, International Shipbuilding Progress (1982), and Holtrop (1984)", "IMO 2008 Intact Stability Code, Part A, general criteria"],
}
SRC_T = {"en": ("Sources and checks", "This tool follows:", "Written and checked by the NavalTool editor, a naval architecture graduate, against the worked examples in these sources. Last reviewed: {d}.", "How we build and check tools", "Report a mistake"),
         "ko": ("출처와 검증", "이 도구가 따르는 자료:", "조선공학 전공자인 NavalTool 운영자가 위 자료의 예제와 맞춰 보며 작성·검산했어요. 마지막 검토: {d}.", "도구를 만들고 검증하는 방법", "틀린 곳 알려 주기")}
def sources_block(path, lang):
    refs = REFS.get(path)
    if not refs:
        return ""
    h, lead, rev, how, rep = SRC_T[lang]
    home = "{{P}}" + ("" if lang == "en" else "ko/")
    return (f'<section class="srcbox"><h2>{h}</h2><p>{lead}</p><ul>' + "".join(f"<li>{r}</li>" for r in refs) + '</ul>'
            f'<p class="hint">{rev.format(d=REVIEWED[lang])} <a href="{home}about.html#method">{how}</a> · <a href="{home}contact.html">{rep}</a></p></section>')

def related(path, lang):
    me = TOOL_BY[path]
    mine = LANE_OF.get(path) or LANE_OF.get(GROUP_OF.get(path, [(path,)])[0][0])
    lane = next(l for l in LANES if l[0] == mine)
    same = [q for q in [x[0] for x in lane[4]] + lane[5] if q != path and q not in {q2 for q2, _, _ in GROUP_OF.get(path, [])}]
    other = [t[0] for t in LISTED if t[0] != path and t[0] not in same]
    pick = (same + other)[:3]
    pre = "" if lang == "en" else "ko/"
    gl = [g for g in GUIDES if g[1] == path]
    gh = "".join(f'<div class="callout"><b>{"Read the guide" if lang == "en" else "해설 글 읽기"}:</b> <a href="{{{{P}}}}{pre}guides/{g[0]}/">{(g[2] if lang == "en" else g[3])[0]}</a></div>' for g in gl)
    return gl_used(path, lang) + gh + f'<section class="related"><h2>{"Related tools" if lang == "en" else "관련 도구"}</h2>' + tool_cards(lang, pick) + '</section>' + xls_card(path, lang, "tool") + feedback_card(lang) + support_card(lang)

# Who runs the site, in the owner's own words (2026-12-30). Shown at the end of every guide and on the About page
# ({{AUTHOR}}). Change it here only. No name, employer or project.
AUTHOR = {"en": "NavalTool is run by a ship designer in Korea who studied naval architecture and has worked at major shipyards for more than 15 years.",
          "ko": "NavalTool은 한국의 메이저 조선소에서 15년 넘게 일하고 있는 조선공학 전공 설계자가 운영합니다."}
def author_line(lang):
    return f'<p class="hint">{AUTHOR[lang]} <a href="{{{{P}}}}{"" if lang == "en" else "ko/"}about.html">{"About the site" if lang == "en" else "사이트 소개"}</a></p>'

FOOT = {"en": ("About", "Privacy Policy", "Contact",
               "All calculations run in your browser; nothing you enter is sent to a server. Results are estimates for preliminary design and planning only. Always verify against approved stability booklets, sea trial data and class rules."),
        "ko": ("소개", "개인정보처리방침", "문의",
               "모든 계산은 브라우저 안에서만 이루어지며 입력값은 서버로 전송되지 않습니다. 결과는 초기 설계와 계획용 추정치입니다. 승인된 복원성 자료, 시운전 결과, 선급 규칙으로 반드시 확인하세요.")}
KOFI_URL = "https://ko-fi.com/D2W12C88B2"
CUP = ('<svg class="cup" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13v5a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#fff"/>'
       '<path d="M17 9.5h1.5a2.5 2.5 0 0 1 0 5H17" fill="none" stroke="#fff" stroke-width="2"/>'
       '<path d="M10.5 11.2c-.9-.9-2.4-.2-2.2 1 .2 1.1 2.2 2.4 2.2 2.4s2-1.3 2.2-2.4c.2-1.2-1.3-1.9-2.2-1z" fill="#ff5e5b"/></svg>')
SUPPORT = {"en": ("Support NavalTool on Ko-fi", "NavalTool is free", "One person makes it in their spare time. If it saved you some work, a small tip on Ko&#8209;fi keeps the tools free and helps add new ones."),
           "ko": ("Ko-fi로 후원하기", "도움이 되셨나요?", "NavalTool은 개인이 여가 시간에 만드는 무료 사이트입니다. Ko-fi로 커피 한 잔 후원해 주시면 무료 유지와 새 도구 추가에 큰 힘이 됩니다.")}
def kofi_btn(lang, where):
    return f'<a class="kofi-btn" href="{KOFI_URL}" target="_blank" rel="noopener" data-kofi="{where}">{CUP}<span>{SUPPORT[lang][0]}</span></a>'
FB = {"en": ("Was this useful?", "👍 Yes", "👎 Not really", "Thanks for the vote.", "What went wrong? Tell us", "Report a wrong value or suggest an idea"),
      "ko": ("도움이 되셨나요?", "👍 네", "👎 아쉬워요", "의견 고마워요.", "무엇이 아쉬웠는지 알려 주세요", "틀린 값 제보·아이디어 보내기")}
def feedback_card(lang):
    q, y, n, th, why, rep = FB[lang]
    pre = "" if lang == "en" else "ko/"
    return (f'<aside class="fb" data-fbbox data-thanks="{th}" data-why="{why}"><b>{q}</b>'
            f'<button type="button" data-fb="up">{y}</button><button type="button" data-fb="down">{n}</button>'
            f'<span class="fbmsg" hidden></span><a class="fbl" href="{{{{P}}}}{pre}contact.html">{rep}</a></aside>')
# Paid Excel versions sold on Gumroad (side income). Tool path -> product key.
SHOP = "https://navaltool.gumroad.com/l/"
XLS = {
 "voyage": ("voyage-estimator-laytime", "$49",
   ("Voyage Estimator, Laytime & ECA Fuel", "Voyage result and TCE per leg, laytime time sheet with demurrage/despatch, ECA fuel split and EU ETS cost."),
   ("항차 손익·레이타임·ECA 연료", "구간별 항차 손익과 TCE, 체선료·조출료까지 나오는 레이타임 시트, ECA 연료 분할, EU ETS 비용.")),
 "carbon": ("ship-carbon-cost-ets-fueleu-cii", "$35",
   ("Ship Carbon Cost: EU ETS, FuelEU & CII", "One year of fuel in, out come your EU allowance bill, FuelEU penalty and CII rating to 2030."),
   ("선박 탄소 비용: EU ETS·FuelEU·CII", "1년 연료량을 넣으면 EU 배출권 비용, FuelEU 벌금, 2030년까지 CII 등급이 한 번에.")),
 "design": ("ship-preliminary-design-toolkit", "$29",
   ("Ship Preliminary Design Toolkit", "Form coefficients, Holtrop-Mennen resistance and power curve, admiralty estimates, GM and steel weight."),
   ("선박 초기설계 툴킷", "선형 계수, Holtrop-Mennen 저항·유효마력 곡선, 어드미럴티 추정, GM, 강재 중량.")),
}
XLS_OF = {"laytime-calculator/": "voyage", "tce-calculator/": "voyage", "eca-fuel-planner/": "voyage", "eca-route-planner/": "voyage",
          "sea-distance/": "voyage", "cii-calculator/": "carbon", "voyage-carbon/": "carbon", "regulation-timeline/": "carbon",
          "hull-coefficients/": "design", "admiralty-coefficient/": "design", "warship-builder/": "design"}
XLS_T = {"en": ("Excel version", "The same formulas in Excel", "Get the Excel file", "or all 3 toolkits for $89",
                "Editable .xlsx with every formula visible and an English PDF manual. Tested, no macros, 30-day refund."),
         "ko": ("엑셀 버전", "파일로 두고 쓰고 싶다면?", "엑셀 파일 보기", "또는 3종 묶음 $89",
                "모든 수식이 보이는 .xlsx와 영문 PDF 설명서. 검증 완료, 매크로 없음, 30일 환불. (영문 파일)")}
def xls_card(path, lang, where):
    k = XLS_OF.get(path)
    if not k:
        return ""
    slug, price, en, ko = XLS[k]
    name, what = en if lang == "en" else ko
    tag, q, btn, bun, note = XLS_T[lang]
    return (f'<aside class="xls"><div><span class="xtag">{tag}</span><b>{q}</b>'
            f'<p><strong>{name}</strong> – {what}</p><p class="xnote">{note}</p></div>'
            f'<div class="xact"><a class="xbtn" href="{SHOP}{slug}" data-gumroad-overlay-checkout="true" data-xls="{k}-{where}">{btn} · {price}</a>'
            f'<a class="xbun" href="{SHOP}maritime-excel-bundle" data-gumroad-overlay-checkout="true" data-xls="bundle-{where}">{bun}</a>'
            f'<a class="xbun" href="{{{{P}}}}{"" if lang == "en" else "ko/"}excel/">{"All Excel tools + free sample" if lang == "en" else "엑셀 도구 전체 + 무료 샘플"}</a></div></aside>')
# /excel/ shop page: the paid workbooks (checkout opens as a Gumroad overlay) + a free Laytime Lite download.
XLS_FEAT = {
 "voyage": (["Voyage P&L and TCE per day for up to 6 legs", "Laytime time sheet with SHEX and other exceptions, demurrage and despatch", "ECA split: MGO inside, HFO/VLSFO outside", "EU ETS cost for the voyage"],
            ["최대 6구간 항차 손익과 일일 TCE", "레이타임 타임시트: 예외 시간, 체선료·조출료", "ECA 안은 MGO, 밖은 HFO/VLSFO로 연료 분할", "항차의 EU ETS 비용"]),
 "carbon": (["EU ETS allowances and cost by year (phase-in 40/70/100 %)", "FuelEU Maritime GHG intensity, balance and penalty", "IMO CII attained vs required, rating A–E to 2030", "LNG methane slip, CH4 and N2O counted from 2026"],
            ["연도별 EU ETS 배출권 수량과 비용(40/70/100% 단계)", "FuelEU Maritime 온실가스 집약도, 잔고, 벌금", "IMO CII 달성값과 기준값, 2030년까지 A~E 등급", "2026년부터 LNG 메탄 슬립과 CH4·N2O 반영"]),
 "design": (["Form coefficients and main dimension ratios", "Holtrop-Mennen resistance and effective power curve", "Admiralty coefficient speed and power estimates", "Initial GM and steel weight / lightship estimate"],
            ["선형 계수와 주요 치수비", "Holtrop-Mennen 저항과 유효마력 곡선", "어드미럴티 계수로 속력·마력 추정", "초기 GM과 강재 중량·경하중량 추정"]),
}
SHOP_T = {
 "en": dict(title="Maritime Excel Tools: Voyage, Laytime, EU ETS, CII & Ship Design | NavalTool",
   desc="Editable Excel workbooks for voyage estimates, laytime and demurrage, EU ETS, FuelEU and CII, and preliminary ship design. Free Laytime Lite download.",
   h1="Maritime Excel tools", lead="The same formulas as the free calculators, as spreadsheets you can keep, edit and send to your team. Every formula visible, no macros, English PDF manual.",
   free_t="Free: Laytime Lite", free_p="One-port laytime with time not to count, demurrage and despatch. Fill in the yellow cells, the result appears in green. No sign-up.",
   free_b="Download .xlsx (free)", buy="Buy", bundle_t="All 3 toolkits", bundle_p="Voyage + Carbon + Design with all 3 PDF manuals.", save="save $24",
   faq_h="Questions", faq=[("What do I get?", "A .xlsx file and an English PDF manual, delivered by Gumroad right after payment. You can download it again any time from the receipt email."),
     ("Which software?", "Excel 2016 or later (Windows or Mac) and LibreOffice Calc. No macros, so it opens without security warnings."),
     ("Can I check the formulas?", "Yes. Nothing is locked. The manual lists the sources: IMO resolutions, EU regulations and published methods such as Holtrop-Mennen."),
     ("Refunds?", "30-day refund, no questions. Email navaltool.contact@gmail.com or reply to the receipt."),
     ("Who handles payment?", "Gumroad processes the card or PayPal payment and any sales tax. NavalTool never sees your card details.")],
   note="Estimates for planning and early design only. Always check against your charter party, verified emission data and class rules.",
   pay="Checkout opens securely on Gumroad."),
 "ko": dict(title="해양 엑셀 도구: 항차 손익·레이타임·EU ETS·CII·선박 초기설계 | NavalTool",
   desc="항차 손익, 레이타임·체선료, EU ETS·FuelEU·CII, 선박 초기설계를 위한 수정 가능한 엑셀 파일. 레이타임 간단판 무료 다운로드.",
   h1="해양 엑셀 도구", lead="무료 계산기와 같은 공식을 두고 쓰고 고치고 팀에 보낼 수 있는 엑셀 파일로. 모든 수식 공개, 매크로 없음, 영문 PDF 설명서 포함. (파일은 영문)",
   free_t="무료: 레이타임 간단판", free_p="한 항구 레이타임, 빼는 시간, 체선료·조출료. 노란 칸을 채우면 초록 칸에 결과가 나옵니다. 가입 필요 없음.",
   free_b=".xlsx 받기 (무료)", buy="구매", bundle_t="3종 묶음", bundle_p="항차 + 탄소 + 설계, PDF 설명서 3개 포함.", save="$24 할인",
   faq_h="자주 묻는 질문", faq=[("무엇을 받나요?", "결제 직후 Gumroad가 .xlsx 파일과 영문 PDF 설명서를 보내 줍니다. 영수증 메일에서 언제든 다시 받을 수 있습니다."),
     ("어떤 프로그램이 필요한가요?", "Excel 2016 이상(윈도·맥)과 LibreOffice Calc. 매크로가 없어 보안 경고 없이 열립니다."),
     ("수식을 확인할 수 있나요?", "네. 잠긴 곳이 없습니다. 설명서에 IMO 결의서, EU 규정, Holtrop-Mennen 같은 출처를 적었습니다."),
     ("환불되나요?", "30일 안에 이유 없이 환불합니다. navaltool.contact@gmail.com으로 메일 주세요."),
     ("결제는 누가 처리하나요?", "카드·PayPal 결제와 세금은 Gumroad가 처리합니다. NavalTool은 카드 정보를 보지 않습니다.")],
   note="계획과 초기 설계용 추정치입니다. 용선 계약서, 검증된 배출 자료, 선급 규칙으로 반드시 확인하세요.",
   pay="결제는 Gumroad 보안 결제창에서 진행됩니다."),
}
def shop_page(lang):
    s = SHOP_T[lang]; L = 0 if lang == "en" else 1
    cards = ""
    for k, (slug, price, en, ko) in XLS.items():
        name, what = en if lang == "en" else ko
        li = "".join(f"<li>{x}</li>" for x in XLS_FEAT[k][L])
        cards += (f'<article class="xp"><img src="{{{{P}}}}assets/excel/{k}.jpg" alt="{name} screenshot" loading="lazy" width="900" height="554">'
                  f'<div class="xpb"><h2>{name}</h2><p>{what}</p><ul>{li}</ul>'
                  f'<div class="xpa"><span class="xpr">{price}</span><a class="xbtn" href="{SHOP}{slug}" data-gumroad-overlay-checkout="true" data-xls="{k}-shop">{s["buy"]}</a></div></div></article>')
    faq = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in s["faq"])
    body = (f'<h1>{s["h1"]}</h1>\n<p class="lead">{s["lead"]}</p>\n'
            f'<aside class="xfree"><div><span class="xtag">Free</span><b>{s["free_t"]}</b><p>{s["free_p"]}</p></div>'
            f'<a class="xbtn" href="{{{{P}}}}assets/excel/NavalTool_Laytime_Lite.xlsx" download data-xls="free-lite">{s["free_b"]}</a></aside>'
            f'<div class="xgrid">{cards}</div>'
            f'<aside class="xls xbund"><div><span class="xtag">Bundle</span><b>{s["bundle_t"]} · $89</b> <span class="xsave">{s["save"]}</span><p>{s["bundle_p"]}</p></div>'
            f'<div class="xact"><a class="xbtn" href="{SHOP}maritime-excel-bundle" data-gumroad-overlay-checkout="true" data-xls="bundle-shop">{s["buy"]} · $89</a></div></aside>'
            f'<p class="xnote">{s["pay"]}</p><section class="xfaq"><h2>{s["faq_h"]}</h2>{faq}</section><p class="xnote">{s["note"]}</p>')
    return s["title"], s["desc"], body
def support_card(lang):
    lbl, q, txt = SUPPORT[lang]
    return f'<aside class="support"><div><b>{q}</b><p>{txt}</p></div>{kofi_btn(lang, "tool")}</aside>'
PAGES = {}
GUMJS = '<script src="https://gumroad.com/js/gumroad.js"></script>\n'
AS_OF = re.search(r"asOf:\s*'([^']+)'", (ROOT / "assets/js/navaltool-data.js").read_text()).group(1)

LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0e9aa7"/>'
        '<path d="M5 17h22l-3.2 6.2a2 2 0 0 1-1.8 1.1H10a2 2 0 0 1-1.8-1.1z" fill="#fff"/>'
        '<path d="M11 17v-5h7v5M18 14h4v3M13 12V8.5h3V12" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>'
        '<path d="M4 27.5c2 0 2-1.3 4-1.3s2 1.3 4 1.3 2-1.3 4-1.3 2 1.3 4 1.3 2-1.3 4-1.3 2 1.3 4 1.3" fill="none" stroke="#0b2545" stroke-width="1.6" stroke-linecap="round"/></svg>')

T = {"en": ("About", "Privacy Policy", "Contact",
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
T = {"en": {"menu": "Menu", "cookies": "Cookie settings", "tools": "Tools", "home": "Home", "site": "Site",
            "cats": {"guide": "Guide", "reg": "Voyage & shipping", "design": "Ship design", "roro": "Cargo & Ro-Ro", "crew": "Seafarers & boating", "util": "Utilities & explore"},
            "badges": ["Free, no sign-up", "Runs in your browser", "Formulas shown"], "gbadges": ["Updated December 2026", "Sources cited"],
            "data": "Regulation & price data as of", "blurb": "Free tools for shipping, cargo and ship design. Built and checked by a naval architect."},
     "ko": {"menu": "메뉴", "cookies": "쿠키 설정", "tools": "도구", "home": "홈", "site": "사이트",
            "cats": {"guide": "가이드", "reg": "항해·해운", "design": "선박 설계", "roro": "화물·로로", "crew": "선원·보트", "util": "유틸리티·알아보기"},
            "badges": ["무료, 가입 없음", "브라우저에서 계산", "공식 공개"], "gbadges": ["2026년 12월 갱신", "출처 표기"],
            "data": "규정·가격 데이터 기준", "blurb": "해운, 화물, 선박 설계를 위한 무료 도구. 조선공학 전공자가 만들고 검토합니다."}}
HEAD_RE = re.compile(r'^\s*<h1>(.*?)</h1>\s*(?:<p class="lead">(.*?)</p>)?', re.S)

def url_of(path):
    return "https://" + SITE + "/" + (path[:-10] if path.endswith("index.html") else path)

import json as _json
def og_image(sect, lang):
    """Share-preview image: per tool/guide-tool if generated (assets/og, made by _build/make-og.js), else the site card."""
    key = sect.strip("/")
    if key.startswith("port-holidays/"): key = "port-holidays"
    if key.startswith("sea-distance/"): key = "sea-distance"
    if key.startswith("ports/"): key = "ports"
    if sect.startswith("guides/") and sect != "guides/":
        g = next((g for g in GUIDES if "guides/" + g[0] + "/" == sect), None)
        key = g[1].strip("/") if g else ""
    for k in (key, "default"):
        f = f"assets/og/{k}-{lang}.jpg"
        if k and (ROOT / f).exists():
            return f
    return "assets/og/default-en.jpg"

def ld_json(out, path, sect, title, desc, lang):
    url = url_of(out)
    home = url_of("index.html" if lang == "en" else "ko/index.html")
    crumbs = [{"@type": "ListItem", "position": 1, "name": "NavalTool", "item": home}]
    if sect in TOOL_BY:
        name = TOOL_BY[sect][6 if lang == "en" else 7][0]
        crumbs.append({"@type": "ListItem", "position": 2, "name": name, "item": url})
        main = {"@type": "WebApplication", "name": name, "url": url, "description": desc, "inLanguage": lang,
                "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "isAccessibleForFree": True,
                "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
                "publisher": {"@type": "Organization", "name": "NavalTool", "url": "https://" + SITE + "/"}}
    elif sect.startswith("guides/") and sect != "guides/":
        gl = url_of("guides/index.html" if lang == "en" else "ko/guides/index.html")
        crumbs += [{"@type": "ListItem", "position": 2, "name": "Guides" if lang == "en" else "가이드", "item": gl},
                   {"@type": "ListItem", "position": 3, "name": title.replace(" | NavalTool", ""), "item": url}]
        main = {"@type": "Article", "headline": title.replace(" | NavalTool", "")[:110], "description": desc, "url": url, "inLanguage": lang,
                "image": "https://" + SITE + "/" + og_image(sect, lang),
                "author": {"@type": "Organization", "name": "NavalTool", "url": "https://" + SITE + "/"},
                "publisher": {"@type": "Organization", "name": "NavalTool", "url": "https://" + SITE + "/"}}
    elif sect.startswith("ports/"):
        pl = url_of("ports/" if lang == "en" else "ko/ports/")
        crumbs += [{"@type": "ListItem", "position": 2, "name": TOOL_BY["ports/"][6 if lang == "en" else 7][0], "item": pl},
                   {"@type": "ListItem", "position": 3, "name": title.split(":")[0], "item": url}]
        main = {"@type": "WebPage", "name": title.split(" | ")[0], "url": url, "description": desc, "inLanguage": lang}
    elif sect.startswith("port-holidays/"):
        pl = url_of("port-holidays/" if lang == "en" else "ko/port-holidays/")
        crumbs += [{"@type": "ListItem", "position": 2, "name": TOOL_BY["port-holidays/"][6 if lang == "en" else 7][0], "item": pl},
                   {"@type": "ListItem", "position": 3, "name": title.split(" | ")[0].split(" - ")[0], "item": url}]
        main = {"@type": "WebPage", "name": title.split(" | ")[0], "url": url, "description": desc, "inLanguage": lang}
    elif sect in ("", "index.html"):
        main = {"@type": "WebSite", "name": "NavalTool", "url": home, "description": desc, "inLanguage": lang}
    else:
        main = {"@type": "WebPage", "name": title, "url": url, "description": desc, "inLanguage": lang}
    items = [main] + ([{"@type": "BreadcrumbList", "itemListElement": crumbs}] if len(crumbs) > 1 else [])
    return _json.dumps({"@context": "https://schema.org", "@graph": items}, ensure_ascii=False).replace("</", "<\\/")

# Search engines: keep thin auto-made pages out of the index so Google spends its crawl on the pages that matter (2026-12-19).
# Pages still open and stay linked; they get noindex and leave the sitemap and the hreflang pairs.
#  - Korean copies of the auto-made pages (each holiday country, port, route); the Korean directory pages stay indexed
#  - holiday pages of landlocked countries and tiny territories, in both languages (no sea port to plan for)
HOL_NOINDEX = set("AF AD AM AT AZ BY BT BO BW BF BI CF TD CZ ET HU KZ XK KG LA LS LI LU MW ML MD MN NE MK NP PY RW SM RS SK SS CH TJ UG UZ VA ZM ZW "
                  "SZ TM AX CC CX NF NU PN SJ TK EH".split())
# 2026-12-21 (AdSense "low value content" review): the English auto-made pages share one template, so only the
# major ports, the main trade lanes and the big shipping countries stay in the index. The rest stay open, linked and
# useful to visitors, but carry noindex and no ad code, so reviewers and Google judge the site by its written pages.
INDEX_PORTS = set("busan incheon shanghai ningbo-zhoushan shenzhen guangzhou qingdao tianjin hong-kong kaohsiung tokyo yokohama "
                  "singapore port-klang tanjung-pelepas laem-chabang ho-chi-minh jebel-ali jeddah colombo mumbai piraeus algeciras "
                  "valencia rotterdam antwerp hamburg felixstowe los-angeles long-beach new-york-nj savannah houston santos durban sydney".split())
INDEX_ROUTE_FROM = ("shanghai-to-", "busan-to-", "singapore-to-")
INDEX_ROUTES = set("jebel-ali-to-rotterdam rotterdam-to-new-york-nj rotterdam-to-santos rotterdam-to-houston hamburg-to-new-york-nj "
                   "los-angeles-to-sydney cape-town-to-singapore".split())
HOL_INDEX = set("CN US SG KR JP NL DE AE IN SA BR GB VN TR EG AU TW HK MY TH ID PH GR NO DK BE FR ES IT PA MX CA CL PL ZA NG MA".split())
NOINDEX = set()
def is_noindex(path, lang):
    parts = path.split("/")
    if len(parts) == 3 and parts[0] in ("port-holidays", "ports", "sea-distance") and parts[2] == "index.html":
        if lang == "ko": return True
        if parts[0] == "port-holidays": return parts[1] not in HOL_INDEX_SLUGS
        if parts[0] == "ports": return parts[1] not in INDEX_PORTS
        if parts[0] == "sea-distance": return not (parts[1].startswith(INDEX_ROUTE_FROM) or parts[1] in INDEX_ROUTES)
    return False
def route_built(r, lang): return not is_noindex(f"sea-distance/{r['s']}/index.html", lang)
def hol_built(slug, lang): return not is_noindex(f"port-holidays/{slug}/index.html", lang)
# 2027-01-02 (second AdSense "low value content" review): hiding those pages from search was not enough, because a reviewer
# still met them through the directory lists. They are no longer built at all; links that pointed to them now open the
# tool itself with that country, port or route filled in (see fix_dropped_links below).
DROPPED = set()
def page(path, title, desc, body, lang="en"):
    """path is the English path; Korean pages live under ko/."""
    out = path if lang == "en" else "ko/" + path
    if is_noindex(path, lang):
        DROPPED.add(out)
        return
    depth = out.count("/")
    p = "../" * depth
    home = p if lang == "en" else p + "ko/"
    other = ("ko/" + path) if lang == "en" else path
    if is_noindex(path, "ko" if lang == "en" else "en"):  # no page in the other language: the switch opens that section's main page
        other = ("ko/" if lang == "en" else "") + path.split("/")[0] + "/index.html"
    t = T[lang]
    sect = path.replace("index.html", "")
    nav = nav_html(lang, home, sect)
    toggle = f'<a class="lang" href="{p}{other.replace("index.html", "")}" hreflang="{"ko" if lang == "en" else "en"}">{"한국어" if lang == "en" else "English"}</a>'
    a, pr, c, note = FOOT[lang]
    if '{{FEATURED}}' in body:
        fb, tb, hs = home_blocks(lang)
        body = body.replace('{{FEATURED}}', fb).replace('{{TILES}}', tb).replace('{{HSEARCH}}', hs).replace('{{QUICKDIST}}', quick_dist(lang)).replace('{{RESUME}}', resume_block(lang)).replace('{{LANES}}', lane_cards(lang)).replace('{{HEROFEAT}}', hero_feature(lang)).replace('{{HEROCHIPS}}', hero_chips(lang))
    if '{{TOOLCARDS}}' in body:
        body = body.replace('{{TOOLCARDS}}', finder(lang) + tool_cards(lang, feature="ship-on-map/"))
    if sect in TOOL_BY and '<!--norelated-->' not in body:
        rel = sources_block(sect, lang) + related(sect, lang)
        body = body + (f'<div class="wrap">{rel}</div>' if body.lstrip().startswith("<!--full-->") else rel)
    if '{{GUIDES}}' in body:
        body = body.replace('{{GUIDES}}', guide_list(lang, 3))
    if '{{HOLDIR}}' in body:
        body = body.replace('{{HOLDIR}}', hol_dir(lang))
    if '{{ROUTEDIR}}' in body:
        body = body.replace('{{ROUTEDIR}}', route_dir(lang))
    if '{{PORTDIR}}' in body:
        body = body.replace('{{PORTDIR}}', port_dir(lang))
    if '{{GLOSSARY}}' in body:
        body = body.replace('{{GLOSSARY}}', glossary_block(lang))
    if '{{ROUTESJSON}}' in body:
        body = body.replace('{{ROUTESJSON}}', _json.dumps({f'{r["a"]}-{r["b"]}': r["s"] for r in ROUTES if route_built(r, lang)}, separators=(',', ':')))
    if 'assets/js/port-week.js"' in body:
        pp = [x["s"] for x in PORTS_L if not is_noindex(f"ports/{x['s']}/index.html", "en")]
        body = body.replace('<script src="{{P}}assets/js/port-week.js"', '<script>window.NT_PORTPAGES=' + _json.dumps(pp) + '</script><script src="{{P}}assets/js/port-week.js"', 1)
    if '{{HOLOPTS}}' in body:
        body = body.replace('{{HOLOPTS}}', hol_opts(lang))
    body = body.replace('{{HOLLIB}}', HOL_CHECKED).replace('{{AUTHOR}}', AUTHOR[lang])
    body = body.replace('{{P}}', p).replace('{{ASOF}}', AS_OF).replace('{{NTOOLS}}', str(len(LISTED)))
    if body.lstrip().startswith("<!--full-->"):
        main = body
    else:
        head = ""
        m = HEAD_RE.match(body)
        if m:
            body = body[m.end():]
            if sect.startswith("guides/") and sect != "guides/":
                body = '<article class="prose">' + body + '</article>'
            cat = "guide" if sect.startswith("guides/") else CATS.get(sect)
            lk = LANE_OF.get(sect) or (LANE_OF.get(GROUP_OF[sect][0][0]) if sect in GROUP_OF else None)
            lkn = next(((l[1] if lang == "en" else l[2])[0] for l in LANES if l[0] == lk), None)
            badges = (f'<span class="badge cat">{lkn or t["cats"][cat]}</span>' if cat else "") + "".join(f'<span class="badge">{b}</span>' for b in t["gbadges" if cat == "guide" else "badges"]) if cat else ""
            crumbs = f'<div class="crumbs"><a href="{home or "./"}">NavalTool</a> / ' + ((f'<a href="{home}guides/">{t["cats"][cat]}</a>' if cat == "guide" else (f'<a href="{home}tools/#lane-{lk}">{lkn}</a>' if lk else f'{t["cats"][cat]}')) if cat else (("All tools" if lang == "en" else "전체 도구") if sect == "tools/" else t["site"])) + '</div>'
            if sect.startswith("sea-distance/") and sect != "sea-distance/":
                crumbs = f'<div class="crumbs"><a href="{home or "./"}">NavalTool</a> / <a href="{home}sea-distance/">{TOOL_BY["sea-distance/"][6 if lang == "en" else 7][0]}</a></div>'
            if sect.startswith("port-holidays/") and sect != "port-holidays/":
                crumbs = f'<div class="crumbs"><a href="{home or "./"}">NavalTool</a> / <a href="{home}port-holidays/">{TOOL_BY["port-holidays/"][6 if lang == "en" else 7][0]}</a></div>'
            if sect.startswith("ports/") and sect != "ports/":
                crumbs = f'<div class="crumbs"><a href="{home or "./"}">NavalTool</a> / <a href="{home}ports/">{TOOL_BY["ports/"][6 if lang == "en" else 7][0]}</a></div>'
            head = (f'<section class="pagehead{" thead" if sect in TOOL_BY else ""}"><div class="wrap">{crumbs}<h1>{m.group(1)}</h1>'
                    + (f'<p class="lead">{m.group(2)}</p>' if m.group(2) else "")
                    + (f'<div class="badges">{badges}</div>' if badges else "") + '</div></section>\n')
        # group_tabs() writes {{P}} and is added after the {{P}} replace above, so fill it in here.
        tabs = group_tabs(sect, lang).replace("{{P}}", p)
        main = head + f'<div class="wrap">\n{tabs}{body}\n</div>'
    og_img = og_image(sect, lang)
    ld = ld_json(out, path, sect, title, desc, lang)
    footlanes = "".join(f'<div class="flane"><h4>{(ln[1] if lang == "en" else ln[2])[0]}</h4>' + "".join(f'<a href="{home}{q}">{tname(q, lang)}</a>' for q, _, _ in ln[4]) + f'<a href="{home}tools/#lane-{ln[0]}">{(ln[1] if lang == "en" else ln[2])[2]} →</a></div>' for ln in LANES)
    noidx = is_noindex(path, lang)
    if noidx: NOINDEX.add(out)
    pair = not is_noindex(path, "en") and not is_noindex(path, "ko")
    alt_tags = ('\n<meta name="robots" content="noindex, follow">' if noidx else "") + (
        f'\n<link rel="alternate" hreflang="en" href="{url_of(path)}">\n<link rel="alternate" hreflang="ko" href="{url_of("ko/" + path)}">'
        f'\n<link rel="alternate" hreflang="x-default" href="{url_of(path)}">' if pair else "")
    PAGES[out] = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0b2545">
<link rel="canonical" href="{url_of(out)}">{alt_tags}
<link rel="icon" href="{p}assets/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url_of(out)}">
<meta property="og:type" content="{"article" if sect.startswith("guides/") and sect != "guides/" else "website"}">
<meta property="og:site_name" content="NavalTool">
<meta property="og:locale" content="{"ko_KR" if lang == "ko" else "en_US"}">
<meta property="og:image" content="https://{SITE}/{og_img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://{SITE}/{og_img}">
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="{p}assets/style.css">
<script>
window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}
gtag('consent','default',{{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}});
gtag('consent','default',{{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],wait_for_update:500}});
try{{var c=localStorage.getItem('nt_consent');if(c)gtag('consent','update',{{analytics_storage:c,ad_storage:c,ad_user_data:c,ad_personalization:c}});}}catch(e){{}}
gtag('js',new Date());gtag('config','{GA_ID}');
</script>
<script>/* remember each tool's last inputs on this device */(function(){{try{{var m=location.pathname.match(/^\\/(?:ko\\/)?([a-z0-9-]+)\\/$/);if(!m)return;var k='nt_last_'+m[1];if(location.hash.length<3){{var h=localStorage.getItem(k);if(h){{history.replaceState(null,'',h);window.NT_RESTORED=1}}}}['input','change'].forEach(function(e){{document.addEventListener(e,function(){{window.NT_UI=1}},true)}});var r=history.replaceState;history.replaceState=function(a,b,u){{r.apply(history,arguments);try{{if(typeof u==='string'&&u.charAt(0)==='#'&&u.length>2){{var v=u.replace(/([#&])src=[^&]*&?/,'$1').replace(/&$/,'');localStorage.setItem(k,v);if(!window.NT_UI)return;var hk='nt_hist_'+m[1],hs=JSON.parse(localStorage.getItem(hk)||'[]'),now=Date.now();if(window.NT_HN&&hs[0]&&hs[0].u===window.NT_HN)hs.shift();hs=hs.filter(function(x){{return x.u!==v}});window.NT_HN=v;hs.unshift({{u:v,t:now}});localStorage.setItem(hk,JSON.stringify(hs.slice(0,6)))}}}}catch(e){{}}}}}}catch(e){{}}}})();</script>
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
{"" if noidx else AD_TAG}
</head>
<body>
<header class="site"><div class="wrap">
<div class="brandbox"><a class="logo" href="{home or "./"}">{LOGO}<span>Naval<b>Tool</b></span></a></div>
<a class="hkofi" href="{KOFI_URL}" target="_blank" rel="noopener" data-kofi="header" aria-label="{SUPPORT[lang][0]}" title="{SUPPORT[lang][0]}">{CUP}<span>{"Tip" if lang == "en" else "후원"}</span></a>
<button class="menu-btn" aria-label="{t["menu"]}" aria-expanded="false">&#9776;</button>
<nav>{nav}{toggle}</nav>
</div></header>
<main>
{main}
</main>
<footer class="site"><div class="wrap">
<div class="fgrid">
<div><a class="logo" href="{home or "./"}" style="display:flex;align-items:center;gap:8px;color:#fff;font-weight:800;font-size:1.05rem">{LOGO.replace('<svg ', '<svg width="26" height="26" ')}<span>NavalTool</span></a><p>{t["blurb"]}</p><p class="small">{note}</p>{kofi_btn(lang, "footer")}</div>
{footlanes}
<div><h4>{t["site"]}</h4><a href="{home}about.html">{a}</a><a href="{home}privacy.html">{pr}</a><a href="{home}contact.html">{c}</a><a href="#" class="cookie-link">{t["cookies"]}</a></div>
</div>
<div class="copy"><span>&copy; 2026 NavalTool. All rights reserved.</span><span>{t["data"]} {AS_OF}</span></div>
</div></footer>
<script src="{p}assets/js/ui.js"></script>
{GUMJS if "data-gumroad-overlay-checkout" in main else ""}</body>
</html>
'''

def load(name):
    return (ROOT / "_build" / "content" / name).read_text()

GUIDES = [  # slug, tool path, (en title, en desc), (ko title, ko desc)
 ("laytime-worked-example", "laytime-calculator/", ("A Laytime Statement Worked Line by Line: One Port Call From NOR to Demurrage", "One load-port call counted day by day: turn time, SHEX Sunday, rain stoppage, laytime expiry and why rain stops counting once on demurrage."),
  ("정박 기간 계산서 한 줄씩 따라 하기: NOR부터 체선료까지", "적하항 입항 한 번을 하루씩: 턴 타임, SHEX 일요일, 비 중단, 정박 기간 만료, 체선 뒤에는 비가 빠지지 않는 이유.")),
 ("choose-propeller-pitch", "boat-propeller-calculator/", ("How to Choose the Right Boat Propeller Pitch (Step by Step)", "Read the numbers on your prop, test wide-open-throttle rpm, adjust pitch by the 150-200 rpm per inch rule and check slip."),
  ("보트 프로펠러 피치 고르는 법 (단계별)", "프로펠러 숫자 읽기, 최대 스로틀 rpm 시험, 1인치당 150~200 rpm 규칙으로 피치 조정, 슬립 확인.")),
 ("seasickness-best-cabin", "seasickness/", ("How to Avoid Seasickness: The Best Cabin, Ship and Month for Your Cruise", "Why people get seasick, why a low midship cabin and a bigger ship help, which months and routes are calmest, and tips that work."),
  ("뱃멀미 피하는 법: 크루즈·여객선에서 가장 편한 객실, 배, 시기", "뱃멀미가 생기는 이유, 낮은 층 가운데 객실과 큰 배가 좋은 이유, 잔잔한 시기와 항로, 효과 있는 팁.")),
 ("how-big-is-a-ship", "ship-on-map/", ("How Big Is a Ship? The Largest Ships Compared With Things You Know", "The biggest container ships, cruise ships, tankers and carriers compared with football pitches, skyscrapers and city streets."),
  ("배는 얼마나 클까? 가장 큰 배를 익숙한 것과 비교해 보기", "가장 큰 컨테이너선, 크루즈선, 유조선, 항공모함을 축구장, 63빌딩, 롯데월드타워, 동네 길과 비교.")),
 ("types-of-ships", "ship-personality/", ("16 Types of Ships and What They Really Do", "Container ships, bulk carriers, tugs, icebreakers, submarines and more: what each ship does and why it looks the way it does."),
  ("배의 종류 16가지와 하는 일", "컨테이너선, 벌크선, 예인선, 쇄빙선, 잠수함 등 배마다 하는 일과 생김새가 그런 이유.")),
 ("world-shipping-routes", "ship-globe/", ("The World's Main Shipping Routes and Chokepoints, Explained", "Asia-Europe, transpacific and transatlantic lanes, and why Malacca, Suez, Hormuz, Panama and Dover matter to world trade."),
  ("세계 주요 해상 항로와 길목(초크포인트) 한눈에 보기", "아시아~유럽, 태평양·대서양 항로와 말라카, 수에즈, 호르무즈, 파나마, 도버 해협이 중요한 이유.")),
 ("warship-design-basics", "warship-builder/", ("How a Warship Is Designed: Weight, Stability and Speed in Plain Language", "Weight groups, slender hulls and the Froude hump, GM stability, freeboard, helicopters and multihulls: the first trade-offs of warship design."),
  ("군함은 어떻게 설계할까: 무게, 복원성, 속력", "중량 그룹, 날씬한 선체와 프루드 수, GM 복원성, 건현, 헬기, 다동선: 군함 설계의 첫 균형.")),
 ("cii-rating-explained", "cii-calculator/", ("CII Rating Explained: How the A-E Carbon Intensity Grade Works (2023-2030)", "Attained vs required CII, the 2027-2030 reduction factors, rating boundaries, and what ships do when they slip to D or E."),
  ("CII 등급 쉽게 이해하기: A~E 탄소집약도 등급의 원리", "달성·요구 CII, 2027~2030 감축률, 등급 경계, D·E 등급일 때 할 수 있는 일.")),
 ("laytime-demurrage-basics", "laytime-calculator/", ("How to Calculate Laytime and Demurrage: NOR, SHINC, SHEX and Despatch Explained", "How laytime is counted in a voyage charter, what the abbreviations mean, and how to check a laytime statement step by step."),
  ("정박 기간(레이타임)과 체선료 계산하는 법: NOR, SHINC, SHEX, 조출료", "항해용선의 정박 기간 계산법, 약어 뜻, 정박 기간 계산서 검토 순서.")),
 ("seafarer-rest-hours", "rest-hours/", ("Seafarer Rest Hours: The MLC and STCW Rules in Plain Language", "10 hours in any 24, 77 in any 7 days, two periods and the 14-hour gap: the rules, the rolling-window trap and common watch systems."),
  ("선원 휴식시간: MLC와 STCW 기준 쉽게 정리", "24시간 10시간, 7일 77시간, 휴식 2회, 14시간 간격 기준과 움직이는 24시간 함정, 당직 방식 비교.")),
 ("boat-fuel-range", "boat-fuel/", ("Boat Fuel Consumption and Range: How to Estimate It Before You Go", "Gallons per hour, nautical miles per gallon, hull speed, planing sweet spots and the rule of thirds, with rules of thumb."),
  ("보트 연료 소모량과 항속 거리: 출항 전에 계산하는 법", "시간당 연료, 연비, 선체 속도, 활주형 경제 속력, 3분의 1 규칙과 경험식.")),
 ("ship-sizes-explained", "ship-size-comparison/", ("Ship Sizes Explained: Panamax, Suezmax, Capesize, VLCC and More", "What the -max names mean, the size classes of bulk carriers, tankers and container ships, and how big the largest ships really are."),
  ("선박 크기 총정리: 파나막스, 수에즈막스, 케이프사이즈, VLCC", "-막스 이름의 뜻, 벌크선·탱커·컨테이너선 선형, 가장 큰 배는 얼마나 큰지.")),
 ("sea-distance-sailing-time", "sea-distance/", ("How to Calculate Sea Distance, Sailing Time and ETA", "Nautical miles, knots and great circles: how to turn port-to-port distance into days at sea and an ETA, with examples for major trade routes."),
  ("해상 거리, 항해 시간, ETA 계산하는 법", "해리, 노트, 대권 항로: 항구 간 거리를 항해 일수와 ETA로 바꾸는 법과 주요 항로 예시.")),
 ("container-cbm", "container-load/", ("How Many Boxes Fit in a Container? A Practical CBM Guide", "Calculate CBM, realistic fill for 20ft, 40ft and high cube containers, pallet counts and when weight is the limit."),
  ("컨테이너에 상자가 몇 개 들어갈까? 실전 CBM 가이드", "CBM 계산, 20피트·40피트·하이큐브의 현실적 적재량, 팔레트 수량, 무게가 한계가 되는 경우.")),
 ("eca-2027", "eca-route-planner/", ("New Emission Control Areas 2026-2028: Norwegian Sea, Canadian Arctic, North-East Atlantic", "Dates for the 0.10% sulphur limit and NOx Tier III in the new Norwegian Sea, Canadian Arctic and North-East Atlantic ECAs, and what they mean for voyages."),
  ("2026~2028 신규 배출규제해역: 노르웨이해, 캐나다 북극, 북동대서양", "노르웨이해, 캐나다 북극, 북동대서양 ECA의 황 0.10% 기준과 NOx Tier III 적용일, 항해에 미치는 영향.")),
 ("mgo-vlsfo-scrubber", "eca-route-planner/", ("MGO vs VLSFO vs Scrubber: Comparing Fuel Strategies in ECAs", "How to compare MGO in ECAs with a scrubber burning HSFO: calorific value factors, fuel spreads, OPEX, NPV and payback with a worked example."),
  ("MGO vs VLSFO vs 스크러버: ECA 연료 전략 비교", "ECA 안 MGO와 스크러버+HSFO를 비교하는 방법: 발열량 계수, 가격 차, 운영비, 순현재가치와 회수 기간 계산 예시.")),
 ("suez-vs-cape", "eca-route-planner/", ("Suez Canal or Cape of Good Hope? Comparing Asia-Europe Voyage Cost", "Distance, extra days, fuel, hire, canal toll, war risk and EU ETS: how to compare the Suez and Cape of Good Hope routes."),
  ("수에즈 운하냐 희망봉이냐? 아시아-유럽 항차 비용 비교", "거리, 추가 일수, 연료, 용선료, 통행료, 전쟁 위험 보험, EU ETS로 수에즈와 희망봉 항로를 비교하는 방법.")),
 ("eu-ets-shipping", "eca-route-planner/", ("EU ETS for Shipping in 2026: Who Pays, How Much and How to Estimate It", "Scope, 50%/100% coverage, phase-in to 100% with methane from 2026, emission factors and a worked voyage cost example."),
  ("2026년 해운 EU ETS: 누가, 얼마나 내고, 어떻게 추정하나", "적용 대상, 50%·100% 규칙, 2026년 100%와 메탄 포함, 배출계수, 항차 비용 계산 예시.")),
 ("eca-fuel-changeover", "eca-fuel-planner/", ("Planning ECA Fuel Changeover and MGO Quantities", "Split the voyage into legs, estimate MGO by leg, calculate changeover time before the ECA boundary and keep the required records."),
  ("ECA 연료 전환과 MGO 수량 계획", "항차를 구간으로 나누고 구간별 MGO를 추정하며, ECA 경계 전 전환 시간을 계산하고 필요한 기록을 남기는 방법.")),
 ("hull-coefficients", "hull-coefficients/", ("Block, Prismatic and Midship Coefficients Explained (Cb, Cp, Cm, Cwp)", "What each hull form coefficient means, how to calculate it, typical values by ship type and common mistakes, with a worked example."),
  ("방형계수·주형계수·중앙단면계수 쉽게 이해하기 (Cb, Cp, Cm, Cwp)", "각 선형 계수의 의미와 계산법, 선종별 대표값, 흔한 실수를 계산 예시와 함께 정리.")),
 ("admiralty-slow-steaming", "admiralty-coefficient/", ("The Admiralty Coefficient and Slow Steaming: How Much Fuel Do You Save?", "Use the Admiralty coefficient to estimate power and fuel at a lower speed, why fuel per mile scales with V squared, and where the method breaks down."),
  ("어드미럴티 계수와 감속 운항: 연료는 얼마나 줄까?", "어드미럴티 계수로 감속 시 마력과 연료를 추정하는 방법, 해리당 연료가 V²에 비례하는 이유, 방법의 한계.")),
 ("swept-path-basics", "swept-path/", ("Swept Path Basics for Ro-Ro Decks and Terminals", "Off-tracking, turning radius and swept path width of tractor-semitrailers, with design guidance for Ro-Ro lanes, pillars and ramps."),
  ("로로선 데크와 터미널을 위한 회전 궤적 기초", "트랙터-세미트레일러의 오프트래킹, 회전 반경, 궤적 폭과 로로 차로·기둥·램프 설계 지침.")),
]
GL = {"en": ("Guides", "Guides - Naval Architecture & Shipping Explained | NavalTool", "Plain-language guides on ECA rules, EU ETS, fuel strategy, hull form coefficients, slow steaming and Ro-Ro swept paths, each linked to a free calculator.",
             "How the regulations, fuel sums and ship design formulas work. Each guide links to a calculator, so you can run the numbers for your own ship.", "Read guide →", "Related tool"),
      "ko": ("가이드", "가이드 - 조선·해운 쉽게 이해하기 | NavalTool", "ECA 규정, EU ETS, 연료 전략, 선형 계수, 감속 운항, 로로 회전 궤적을 쉽게 설명한 가이드. 각 글은 무료 계산기와 연결됩니다.",
             "규정, 연료, 선박 설계를 쉽게 풀어 쓴 글입니다. 글마다 계산기가 연결되어 숫자를 직접 확인할 수 있습니다.", "글 읽기 →", "관련 도구")}
# ---- Weekly posts: written ahead in _build/posts.json, published one at a time ----
# Each entry: slug, tool, en [title, desc], ko [title, desc], published ("YYYY-MM-DD" or null).
# Only published entries are built; the "Publish next post" GitHub Action (publish-next-post.yml) fills in the date
# of the next unpublished one. Text lives in _build/content/guides/<slug>.html and ko/guides/<slug>.html, with
# {{PUBDATE}} where the date goes.
POSTS = _json.loads((ROOT / "_build" / "posts.json").read_text())["posts"]
POST_DATE = {}
for _p in sorted([p for p in POSTS if p.get("published")], key=lambda p: p["published"]):
    GUIDES.insert(0, (_p["slug"], _p["tool"], tuple(_p["en"]), tuple(_p["ko"])))
    POST_DATE[_p["slug"]] = _p["published"]
def pub_date(slug, lang):
    y, m, d = (int(x) for x in POST_DATE[slug].split("-"))
    return (f"{d} {['January','February','March','April','May','June','July','August','September','October','November','December'][m - 1]} {y}"
            if lang == "en" else f"{y}년 {m}월 {d}일")

def guide_list(lang, n=None):
    pre = "" if lang == "en" else "ko/"
    items = GUIDES[:n] if n else GUIDES
    out = '<div class="glist">'
    for slug, tool, en, ko in items:
        ti, de = en if lang == "en" else ko
        out += f'<a href="{{{{P}}}}{pre}guides/{slug}/"><b>{ti}</b><span>{de}</span><span class="go">{GL[lang][4]}</span></a>'
    return out + '</div>'

# ---- port holidays (data from _build/make-holidays.py, committed) ----
HOL = _json.loads((ROOT / "_build" / "holidays-meta.json").read_text())
HOLC = HOL["countries"]
HOL_CHECKED = "December 2026"
WD = {"en": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], "ko": ["일", "월", "화", "수", "목", "금", "토"]}
WDF = {"en": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "ko": ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"]}
MON = {"en": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], "ko": [f"{i}월" for i in range(1, 13)]}
HOL_POP = ["CN", "US", "SG", "KR", "JP", "NL", "DE", "AE", "IN", "SA", "BR", "GB", "VN", "TR", "EG", "AU"]
HOL_NOINDEX_SLUGS = {HOLC[c]["slug"] for c in HOL_NOINDEX if c in HOLC}
HOL_INDEX_SLUGS = {HOLC[c]["slug"] for c in HOL_INDEX - HOL_NOINDEX if c in HOLC}
def hname(cc, lang): return HOLC[cc]["en" if lang == "en" else "ko"]
def hol_sorted(lang): return sorted(HOLC, key=lambda c: hname(c, lang).lower())
def wk_text(wk, lang):
    order = sorted(wk, key=lambda d: (d - 1) % 7)  # Mon-first order, so Fri+Sat and Sat+Sun read naturally
    names = [WDF[lang][d] for d in order]
    return (" and ".join(names) if lang == "en" else "·".join(names)) if names else ("none" if lang == "en" else "없음")
def hol_names_js(lang):
    return "<script>window.PHN=" + _json.dumps({c: [hname(c, lang), HOLC[c]["slug"] if hol_built(HOLC[c]["slug"], lang) else "", HOLC[c]["weekend"]] for c in HOLC}, ensure_ascii=False) + "</script>"
def hol_dir(lang):
    pre = "{{P}}" + ("" if lang == "en" else "ko/")
    ph = "Filter countries…" if lang == "en" else "나라 찾기…"
    out = f'<input type="search" class="ph-dfind" id="phFind" placeholder="{ph}" aria-label="{ph}"><div class="ph-dir">'
    for c in hol_sorted(lang):
        k = (HOLC[c]["en"] + " " + HOLC[c]["ko"] + " " + c).lower()
        out += f'<a href="{pre}port-holidays/{HOLC[c]["slug"]}/" data-k="{k}">{hname(c, lang)}</a>'
    return out + '</div>'
for _l in ("en", "ko"):  # names for the smart search (fetched by port-holidays.js)
    (ROOT / "assets" / "holidays" / f"names-{_l}.json").write_text(_json.dumps(
        {c: [hname(c, _l), HOLC[c]["slug"] if hol_built(HOLC[c]["slug"], _l) else "", HOLC[c]["weekend"], hname(c, "ko" if _l == "en" else "en")] for c in HOLC}, ensure_ascii=False, separators=(",", ":")))
def hol_opts(lang):
    return "".join(f'<option value="{c}">{hname(c, lang)}</option>' for c in hol_sorted(lang))
def hol_page(cc, lang):
    m = HOLC[cc]; en = lang == "en"; nm = hname(cc, lang)
    data = _json.loads((ROOT / "assets" / "holidays" / f"{cc.lower()}.json").read_text())
    ys = [str(y) for y in HOL["years"]]
    y0, yN = ys[0], ys[-1]
    n0 = m["n"][y0]
    wk = wk_text(m["weekend"], lang)
    pre = "{{P}}" + ("" if en else "ko/")
    if en:
        title = f"{nm} Public Holidays {y0}, {ys[1]}, {yN} - Port & Shipping Calendar | NavalTool"
        desc = f"All {n0} national public holidays in {nm} in {y0} with dates for {ys[1]} and {yN}, weekend days ({wk}) and a calendar download. For port calls, laytime and shipping schedules."
        h1 = f"{nm} Public Holidays {y0}-{yN}"
        lead = f"National public holidays in {nm} for {y0}, {ys[1]} and {yN}, with the weekend days, for planning port calls, laytime and deliveries."
    else:
        title = f"{nm} 공휴일 {y0}~{yN} - 항구·해운 달력 | NavalTool"
        desc = f"{nm}의 {y0}년 법정 공휴일 {n0}일과 {ys[1]}, {yN}년 날짜, 주말 요일({wk}), 달력 파일. 입항, 정박 기간, 해운 일정 계획용."
        h1 = f"{nm} 공휴일 {y0}~{yN}"
        lead = f"{nm}의 {y0}, {ys[1]}, {yN}년 법정 공휴일과 주말 요일. 입항, 정박 기간, 배송 일정 계획에 쓰세요."
    L = (("Weekend", "Holidays in " + y0, "Next holiday", "Download calendar (.ics)", "Use in laytime calculator →", "Date", "Day", "Holiday", "weekend", "Year calendar", "Holiday", "Weekend")
         if en else ("주말", y0 + "년 공휴일", "다음 공휴일", "달력 파일 받기 (.ics)", "정박 기간 계산기에서 쓰기 →", "날짜", "요일", "공휴일", "주말", "연간 달력", "공휴일", "주말"))
    b = f'<h1>{h1}</h1>\n<p class="lead">{lead}</p>\n'
    b += f'<div class="card ph-country" id="phCountry" data-cc="{cc}" data-hroot="{{{{P}}}}assets/holidays/">'
    b += f'<div class="ph-find"><input type="search" id="phJump" placeholder="{"Find another country or port, e.g. Rotterdam" if en else "다른 나라·항구 찾기, 예: 로테르담"}" autocomplete="off" aria-label="{"Find a country" if en else "나라 찾기"}"></div>'
    b += f'<div class="ph-stats">{"".join(f"<div class=stat><b{x}>{v}</b><span>{l}</span></div>" for v, l, x in ((wk, L[0], ""), (n0, L[1], ""), ("…", L[2], " id=phNext")))}</div>'
    b += f'<div class="ph-act"><button type="button" class="ghost" id="phIcs">{L[3]}</button><a class="btn sea" href="{pre}laytime-calculator/?hc={cc}">{L[4]}</a><a class="btn ghost" href="{pre}port-holidays/#c={",".join([cc] + [c for c in ("CN", "SG", "US", "NL", "KR") if c != cc][:3])}">{"Compare with other countries" if en else "다른 나라와 겹쳐 보기"}</a></div>'
    b += '<div class="chips ph-tabs" role="tablist">' + "".join(f'<button type="button" data-y="{y}"{" class=on" if y == y0 else ""}>{y}</button>' for y in ys) + '</div>'
    b += f'<h3>{L[9]}</h3><div class="ph-cal" id="phCal" aria-hidden="true"></div><div class="ph-leg"><span class="ho"></span>{L[10]} <span class="we"></span>{L[11]}</div><div class="ph-daybox" id="phCalDay" aria-live="polite"></div><div id="phBreaks"></div>'
    for y in ys:
        rows = ""
        for r in data["years"][y]:
            d = __import__("datetime").date.fromisoformat(r[0]); w = (d.weekday() + 1) % 7
            name = (r[2] if not en and len(r) > 2 and r[2] else r[1])
            dl = f"{MON[lang][d.month - 1]} {d.day}" if en else f"{d.month}월 {d.day}일"
            tag = f' <span class="ph-wk">{L[8]}</span>' if w in m["weekend"] else ""
            rows += f'<tr><td>{dl}</td><td>{WD[lang][w]}</td><td>{name}{tag}</td></tr>'
        b += f'<section class="ph-year" data-y="{y}"{"" if y == y0 else " hidden"}><h2>{nm} {y}</h2><div class="tablewrap"><table><tr><th>{L[5]}</th><th>{L[6]}</th><th>{L[7]}</th></tr>{rows}</table></div></section>'
    b += '</div>'
    if en:
        b += (f'<div class="callout"><b>Check with your port agent.</b> These are the national public holidays in {nm}. Ports may also close for local holidays, '
              'work some holidays on overtime, or keep their own hours. Dates marked "estimated" depend on the moon and can move by a day or two.</div>')
        b += (f'<h2>Port calls and laytime in {nm}</h2><p>The weekend in {nm} is {wk}. Under SHEX terms Sundays and holidays do not count as laytime; under FHEX terms Fridays and holidays do not. '
              f'When a holiday falls just before a weekend, the port can stop for three days or more, so check the dates against your ETA.</p>')
        b += f'<p>Compare {nm} with the other countries on your route in the <a href="{pre}port-holidays/">port holiday calendar</a>, or read <a href="{pre}guides/laytime-demurrage-basics/">laytime and demurrage basics</a>.</p>'
    else:
        b += (f'<div class="callout"><b>대리점에 꼭 확인하세요.</b> {nm}의 나라 전체 법정 공휴일입니다. 항구는 지역 공휴일에 쉬거나, 일부 공휴일에 할증 근무로 작업하거나, '
              '자체 근무 시간을 따를 수 있습니다. "estimated"(추정) 표시 날짜는 달 관측에 따라 하루 이틀 바뀔 수 있습니다.</div>')
        b += (f'<h2>{nm} 입항과 정박 기간</h2><p>{nm}의 주말은 {wk}입니다. SHEX 조건에서는 일요일과 공휴일이, FHEX 조건에서는 금요일과 공휴일이 정박 기간에서 빠집니다. '
              '공휴일이 주말 바로 앞에 붙으면 항구가 사흘 넘게 멈출 수 있으니 도착 예정일과 비교해 보세요.</p>')
        b += f'<p><a href="{pre}port-holidays/">항구 공휴일 달력</a>에서 항로의 다른 나라와 비교하거나 <a href="{pre}guides/laytime-demurrage-basics/">정박 기간과 체선료 기초</a>를 읽어 보세요.</p>'
    myp = [x for x in PORTS_L if x["cc"] == cc]
    if myp:
        b += f'<h2>{"Ports in " + nm if en else nm + "의 항구"}</h2><p class="rt-rel">' + " · ".join(f'<a href="{pre}ports/{x["s"]}/">{x["en" if en else "ko"]}</a>' for x in myp) + \
             (f' <span class="hint">Local time, next holidays, distances and fuel rules for each port.</span></p>' if en else ' <span class="hint">항구별 현지 시각, 다가오는 공휴일, 거리, 연료 규제.</span></p>')
    pop = [c for c in HOL_POP if c != cc and c in HOLC][:12]
    b += f'<h2>{"Other major shipping countries" if en else "주요 해운 국가"}</h2><div class="ph-dir">' + "".join(f'<a href="{pre}port-holidays/{HOLC[c]["slug"]}/">{hname(c, lang)}</a>' for c in pop) + '</div>'
    b += '<script src="{{P}}assets/js/port-holidays.js"></script>'
    return title, desc, b


# ---------------------------------------------------------------- popular sea routes (/sea-distance/<a>-to-<b>/)
ROUTES = _json.loads((ROOT / "_build" / "routes.json").read_text())["routes"]
ROUTE_BY = {(r["a"], r["b"]): r for r in ROUTES}
def _sd_part(lang):
    src = load(("" if lang == "en" else "ko/") + "sea-distance.html")
    i = src.index('<div class="tool split">'); j = src.index('<div class="ad-slot"></div>')
    k = src.index('<script src="{{P}}assets/js/eca-route-data.js"></script>')
    return src[i:j], src[k:]
def _dur(days, en):
    d = int(days); h = round((days - d) * 24)
    if h == 24: d, h = d + 1, 0
    return (f"{d} days {h} h" if h else f"{d} days") if en else (f"{d}일 {h}시간" if h else f"{d}일")


def resume_block(lang):
    en = lang == "en"
    nm = {t[0].strip("/"): t[6 if en else 7][0] for t in TOOLS}
    return (f'<section class="resume" id="resume" hidden data-names=\'{_json.dumps(nm, ensure_ascii=False, separators=(",", ":")).replace(chr(39), "&#39;")}\'>'
            f'<div class="resume-h"><b>{"Welcome back" if en else "다시 오셨네요"}</b><span>{"Pick up where you left off" if en else "하던 것 이어서 하기"}</span></div>'
            f'<div class="resume-row"></div>'
            f'<p class="hint">{"Saved on this device only. No sign-up." if en else "이 기기에만 저장돼요. 가입 필요 없어요."}</p></section>')
def quick_dist(lang):
    en = lang == "en"
    sl = {f'{r["a"]}-{r["b"]}': r["s"] for r in ROUTES if route_built(r, lang)}
    sl.update({f'{r["b"]}-{r["a"]}': r["s"] for r in ROUTES if route_built(r, lang) and f'{r["b"]}-{r["a"]}' not in sl})
    pop = [("SHA", "RTM"), ("PUS", "LAX"), ("SIN", "RTM"), ("PUS", "SHA")]
    PN = {"SHA": ("Shanghai", "상하이"), "RTM": ("Rotterdam", "로테르담"), "PUS": ("Busan", "부산"), "LAX": ("Los Angeles", "로스앤젤레스"), "SIN": ("Singapore", "싱가포르")}
    L = 0 if en else 1
    ex = " · ".join(f'<a href="{{{{P}}}}{"" if en else "ko/"}sea-distance/{sl[a + "-" + b]}/">{PN[a][L]} → {PN[b][L]}</a>' for a, b in pop if a + "-" + b in sl)
    return (f'<form class="qd" id="qd" data-p="{{{{P}}}}" data-routes=\'{_json.dumps(sl, separators=(",", ":"))}\' autocomplete="off">'
            f'<b class="qd-t">{"How far by sea?" if en else "배로 얼마나 걸릴까?"}</b><datalist id="qdList"></datalist>'
            f'<div class="qd-row"><input id="qdA" list="qdList" placeholder="{"From port, e.g. Busan" if en else "출발 항구 (예: 부산)"}" aria-label="{"From" if en else "출발"}">'
            f'<button type="button" class="ghost" id="qdSwap" aria-label="{"Swap" if en else "바꾸기"}">⇄</button>'
            f'<input id="qdB" list="qdList" placeholder="{"To port, e.g. Rotterdam" if en else "도착 항구 (예: 로테르담)"}" aria-label="{"To" if en else "도착"}"><button class="sea">{"Go" if en else "계산"}</button></div>'
            f'<div class="qd-out" id="qdOut" aria-live="polite"></div><div class="qd-ex hint">{"Popular" if en else "인기"}: {ex}</div></form>'
            '<script src="{{P}}assets/js/quick-dist.js" defer></script>')
def route_dir(lang):
    """Sea distance table for the main calculator page: every popular route with nm, km, days at 14 kn and the canal.
    Grouped by departure port; the first two groups show, the rest fold under one button (still in the HTML for search engines)."""
    en = lang == "en"; pre = "{{P}}" + ("" if en else "ko/"); L = "en" if en else "ko"
    VIA = {"suez": ("Suez", "수에즈"), "panama": ("Panama", "파나마"), "cape": ("Cape", "희망봉")}
    groups = {}
    for r in ROUTES: groups.setdefault(r[L][0], []).append(r)
    hd = ("To", "nm", "km", "Days*", "Via") if en else ("도착", "해리", "km", "일수*", "경유")
    head = '<thead><tr>' + "".join(f'<th{" class=num" if 1 <= k <= 3 else ""}>{h}</th>' for k, h in enumerate(hd)) + '</tr></thead>'
    def tbl(items):
        b = ""
        for o, rs in items:
            b += f'<tr class="sd-g"><th colspan="5">{"From" if en else "출발"} {o}</th></tr>' + "".join(
                f'<tr><td><a href="{pre}sea-distance/{r["s"]}/">{r[L][1]}</a></td>'
                f'<td class="num">{r["nm"]:,}</td><td class="num">{round(r["nm"] * 1.852):,}</td>'
                f'<td class="num">{r["nm"] / 336:.1f}</td><td>{VIA[r["via"]][0 if en else 1] if r.get("via") else "-"}</td></tr>' for r in rs)
        return f'<div class="tablewrap sd-table"><table class="pp-dist">{head}<tbody>{b}</tbody></table></div>'
    g = list(groups.items())
    rest = sum(len(rs) for _, rs in g[2:])
    note = '<p class="hint">* Days at sea at 14 knots, shortest route. nm = nautical miles.</p>' if en else '<p class="hint">* 14노트, 가장 짧은 항로 기준 항해 일수.</p>'
    return (tbl(g[:2]) + f'<details class="sd-more"><summary>{f"Show {rest} more routes from {len(g) - 2} ports" if en else f"항구 {len(g) - 2}곳 출발 {rest}개 항로 더 보기"}</summary>'
            + tbl(g[2:]) + '</details>' + note)
def route_risk_block(r, lang):
    """Seasonal weather and security areas the route crosses (from make-routes.js), with a month-by-month calendar."""
    if not r.get("risk"): return ""
    en = lang == "en"; L = "en" if en else "ko"; nm = r["nm"]
    seas = [(RISK_BY[i], f0, f1) for i, f0, f1 in r["risk"] if i in RISK_BY and not RISK_BY[i].get("sec")]
    sec = [(RISK_BY[i], f0, f1) for i, f0, f1 in r["risk"] if i in RISK_BY and RISK_BY[i].get("sec")]
    def when(f0, f1):
        d0, d1 = f0 * nm / 336, f1 * nm / 336
        if f0 == 0 and f1 >= 0.99: return "the whole voyage" if en else "항해 내내"
        if f0 == 0: return (f"from departure to about day {max(1, round(d1))} at 14 kn" if en else f"출발부터 약 {max(1, round(d1))}일째까지 (14노트)")
        if f1 >= 0.99: return (f"from about day {round(d0)} to arrival" if en else f"약 {round(d0)}일째부터 도착까지")
        a, z = max(1, round(d0)), max(1, round(d1))
        return (f"about day {a}" + (f" to {z}" if z > a else "") + " at 14 kn") if en else (f"약 {a}" + (f"~{z}" if z > a else "") + "일째 (14노트)")
    h = f'<h2>{"Weather and security along the way" if en else "가는 길의 날씨와 보안 위험"}</h2>'
    if seas:
        score = [sum(2 if (m + 1) in x["pk"] else 1 if (m + 1) in x["m"] else 0 for x, _, _ in seas) for m in range(12)]
        lo = min(score); best = [m for m in range(12) if score[m] == lo]
        mx = max(score) or 1
        names = ", ".join(MON[lang][m] for m in best)
        h += (f'<p>{"Calmest months for weather on this route" if en else "이 항로에서 날씨가 가장 무난한 달"}: <b>{names}</b>'
              + (f' {"(no seasonal hazard on the way)" if en else "(가는 길에 계절 위험 없음)"}' if lo == 0 else "") + '</p>')
        h += '<div class="pp-strip rk-cal">' + "".join(
            f'<i class="s{min(3, round(score[m] / mx * 3)) if score[m] else 0}" title="{MON[lang][m]}: {score[m]}">{MON[lang][m][0] if en else m + 1}</i>' for m in range(12)) + '</div>'
        h += f'<p class="hint">{"Darker months have more seasonal hazards on the way (peak seasons count double)." if en else "진할수록 가는 길에 계절 위험이 많은 달이에요(절정은 두 배로 셈)."}</p><div class="pp-seas">'
        for x, f0, f1 in seas:
            t = x[L]
            strip = "".join(f'<i class="{"pk" if (m + 1) in x["pk"] else "on" if (m + 1) in x["m"] else ""}">{MON[lang][m][0] if en else m + 1}</i>' for m in range(12))
            h += f'<div class="pw-sea"><b>{x["icon"]} {t[0]}</b><small>{when(f0, f1)}</small><p>{t[1]}</p><div class="pp-strip">{strip}</div></div>'
        h += '</div>'
    if sec:
        h += f'<h3>{"Security" if en else "보안"}</h3><div class="pp-seas">'
        for x, f0, f1 in sec:
            t = x[L]
            h += f'<div class="pw-sea rk-sec"><b>{x["icon"]} {t[0]}</b><small>{when(f0, f1)}</small><p>{t[1]}</p></div>'
        h += '</div>'
    h += (f'<p class="hint">Seasons are long-term climate patterns, not a forecast. Security notes reflect December 2026 and change quickly: check UKMTO, JMIC and your insurer before fixing. The calculator below dates each area for your own departure.</p>' if en else
          '<p class="hint">계절은 장기 기후 경향이지 예보가 아니에요. 보안 내용은 2026년 12월 기준이고 빠르게 바뀌니 계약 전에 UKMTO, JMIC, 보험사에 확인하세요. 아래 계산기에서 출발일을 넣으면 각 해역을 지나는 날짜를 보여 줘요.</p>')
    return h
def route_page(r, lang):
    en = lang == "en"; L = 0 if en else 1
    A, B = r["en"] if en else r["ko"]
    pre = "{{P}}" + ("" if en else "ko/")
    nm = r["nm"]; km = round(nm * 1.852); d14 = nm / (14 * 24)
    VIA = {"suez": ("the Suez Canal", "수에즈 운하"), "panama": ("the Panama Canal", "파나마 운하"), "cape": ("the Cape of Good Hope", "희망봉")}
    via = VIA[r["via"]][L] if r["via"] else ""
    gates = [g[L] for g in r["gates"]]
    if en:
        title = f"{A} to {B} Sea Distance: {nm:,} nm ({km:,} km), Sailing Days & Route | NavalTool"
        desc = f"Sea distance from {A} to {B} is about {nm:,} nautical miles ({km:,} km)" + (f" via {via}" if via else "") + f": {_dur(d14, True)} at 14 knots. Sailing time at other speeds, route options and ETA."
        h1 = f"{A} to {B} sea distance"
        lead = f"About <b>{nm:,} nautical miles</b> ({km:,} km)" + (f" via {via}" if via else "") + f", or <b>{_dur(d14, True)}</b> at 14 knots. Change the speed, departure or route below to get your ETA."
    else:
        title = f"{A}에서 {B}까지 해상 거리: {nm:,}해리, 항해 일수·항로 | NavalTool"
        desc = f"{A}에서 {B}까지 해상 거리는 약 {nm:,}해리({km:,} km)" + (f", {via} 경유" if via else "") + f". 14노트로 {_dur(d14, False)}. 속력별 항해 일수, 경유 항로 비교, 도착 예정일."
        h1 = f"{A} → {B} 해상 거리"
        lead = f"약 <b>{nm:,}해리</b>({km:,} km)" + (f", {via} 경유" if via else "") + f". 14노트로 <b>{_dur(d14, False)}</b> 걸려요. 아래에서 속력, 출발일, 항로를 바꿔 도착 예정일을 확인하세요."
    b = f'<h1>{h1}</h1>\n<p class="lead">{lead}</p>\n'
    # quick facts
    b += '<div class="card rt-facts"><div class="grid">' + "".join(f'<div class="stat{" hl" if i == 0 else ""}"><b>{v}</b><span>{l}</span></div>' for i, (v, l) in enumerate([
        (f"{nm:,} nm", ("Distance" if en else "거리") + f" · {km:,} km"), (_dur(d14, en), "at 14 knots" if en else "14노트 기준"),
        (_dur(nm / (20 * 24), en), "at 20 knots (fast container ship)" if en else "20노트 기준 (빠른 컨테이너선)"),
        ((via.replace("the ", "", 1) if en else via) or ("Direct ocean route" if en else "대양 직항"), "Main passage" if en else "주요 경유")])) + '</div>'
    if gates:
        b += f'<p class="rt-gates"><b>{"Passes" if en else "지나는 곳"}:</b> ' + " → ".join(gates) + '</p>'
    # passage comparison
    alt = r["alt"]
    if len(alt) > 1:
        base = min(alt.values())
        rows = ""
        for k in ("suez", "panama", "cape"):
            if k not in alt: continue
            x = alt[k]; extra = x - base
            rows += f'<tr{" class=on" if extra == 0 else ""}><td>{VIA[k][L].replace("the ", "", 1) if en else VIA[k][1]}</td><td class="num">{x:,} nm</td><td class="num">{_dur(x / (14 * 24), en)}</td><td class="num">{("+" + f"{extra:,} nm · +" + _dur(extra / (14 * 24), en)) if extra else ("shortest" if en else "최단")}</td></tr>'
        b += f'<h2>{"Suez, Panama or the Cape?" if en else "수에즈, 파나마, 희망봉 비교"}</h2><div class="tablewrap"><table><tr><th>{"Route via" if en else "경유"}</th><th class="num">{"Distance" if en else "거리"}</th><th class="num">{"At 14 kn" if en else "14노트"}</th><th class="num">{"Extra" if en else "추가"}</th></tr>{rows}</table></div>'
        if "suez" in alt and "cape" in alt:
            ex = alt["cape"] - alt["suez"]
            b += (f'<p class="hint">Avoiding the Red Sea and sailing around the Cape of Good Hope adds about {ex:,} nm, roughly {_dur(ex / (14 * 24), True)} at 14 knots, plus the extra fuel and hire for those days.</p>' if en else
                  f'<p class="hint">홍해를 피해 희망봉으로 돌아가면 약 {ex:,}해리, 14노트로 {_dur(ex / (14 * 24), False)} 더 걸리고, 그만큼 연료비와 용선료가 늘어요.</p>')
    b += route_risk_block(r, lang)
    # speed table
    sp = [10, 12, 14, 16, 18, 20, 22]
    b += f'<h2>{"Sailing time by speed" if en else "속력별 항해 일수"}</h2><div class="tablewrap"><table class="rt-sp"><tr><th>{"Speed" if en else "속력"}</th>' + "".join(f'<th class="num">{v} kn</th>' for v in sp) + f'</tr><tr><td>{"Days at sea" if en else "항해 일수"}</td>' + "".join(f'<td class="num">{nm / (v * 24):.1f}</td>' for v in sp) + '</tr></table></div>'
    b += f'<p class="hint">{"Time at sea only, without port stays, canal waiting or weather margin. Bulk carriers and tankers usually sail at 11 to 14 knots, container ships at 14 to 20." if en else "항해 시간만이며 정박, 운하 대기, 기상 여유는 빠져 있어요. 벌크선·탱커는 보통 11~14노트, 컨테이너선은 14~20노트로 다녀요."}</p></div>'
    # interactive calculator, prefilled
    tool, scripts = _sd_part(lang)
    b += f'<h2>{"Your ETA, map and stops" if en else "도착 예정일, 지도, 경유지"}</h2>' + tool
    b += f'<script>window.NT_ROUTE={{from:"{r["a"]}",to:"{r["b"]}"}}</script>'
    # next steps and related routes
    rev = ROUTE_BY.get((r["b"], r["a"]))
    nxt = [(f'{pre}ports/{PORT_BY[k]["s"]}/', (f'Port of {PORT_BY[k]["en"]}: local time, holidays, rules' if en else f'{PORT_BY[k]["ko"]}항: 현지 시각, 공휴일, 규제')) for k in (r["a"], r["b"]) if k in PORT_BY] + [
           (f'{pre}eca-route-planner/#from={r["a"]}&to={r["b"]}', "Fuel, ECA and EU ETS cost on this route" if en else "이 항로의 연료·ECA·EU ETS 비용"),
           (f'{pre}voyage-carbon/#from={r["a"]}&to={r["b"]}', "Carbon cost of this voyage: EU ETS, FuelEU, CII" if en else "이 항차의 탄소 비용: EU ETS, FuelEU, CII"),
           (f'{pre}tce-calculator/', "Voyage earnings (TCE) for a cargo on this route" if en else "이 항로 화물의 항차 수익(TCE)"),
           (f'{pre}container-tracking/', "Track a container on this route" if en else "이 항로 컨테이너 추적")]
    b += f'<h2>{"Next steps" if en else "다음 단계"}</h2><div class="rt-next">' + "".join(f'<a href="{u}">{t} →</a>' for u, t in nxt) + '</div>'
    same = [x for x in ROUTES if x is not r and (x["a"] == r["a"] or x["b"] == r["b"])][:14]
    b += f'<h2>{"Related routes" if en else "관련 항로"}</h2><p class="rt-rel">' + " · ".join(f'<a href="{pre}sea-distance/{x["s"]}/">{x["en" if en else "ko"][0]} → {x["en" if en else "ko"][1]}</a>' for x in same) + '</p>'
    b += (f'<p class="hint">Distances come from NavalTool\'s route network (about 150 ports and 60 ocean waypoints, great-circle legs). Expect a few percent difference from commercial distance tables. Not for navigation.</p>' if en else
          '<p class="hint">거리는 NavalTool 항로망(항구 약 150곳, 대양 경유점 60곳, 대권 항로)으로 계산했어요. 상용 거리표와 몇 % 차이가 날 수 있고, 항해용이 아니에요.</p>')
    b += '<!--norelated-->' + scripts
    return title, desc, b

page("index.html", "NavalTool - Free Maritime Calculators and 3D Ship Tools",
     "Free maritime tools in your browser: sea distance and container load calculators, a 3D warship builder, ship size comparisons and an animated Beaufort scale.",
     load("index.html"))

RISK_BY = {x["id"]: x for x in _json.loads(__import__("subprocess").check_output(["node", "-e",
    "const f=require('fs').readFileSync(process.argv[1],'utf8');const w={};new Function('window',f)(w);console.log(JSON.stringify(w.SEASONS.concat(w.OPEN_SEASONS).concat(w.SEC_RISKS.map(r=>Object.assign({sec:true},r)))))",
    str(ROOT / "assets/js/port-meta.js")]))}
# ---------- Port pages (/ports/<slug>/): facts from _build/ports.json (node _build/make-ports.js) ----------
PORTJ = _json.loads((ROOT / "_build" / "ports.json").read_text())
KR_BOARD = {"PUS": "busan", "INC": "incheon", "KWY": "yeosu"}   # port pages that link to the live-data tools
US_TIDE = {"SAV": "8670870", "HOU": "8770613", "LAX": "9410660", "LGB": "9410680", "OAK": "9414750", "SEA": "9447130", "TAC": "9446484", "NYNJ": "8519483", "CHS": "8665530",
           "NFK": "8638610", "MIA": "8723178", "JAX": "8720218", "PEV": "8545240", "BAL": "8574680", "BOS": "8443970", "NOL": "8760922", "MOB": "8737048"}
PORTS_L = PORTJ["ports"]; PORT_BY = {x["k"]: x for x in PORTS_L}
SEAS_BY = {x["id"]: x for x in PORTJ["seasons"]}
# National fuel rules worth knowing before a call (checked December 2026; confirm with the agent).
LOCAL_RULES = {
    "CN": ("China's domestic emission control area: fuel of at most 0.50% sulphur within 12 nm of the coast, 0.10% on inland rivers and in Hainan waters.",
           "중국 국내 배출규제해역: 연안 12해리 안에서 황 0.50% 이하 연료, 내륙 하천과 하이난 해역은 0.10%."),
    "KR": ("Korea's port emission control areas (Busan, Incheon, Ulsan, Yeosu-Gwangyang, Pyeongtaek-Dangjin): fuel of at most 0.10% sulphur while at berth or at anchor.",
           "한국 항만 배출규제해역(부산, 인천, 울산, 여수·광양, 평택·당진): 정박·묘박 중 황 0.10% 이하 연료."),
    "HK": ("Hong Kong: fuel of at most 0.50% sulphur in Hong Kong waters.", "홍콩: 홍콩 수역에서 황 0.50% 이하 연료."),
    "TW": ("Taiwan: fuel of at most 0.50% sulphur in international commercial port areas.", "대만: 국제 상업항 구역에서 황 0.50% 이하 연료."),
}
PORT_RULES = {k: ("California: 0.10% sulphur distillate within 24 nm of the coast, and container, reefer and cruise ships must use shore power or an approved capture system at berth.",
                  "캘리포니아: 연안 24해리 안에서 황 0.10% 경유, 컨테이너선·냉동선·크루즈선은 정박 중 육상전원이나 승인된 배출 포집 장치를 써야 해요.") for k in ("LAX", "LGB", "OAK")}
PHUBS = {"SHA": ("Shanghai", "상하이"), "SIN": ("Singapore", "싱가포르"), "PUS": ("Busan", "부산"), "JEA": ("Jebel Ali", "제벨알리"), "RTM": ("Rotterdam", "로테르담"),
         "LAX": ("Los Angeles", "로스앤젤레스"), "NYNJ": ("New York", "뉴욕"), "SSA": ("Santos", "산투스")}
MON = {"en": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], "ko": [f"{i}월" for i in range(1, 13)]}
def port_page(x, lang):
    en = lang == "en"; L = 0 if en else 1
    pre = "{{P}}" + ("" if en else "ko/")
    A = x["en"] if en else x["ko"]; C = hname(x["cc"], lang) if x["cc"] in HOLC else x["cc"]
    reg = PORTJ["regions"][x["reg"]][L]
    hubs = [h for h in x["hubs"]][:8]
    near3 = ", ".join(PORT_BY[h[0]]["en" if en else "ko"] for h in hubs[:3])
    if en:
        title = f"Port of {A}, {C}: Local Time, Holidays, Distances & Rules | NavalTool"
        desc = f"Planning a call at {A}? Local time now, the next public holidays, sea distances to {near3}, emission (ECA) and EU rules, and seasonal weather risks."
        h1 = f"Port of {A}"; lead = f"{C} · {reg}. Local time, the next holidays, distances and fuel rules for a call at {A}, on one page."
    else:
        title = f"{A}항 ({C}): 현지 시각, 공휴일, 거리, 규제 | NavalTool"
        desc = f"{A}항 입항을 준비하나요? 지금 현지 시각, 다가오는 공휴일, {near3}까지 해상 거리, 배출규제해역(ECA)·EU 규제, 계절 날씨 위험을 한 페이지에."
        h1 = f"{A}항"; lead = f"{C} · {reg}. {A}항 입항에 필요한 현지 시각, 다가오는 공휴일, 거리, 연료 규제를 한 페이지에 모았어요."
    hs = HOLC.get(x["cc"], {}).get("slug", "")
    # strictest fuel sulphur rule at this port, in one glance
    if x["eca"]:
        en_ = PORTJ["ecas"][x["eca"][0]]
        future = en_["sox"] > "2026-12-13"
        eca_tile = ("0.10% S", (f'{en_["en"]} from {en_["sox"][:7]}' if future else en_["en"]) if en else (f'{en_["ko"]} {en_["sox"][:4]}년 {int(en_["sox"][5:7])}월부터' if future else en_["ko"]))
    elif x["eu"] or x["cc"] in ("GB", "KR"):
        eca_tile = ("0.10% S", "at berth (not in an ECA)" if en else "정박 중 (ECA 아님)")
    elif x["k"] in PORT_RULES:
        eca_tile = ("0.10% S", "within 24 nm (California)" if en else "연안 24해리 (캘리포니아)")
    else:
        eca_tile = ("0.50% S", ("China coastal limit, no ECA" if x["cc"] == "CN" else "global limit, no ECA") if en else ("중국 연안 기준, ECA 아님" if x["cc"] == "CN" else "전 세계 기준, ECA 아님"))
    b = f'<h1>{h1}</h1>\n<p class="lead">{lead}</p>\n'
    b += (f'<div class="card pp" id="ppRoot" data-k="{x["k"]}" data-cc="{x["cc"]}" data-tz="{x["tz"]}" data-hroot="{{{{P}}}}assets/holidays/" data-p="{{{{P}}}}" data-en="{x["en"]}" data-ko="{x["ko"]}" data-recent>'
          f'<div class="grid pp-sum"><div class="stat hl"><b id="ppTime">–</b><span id="ppTz">{"Local time" if en else "현지 시각"}</span></div>'
          f'<div class="stat"><b id="ppToday">–</b><span>{"Today in" if en else "오늘"} {C}</span></div>'
          f'<div class="stat"><b id="ppNext">–</b><span id="ppNextL">{"Next public holiday" if en else "다음 공휴일"}</span></div>'
          f'<div class="stat"><b>{eca_tile[0]}</b><span>{"Fuel sulphur limit" if en else "연료 황 함량 기준"}: {eca_tile[1]}</span></div></div>'
          f'<h2>{"Next 30 days" if en else "앞으로 30일"}</h2><div id="ppCal" class="pp-cal"><p class="hint">{"Loading holidays…" if en else "공휴일을 불러오는 중…"}</p></div>'
          f'<div class="ph-leg"><span class="ho"></span>{"Public holiday" if en else "공휴일"}<span class="we"></span>{"Weekend" if en else "주말"}<span class="wk"></span>{"Working day" if en else "평일"}</div>'
          f'<div class="ph-act"><a class="btn" id="ppStar" href="{pre}port-week/#p={x["k"]}&r=my">{"★ Add to my ports (Port Week Ahead)" if en else "★ 내 항구에 추가 (항구 2주 일정)"}</a>'
          + (f'<a class="btn ghost" href="{pre}port-holidays/{hs}/">{"All holidays 2026-2028" if en else "2026~2028 전체 공휴일"}</a><a class="btn ghost" href="{pre}laytime-calculator/?hc={x["cc"]}">{"Laytime with these holidays" if en else "이 공휴일로 정박 기간 계산"}</a>' if hs else "")
          + f'<a class="btn ghost" href="{pre}port-weather-history/#port={x["k"]}">{"Rain and wind record" if en else "비·바람 기록"}</a>'
          + (f'<a class="btn ghost" href="{pre}korea-port-schedule/#port={KR_BOARD[x["k"]]}">{"Ships arriving and leaving" if en else "입출항 현황"}</a>'
             f'<a class="btn ghost" href="{pre}korea-port-congestion/#port={KR_BOARD[x["k"]]}">{"Congestion now" if en else "혼잡도"}</a>' if x["k"] in KR_BOARD else "")
          + (f'<a class="btn ghost" href="{pre}us-port-tides/#port={US_TIDE[x["k"]]}">{"Tide window" if en else "물때"}</a>' if x["k"] in US_TIDE else "")
          + f'</div><p class="nt-saved" id="ppSaved" hidden>💾 {"Saved on this device. Port Week Ahead uses the same list." if en else "이 기기에 저장됐어요. 항구 2주 일정과 같이 써요."}</p></div>\n')
    # rules
    rules = []
    for z in x["eca"]:
        e = PORTJ["ecas"][z]; nm = e["en" if en else "ko"]
        if en:
            rules.append(f'<b>{nm}</b>: fuel of at most 0.10% sulphur (or a scrubber) ' + (f'from {e["sox"][:7]}' if e["sox"] > "2026-12-13" else f'since {e["sox"][:4]}')
                         + (f'; Tier III NOx limits for ships built from {e["nox"][:4]}' if e["nox"] else "") + '.')
        else:
            rules.append(f'<b>{nm}</b>: 황 0.10% 이하 연료(또는 스크러버) ' + (f'{e["sox"][:4]}년 {int(e["sox"][5:7])}월부터' if e["sox"] > "2026-12-13" else f'{e["sox"][:4]}년부터 적용')
                         + (f', {e["nox"][:4]}년 이후 건조선은 NOx 3차 기준' if e["nox"] else "") + '.')
    if not x["eca"]:
        rules.append("Not in an IMO Emission Control Area: the global 0.50% sulphur cap applies." if en else "IMO 배출규제해역이 아니에요. 전 세계 공통 황 0.50% 상한이 적용돼요.")
    if x["eu"]:
        rules.append(("<b>EU/EEA port</b>: 0.10% sulphur fuel at berth for more than 2 hours, EU ETS allowances for CO2 (100% of berth time and voyages between EU ports, 50% of voyages in or out) and FuelEU Maritime on the energy used."
                      if en else "<b>EU·EEA 항구</b>: 2시간 넘게 정박하면 황 0.10% 연료, CO2에 EU ETS 배출권(정박과 EU 항구 간 항해 100%, 역외 출입 항해 50%), 사용 에너지에 FuelEU Maritime."))
    if x["cc"] in ("GB",):
        rules.append("UK: 0.10% sulphur at berth, and UK ETS for domestic voyages from July 2026." if en else "영국: 정박 중 황 0.10%, 2026년 7월부터 국내 항해에 UK ETS.")
    if x["cc"] in LOCAL_RULES: rules.append(LOCAL_RULES[x["cc"]][L])
    if x["k"] in PORT_RULES: rules.append(PORT_RULES[x["k"]][L])
    b += f'<div class="pp-two"><section><h2>{"Fuel and emission rules" if en else "연료·배출 규제"}</h2><ul class="pp-rules">' + "".join(f"<li>{r}</li>" for r in rules) + "</ul>"
    b += (f'<p class="hint">Cost these on a voyage with the <a href="{pre}eca-route-planner/#from={x["k"]}">ECA route planner</a>, and see what applies to your ship in the <a href="{pre}regulation-timeline/">regulation timeline</a>.</p>' if en else
          f'<p class="hint">항로의 비용은 <a href="{pre}eca-route-planner/#from={x["k"]}">ECA 항로 계획</a>에서, 내 배에 해당하는 규제는 <a href="{pre}regulation-timeline/">해운 규제 일정</a>에서 확인하세요.</p>')
    b += '</section><section>'
    # distances
    VIA = {"suez": ("Suez", "수에즈"), "panama": ("Panama", "파나마"), "cape": ("Cape of Good Hope", "희망봉"), "": ("", "")}
    rows = ""; mx = max(h[1] for h in hubs)
    for h, nm, via in sorted(hubs, key=lambda h: h[1]):
        rt = ROUTE_BY.get((x["k"], h)); link = f'{pre}sea-distance/{rt["s"]}/' if rt else f'{pre}sea-distance/#from={x["k"]}&to={h}'
        vt = (f'via {VIA[via][0]}' if en else f'{VIA[via][1]} 경유') if via else ""
        rows += (f'<tr><td><a href="{link}">{PHUBS[h][L]}</a>{f"<small>{vt}</small>" if vt else ""}</td>'
                 f'<td class="pp-bar"><span>{nm:,} nm</span><b><i style="width:{max(3, round(nm / mx * 100))}%"></i></b></td><td class="num">{nm / (14 * 24):.1f}</td></tr>')
    b += (f'<h2>{"Sea distances from" if en else ""} {A}{"" if en else "에서 주요 항구까지"}</h2><div class="tablewrap"><table class="pp-dist"><tr><th>{"To" if en else "도착"}</th><th>{"Distance" if en else "거리"}</th><th class="num">{"Days at 14 kn" if en else "14노트 일수"}</th></tr>{rows}</table></div>'
          f'<p class="hint">{"Time at sea only. For any other port, speed or ETA use the" if en else "항해 시간만이에요. 다른 항구, 속력, 도착 예정일은"} <a href="{pre}sea-distance/#from={x["k"]}">{"sea distance calculator" if en else "해상 거리 계산기"}</a>{"." if en else "에서 확인하세요."}</p></section></div>')
    # seasons
    b += '<div class="pp-two"><section>'
    if x["sea"]:
        b += f'<h2>{"Seasonal weather risks" if en else "계절 날씨 위험"}</h2><div class="pp-seas">'
        for sid in x["sea"]:
            S_ = SEAS_BY[sid]; t = S_["en" if en else "ko"]
            strip = "".join(f'<i class="{"pk" if (m + 1) in S_["pk"] else "on" if (m + 1) in S_["m"] else ""}" title="{MON[lang][m]}">{MON[lang][m][0] if en else m + 1}</i>' for m in range(12))
            b += f'<div class="pw-sea"><b>{S_["icon"]} {t[0]}</b><p>{t[1]}</p><div class="pp-strip" aria-label="{"Months" if en else "달"}">{strip}</div></div>'
        b += (f'</div><p class="hint">Dark orange is the peak, light orange the season. Long-term climate patterns, not a forecast.</p>' if en else
              '</div><p class="hint">진한 주황은 절정, 연한 주황은 시기예요. 장기 기후 경향이지 예보가 아니에요.</p>')
    else:
        b += (f'<h2>Seasonal weather risks</h2><p>No major seasonal hazard on our list for {A}. Local weather still decides berthing: check the port\'s own notices.</p>' if en else
              f'<h2>계절 날씨 위험</h2><p>{A}항은 저희 목록의 큰 계절 위험(태풍, 몬순, 결빙 등)에 해당하지 않아요. 접안은 현지 날씨에 따라 달라지니 항만 공지를 확인하세요.</p>')
    b += '</section><section>'
    # nearby + next steps
    b += f'<h2>{"Nearest ports in our network" if en else "가까운 항구"}</h2><p class="rt-rel">' + " · ".join(
        f'<a href="{pre}ports/{PORT_BY[k]["s"]}/">{PORT_BY[k]["en" if en else "ko"]}</a> <span class="hint">{nm:,} nm</span>' for k, nm in x["near"][:5]) + '</p>'
    nxt = [(f'{pre}port-week/#p={x["k"]}&r=my', "Watch this port's next two weeks" if en else "이 항구의 다음 2주 보기"),
           (f'{pre}tce-calculator/', "Voyage earnings (TCE) for a call here" if en else "이 항구 입항 항차 수익(TCE)"),
           (f'{pre}container-tracking/', "Track a container" if en else "컨테이너 추적"),
           (f'{pre}ports/', "All ports" if en else "전체 항구")]
    b += f'<h2>{"Plan the call" if en else "입항 준비"}</h2><div class="rt-next pp-next">' + "".join(f'<a href="{u}">{t} →</a>' for u, t in nxt) + '</div></section></div>'
    b += (f'<p class="hint">Holidays: python-holidays (national holidays only; ports may work them on overtime or close for local ones). Distances: NavalTool route network, not for navigation. Rules summarised from IMO, EU and national sources, December 2026. Confirm with your port agent.</p>' if en else
          '<p class="hint">공휴일: python-holidays(법정 공휴일만, 항구는 할증 작업을 하거나 지역 휴일에 쉴 수 있어요). 거리: NavalTool 항로망, 항해용 아님. 규제: IMO·EU·각국 자료 요약, 2026년 12월. 대리점에 꼭 확인하세요.</p>')
    b += '<!--norelated-->' + ('' if en else '<script src="{{P}}assets/js/port-meta.js"></script>') + '<script src="{{P}}assets/js/port-page.js"></script>'
    return title, desc, b
# ---------- shipping glossary (/glossary/) ----------
import sys as _sys
_sys.path.insert(0, str(ROOT / "_build"))
import glossary_data as _gd
GLOS = _gd.G
GLOS_BY = {t["id"]: t for t in GLOS}
_CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"
def _cho(x):
    return re.sub(r"\s+", " ", "".join(_CHO[(ord(c) - 0xAC00) // 588] if 0xAC00 <= ord(c) < 0xAC00 + 11172 else (" " if c in " ()·" else c) for c in x)).strip()
def _glnorm(x):
    import unicodedata
    x = unicodedata.normalize("NFC", "".join(c for c in unicodedata.normalize("NFD", x) if not unicodedata.combining(c))).lower()
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9가-힣ㄱ-ㅎ ]+", " ", x)).strip()
def gl_name(t, lang):
    return t["en"] if lang == "en" else t["ko"]
def glossary_block(lang):
    en = lang == "en"
    pre = "{{P}}" + ("" if en else "ko/")
    esc = lambda x: x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    n = len(GLOS)
    chips = f'<button type="button" data-c="" class="on">{"All" if en else "전체"} <b>{n}</b></button>'
    secs = ""
    for ck, cen, cko in _gd.CATS:
        items = sorted([t for t in GLOS if t["cat"] == ck], key=lambda t: gl_name(t, lang).lower())
        chips += f'<button type="button" data-c="{ck}">{cen if en else cko} <b>{len(items)}</b></button>'
        arts = ""
        for t in items:
            key = _glnorm(" ".join([t["en"], t["ko"], t["aka"], t["id"].replace("-", " ")]))
            h3 = (f'<a href="#{t["id"]}">{esc(t["en"])}</a> <span class="gs-o" lang="ko">{esc(t["ko"])}</span>' if en
                  else f'<a href="#{t["id"]}">{esc(t["ko"])}</a> <span class="gs-o" lang="en">{esc(t["en"])}</span>')
            body = f'<p class="gs-d">{esc(t["den"] if en else t["dko"])}</p>'
            if t["f"]:
                body += f'<p class="gs-f">{esc(t["f"] if en else _gd.FKO.get(t["id"], t["f"]))}</p>'
            if t["conv"]:
                body += f'<div class="gs-conv" data-conv="{t["conv"]}"></div>'
            acts = ""
            if t["tool"] and t["tool"] in TOOL_BY:
                tl = TOOL_BY[t["tool"]]
                acts += f'<a class="gs-calc" href="{pre}{t["tool"]}">{"Open" if en else "열기"}: {esc(tl[6 if en else 7][0])} →</a>'
                for g in GUIDES:
                    if g[1] == t["tool"]:
                        acts += f'<a class="gs-guide" href="{pre}guides/{g[0]}/">{"Guide" if en else "해설"}: {esc((g[2] if en else g[3])[0])}</a>'
                        break
            if acts:
                body += f'<div class="gs-a">{acts}</div>'
            if t["rel"]:
                body += f'<p class="gs-rel">{"See also" if en else "함께 보기"}: ' + " · ".join(f'<a href="#{r}">{esc(gl_name(GLOS_BY[r], lang))}</a>' for r in t["rel"]) + '</p>'
            star = "Star this term" if en else "이 용어 별표"
            arts += (f'<article class="gs-t" id="{t["id"]}" data-c="{ck}" data-k="{esc(key)}" data-ch="{esc(_cho(t["ko"]))}">'
                     f'<button type="button" class="gs-star" aria-pressed="false" aria-label="{star}" title="{star}">☆</button><h3>{h3}</h3>{body}</article>')
        secs += f'<section class="gs-sec" data-c="{ck}"><h2>{cen if en else cko} <small>{len(items)}</small></h2><div class="gs-grid">{arts}</div></section>'
    chips += f'<button type="button" data-c="my" id="glMyBtn" hidden>★ {"My terms" if en else "내 용어"} <b id="glMyN">0</b></button>'
    ph = (f"Search {n} terms: laytime, TEU, GM, FuelEU…" if en else f"용어 {n}개 검색: 체선료, TEU, ㅊㅅㄹ, 흘수…")
    bar = (f'<div class="gs-bar"><input type="search" id="glFind" data-nostate autocomplete="off" placeholder="{ph}" aria-label="{ph}">'
           f'<div class="gs-chips" id="glCats">{chips}</div><p class="gs-count"><span id="glCount" aria-live="polite"></span>'
           f'<span class="gs-saved" id="glSaved" hidden>💾 {"Starred terms are saved on this device" if en else "별표한 용어는 이 기기에 저장돼요"}</span></p></div>')
    none = ('<p class="gs-none" id="glNone" hidden>' + ("No term matches. Try a shorter word, or <a href=\"{{P}}contact.html\">suggest a term</a>." if en
            else "맞는 용어가 없어요. 더 짧게 검색하거나 <a href=\"{{P}}ko/contact.html\">용어를 제안해 주세요</a>.") + '</p>')
    return bar + none + secs
def gl_used(path, lang):
    """'Words used here' line on a tool page: glossary terms whose calculator is this tool."""
    ts = sorted([t for t in GLOS if t["tool"] == path], key=lambda t: gl_name(t, lang).lower())[:14]
    if not ts:
        return ""
    pre = "{{P}}" + ("" if lang == "en" else "ko/")
    return (f'<p class="gs-used"><b>{"Words used here" if lang == "en" else "이 도구에 나오는 용어"}:</b> '
            + " · ".join(f'<a href="{pre}glossary/#{t["id"]}">{gl_name(t, lang)}</a>' for t in ts) + '</p>')

def port_dir(lang):
    en = lang == "en"; L = 0 if en else 1; pre = "{{P}}" + ("" if en else "ko/")
    h = ""
    for r, (ren, rko) in PORTJ["regions"].items():
        ps = sorted([x for x in PORTS_L if x["reg"] == r], key=lambda x: x["en" if en else "ko"])
        h += f'<section class="pp-reg"><h3>{ren if en else rko}</h3><div class="ph-dir">' + "".join(
            f'<a href="{pre}ports/{x["s"]}/" data-p="{x["k"]}" data-k="{(x["en"] + " " + x["ko"] + " " + x["k"] + " " + x["cc"] + " " + (hname(x["cc"], "en") + " " + hname(x["cc"], "ko") if x["cc"] in HOLC else "")).lower()}">{x["en" if en else "ko"]} <span class="hint">{hname(x["cc"], lang) if x["cc"] in HOLC else x["cc"]}</span></a>' for x in ps) + '</div></section>'
    return h

for tl in TOOLS:
    for lang in ("en", "ko"):
        name, d, title, desc = tl[6 if lang == "en" else 7]
        page(tl[0] + "index.html", title, desc, load(("" if lang == "en" else "ko/") + tl[1]), lang)
for r in ROUTES:
    for lang in ("en", "ko"):
        page(f"sea-distance/{r['s']}/index.html", *route_page(r, lang), lang)
for cc in HOLC:
    for lang in ("en", "ko"):
        page(f"port-holidays/{HOLC[cc]['slug']}/index.html", *hol_page(cc, lang), lang)
for x in PORTS_L:
    for lang in ("en", "ko"):
        page(f"ports/{x['s']}/index.html", *port_page(x, lang), lang)
TL = {"en": ("All tools", "All Free Maritime Calculators and Ship Tools | NavalTool", "Every free NavalTool tool in one place: shipping and cargo calculators, ship design tools, a 3D warship builder, ship size comparisons and the Beaufort scale.", "Everything on the site in one list: shipping, cargo, ship design and boats. It all runs in your browser, and the calculators show their formulas."),
      "ko": ("전체 도구", "무료 해상·선박 도구 전체 보기 | NavalTool", "NavalTool의 무료 해상·선박 도구를 한곳에 모았어요. 해운·화물 계산기, 선박 설계 도구, 3D 함정 만들기, 배 크기 비교, 함정 종류, 보퍼트 풍력계급까지 골라 쓰세요.", "해운, 화물, 선박 설계 계산기부터 3D로 만들고 같은 축척으로 비교해 보는 도구까지 모두 무료입니다. 설치 없이 브라우저에서 바로 쓰고, 계산기는 공식을 공개합니다.")}
for lang in ("en", "ko"):
    h, title, desc, lead = TL[lang]
    body = f'<h1>{h}</h1>\n<p class="lead">{lead}</p>\n'
    body += finder(lang)
    for key, e, k, img, top, rest in LANES:
        nm, kick, _ = e if lang == "en" else k
        body += f'<section class="tgroup" id="lane-{key}"><h2>{nm}</h2><p class="tg-k">{kick}</p>' + tool_cards(lang, [x[0] for x in top] + rest) + '</section>'
    page("tools/index.html", title, desc, body, lang)
for lang in ("en", "ko"):
    page("excel/index.html", *shop_page(lang), lang)
page("about.html", "About - NavalTool", "About NavalTool", load("about.html"))
page("privacy.html", "Privacy Policy - NavalTool", "NavalTool privacy policy", load("privacy.html"))
page("game/privacy.html", "The Last Voyage Privacy Policy - NavalTool", "Privacy policy for The Last Voyage game on the web and Android", load("game-privacy.html"))
page("contact.html", "Contact - NavalTool", "Contact NavalTool", load("contact.html"))

for lang in ("en", "ko"):
    h, title, desc, lead, _, _ = GL[lang]
    page("guides/index.html", title, desc, f'<h1>{h}</h1>\n<p class="lead">{lead}</p>\n' + guide_list(lang), lang)
    for slug, tool, en, ko in GUIDES:
        ti, de = en if lang == "en" else ko
        src = ("guides/" if lang == "en" else "ko/guides/") + slug + ".html"
        txt = load(src)
        if slug in POST_DATE:
            txt = txt.replace("{{PUBDATE}}", pub_date(slug, lang))
        page(f"guides/{slug}/index.html", f"{ti} | NavalTool", de, txt.rstrip() + "\n" + author_line(lang) + xls_card(tool, lang, "guide"), lang)


KO = [
 ("index.html", "NavalTool - 무료 해상·선박 도구: 계산기와 3D 함정 만들기", "해상 거리, 컨테이너 적재, 선박 설계 계산기부터 3D 함정 만들기, 크루즈선·배 크기 비교, 보퍼트 풍력계급 바다 애니메이션까지. 무료 해상·선박 도구 모음이에요.", "ko/index.html"),
 ("about.html", "소개 - NavalTool", "NavalTool 소개", "ko/about.html"),
 ("privacy.html", "개인정보처리방침 - NavalTool", "NavalTool 개인정보처리방침", "ko/privacy.html"),
 ("game/privacy.html", "마지막 항해 개인정보처리방침 - NavalTool", "웹과 안드로이드 게임 마지막 항해의 개인정보처리방침", "ko/game-privacy.html"),
 ("contact.html", "문의 - NavalTool", "NavalTool 문의", "ko/contact.html"),
]
for path, t, d, src in KO:
    page(path, t, d, load(src), "ko")

# Links that still point to a dropped page (directory lists, related routes, port and holiday cross-links, hand-written
# pages) go to the tool instead, with the country, port or route filled in.
_ROUTE_S = {r["s"]: r for r in ROUTES}; _HOL_S = {HOLC[c]["slug"]: c for c in HOLC}; _PORT_S = {x["s"]: x["k"] for x in PORTS_L}
_HREF = re.compile(r'href="(?:https://navaltool\.com/)?([^"#?]*)"')
_DROP_RE = re.compile(r'^(ko/)?(ports|port-holidays|sea-distance)/([a-z0-9-]+)/(?:index\.html)?$')
def _fallback(target):
    m = _DROP_RE.match(target)
    if not m or (m.group(1) or "") + f"{m.group(2)}/{m.group(3)}/index.html" not in DROPPED: return None
    ko, sec, slug = m.group(1) or "", m.group(2), m.group(3)
    if sec == "sea-distance" and slug in _ROUTE_S: return f'{ko}sea-distance/#from={_ROUTE_S[slug]["a"]}&amp;to={_ROUTE_S[slug]["b"]}'
    if sec == "port-holidays" and slug in _HOL_S: return f"{ko}port-holidays/#c={_HOL_S[slug]}"
    if sec == "ports" and slug in _PORT_S: return f"{ko}port-week/#p={_PORT_S[slug]}"
    return f"{ko}{sec}/"
# 2027-01-02: Korea this week (travel pages) moved off this marine tool site to its own address. Its data
# (korea/data/, korea/img/stay/, feed) stays here because the refresh jobs run in this repo and the island
# ferry and Korean port tools read it. Menu and footer links to it and to the Korean build log are taken out;
# any other link to a Korea page goes to the new address.
KOREA_NEW = "https://hojae244-art.github.io/Korea/"
_KOREA_NAV_RE = re.compile(r'<a href="/(?:korea|ko/log)/">(?:Korea this week(?: \(영어\))?|Build log \(in Korean\)|제작 기록)</a>')
_KOREA_LINK_RE = re.compile(r'href="(?:https://navaltool\.com)?(?:/|(?:\.\./)*)korea/((?!data/|img/|feed\.xml|weekly-reminder)[^"]*)"')
def fix_korea_links(html):
    html = _KOREA_NAV_RE.sub("", html)
    return _KOREA_LINK_RE.sub(lambda m: f'href="{KOREA_NEW}{m.group(1)}"', html)

def fix_dropped_links(out, html):
    base = _posix.dirname(out)
    def sub(m):
        h = m.group(1)
        if m.group(0).startswith('href="https://navaltool.com/'): t = h
        elif h.startswith(("http:", "https:", "mailto:", "tel:", "javascript:", "data:")) or h == "": return m.group(0)
        elif h.startswith("/"): t = h[1:]
        else: t = _posix.normpath(_posix.join(base, h)) + ("/" if h.endswith("/") else "")
        fb = _fallback(t if t.endswith("/") or t.endswith(".html") else t + "/")
        if fb is None: return m.group(0)
        return 'href="' + "../" * out.count("/") + fb + '"'
    return _HREF.sub(sub, html)
import posixpath as _posix
for path in list(PAGES):
    PAGES[path] = fix_korea_links(fix_dropped_links(path, PAGES[path]))

for path, html in PAGES.items():
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(html)

# Remove the files of dropped pages (the build used to leave them in place), then fix links in hand-written pages.
for out in sorted(DROPPED):
    f = ROOT / out
    if f.exists():
        f.unlink()
        try: f.parent.rmdir()
        except OSError: pass
for f in sorted(ROOT.rglob("*.html")):
    rel = f.relative_to(ROOT).as_posix()
    if rel in PAGES or rel.split("/")[0].startswith(("_", ".")) or "node_modules" in rel: continue
    txt = f.read_text(errors="ignore")
    new = fix_korea_links(fix_dropped_links(rel, txt))
    if new != txt: f.write_text(new)

urls = ["https://%s/%s" % (SITE, p[:-10] if p.endswith("index.html") else p) for p in PAGES if p not in NOINDEX]
# Korea this week moved to its own site on 2027-01-02 (KOREA_NEW); only its data files stay under /korea/data/
# One Stroke River (/game/ink-river/) is a hand-written single-file game
urls += ["https://%s/game/ink-river/" % SITE]
# The Korean build log (/ko/log/) is hand-written static HTML; it is off-topic for a marine tool site, so since
# 2026-12-21 it carries noindex and no ads and stays out of the sitemap (it may move to its own domain later).
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"<url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n")
(ROOT / "_build" / "og-tools.json").write_text(_json.dumps(
    [{"path": t[0], "icon": ICONS.get(t[3], ""), "en": t[6][:2], "ko": t[7][:2]} for t in TOOLS], ensure_ascii=False))
print("built", len(PAGES), "pages")
