/* NavalTool TCE (voyage earnings) calculator.
   Requires toolkit.js, navaltool-data.js (prices, EU ports, ECA outlines), eca-route-data.js (+ sea-lanes.js, world-land.js) and ntchart.js.
   Hand-off in:  #open=..&lp=..&dp=..&vL=..&src=sea or #qty=..&src=draft-survey  (any form field id; ports as codes or "lat, lon").
   Hand-off out: laytime, CII (src=tce), ECA route, sea distance, UKC (src=tce-calculator). */
(function () {
  const ko = NT.ko, LANG = ko ? 'ko' : 'en', $ = NT.$, loc = NT.loc;
  const DATA = NAVALTOOL_DATA, EU = new Set(DATA.euPorts), ECA = DATA.eca;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f0 = (x) => (isFinite(x) ? Math.round(x).toLocaleString(loc) : '–');
  const f1 = (x) => (isFinite(x) ? x.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '–');
  const f2 = (x) => (isFinite(x) ? x.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '–');
  const usd = (x) => (isFinite(x) ? (x < 0 ? '−$' : '$') + f0(Math.abs(x)) : '–');
  const sgn = (x) => (x >= 0 ? '+' : '−') + '$' + f0(Math.abs(x));
  const num = (id) => { const v = NT.num(id); return isFinite(v) ? v : 0; };
  const has = (id) => $(id) && String($(id).value).trim() !== '';
  const PD = ko ? '/일' : '/day';
  const P = document.querySelector('script[src*="tce.js"]').src.replace(/assets\/js\/tce\.js.*$/, '') + (ko ? 'ko/' : '');

  const T = {
    en: {
      tce: 'TCE', perDay: 'per day', vsHire: (d, h) => `${d} vs the ${h}/day market hire you entered`, noHire: 'Add a market hire rate in step 5 to see whether this beats a time charter.',
      heroAbove: 'Better than the time charter rate', heroBelow: 'Below the time charter rate', heroNeg: 'This voyage loses money before running costs',
      days: 'Voyage days', net: 'Net voyage result', be: 'Break-even freight', need: (h) => `Freight for ${h}/day`, lump: 'lump sum',
      wfT: 'Where the freight goes', gross: 'Gross freight', comm: 'Commissions', bunk: 'Bunkers', port: 'Port costs', canal: 'Canal tolls', ets: 'EU ETS', misc: 'Other costs', inc: 'Other income', result: 'Net result',
      divide: (r, d, t) => `${r} ÷ ${d} days = <b>${t}/day</b>`,
      tlT: 'Voyage timeline', segs: { bal: 'Ballast', can: 'Canal', wait: 'Waiting', load: 'Loading', lad: 'Laden', dis: 'Discharging' },
      ms: { dep: 'Leave open position', alp: 'Arrive load port', sail: 'Sail loaded', adp: 'Arrive discharge port', end: 'Discharge complete, ship free' },
      noDate: 'Add a start date in step 5 to see calendar dates.',
      mapT: 'Route', mapLeg: { bal: 'Ballast', lad: 'Laden' },
      sensT: 'What if freight or bunker prices change?', sensSub: (b) => `TCE per day. Rows: ${b} price (other grades move by the same amount). Columns: freight. Blue beats ${'{H}'}, red falls short.`,
      sensBench: (h) => `the ${h}/day hire`, sensZero: 'break-even', frt: 'Freight', bp: 'Bunker',
      rule: (a, b) => `Rule of thumb: every $1/t of freight is worth <b>${a}/day</b>; every $50/t on bunker prices costs <b>${b}/day</b>.`,
      rulL: (a, b) => `Rule of thumb: every $10,000 of lump sum is worth <b>${a}/day</b>; every $50/t on bunker prices costs <b>${b}/day</b>.`,
      spdT: 'TCE at other speeds', spdX: 'Laden speed (kn)', spdY: 'TCE (USD/day)', spdNow: 'now', spdBest: 'best',
      spdHint: (b, v) => `Ballast speed moves in step with laden speed. Fuel per day follows the cube of speed; freight stays the same. Highest TCE at about <b>${v} kn</b> laden (${b}/day). Click the chart to try a speed.`,
      estT: 'Voyage estimate', item: 'Item', amt: 'USD', qtyT: 'Quantity', note: 'Note',
      tbl: { gross: 'Gross freight', comm: 'Commissions', netf: 'Net freight', inc: 'Other income', fuel: (g, t, p) => `${g}: ${t} t at $${p}/t`, pcL: 'Port costs, load port', pcD: 'Port costs, discharge port', toll: 'Canal tolls', ets: (t, s) => `EU ETS: ${t} t CO2 × ${s}`, misc: 'Other voyage costs', costs: 'Total voyage costs', res: 'Net voyage result', tce: 'TCE per day', opex: 'Owner margin after running costs', hirePL: 'Result if chartered in at market hire' },
      dayRow: (s, c, p, w) => `Sea ${s} · canal ${c} · port ${p} · waiting ${w}`,
      cfT: 'Take these numbers further', cfSub: 'Each link opens another NavalTool calculator with these values already filled in. Nothing is sent anywhere else.',
      cf: {
        lay: ['Laytime at the load port', 'Check laytime and demurrage with your terms. Waiting after NOR usually counts; put any demurrage under Other income.'],
        layD: ['Laytime at the discharge port', 'Same check for the discharge port.'],
        cii: ['CII rating on this trade', (n) => `If the ship repeats this voyage about ${n} times a year.`],
        eca: ['ECA fuel and Suez vs Cape', 'MGO miles, canal options and scrubber payback for the laden leg.'],
        sea: ['Sea distance and ETA', 'Distances, sailing days by speed and route map.'],
        ukc: ['Under keel clearance at the berth', (c) => `Squat and UKC for a typical ${c} at summer draft. Put in the real drafts and charted depth.`],
        open: 'Open',
      },
      inT: 'Came from', fromCarbon: 'Ports, speed, laden fuel and the FuelEU penalty (in other voyage costs) came from Voyage Carbon Cost; EU ETS is counted by the box above. Add the cargo and freight to see the earnings.', fromSea: 'Ports and speed came from the Sea Distance calculator. Add the cargo, freight and costs to see the earnings.', fromDs: 'Cargo quantity came from the Draft Survey calculator. The rest is a Supramax example; change the ports, freight and costs.',
      intakeT: 'Will the cargo fit?', intW: 'by deadweight', intV: 'by grain cubic', intOk: (q, i) => `Your ${q} t fits (intake about ${i} t).`, intBad: (q, i, d) => `Your ${q} t is ${d} t more than the ship can lift (about ${i} t). Freight is still worked out on your quantity.`,
      robHint: (t) => `Left empty: about ${t} t (fuel to the discharge port plus 20% reserve).`,
      autoD: (n) => `auto: ${n} nm`, autoE: (n) => `auto: ${n} nm in ECA`, autoC: (d) => `auto: ${d} days`, autoToll: (v) => `auto: ≈ ${v} (rough estimate from ship size)`, noCanal: 'No canal on this route',
      tollWarn: 'The canal toll is a rough estimate from ship size. Get the real figure from the canal authority or your agent.',
      reroute: (c) => `The ship does not fit the ${c} canal at this draught, so the route goes around instead.`,
      canalN: { suez: 'Suez', panama: 'Panama' },
      etsNA: 'No EU/EEA port on this voyage: no EU ETS cost.', etsOn: (p) => `EU ETS at ${p}% phase-in, using CII carbon factors (VLSFO 3.151, HSFO 3.114, MGO 3.206 t CO2/t).`,
      need2: 'Pick a load port and a discharge port, or type the distances yourself under step 1.', bad: (s) => `Port not recognised: “${s}”. Pick one from the list or type “lat, lon”.`,
      noRoute: 'No sea route found with this passage. Try “Auto”.', noQty: 'Enter the cargo quantity, freight and both speeds.',
      copied: 'Copied for Excel ✓', printH: 'Voyage estimate', printed: (d) => `Made with NavalTool TCE calculator on ${d}. Estimate only.`,
      pin: 'Inputs', vy: 'Voyage', cg: 'Cargo', sh: 'Ship',
      none: 'none', nmU: 'nm', dU: 'd', tU: 't', hU: 'h', mgo: 'MGO', vls: 'VLSFO', hfo: 'HSFO',
      sugEmpty: 'No port matches. Type “lat, lon” for any position.', custom: 'Position',
      pop: 'Popular',
    },
    ko: {
      tce: 'TCE', perDay: '일당', vsHire: (d, h) => `입력한 시장 용선료 하루 ${h} 대비 ${d}`, noHire: '5단계에 시장 용선료를 넣으면 정기용선보다 나은지 비교해 드려요.',
      heroAbove: '정기용선료보다 좋아요', heroBelow: '정기용선료보다 낮아요', heroNeg: '선박 운항비를 빼기 전에도 손해인 항차예요',
      days: '항차 일수', net: '항차 순수익', be: '손익분기 운임', need: (h) => `하루 ${h}에 필요한 운임`, lump: '총액 운임',
      wfT: '운임은 어디로 갈까', gross: '총운임', comm: '수수료', bunk: '연료비', port: '항비', canal: '운하 통행료', ets: 'EU ETS', misc: '기타 비용', inc: '기타 수입', result: '순수익',
      divide: (r, d, t) => `${r} ÷ ${d}일 = <b>하루 ${t}</b>`,
      tlT: '항차 일정', segs: { bal: '공선 항해', can: '운하', wait: '대기', load: '선적', lad: '만선 항해', dis: '양하' },
      ms: { dep: '현재 위치 출발', alp: '선적항 도착', sail: '만선 출항', adp: '양하항 도착', end: '양하 완료, 배 비는 날' },
      noDate: '5단계에 시작일을 넣으면 날짜로 보여 드려요.',
      mapT: '항로', mapLeg: { bal: '공선', lad: '만선' },
      sensT: '운임이나 연료값이 바뀌면?', sensSub: (b) => `일당 TCE예요. 행은 ${b} 가격(다른 유종도 같은 금액만큼 움직여요), 열은 운임이에요. 파란색은 ${'{H}'}보다 높고, 빨간색은 낮아요.`,
      sensBench: (h) => `용선료 하루 ${h}`, sensZero: '손익분기', frt: '운임', bp: '연료',
      rule: (a, b) => `어림 계산: 운임이 톤당 1달러 오르면 하루 <b>${a}</b> 늘고, 연료값이 톤당 50달러 오르면 하루 <b>${b}</b> 줄어요.`,
      rulL: (a, b) => `어림 계산: 총액 운임이 1만 달러 오르면 하루 <b>${a}</b> 늘고, 연료값이 톤당 50달러 오르면 하루 <b>${b}</b> 줄어요.`,
      spdT: '속력을 바꾸면 TCE는?', spdX: '만선 속력 (노트)', spdY: 'TCE (USD/일)', spdNow: '현재', spdBest: '최고',
      spdHint: (b, v) => `공선 속력도 같은 비율로 바뀌어요. 하루 연료는 속력의 세제곱에 비례하고 운임은 그대로라고 봤어요. 만선 <b>${v}노트</b> 근처에서 TCE가 가장 높아요(하루 ${b}). 차트를 누르면 그 속력으로 바꿔 볼 수 있어요.`,
      estT: '항차 손익 계산서', item: '항목', amt: 'USD', qtyT: '수량', note: '비고',
      tbl: { gross: '총운임', comm: '수수료', netf: '순운임', inc: '기타 수입', fuel: (g, t, p) => `${g}: ${t} t × 톤당 $${p}`, pcL: '선적항 항비', pcD: '양하항 항비', toll: '운하 통행료', ets: (t, s) => `EU ETS: CO2 ${t} t × ${s}`, misc: '기타 항차 비용', costs: '항차 비용 합계', res: '항차 순수익', tce: '일당 TCE', opex: '선박 운항비를 뺀 선주 마진', hirePL: '시장 용선료로 빌린 배라면 손익' },
      dayRow: (s, c, p, w) => `항해 ${s} · 운하 ${c} · 항만 ${p} · 대기 ${w}`,
      cfT: '이 숫자로 이어서 계산하기', cfSub: '누르면 다른 NavalTool 계산기가 이 값으로 채워진 채 열려요. 다른 곳으로는 아무것도 보내지 않아요.',
      cf: {
        lay: ['선적항 정박 기간', '용선 조건으로 레이타임과 체선료를 확인해요. NOR 뒤 대기는 보통 정박 기간에 들어가요. 체선료는 기타 수입에 넣으세요.'],
        layD: ['양하항 정박 기간', '양하항도 같은 방법으로 확인해요.'],
        cii: ['이 항로의 CII 등급', (n) => `1년에 이 항차를 약 ${n}번 반복할 때예요.`],
        eca: ['ECA 연료와 수에즈·희망봉 비교', '만선 구간의 MGO 거리, 운하 선택, 스크러버 회수 기간.'],
        sea: ['해상 거리와 도착 예정', '구간 거리, 속력별 항해 일수, 항로 지도.'],
        ukc: ['선석 수심 여유(UKC)', (c) => `일반적인 ${c}의 만재 흘수로 스쿼트와 UKC를 봐요. 실제 흘수와 해도 수심을 넣으세요.`],
        open: '열기',
      },
      inT: '가져온 값', fromCarbon: '항구, 속력, 만선 연료, FuelEU 벌금(기타 항차 비용)은 항차 탄소 비용 계산기에서 가져왔어요. EU ETS는 위 체크 상자로 계산돼요. 화물과 운임을 넣으면 수익이 나와요.', fromSea: '항구와 속력은 해상 거리 계산기에서 가져왔어요. 화물, 운임, 비용을 넣으면 수익이 나와요.', fromDs: '화물량은 드래프트 서베이 계산기에서 가져왔어요. 나머지는 수프라막스 예시라서 항구, 운임, 비용을 바꿔 주세요.',
      intakeT: '화물이 다 실릴까?', intW: '재화중량 기준', intV: '그레인 용적 기준', intOk: (q, i) => `${q} t은 실을 수 있어요 (적재 가능량 약 ${i} t).`, intBad: (q, i, d) => `${q} t은 실을 수 있는 양(약 ${i} t)보다 ${d} t 많아요. 운임은 입력한 수량으로 계산했어요.`,
      robHint: (t) => `비워 두면 약 ${t} t (양하항까지 연료 + 여유 20%).`,
      autoD: (n) => `자동: ${n} nm`, autoE: (n) => `자동: ECA ${n} nm`, autoC: (d) => `자동: ${d}일`, autoToll: (v) => `자동: ≈ ${v} (선박 크기로 낸 대략값)`, noCanal: '이 항로에는 운하가 없어요',
      tollWarn: '운하 통행료는 선박 크기로 낸 대략값이에요. 운하청이나 대리점에서 실제 금액을 받아 넣으세요.',
      reroute: (c) => `이 흘수로는 ${c} 운하를 지날 수 없어서 돌아가는 항로로 계산했어요.`,
      canalN: { suez: '수에즈', panama: '파나마' },
      etsNA: '이 항차에는 EU/EEA 항구가 없어 EU ETS 비용이 없어요.', etsOn: (p) => `EU ETS 적용률 ${p}%, CII 탄소계수 사용 (VLSFO 3.151, HSFO 3.114, MGO 3.206 t CO2/t).`,
      need2: '선적항과 양하항을 고르거나, 1단계에서 거리를 직접 입력하세요.', bad: (s) => `항구를 찾지 못했어요: “${s}”. 목록에서 고르거나 “위도, 경도”를 입력하세요.`,
      noRoute: '이 통항로로는 항로를 찾지 못했어요. “자동”을 골라 보세요.', noQty: '화물량, 운임, 두 속력을 입력하세요.',
      copied: '엑셀용으로 복사됨 ✓', printH: '항차 손익 계산서', printed: (d) => `NavalTool TCE 계산기로 ${d}에 만든 추정치예요.`,
      pin: '입력값', vy: '항차', cg: '화물', sh: '선박',
      none: '없음', nmU: 'nm', dU: '일', tU: 't', hU: '시간', mgo: 'MGO', vls: 'VLSFO', hfo: 'HSFO',
      sugEmpty: '맞는 항구가 없어요. 아무 위치나 “위도, 경도”로 입력할 수 있어요.', custom: '위치',
      pop: '자주 찾는 항구',
    },
  }[LANG];

  // ---------- bulk and tanker ports that the shared port list lacks (added for this page only) ----------
  const EXTRA = {
    XPHE: ['Port Hedland', '포트헤들랜드', 118.6, -20.15, 'australia iron ore pilbara 호주 철광석'],
    XDAM: ['Dampier', '댐피어', 116.75, -20.55, 'australia iron ore pilbara 호주 철광석'],
    XNCL: ['Newcastle (AU)', '뉴캐슬 (호주)', 151.9, -32.95, 'australia coal 호주 석탄'],
    XGLD: ['Gladstone', '글래드스톤', 151.4, -23.75, 'australia coal 호주 석탄'],
    XRCB: ['Richards Bay', '리처즈베이', 32.15, -28.85, 'south africa coal 남아공 남아프리카 석탄'],
    XTUB: ['Tubarão (Vitória)', '투바랑 (비토리아)', -40.15, -20.3, 'brazil iron ore vale 브라질 철광석'],
    XPDM: ['Ponta da Madeira', '폰타다마데이라', -44.3, -2.4, 'brazil iron ore sao luis 브라질 철광석'],
    XPNG: ['Paranaguá', '파라나과', -48.25, -25.6, 'brazil grain soy 브라질 곡물 대두'],
    XTAB: ['Taboneo (Kalimantan)', '타보네오 (칼리만탄)', 114.55, -4.1, 'indonesia coal 인도네시아 석탄 kalimantan'],
    XMBR: ['Muara Berau (Samarinda)', '무아라베라우 (사마린다)', 117.75, -0.4, 'indonesia coal 인도네시아 석탄 samarinda'],
    XKAM: ['Kamsar', '캄사르', -14.85, 10.55, 'guinea bauxite 기니 보크사이트'],
    XRTN: ['Ras Tanura', '라스타누라', 50.3, 26.7, 'saudi crude oil 사우디 원유'],
    XFUJ: ['Fujairah', '푸자이라', 56.45, 25.15, 'uae bunkers 아랍에미리트 벙커'],
    XNVR: ['Novorossiysk', '노보로시스크', 37.85, 44.6, 'russia black sea 러시아 흑해'],
    XCOR: ['Corpus Christi', '코퍼스크리스티', -97.0, 27.75, 'usa crude 미국 원유 texas'],
    XUSG: ['US Gulf (Mississippi River)', '미국 걸프 (미시시피강)', -89.3, 29.0, 'usa grain nola 미국 곡물'],
  };
  // Open-sea waypoints the shared network lacks on the big bulk and tanker trades (Lombok/Makassar, Karimata, Sunda,
  // Hormuz to Sri Lanka direct, Coral Sea to Japan). Added on this page only; checked against published distances (within about 5%).
  const WAY = { KARIMATA: [108.9, -2.6], NATUNA: [108.2, 4.8], SUNDA: [105.4, -6.9], LOMBOK: [115.75, -8.95], BALI_N: [116.6, -6.6], MAKA_S: [118.0, -3.6], MAKA_N: [119.0, 1.2],
    CELEBES: [121.2, 3.9], SIBUTU: [119.35, 4.75], SULU: [120.6, 8.6], MINDORO: [120.2, 12.6], WLUZ: [119.2, 16.5], CORAL_N: [157.5, -12.5], SOL_N: [158.5, -3.0], PHIL_E: [134.0, 16.0] };
  const WAYE = 'SG_STR-KARIMATA KARIMATA-JAVA_S KARIMATA-NATUNA NATUNA-SG_STR NATUNA-SCS LOMBOK-BALI_N BALI_N-JAVA_S BALI_N-MAKA_S MAKA_S-MAKA_N MAKA_N-CELEBES CELEBES-SIBUTU SIBUTU-SULU SULU-MINDORO MINDORO-WLUZ WLUZ-LUZON MINDORO-SCS ' +
    'OMAN-IND_S ARAB-IND_S MAKA_S-JAVA_S SUNDA-JAVA_S SUNDA-KARIMATA CAPE-SUNDA CAPE-LOMBOK MOZ-SUNDA MOZ-LOMBOK IND_S-SUNDA AUS_E-CORAL_N CORAL_N-SOL_N SOL_N-PHIL_E PHIL_E-JP_S PHIL_E-LUZON PHIL_E-KOR_STR PHIL_E-ECS';
  Object.entries(WAY).forEach(([k, c]) => { if (!NODES[k]) { NODES[k] = c; BACKBONE[k] = c; } });
  WAYE.split(' ').forEach((e) => { const [a, b] = e.split('-'); if (NODES[a] && NODES[b]) ALL_EDGES.push([a, b]); });
  function attach(key, lon, lat, links) {
    NODES[key] = [lon, lat];
    if (links) return links.forEach((bk) => ALL_EDGES.push([key, bk]));
    const near = Object.entries(BACKBONE).map(([bk, bc]) => ({ bk, d: dist([lon, lat], bc) })).sort((a, b) => a.d - b.d);
    const ok = near.filter((c) => !crossesLandLong([lon, lat], BACKBONE[c.bk]));
    (ok.length ? ok : near).slice(0, 2).forEach((c) => ALL_EDGES.push([key, c.bk]));
  }
  const LINKS = { XTAB: ['BALI_N', 'MAKA_S', 'KARIMATA', 'JAVA_S'], XMBR: ['MAKA_N', 'MAKA_S'] };
  Object.entries(EXTRA).forEach(([k, v]) => { PORTS[k] = { en: v[0], ko: v[1], c: [v[2], v[3]], alias: v[4] }; attach(k, v[2], v[3], LINKS[k]); });
  function custom(lat, lon) {
    const key = `C${lat.toFixed(2)}_${lon.toFixed(2)}`.replace(/-/g, 'm').replace(/\./g, 'd');
    if (!PORTS[key]) { PORTS[key] = { en: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, ko: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, c: [lon, lat] }; attach(key, lon, lat); }
    return key;
  }
  const pname = (k) => (PORTS[k] ? PORTS[k][LANG] : k);
  const plabel = (k) => (!PORTS[k] ? k : /^[XC]/.test(k) && k.length > 3 && !(k in EXTRA) ? pname(k) : k in EXTRA ? pname(k) : `${pname(k)} (${k})`);
  // a port as other NavalTool tools understand it: shared code, or "lat, lon" for ports only this page knows
  const portRef = (k) => (!PORTS[k] ? '' : (k in EXTRA || /^C[m\d]/.test(k)) ? `${PORTS[k].c[1].toFixed(2)}, ${PORTS[k].c[0].toFixed(2)}` : k);

  // ---------- smart port search: English, Korean, code, initial consonants, country, cargo words ----------
  const CC = { korea: 'PUS INC KWY', 한국: 'PUS INC KWY', china: 'SHA NGB QIN TIA DAL SZX GZH XMN RZH YTN FZH', 중국: 'SHA NGB QIN TIA DAL SZX GZH XMN RZH YTN FZH', japan: 'TYO YOK NGO OSA KOB HKD NPT', 일본: 'TYO YOK NGO OSA KOB HKD NPT',
    usa: 'LAX LGB HOU NOL NYNJ SAV XUSG XCOR', us: 'LAX LGB HOU NOL NYNJ SAV XUSG XCOR', 미국: 'LAX LGB HOU NOL NYNJ SAV XUSG XCOR', brazil: 'SSA RIO ITJ XTUB XPDM XPNG', 브라질: 'SSA RIO ITJ XTUB XPDM XPNG',
    australia: 'SYD MEL BNE FRE ADL XPHE XDAM XNCL XGLD', 호주: 'SYD MEL BNE FRE ADL XPHE XDAM XNCL XGLD', indonesia: 'JKT SUB XTAB XMBR', 인도네시아: 'JKT SUB XTAB XMBR',
    india: 'BOM CHE KOL COK VIZ', 인도: 'BOM CHE KOL COK VIZ', netherlands: 'RTM AMS', holland: 'RTM AMS', 네덜란드: 'RTM AMS', uae: 'JEA ABD XFUJ', 'united arab emirates': 'JEA ABD XFUJ', 아랍에미리트: 'JEA ABD XFUJ',
    saudi: 'DMM JED XRTN', 사우디: 'DMM JED XRTN', singapore: 'SIN', 싱가포르: 'SIN', uk: 'SOU FXT', 영국: 'SOU FXT', germany: 'HAM BRV', 독일: 'HAM BRV', 'south africa': 'DUR CPT XRCB', 남아공: 'DUR CPT XRCB', turkey: 'IST MER', 튀르키예: 'IST MER', 터키: 'IST MER' };
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...s].map((c) => { const n = c.charCodeAt(0) - 0xac00; return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c; }).join('');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const POPULAR = ['PUS', 'SIN', 'QIN', 'XPHE', 'XTUB', 'XRTN', 'NGB', 'RTM', 'SSA', 'XUSG', 'XTAB', 'KWY'];
  function search(q) {
    const n = norm(q), isCho = /^[ㄱ-ㅎ]+$/.test(q.trim());
    if (!n) return POPULAR.filter((k) => PORTS[k]);
    const out = [];
    for (const k of Object.keys(PORTS)) {
      if (/^C[m\d]/.test(k)) continue;
      const p = PORTS[k], en = norm(p.en), kk = norm(p.ko), code = k.startsWith('X') ? '' : k.toLowerCase();
      let s = 0;
      if (code === n || en === n || kk === n) s = 100;
      else if (en.startsWith(n) || kk.startsWith(n) || (code && code.startsWith(n))) s = 80;
      else if (en.split(/[\s(/-]+/).some((w) => w.startsWith(n))) s = 65;
      else if (isCho && cho(p.ko).startsWith(q.trim())) s = 60;
      else if (en.includes(n) || kk.includes(n)) s = 50;
      else if (isCho && cho(p.ko).includes(q.trim())) s = 40;
      else if (p.alias && n.split(/\s+/).every((q) => norm(p.alias).split(' ').some((w) => w.startsWith(q)))) s = 35;
      if (CC[n] && CC[n].split(' ').includes(k)) s = Math.max(s, 70);
      if (s) out.push([s, k]);
    }
    return out.sort((a, b) => b[0] - a[0] || pname(a[1]).localeCompare(pname(b[1]), LANG)).slice(0, 8).map((x) => x[1]);
  }
  function resolve(text) {
    const t = (text || '').trim(); if (!t) return '';
    const m = t.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (m && Math.abs(+m[1]) <= 85 && Math.abs(+m[2]) <= 180) return custom(+m[1], +m[2]);
    const code = t.match(/\(([A-Z0-9]{3,4})\)\s*$/); if (code && PORTS[code[1]]) return code[1];
    if (PORTS[t.toUpperCase()] && !t.toUpperCase().startsWith('X')) return t.toUpperCase();
    if (PORTS[t]) return t;
    const n = norm(t);
    const hit = Object.keys(PORTS).find((k) => norm(PORTS[k].en) === n || norm(PORTS[k].ko) === n || norm(plabel(k)) === n);
    return hit || (search(t)[0] && norm(t).length >= 3 ? search(t)[0] : null);
  }
  function picker(id) {
    const hid = $(id), inp = $(id + '_t'), box = document.createElement('div');
    box.className = 'tce-sugg'; box.hidden = true; box.setAttribute('role', 'listbox'); inp.parentNode.appendChild(box);
    let items = [], cur = -1;
    const draw = () => {
      items = search(inp.value);
      box.innerHTML = (!inp.value.trim() ? `<div class="tce-sh">${T.pop}</div>` : '') + (items.length ? items.map((k, i) => `<button type="button" role="option" data-k="${k}"${i === cur ? ' class="on"' : ''}><b>${esc(pname(k))}</b><span>${k.startsWith('X') ? esc(LANG === 'ko' ? PORTS[k].en : PORTS[k].ko) : k + ' · ' + esc(LANG === 'ko' ? PORTS[k].en : PORTS[k].ko)}</span></button>`).join('') : `<div class="tce-sh">${T.sugEmpty}</div>`);
      box.hidden = false;
    };
    const pick = (k) => { hid.value = k; inp.value = plabel(k); inp.classList.remove('bad'); box.hidden = true; cur = -1; inp.dispatchEvent(new Event('picked', { bubbles: true })); };
    inp.addEventListener('focus', () => { cur = -1; draw(); });
    inp.addEventListener('input', () => { cur = -1; draw(); });
    inp.addEventListener('keydown', (e) => {
      if (box.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) draw();
      if (e.key === 'ArrowDown') { cur = Math.min(items.length - 1, cur + 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { cur = Math.max(0, cur - 1); draw(); e.preventDefault(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (cur >= 0 && items[cur]) pick(items[cur]); else commit(); }
      else if (e.key === 'Escape') box.hidden = true;
    });
    box.addEventListener('mousedown', (e) => e.preventDefault());
    box.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (b) pick(b.dataset.k); });
    function commit() {
      box.hidden = true;
      const t = inp.value.trim();
      if (!t) { if (hid.value) { hid.value = ''; inp.dispatchEvent(new Event('picked', { bubbles: true })); } inp.classList.remove('bad'); return; }
      const k = resolve(t);
      if (k) { if (k !== hid.value || inp.value !== plabel(k)) pick(k); } else { inp.classList.add('bad'); if (hid.value) { hid.value = ''; inp.dispatchEvent(new Event('picked', { bubbles: true })); } }
    }
    inp.addEventListener('blur', commit);
    return { set: (k) => { hid.value = k || ''; inp.value = k ? plabel(k) : ''; inp.classList.remove('bad'); } };
  }

  // ---------- ship size classes: CII type/capacity, canal fit and indicative toll ----------
  const CLS = {
    handy: { t: 'bulk', dwt: 38000, loa: 180, b: 30, d: 10.5 }, supra: { t: 'bulk', dwt: 60000, loa: 200, b: 32.3, d: 13 },
    pmx: { t: 'bulk', dwt: 82000, loa: 229, b: 32.3, d: 14.5 }, cape: { t: 'bulk', dwt: 180000, loa: 292, b: 45, d: 18.2 },
    mr: { t: 'tanker', dwt: 50000, loa: 183, b: 32.2, d: 13.3 }, afra: { t: 'tanker', dwt: 115000, loa: 250, b: 44, d: 15 },
    suezmax: { t: 'tanker', dwt: 158000, loa: 274, b: 48, d: 17 }, vlcc: { t: 'tanker', dwt: 300000, loa: 333, b: 60, d: 22.5 },
  };
  const ECA_PRESET = { supra: 'supramax', cape: 'capesize', mr: 'mr', vlcc: 'vlcc' };
  const CANALS = { panama: [366, 51.25, 15.24], suez: [400, 77.5, 20.1] };
  const fits = (c, draft) => { const s = CLS[$('cls').value]; if (!s) return true; const L = CANALS[c]; return s.loa <= L[0] && s.b <= L[1] && draft <= L[2]; };
  function estToll(c) { // same indicative scaling as the ECA route planner (LOA × B × T)
    const s = CLS[$('cls').value]; if (!s) return 0; const v = s.loa * s.b * s.d;
    return Math.round((c === 'suez' ? 110000 * Math.pow(v / 45000, 0.8) : 140000 * Math.pow(v / 45000, 0.9)) / 5000) * 5000;
  }

  // ---------- presets (rough, typical figures; not market quotes) ----------
  const DP = DATA.prices;
  const PRESETS = {
    supra: { open: 'SIN', lp: 'XTAB', dp: 'KWY', cls: 'supra', qty: 55000, basis: 'pt', frt: 13.5, adc: 2.5, brk: 1.25, lr: 8000, dr: 12000, lterms: 'shinc', dterms: 'shex', turn: 12, wt: 2, vL: 12.5, vB: 13, cL: 27, cB: 25, pi: 3, pwL: 4, pwD: 4, mar: 5, pcL: 45000, pcD: 75000, misc: 8000, hire: 14000, opex: 6500 },
    cape: { open: 'QIN', lp: 'XPHE', dp: 'QIN', cls: 'cape', qty: 170000, basis: 'pt', frt: 10.25, adc: 3.75, brk: 0, lr: 80000, dr: 35000, lterms: 'shinc', dterms: 'shinc', turn: 12, wt: 2, vL: 12.5, vB: 13, cL: 45, cB: 40, pi: 4, pwL: 5, pwD: 5, mar: 5, pcL: 160000, pcD: 140000, misc: 10000, hire: 22000, opex: 8000 },
    pmx: { open: 'ALG', lp: 'SSA', dp: 'RTM', cls: 'pmx', qty: 66000, basis: 'pt', frt: 33, adc: 2.5, brk: 1.25, lr: 10000, dr: 15000, lterms: 'shinc', dterms: 'shex', turn: 12, wt: 3, vL: 12.5, vB: 13, cL: 31, cB: 28, pi: 3, pwL: 4, pwD: 4, mar: 5, pcL: 85000, pcD: 110000, misc: 8000, hire: 15000, opex: 7000 },
    mr: { open: 'SYD', lp: 'SIN', dp: 'SYD', cls: 'mr', qty: 35000, basis: 'pt', frt: 34, adc: 0, brk: 2.5, lr: 24000, dr: 24000, lterms: 'shinc', dterms: 'shinc', turn: 6, wt: 1, vL: 13, vB: 13, cL: 29, cB: 26, pi: 5, pwL: 8, pwD: 20, mar: 5, pcL: 35000, pcD: 65000, misc: 10000, hire: 23000, opex: 8000 },
    vlcc: { open: 'NGB', lp: 'XRTN', dp: 'NGB', cls: 'vlcc', qty: 270000, basis: 'pt', frt: 16.5, adc: 0, brk: 3.75, lr: 200000, dr: 100000, lterms: 'shinc', dterms: 'shinc', turn: 6, wt: 1, vL: 13, vB: 12.5, cL: 70, cB: 53, pi: 10, pwL: 20, pwD: 110, mar: 5, pcL: 90000, pcD: 140000, misc: 15000, hire: 45000, opex: 10000 },
  };
  const TERMS = { shinc: 1, shex: 7 / 6, satpm: 168 / 124, sshex: 1.4, fhex: 7 / 6 };

  const pk = { open: picker('open'), lp: picker('lp'), dp: picker('dp') };
  function applyPreset(name) {
    const p = PRESETS[name]; if (!p) return;
    ['dB', 'dL', 'eB', 'eL', 'cd', 'toll', 'inc', 'dwt', 'cnst', 'fw', 'rob', 'sf', 'grain', 'frtL'].forEach((id) => { if ($(id)) $(id).value = ''; });
    Object.entries(p).forEach(([k, v]) => { if (pk[k]) pk[k].set(v); else if ($(k)) $(k).value = v; });
    $('pV').value = DP.vlsfo; $('pM').value = DP.mgo; $('pH').value = DP.hsfo; $('scr').checked = false; $('pass').value = 'auto';
    document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', b.dataset.preset === name));
    srcKind = '';
  }

  // ---------- route + ECA miles ----------
  const ecaOn = (a, date) => !!a.sox && date >= a.sox;
  function legInfo(a, b, pass, date) {
    const r = findRoute(a, b, pass); if (!r) return null;
    const out = { nm: 0, eca: 0, pts: [], suez: r.path.includes('SUEZ'), panama: r.path.includes('PAN_A') && r.path.includes('PAN_P') };
    for (let i = 0; i < r.path.length - 1; i++) {
      const ep = edgePts(r.path[i], r.path[i + 1]);
      for (let q = 0; q < ep.length - 1; q++) {
        const d = dist(ep[q], ep[q + 1]), n = Math.max(1, Math.round(d / 10)), s = d / n;
        for (let j = 0; j < n; j++) {
          const p = gcPoint(ep[q], ep[q + 1], (j + 0.5) / n);
          out.pts.push(p); out.nm += s;
          for (const k in ECA) if (ecaOn(ECA[k], date) && inPoly(p, ECA[k].pts)) { out.eca += s; break; }
        }
      }
    }
    out.pts.push(ep_last(r.path));
    return out;
  }
  const ep_last = (path) => NODES[path[path.length - 1]];
  const memo = {};
  function leg(a, b, pass, date, draft) {
    if (!a || !b) return null;
    if (a === b) return { nm: 0, eca: 0, pts: [], suez: false, panama: false };
    const key = [a, b, pass, date.slice(0, 7), $('cls').value, draft > 15 ? 1 : 0].join('|');
    if (memo[key]) return memo[key];
    let r = legInfo(a, b, pass, date), note = '';
    if (r && pass === 'auto' && ((r.suez && !fits('suez', draft)) || (r.panama && !fits('panama', draft)))) {
      note = r.suez && !fits('suez', draft) ? 'suez' : 'panama';
      const alt = ['suez', 'panama', 'cape'].map((p) => legInfo(a, b, p, date)).filter((x) => x && !(x.suez && !fits('suez', draft)) && !(x.panama && !fits('panama', draft)));
      if (alt.length) { r = alt.sort((x, y) => x.nm - y.nm)[0]; r.rerouted = note; }
    }
    return (memo[key] = r);
  }

  // ---------- the model ----------
  function model(over) {
    const o = over || {};
    const g = (id) => (o[id] !== undefined ? o[id] : num(id));
    const date = $('start').value || new Date().toISOString().slice(0, 10);
    const s = CLS[$('cls').value];
    const open = $('open').value, lp = $('lp').value, dp = $('dp').value, pass = $('pass').value;
    const lB = open && lp ? leg(open, lp, pass, date, s ? s.d * 0.6 : 10) : null;
    const lL = lp && dp ? leg(lp, dp, pass, date, s ? s.d : 12) : null;
    const dB = has('dB') ? num('dB') : lB ? lB.nm : 0, dL = has('dL') ? num('dL') : lL ? lL.nm : NaN;
    const eB = Math.min(dB, has('eB') ? num('eB') : lB ? lB.eca : 0), eL = Math.min(dL, has('eL') ? num('eL') : lL ? lL.eca : 0);
    const canals = [];
    [lB, lL].forEach((l, i) => { if (l && !(i === 0 && has('dB')) && !(i === 1 && has('dL'))) { if (l.suez) canals.push(['suez', i]); if (l.panama) canals.push(['panama', i]); } });
    const cdAuto = canals.length * 1;
    const cd = has('cd') ? num('cd') : cdAuto;
    const tollAuto = canals.reduce((a, c) => a + estToll(c[0]), 0);
    const toll = has('toll') ? num('toll') : tollAuto;
    const m = 1 + g('mar') / 100, vL = g('vL'), vB = g('vB') || vL;
    const kL = o.k || 1;
    const VL = vL * kL, VB = vB * kL, cL = g('cL') * kL ** 3, cB = g('cB') * kL ** 3;
    const seaB = dB > 0 ? dB / (VB * 24) * m : 0, seaL = dL / (VL * 24) * m;
    const qty = g('qty'), lr = g('lr'), dr = g('dr');
    const workL = lr > 0 ? qty / lr * TERMS[$('lterms').value] : 0, workD = dr > 0 ? qty / dr * TERMS[$('dterms').value] : 0;
    const turn = g('turn') / 24, wt = g('wt');
    const portL = workL + turn, portD = workD + turn;
    const cdB = canals.filter((c) => c[1] === 0).length * (canals.length ? cd / canals.length : 0), cdL = cd - cdB;
    const days = seaB + seaL + cd + portL + portD + wt;
    // fuel by grade: sea main fuel / ECA fuel / port fuel
    const scr = $('scr').checked, main = scr ? 'hfo' : 'vls', ecaF = scr ? 'hfo' : 'mgo', portF = $('pfuel').value === 'main' ? main : 'mgo';
    const fuel = { vls: 0, hfo: 0, mgo: 0 }, co2 = { bal: 0, lad: 0, pL: 0, pD: 0 };
    const CF = { vls: 3.151, hfo: 3.114, mgo: 3.206 };
    const burn = (grade, t, bucket) => { fuel[grade] += t; co2[bucket] += t * CF[grade]; };
    const fB = seaB * cB, fL = seaL * cL;
    if (dB > 0) { burn(main, fB * (1 - eB / dB), 'bal'); burn(ecaF, fB * (eB / dB), 'bal'); }
    if (dL > 0) { burn(main, fL * (1 - eL / dL), 'lad'); burn(ecaF, fL * (eL / dL), 'lad'); }
    const pi = g('pi');
    burn(portF, cdB * pi, 'bal'); burn(portF, cdL * pi, 'lad');
    burn(portF, (turn + wt) * pi + workL * g('pwL'), 'pL'); burn(portF, turn * pi + workD * g('pwD'), 'pD');
    const pr = { vls: g('pV'), hfo: g('pH'), mgo: g('pM') }, dp$ = o.dBunker || 0;
    const bunk = Object.keys(fuel).reduce((a, k) => a + fuel[k] * (pr[k] + dp$), 0);
    // EU ETS: 100% between EU/EEA ports, 50% to/from, at-berth in EU 100% (MRV/ETS scope)
    const yr = +date.slice(0, 4), phase = DATA.ets.phaseIn[yr] !== undefined ? DATA.ets.phaseIn[yr] : yr < 2024 ? 0 : 1;
    const isEU = (k) => EU.has(k);
    const sh = (a, b) => (isEU(a) && isEU(b) ? 1 : isEU(a) || isEU(b) ? 0.5 : 0);
    const etsCo2 = $('ets').checked ? (open ? co2.bal * sh(open, lp) : 0) + co2.lad * sh(lp, dp) + (isEU(lp) ? co2.pL : 0) + (isEU(dp) ? co2.pD : 0) : 0;
    const eua = g('eua') * g('fx');
    const ets = etsCo2 * phase * eua;
    const etsApplies = [open, lp, dp].some(isEU);
    // revenue
    const lump = $('basis').value === 'lump';
    const frt = o.frt !== undefined ? o.frt : g('frt');
    const gross = lump ? frt : qty * frt;
    const cpct = (g('adc') + g('brk')) / 100;
    const comm = gross * cpct, inc = g('inc');
    const port = g('pcL') + g('pcD'), misc = g('misc');
    const costs = bunk + port + toll + ets + misc;
    const res = gross - comm + inc - costs;
    const tce = res / days;
    const hire = g('hire'), opex = g('opex');
    const k1 = lump ? 1 : qty * (1 - cpct); // USD of net freight per unit of the rate
    const be = (costs - inc) / ((1 - cpct) * (lump ? 1 : qty));
    const need = hire > 0 ? (costs - inc + hire * days) / ((1 - cpct) * (lump ? 1 : qty)) : NaN;
    const fuelT = fuel.vls + fuel.hfo + fuel.mgo;
    return { date, open, lp, dp, pass, lB, lL, dB, dL, eB, eL, canals, cd, cdAuto, cdB, cdL, toll, tollAuto, seaB, seaL, portL, portD, workL, workD, turn, wt, days,
      fuel, fuelT, pr, bunk, co2, etsCo2, ets, phase, etsApplies, gross, comm, inc, port, misc, costs, res, tce, hire, opex, be, need, k1, lump, qty, frt, cpct, VL, VB, main, scr };
  }

  // ---------- drawing helpers ----------
  const COLS = { bal: '#9aa5b1', can: '#f47230', wait: '#e8a33d', load: '#257de0', lad: '#0e9aa7', dis: '#6a4ce2' };
  function waterfall(m) {
    const rows = [[T.gross, m.gross, 'rev'], [T.comm, -m.comm], [T.bunk, -m.bunk], [T.port, -m.port]];
    if (m.toll) rows.push([T.canal, -m.toll]);
    if (m.ets) rows.push([T.ets, -m.ets]);
    if (m.misc) rows.push([T.misc, -m.misc]);
    if (m.inc) rows.push([T.inc, m.inc, 'inc']);
    const top = Math.max(m.gross + Math.max(0, m.inc), 1);
    let run = 0, h = '<div class="tce-wf">';
    rows.forEach(([l, v, kind], i) => {
      const a = i === 0 ? 0 : v < 0 ? run + v : run, w = Math.abs(v);
      run = i === 0 ? v : run + v;
      const left = Math.max(0, a) / top * 100, wid = Math.max(0.4, Math.min(w, top) / top * 100);
      h += `<div class="tce-wr"><span class="tce-wl">${esc(l)}</span><span class="tce-wt"><i class="${kind === 'rev' ? 'rev' : kind === 'inc' ? 'inc' : 'cost'}" style="left:${left}%;width:${wid}%"></i></span><span class="tce-wv">${i === 0 ? usd(v) : sgn(v)}</span></div>`;
    });
    const neg = m.res < 0;
    h += `<div class="tce-wr tot"><span class="tce-wl">${T.result}</span><span class="tce-wt"><i class="${neg ? 'neg' : 'res'}" style="left:${neg ? Math.max(0, m.res + 0) / top * 100 : 0}%;width:${Math.max(0.6, Math.min(Math.abs(m.res), top) / top * 100)}%"></i></span><span class="tce-wv">${usd(m.res)}</span></div></div>`;
    h += `<p class="tce-div">${T.divide(usd(m.res), f1(m.days), usd(m.tce))}</p>`;
    return h;
  }
  const dayFmt = (d) => (d < 1 ? f1(d * 24) + ' ' + T.hU : f1(d) + ' ' + T.dU);
  function timeline(m) {
    const segs = [];
    if (m.seaB > 0.01) segs.push(['bal', m.seaB]);
    if (m.cdB > 0.01) segs.push(['can', m.cdB]);
    if (m.wt > 0.01) segs.push(['wait', m.wt]);
    segs.push(['load', m.portL]);
    segs.push(['lad', m.seaL]);
    if (m.cdL > 0.01) segs.push(['can', m.cdL]);
    segs.push(['dis', m.portD]);
    let h = '<div class="tce-tl" role="img" aria-label="' + esc(T.tlT) + '">' + segs.map(([k, d]) => {
      const p = d / m.days * 100;
      return `<span class="seg-${k}" style="width:${p}%;background:${COLS[k]}" title="${esc(T.segs[k])}: ${dayFmt(d)}">${p > 9 ? `<b>${f1(d)}</b>` : ''}</span>`;
    }).join('') + '</div>';
    const seen = {};
    h += '<div class="ntc-legend tce-leg">' + segs.filter(([k]) => !seen[k] && (seen[k] = 1)).map(([k]) => `<span><i style="background:${COLS[k]}"></i>${T.segs[k]} ${dayFmt(segs.filter((s) => s[0] === k).reduce((a, s) => a + s[1], 0))}</span>`).join('') + '</div>';
    if ($('start').value) {
      const t0 = new Date($('start').value + 'T08:00');
      const at = (d) => new Date(t0.getTime() + d * 864e5).toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' });
      const aL = m.seaB + m.cdB, sL = aL + m.wt + m.portL, aD = sL + m.seaL + m.cdL;
      const ms = (m.open ? [[T.ms.dep, 0]] : []).concat([[T.ms.alp, aL], [T.ms.sail, sL], [T.ms.adp, aD], [T.ms.end, m.days]]);
      h += '<ol class="tce-ms">' + ms.map(([l, d]) => `<li><b>${at(d)}</b> ${esc(l)}</li>`).join('') + '</ol>';
    } else h += `<p class="hint">${T.noDate}</p>`;
    return h;
  }
  function mapSVG(m) {
    if (!window.computeView || !m.lL || !m.lL.pts.length) return '';
    const all = (m.lB ? m.lB.pts : []).concat(m.lL.pts);
    const v = computeView({ samples: all.map((p) => ({ p })) }), sc = v.sc, px = (sc * 100) / Math.max(280, ($('out') && $('out').clientWidth) || 600);
    let g = '';
    if (window.WORLD_LAND) g += WORLD_LAND.svg(v.lon0, v.vb.split(' ').map(Number), '#e6e1d3', '#c9c1ad');
    else LAND.forEach((poly) => { g += `<path d="${polyPath(poly, v.lon0, true)}" fill="#e6e1d3"/>`; });
    if (m.lB && m.lB.pts.length) g += `<path d="${polyPath(m.lB.pts, v.lon0)}" fill="none" stroke="#5b6b7f" stroke-width="${sc * 0.45}" stroke-dasharray="${sc * 1.4} ${sc * 1}" stroke-linecap="round"/>`;
    g += `<path d="${polyPath(m.lL.pts, v.lon0)}" fill="none" stroke="#0e9aa7" stroke-width="${sc * 0.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const fs = Math.max(sc * 2.6, 12.5 * px), rr = Math.max(sc * 0.9, 5 * px), vb = v.vb.split(' ').map(Number);
    const pts = [[m.open, false], [m.lp, true], [m.dp, true]].filter(([k], i) => k && PORTS[k] && !(i === 2 && k === m.open) && !(i === 0 && k === m.lp));
    pts.forEach(([k, main]) => {
      const [x, y] = project(PORTS[k].c, v.lon0), right = x > vb[0] + vb[2] * 0.7;
      g += `<circle cx="${x}" cy="${y}" r="${main ? rr : rr * 0.7}" fill="${main ? '#0b2545' : '#fff'}" stroke="#0b2545" stroke-width="${sc * 0.25}"/><text x="${right ? x - rr * 1.3 : x + rr * 1.3}" y="${y - rr}" text-anchor="${right ? 'end' : 'start'}" font-size="${fs}" font-weight="700" fill="#0b2545" style="paint-order:stroke;stroke:#f3f7fb;stroke-width:${fs * 0.25}px">${esc(pname(k))}</text>`;
    });
    return `<svg viewBox="${v.vb}" class="tce-map" role="img" aria-label="${esc(T.mapT)}">${g}</svg><div class="ntc-legend"><span><i style="height:3px;width:16px;vertical-align:3px;border-radius:0;background:repeating-linear-gradient(90deg,#5b6b7f 0 5px,transparent 5px 8px)"></i>${T.mapLeg.bal} ${f0(m.dB)} nm</span><span><i style="background:#0e9aa7"></i>${T.mapLeg.lad} ${f0(m.dL)} nm</span></div>`;
  }
  const nice = (x) => { const p = Math.pow(10, Math.floor(Math.log10(x))); return [1, 2, 2.5, 5, 10].map((k) => k * p).find((s) => s >= x) || 10 * p; };
  function heat(m) {
    const fstep = m.lump ? nice(m.gross * 0.06) : Math.max(0.25, nice(m.frt * 0.06)), bstep = 50;
    const fr = [-2, -1, 0, 1, 2].map((i) => m.frt + i * fstep), br = [2, 1, 0, -1, -2].map((i) => i * bstep);
    const bench = m.hire > 0 ? m.hire : 0;
    const grid = br.map((db) => fr.map((fv) => model({ frt: fv, dBunker: db }).tce));
    const span = Math.max(1000, ...grid.flat().map((v) => Math.abs(v - bench)));
    const BL = ['#dbe9fb', '#a9cbf4', '#6ea8ea'], RD = ['#fde0dc', '#f6b0a6', '#ec7a6b'];
    const col = (v) => { const d = v - bench, r = Math.abs(d) / span; if (Math.abs(d) < Math.max(250, Math.abs(bench) * 0.02)) return '#efefef'; const i = r < 0.34 ? 0 : r < 0.67 ? 1 : 2; return (d > 0 ? BL : RD)[i]; };
    const bp = m.pr[m.main];
    const flab = (v) => (m.lump ? '$' + f0(v / 1000) + 'k' : '$' + (fstep < 1 ? f2(v) : f1(v)).replace(/\.0+$/, ''));
    let h = `<div class="tablewrap"><table class="tce-heat"><thead><tr><th>${T.bp} \\ ${T.frt}</th>${fr.map((v, j) => `<th class="num${j === 2 ? ' cur' : ''}">${flab(v)}</th>`).join('')}</tr></thead><tbody>`;
    grid.forEach((row, i) => {
      h += `<tr><th class="num${i === 2 ? ' cur' : ''}">$${f0(bp + br[i])}</th>` + row.map((v, j) => `<td class="num${i === 2 && j === 2 ? ' me' : ''}" style="background:${col(v)}" title="${T.frt} ${flab(fr[j])} · ${T.bp} $${f0(bp + br[i])}: ${usd(v)}${PD}">${f0(v / 100) === '-0' ? '0' : (v / 1000).toLocaleString(loc, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}k</td>`).join('') + '</tr>';
    });
    h += '</tbody></table></div>';
    return h;
  }

  // ---------- results ----------
  let srcKind = '', last = null;
  const out = $('out');
  function calc() {
    const o = [];
    ['open', 'lp', 'dp'].forEach((id) => { const t = $(id + '_t'); if (t.value.trim() && !$(id).value) o.push(T.bad(t.value)); });
    $('tceMiniV').textContent = '–';
    if (o.length) { out.innerHTML = `<p class="msg">${esc(o[0])}</p>`; return; }
    const m = model();
    if (!(m.dL > 0)) { out.innerHTML = `<p class="msg">${(m.lp && m.dp && m.lp !== m.dp) ? T.noRoute : T.need2}</p>`; save(); return; }
    if (!(m.qty > 0 && (m.frt > 0) && m.VL > 0)) { out.innerHTML = `<p class="msg">${T.noQty}</p>`; save(); return; }
    last = m;
    autoHints(m);
    $('tceMiniV').textContent = usd(m.tce) + (ko ? '/일' : '/day');
    const H = m.hire > 0, diff = m.tce - m.hire;
    const cls = m.res < 0 ? 'neg' : !H ? '' : diff >= 0 ? 'up' : 'down';
    let h = '';
    if (srcKind) h += `<p class="hint tce-src">↘ ${srcKind === 'sea' ? T.fromSea : srcKind === 'carbon' ? T.fromCarbon : T.fromDs}</p>`;
    h += `<div class="tce-hero ${cls}"><div><span>${T.tce}</span><b>${usd(m.tce)}</b><small>${T.perDay}</small></div><p>${m.res < 0 ? T.heroNeg : H ? (diff >= 0 ? T.heroAbove : T.heroBelow) + '<br><small>' + T.vsHire(sgn(diff), usd(m.hire)) + '</small>' : '<small>' + T.noHire + '</small>'}</p></div>`;
    const unit = m.lump ? '' : '/t';
    h += '<div class="grid kpis tce-kpis">' + NT.stat(f1(m.days), T.days) + NT.stat(usd(m.res), T.net) + NT.stat(m.lump ? usd(m.be) : '$' + f2(m.be) + unit, T.be + (m.lump ? ` (${T.lump})` : '')) +
      (H ? NT.stat(m.lump ? usd(m.need) : '$' + f2(m.need) + unit, T.need(usd(m.hire)), true) : '') + '</div>';
    // intake check
    const it = intake(m); if (it) h += it;
    h += `<h3>${T.wfT}</h3>` + waterfall(m);
    h += `<h3>${T.tlT}</h3>` + timeline(m);
    const notes = [];
    [m.lB, m.lL].forEach((l) => { if (l && l.rerouted) notes.push(T.reroute(T.canalN[l.rerouted])); });
    if (m.toll && !has('toll')) notes.push(T.tollWarn);
    if ($('ets').checked) notes.push(m.etsApplies ? T.etsOn(Math.round(m.phase * 100)) : T.etsNA);
    const map = mapSVG(m);
    if (map) h += `<h3>${T.mapT}</h3>${map}`;
    if (notes.length) h += '<ul class="tce-notes">' + notes.map((n) => `<li>${esc(n)}</li>`).join('') + '</ul>';
    // sensitivity
    const fuelName = { vls: T.vls, hfo: T.hfo, mgo: T.mgo }[m.main];
    h += `<h3>${T.sensT}</h3><p class="hint">${T.sensSub(fuelName).replace('{H}', H ? T.sensBench(usd(m.hire)) : T.sensZero)}</p>` + heat(m);
    const per1 = (m.lump ? 10000 * (1 - m.cpct) : m.qty * (1 - m.cpct)) / m.days, per50 = 50 * m.fuelT / m.days;
    h += `<p class="hint">${(m.lump ? T.rulL : T.rule)(usd(per1), usd(per50))}</p>`;
    h += `<h3>${T.spdT}</h3><div id="tceSpd"></div><p class="hint" id="tceSpdHint"></p>`;
    h += `<h3>${T.estT}</h3>` + table(m).html;
    h += flow(m);
    h += printHead(m);
    out.innerHTML = h;
    speedChart(m);
    save();
  }
  function autoHints(m) {
    const set = (id, txt) => { const e = $(id); if (e) e.placeholder = txt; };
    set('dB', m.lB ? T.autoD(f0(m.lB.nm)) : '0');
    set('dL', m.lL ? T.autoD(f0(m.lL.nm)) : '');
    set('eB', m.lB ? T.autoE(f0(m.lB.eca)) : '0');
    set('eL', m.lL ? T.autoE(f0(m.lL.eca)) : '0');
    set('cd', m.canals.length ? T.autoC(f1(m.cdAuto)) : T.noCanal);
    set('toll', m.canals.length ? T.autoToll(usd(m.tollAuto)) : T.noCanal);
  }
  function intake(m) {
    const dwt = num('dwt'); if (!(dwt > 0)) return '';
    const robAuto = Math.round((m.seaL * num('cL') + m.portD * num('pi')) * 1.2 / 10) * 10;
    $('rob').placeholder = String(robAuto);
    $('robHint').textContent = T.robHint(f0(robAuto));
    const rob = has('rob') ? num('rob') : robAuto;
    const w = dwt - rob - num('fw') - num('cnst'), sf = num('sf'), gr = num('grain');
    const v = sf > 0 && gr > 0 ? gr / sf : Infinity, i = Math.max(0, Math.min(w, v));
    const ok = m.qty <= i + 0.5;
    return `<div class="tce-int ${ok ? 'ok' : 'bad'}"><b>${T.intakeT}</b> ${ok ? T.intOk(f0(m.qty), f0(i)) : T.intBad(f0(m.qty), f0(i), f0(m.qty - i))}<br><small>${T.intW} ${f0(w)} t${isFinite(v) ? ` · ${T.intV} ${f0(v)} t` : ''}</small></div>`;
  }
  function table(m) {
    const t = T.tbl, R = [];
    R.push([t.gross, m.gross, m.lump ? T.lump : `${f0(m.qty)} t × $${f2(m.frt)}`]);
    R.push([t.comm, -m.comm, `${f2(m.cpct * 100)}%`]);
    R.push([t.netf, m.gross - m.comm, '', 'sub']);
    if (m.inc) R.push([t.inc, m.inc, '']);
    [['vls', T.vls], ['hfo', T.hfo], ['mgo', T.mgo]].forEach(([k, n]) => { if (m.fuel[k] > 0.05) R.push([t.fuel(n, f1(m.fuel[k]), f0(m.pr[k])), -m.fuel[k] * m.pr[k], '']); });
    R.push([t.pcL, -num('pcL'), m.lp ? pname(m.lp) : '']);
    R.push([t.pcD, -num('pcD'), m.dp ? pname(m.dp) : '']);
    if (m.toll) R.push([t.toll, -m.toll, m.canals.map((c) => T.canalN[c[0]]).join(' + ') + (has('toll') ? '' : ' ≈')]);
    if (m.ets) R.push([t.ets(f0(m.etsCo2), Math.round(m.phase * 100) + '% × €' + f0(num('eua'))), -m.ets, '']);
    if (m.misc) R.push([t.misc, -m.misc, '']);
    R.push([t.costs, -m.costs, '', 'sub']);
    R.push([t.res, m.res, '', 'tot']);
    R.push([T.days, null, T.dayRow(f1(m.seaB + m.seaL), f1(m.cd), f1(m.portL + m.portD), f1(m.wt)), 'sub', f1(m.days)]);
    R.push([t.tce, m.tce, '', 'tot']);
    if (m.opex > 0) R.push([t.opex, m.tce - m.opex, `${usd(m.tce)} − ${usd(m.opex)}${PD}`]);
    if (m.hire > 0) R.push([t.hirePL, m.res - m.hire * m.days, `${usd(m.hire)}${PD} × ${f1(m.days)}`]);
    const html = `<div class="tablewrap"><table class="tce-est"><thead><tr><th>${T.item}</th><th class="num">${T.amt}</th><th>${T.note}</th></tr></thead><tbody>` +
      R.map((r) => `<tr${r[3] ? ` class="${r[3]}"` : ''}><td>${esc(r[0])}</td><td class="num">${r[1] === null ? r[4] : usd(r[1])}</td><td class="hint">${esc(r[2])}</td></tr>`).join('') + '</tbody></table></div>' +
      `<div class="actions tce-acts"><button type="button" class="ghost" id="tceCopy">${ko ? '엑셀용 복사' : 'Copy for Excel'}</button><button type="button" class="ghost" id="tcePrint">${ko ? '인쇄 / PDF' : 'Print / PDF'}</button></div>`;
    const tsv = [[T.item, T.amt, T.note]].concat(R.map((r) => [r[0], r[1] === null ? r[4] : Math.round(r[1]), r[2]])).map((r) => r.join('\t')).join('\n');
    return { html, tsv };
  }
  function printHead(m) {
    const ports = [m.open, m.lp, m.dp].filter(Boolean).map(pname).join(' → ');
    const cl = $('cls'); const ship = cl.options[cl.selectedIndex].text;
    return `<div class="tce-ph"><h2>${T.printH}</h2><p><b>${T.vy}:</b> ${esc(ports)} · ${f0(m.dB + m.dL)} nm</p><p><b>${T.cg}:</b> ${f0(m.qty)} t · ${m.lump ? T.lump + ' ' + usd(m.frt) : '$' + f2(m.frt) + '/t'} · ${f2(m.cpct * 100)}%</p><p><b>${T.sh}:</b> ${esc(ship)} · ${f1(m.VL)}/${f1(m.VB)} kn · ${f1(num('cL'))}/${f1(num('cB'))} t/d</p><p class="hint">${T.printed(new Date().toLocaleDateString(loc))}</p></div>`;
  }

  // ---------- connected tools ----------
  const localISO = (d) => { const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
  function flow(m) {
    const s = CLS[$('cls').value], t0 = new Date(($('start').value || new Date().toISOString().slice(0, 10)) + 'T08:00');
    const at = (d) => new Date(t0.getTime() + d * 864e5);
    const aL = m.seaB + m.cdB, aD = aL + m.wt + m.portL + m.seaL + m.cdL;
    const lay = (rate, terms, arrive, work) => new URLSearchParams({ qty: Math.round(m.qty), rate: Math.round(rate), allowh: '', terms, norrule: 'turn', turn: num('turn'), nor: localISO(at(arrive)), done: localISO(at(arrive + work)), hol: '', r: '[]' });
    const n = Math.max(1, Math.floor(355 / m.days));
    const cii = new URLSearchParams(s ? { type: s.t, cap: s.dwt } : {});
    cii.set('year', Math.min(2030, Math.max(2023, +m.date.slice(0, 4))));
    cii.set('dist', Math.round((m.dB + m.dL) * n));
    cii.set('f_lfo', Math.round(m.fuel.vls * n)); cii.set('f_hfo', Math.round(m.fuel.hfo * n)); cii.set('f_mgo', Math.round(m.fuel.mgo * n));
    ['lng', 'lpg', 'meoh'].forEach((k) => cii.set('f_' + k, '')); cii.set('src', 'tce'); cii.set('voy', n);
    const eca = new URLSearchParams({ from: portRef(m.lp), to: portRef(m.dp), pass: m.pass, speed: f1(m.VL).replace(/,/g, ''), date: m.date, pv: m.pr.vls, pm: m.pr.mgo, ph: m.pr.hfo });
    if (ECA_PRESET[$('cls').value]) eca.set('preset', ECA_PRESET[$('cls').value]);
    const sea = new URLSearchParams({ from: portRef(m.open || m.lp), to: portRef(m.dp), speed: m.VL, pass: m.pass, margin: num('mar') });
    if (m.open && m.open !== m.lp) sea.set('via', portRef(m.lp));
    const termName = (id) => { const e = $(id); return e.options[e.selectedIndex].text.split(':')[0]; };
    const C = T.cf, cards = [];
    const chip = (a) => a.map((x) => `<span>${esc(x)}</span>`).join('');
    if (m.lp && m.dp) {
      cards.push(['laytime-calculator/', lay(num('lr'), $('lterms').value, aL, m.wt + m.portL), C.lay[0], C.lay[1], [`${f0(m.qty)} t`, `${f0(num('lr'))} t/d`, termName('lterms'), `NOR ${at(aL).toLocaleDateString(loc, { day: 'numeric', month: 'short' })}`], 'clock']);
      cards.push(['laytime-calculator/', lay(num('dr'), $('dterms').value, aD, m.portD), C.layD[0], C.layD[1], [`${f0(m.qty)} t`, `${f0(num('dr'))} t/d`, termName('dterms')], 'clock']);
    }
    cards.push(['cii-calculator/', cii, C.cii[0], C.cii[1](n), [s ? `${s.t} ${f0(s.dwt)} dwt` : '', `${f0((m.dB + m.dL) * n)} nm/yr`, `${f0(m.fuelT * n)} t/yr`].filter(Boolean), 'leaf']);
    if (m.lp && m.dp) {
      cards.push(['eca-route-planner/', eca, C.eca[0], C.eca[1], [`${pname(m.lp)} → ${pname(m.dp)}`, `${f1(m.VL)} kn`], 'route']);
      cards.push(['sea-distance/', sea, C.sea[0], C.sea[1], [[m.open, m.lp, m.dp].filter(Boolean).filter((k, i, a) => a.indexOf(k) === i).map(pname).join(' → ')], 'distance']);
    }
    if (s) {
      const cn = $('cls').options[$('cls').selectedIndex].text.split(' (')[0], lbp = Math.round(s.loa * 0.97);
      const ukc = new URLSearchParams({ tf: s.d, ta: s.d, lpp: lbp, b: s.b, cb: s.t === 'tanker' ? 0.82 : 0.84, depth: '', src: 'tce-calculator' });
      cards.push(['ukc-squat-calculator/', ukc, C.ukc[0], C.ukc[1](cn), [`T ${s.d} m`, `LBP ${lbp} m`, `B ${s.b} m`], 'anchor']);
    }
    return `<section class="tce-flow"><h3>${T.cfT}</h3><p class="hint">${T.cfSub}</p><div class="tce-cards">` + cards.map(([path, q, title, sub, chips]) =>
      `<a class="tce-card" href="${P}${path}#${q}"><b>${esc(title)} <i aria-hidden="true">→</i></b><span class="hint">${esc(sub)}</span><span class="tce-chips">${chip(chips)}</span></a>`).join('') + '</div></section>';
  }

  // ---------- speed chart ----------
  function speedChart(m) {
    if (!window.NTChart || !$('tceSpd')) return;
    const vL = num('vL'), pts = [];
    let best = null;
    for (let k = 0.72; k <= 1.2001; k += 0.02) {
      const r = model({ k }), x = vL * k;
      pts.push([x, r.tce]);
      if (!best || r.tce > best[1]) best = [x, r.tce];
    }
    const dots = [{ x: vL, y: m.tce, label: `${T.spdNow} ${f1(vL)} kn`, pos: 'below' }];
    if (Math.abs(best[0] - vL) > 0.3) dots.push({ x: best[0], y: best[1], label: `${T.spdBest} ${f1(best[0])} kn`, color: NTChart.C[2] });
    NTChart.line($('tceSpd'), {
      series: [{ name: 'TCE', points: pts, color: NTChart.C[0] }], xLabel: T.spdX, yLabel: T.spdY, yMin: Math.min(0, ...pts.map((p) => p[1])),
      xFmt: (x) => String(+x.toFixed(1)), yFmt: (y) => (Math.abs(y) >= 1000 ? (y / 1000).toLocaleString(loc, { maximumFractionDigits: 1 }) + 'k' : f0(y)),
      bands: m.hire > 0 ? [{ y0: m.hire - Math.max(150, m.hire * 0.006), y1: m.hire + Math.max(150, m.hire * 0.006), color: '#0b2545', label: `${ko ? '용선료' : 'hire'} ${usd(m.hire)}` }] : [],
      dots,
      onPick: (x) => { const k = Math.round(x * 10) / 10 / vL; const vB = num('vB'); $('vL').value = Math.round(x * 10) / 10; $('vB').value = Math.round(vB * k * 10) / 10; ['cL', 'cB'].forEach((id) => { $(id).value = Math.round(num(id) * k ** 3 * 10) / 10; }); calc(); },
    });
    $('tceSpdHint').innerHTML = T.spdHint(usd(best[1]), f1(best[0]));
  }

  // ---------- state, events ----------
  const st = NT.state($('form'));
  function save() { st.save(srcKind ? { src: srcKind } : undefined); }
  $('ets').checked = true;
  $('pnote').textContent = $('pnote').dataset.t.replace('{asof}', DATA.asOf);
  $('eua').value = DATA.ets.euaEur; $('fx').value = DATA.ets.eurUsd;
  const hp = new URLSearchParams(location.hash.slice(1));
  if (hp.toString().length > 3) {
    applyPreset('supra');
    document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('on'));
    if (hp.get('src') === 'sea') { ['open', 'lp', 'dp'].forEach((k) => pk[k].set('')); }
    st.load();
    srcKind = ['sea', 'draft-survey', 'carbon'].includes(hp.get('src')) ? hp.get('src') : '';
    ['open', 'lp', 'dp'].forEach((k) => { const v = $(k).value; if (!v) return pk[k].set(''); const c = v.match(/^C(m?[\dd]+)_(m?[\dd]+)$/); const r = PORTS[v] ? v : c ? custom(+c[1].replace('m', '-').replace('d', '.'), +c[2].replace('m', '-').replace('d', '.')) : resolve(v); pk[k].set(r || ''); if (!r) $(k + '_t').value = v; });
  } else applyPreset('supra');
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { applyPreset(b.dataset.preset); calc(); }));
  $('basis').addEventListener('change', () => { $('frtLab').textContent = $('basis').value === 'lump' ? (ko ? '총액 운임 (USD)' : 'Lump sum freight (USD)') : (ko ? '운임 (USD/t)' : 'Freight (USD per t)'); });
  $('basis').dispatchEvent(new Event('change'));
  const form = $('form');
  let tm;
  form.addEventListener('input', (e) => { if (e.target.id && e.target.id.endsWith('_t')) return; if (['open', 'lp', 'dp'].includes(e.target.id) && srcKind === 'sea') srcKind = ''; clearTimeout(tm); tm = setTimeout(calc, 300); });
  form.addEventListener('change', (e) => { if (e.target.id && e.target.id.endsWith('_t')) return; calc(); });
  form.addEventListener('picked', () => { if (srcKind === 'sea') srcKind = ''; calc(); });
  out.addEventListener('click', (e) => {
    if (e.target.id === 'tcePrint') window.print();
    if (e.target.id === 'tceCopy' && last) {
      const txt = table(last).tsv, b = e.target, lab = b.textContent;
      const done = () => { b.textContent = T.copied; setTimeout(() => (b.textContent = lab), 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
    }
  });
  $('swap').addEventListener('click', () => { const a = $('lp').value, b = $('dp').value; pk.lp.set(b); pk.dp.set(a); calc(); });
  NT.share($('share'));
  $('calc').addEventListener('click', calc);
  calc();
})();
