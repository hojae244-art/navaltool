/* NavalTool ECA Route Planner UI. Requires navaltool-data.js and eca-route-data.js. */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  const DATA = NAVALTOOL_DATA, ECA = DATA.eca, EU = new Set(DATA.euPorts);
  const COL = { seca: '#e8a33d', neca: '#b45fa8', both: '#d9484a', none: '#4aa3c7', future: '#9aa5b1' };

  const T = {
    en: {
      kind: { seca: 'SOx ECA: MGO', neca: 'NOx Tier III only', both: 'SOx + NOx ECA', none: 'Outside ECA: VLSFO', future: 'ECA not yet in force' },
      total: 'Total distance', ecaNm: 'In SOx ECA', share: 'ECA share', days: 'Sea days',
      mgo: 'MGO', vlsfo: 'VLSFO', cost: 'Fuel cost', co2: 'CO2', perVoy: 'per voyage', ets: 'EU ETS cost', voyCost: 'Voyage cost',
      area: 'Area', nm: 'Distance (nm)', status: 'Status on voyage date', inForce: '0.10% S in force', from: 'from', noSox: 'NOx only',
      tier3: 'Tier III applies', tier3no: 'Tier III not required for this ship',
      route: 'Route via', noRoute: 'No route found between these ports with the selected passage. Try "Auto".',
      badPort: 'Port not recognised. Pick one from the list, or type coordinates like "35.1, 129.0".',
      same: 'Choose two different ports.', canal: 'Canal fit', fits: 'Fits', no: 'Too large',
      optA: 'A: VLSFO + MGO in ECA', optB: 'B: Scrubber + HSFO', annual: 'Annual fuel cost', urea: 'Urea (SCR in NOx ECA)',
      saving: 'Annual fuel saving of B vs A', npv: 'NPV of scrubber', payback: 'Simple payback', years: 'years', never: 'never',
      copied: 'Link copied', none: 'none', crossed: 'ECAs crossed',
      cmpTitle: 'Route options compared', passage: 'Passage', hire: 'Hire', toll: 'Canal toll', totalCost: 'Total', cheapest: 'cheapest',
      pass: { auto: 'Auto', suez: 'Suez', panama: 'Panama', cape: 'Cape of Good Hope' },
      etsNote: (pct, n) => `EU ETS: ${pct}% of the ${n} year's emissions are surrendered; 100% of CO2 on voyages between EU/EEA ports, 50% on voyages to or from a non-EU port. At-berth emissions are not included.`,
      compliance: (n) => `Compliance options (${n} voyages/year)`, yr: 'yr', asOf: 'Regulations and reference prices as of',
      custom: 'Custom position',
      splitT: 'Distance inside and outside ECAs', outEca: 'Outside ECA', soxEca: 'SOx ECA (MGO)', noxOnly: 'NOx ECA only',
      costT: 'Voyage cost breakdown', costCmpT: 'Voyage cost by route', speedT: 'Voyage cost vs speed', speedX: 'Speed (kn)', costY: 'Voyage cost (USD)',
      heroSub: 'fuel + EU ETS + canal + hire', ciiLink: (n) => `Yearly CII rating for this trade (${n} voyages a year)`, tollEstShort: 'canal toll estimated', noFitShort: "doesn't fit",
      noFitPan: "Doesn't fit the Panama Canal (too large for the Neopanamax locks)", noFitSuez: "Doesn't fit the Suez Canal (too large or too deep)",
      noFitHint: 'Its cost is shown for reference only; compare the other routes below.', neoOnly: 'Panama: new Neopanamax locks only',
      tollNone: 'not entered', tollMissingMsg: 'A canal toll on this route is 0, so it is not ranked as cheapest. Leave the toll box empty for an indicative estimate, or enter your own figure.',
      tollEstNote: '* Indicative canal toll estimated from ship size (LOA × B × T). Real tolls depend on canal tonnage, cargo and load state: check the Suez Canal Authority or Panama Canal Authority calculator and enter your figure under Canals & Red Sea.',
      warT: 'War risk', waitShort: 'd', waitNote: '+d = canal transit and waiting days, priced at the daily hire.',
      moreFig: 'More figures', moreFigSub: 'fuel tonnes, CO2, EU ETS',
      ureaNote: (t, c, ty, cy) => `Plus urea for SCR in NOx ECAs (needed with either option): ${t} t per voyage ≈ ${c}; ${ty} t per year ≈ ${cy}.`,
      mapNote: 'Map: Natural Earth.', autoSkip: (c) => `Auto skipped the shorter ${c} route because the ship doesn't fit the canal.`,
      now: 'now', speedHint: 'Estimate: fuel follows the cube law from your reference point, hire scales with sea days. Hover to read, click to set the speed.', canalT: 'Canal toll',
    },
    ko: {
      kind: { seca: 'SOx ECA: MGO', neca: 'NOx Tier III 전용', both: 'SOx + NOx ECA', none: 'ECA 밖: VLSFO', future: '시행 전 ECA' },
      total: '총 거리', ecaNm: 'SOx ECA 거리', share: 'ECA 비중', days: '항해 일수',
      mgo: 'MGO', vlsfo: 'VLSFO', cost: '연료비', co2: 'CO2', perVoy: '항차당', ets: 'EU ETS 비용', voyCost: '항차 비용',
      area: '해역', nm: '거리 (nm)', status: '항해일 기준 상태', inForce: '0.10% S 시행 중', from: '시행 예정', noSox: 'NOx만',
      tier3: 'Tier III 적용', tier3no: '이 선박은 Tier III 비대상',
      route: '경유', noRoute: '선택한 통항로로는 항로를 찾지 못했습니다. "자동"을 선택해 보세요.',
      badPort: '항구를 찾지 못했습니다. 목록에서 고르거나 "35.1, 129.0"처럼 위도, 경도를 입력하세요.',
      same: '서로 다른 항구를 고르세요.', canal: '운하 통과 가능 여부', fits: '통과 가능', no: '초과',
      optA: 'A: VLSFO + ECA 내 MGO', optB: 'B: 스크러버 + HSFO', annual: '연간 연료비', urea: '요소수 (NOx ECA 내 SCR)',
      saving: 'A 대비 B의 연간 연료비 절감', npv: '스크러버 NPV', payback: '단순 회수 기간', years: '년', never: '회수 불가',
      copied: '링크를 복사했습니다', none: '없음', crossed: '통과하는 ECA',
      cmpTitle: '통항로별 비교', passage: '통항로', hire: '용선료', toll: '운하 통행료', totalCost: '합계', cheapest: '최저',
      pass: { auto: '자동', suez: '수에즈', panama: '파나마', cape: '희망봉' },
      etsNote: (pct, n) => `EU ETS: ${n}년 배출량의 ${pct}%를 정산합니다. EU/EEA 항만 간 항해는 CO2의 100%, EU 밖 항만과의 항해는 50%가 대상입니다. 정박 중 배출은 포함하지 않았습니다.`,
      compliance: (n) => `준수 방식 비교 (연간 ${n}항차)`, yr: '연', asOf: '규정·기준 가격 기준일',
      custom: '직접 입력 위치',
      splitT: 'ECA 안팎 거리', outEca: 'ECA 밖', soxEca: 'SOx ECA (MGO)', noxOnly: 'NOx ECA 전용',
      costT: '항차 비용 구성', costCmpT: '통항로별 항차 비용', speedT: '속력별 항차 비용', speedX: '속력 (노트)', costY: '항차 비용 (USD)',
      heroSub: '연료 + EU ETS + 운하 + 용선료', ciiLink: (n) => `이 항로로 1년 운항할 때 CII 등급 보기 (연 ${n}항차)`, tollEstShort: '운하 통행료는 추정값', noFitShort: '통과 불가',
      noFitPan: '파나마 운하를 통과할 수 없어요 (네오파나맥스 갑문보다 커요)', noFitSuez: '수에즈 운하를 통과할 수 없어요 (선박이 너무 크거나 흘수가 깊어요)',
      noFitHint: '비용은 참고용으로만 보여 드려요. 아래 다른 항로와 비교해 보세요.', neoOnly: '파나마: 신 갑문(네오파나맥스)만 가능',
      tollNone: '미입력', tollMissingMsg: '이 항로의 운하 통행료가 0이라 최저 비용으로 표시하지 않아요. 통행료 칸을 비워 두면 참고용 추정값을 쓰고, 직접 입력할 수도 있어요.',
      tollEstNote: '* 운하 통행료는 선박 크기(LOA × B × T)로 낸 참고용 추정값이에요. 실제 통행료는 운하 톤수, 화물, 적재 상태에 따라 달라지니 수에즈 운하청·파나마 운하청 계산기로 확인하고 "운하·홍해"에 입력하세요.',
      warT: '전쟁 위험', waitShort: '일', waitNote: '+일 = 운하 통과·대기 일수이며, 일일 용선료로 계산했어요.',
      moreFig: '세부 수치', moreFigSub: '연료 톤수, CO2, EU ETS',
      ureaNote: (t, c, ty, cy) => `여기에 NOx ECA 내 SCR용 요소수가 더해져요 (두 방식 모두 필요): 항차당 ${t} t ≈ ${c}, 연간 ${ty} t ≈ ${cy}.`,
      mapNote: '지도: Natural Earth.', autoSkip: (c) => `배가 운하를 통과할 수 없어서 더 짧은 ${c} 항로는 자동 선택에서 뺐어요.`,
      now: '현재', speedHint: '추정값이에요. 연료는 기준점에서 3제곱 법칙으로, 용선료는 항해 일수에 비례해 계산해요. 마우스를 올리면 값이 보이고, 클릭하면 그 속력으로 바뀌어요.', canalT: '운하 통행료',
    },
  }[LANG];

  const $ = (id) => document.getElementById(id);
  const num = (id) => { const v = parseFloat($(id).value); return isFinite(v) ? v : 0; };
  const f0 = (x) => Math.round(x).toLocaleString('en-US');
  const f1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const usd = (x) => (x < 0 ? '-$' : '$') + f0(Math.abs(x));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pname = (k) => (PORTS[k] ? (LANG === 'ko' ? PORTS[k].ko : PORTS[k].en) : k);

  // ---------- searchable ports (datalist) + custom coordinates ----------
  const portKeys = Object.keys(PORTS).sort((a, b) => pname(a).localeCompare(pname(b), LANG));
  const label = (k) => `${pname(k)} (${k})`;
  $('portlist').innerHTML = portKeys.map((k) => `<option value="${esc(label(k))}">`).join('');
  const byLabel = {};
  portKeys.forEach((k) => { byLabel[label(k).toLowerCase()] = k; byLabel[k.toLowerCase()] = k; byLabel[PORTS[k].en.toLowerCase()] = k; byLabel[PORTS[k].ko] = k; });
  let customN = 0;
  function attachCustom(lat, lon) {
    const key = `C${lat.toFixed(2)}_${lon.toFixed(2)}`.replace(/-/g, 'm').replace(/\./g, 'd');
    if (!PORTS[key]) {
      PORTS[key] = { en: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, ko: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, c: [lon, lat] };
      NODES[key] = [lon, lat];
      const near = Object.entries(BACKBONE).map(([bk, bc]) => ({ bk, d: dist([lon, lat], bc) })).sort((a, b) => a.d - b.d);
      const ok = near.filter((c) => !crossesLandLong([lon, lat], BACKBONE[c.bk]));
      (ok.length ? ok : near).slice(0, 2).forEach((c) => ALL_EDGES.push([key, c.bk]));
      customN++;
    }
    return key;
  }
  function resolvePort(text) {
    const t = (text || '').trim();
    if (!t) return '';
    if (byLabel[t.toLowerCase()] || byLabel[t]) return byLabel[t.toLowerCase()] || byLabel[t];
    const m = t.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (m) { const lat = +m[1], lon = +m[2]; if (Math.abs(lat) <= 85 && Math.abs(lon) <= 180) return attachCustom(lat, lon); }
    const hit = portKeys.find((k) => pname(k).toLowerCase().startsWith(t.toLowerCase()) || PORTS[k].en.toLowerCase().startsWith(t.toLowerCase()));
    return hit || null;
  }

  // ---------- ship presets ----------
  $('preset').innerHTML = `<option value="">${LANG === 'ko' ? '직접 입력' : 'Custom'}</option>` +
    Object.entries(DATA.ships).map(([k, s]) => `<option value="${k}">${esc(s[LANG])}</option>`).join('');
  $('preset').addEventListener('change', () => {
    const s = DATA.ships[$('preset').value]; if (!s) return;
    $('speed').value = s.v; $('vref').value = s.v; $('cref').value = s.me; $('aux').value = s.aux;
    $('loa').value = s.loa; $('beam').value = s.b; $('draft').value = s.t;
  });

  // ---------- state <-> URL ----------
  // ECA presets -> CII calculator ship type and capacity (indicative sizes from the preset names)
  const CII_SHIP = { feeder: ['container', 22000], neo: ['container', 145000], ulcv: ['container', 230000], supramax: ['bulk', 58000], capesize: ['bulk', 180000], mr: ['tanker', 50000], vlcc: ['tanker', 300000], pctc: ['pctc', 60000] };
  const FIELDS = ['from', 'to', 'via1', 'via2', 'pass', 'date', 'keel', 'preset', 'speed', 'vref', 'cref', 'aux', 'kmgo', 'voy', 'hire',
    'pv', 'pm', 'ph', 'eua', 'eurusd', 'tsuez', 'tpan', 'khs', 'capex', 'sopex', 'disc', 'yrs', 'ureapct', 'pu', 'loa', 'beam', 'draft', 'hullv', 'wrisk', 'wsuez', 'wpan'];
  const P = DATA.prices;
  $('pv').value = P.vlsfo; $('pm').value = P.mgo; $('ph').value = P.hsfo; $('pu').value = P.urea;
  $('eua').value = DATA.ets.euaEur; $('eurusd').value = DATA.ets.eurUsd;
  $('from').value = label('PUS'); $('to').value = label('RTM');
  $('date').value = new Date().toISOString().slice(0, 10);
  (function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    FIELDS.forEach((k) => {
      if (!q.has(k) || !$(k)) return;
      const v = q.get(k);
      $(k).value = ['from', 'to', 'via1', 'via2'].includes(k) && PORTS[v] ? label(v) : v;
    });
  })();
  function writeHash() {
    const q = new URLSearchParams();
    FIELDS.forEach((k) => {
      let v = $(k).value;
      if (['from', 'to', 'via1', 'via2'].includes(k)) { const r = resolvePort(v); if (r && PORTS[r] && !r.startsWith('C')) v = r; }
      if (v !== '') q.set(k, v);
    });
    history.replaceState(null, '', '#' + q.toString());
  }

  // ---------- analysis ----------
  function areaState(a, date, keel) {
    return { sox: !!a.sox && date >= a.sox, nox: !!a.noxEff && date >= a.noxEff && keel >= a.noxKeel };
  }
  function analyzeLeg(from, to, pass, date, keel) {
    const r = findRoute(from, to, pass);
    if (!r) return null;
    const out = { from, to, path: r.path, total: 0, sox: 0, nox: 0, byArea: {}, samples: [] };
    const segs = [];
    for (let i = 0; i < r.path.length - 1; i++) { const ep = edgePts(r.path[i], r.path[i + 1]); for (let q = 0; q < ep.length - 1; q++) segs.push([ep[q], ep[q + 1]]); }
    for (const [a, b] of segs) {
      const d = dist(a, b), steps = Math.max(1, Math.round(d / 5)), seg = d / steps;
      for (let s = 0; s < steps; s++) {
        const p = gcPoint(a, b, (s + 0.5) / steps);
        let sox = false, nox = false, hit = null;
        for (const [k, ar] of Object.entries(ECA)) {
          if (!inPoly(p, ar.pts)) continue;
          if (!hit) hit = k;
          const st = areaState(ar, date, keel);
          sox = sox || st.sox; nox = nox || st.nox;
        }
        out.total += seg;
        if (sox) out.sox += seg;
        if (nox) out.nox += seg;
        if (hit) out.byArea[hit] = (out.byArea[hit] || 0) + seg;
        out.samples.push({ p, kind: sox && nox ? 'both' : sox ? 'seca' : nox ? 'neca' : hit ? 'future' : 'none', nm: out.total });
      }
    }
    return out;
  }
  function analyzeVoyage(stops, pass, date, keel) {
    const res = { path: [], total: 0, sox: 0, nox: 0, byArea: {}, samples: [], legs: [] };
    for (let i = 0; i < stops.length - 1; i++) {
      const leg = analyzeLeg(stops[i], stops[i + 1], pass, date, keel);
      if (!leg) return null;
      if (i > 0) res.path.pop();
      res.path.push(...leg.path);
      leg.samples.forEach((s) => res.samples.push({ ...s, nm: s.nm + res.total }));
      res.legs.push({ from: leg.from, to: leg.to, total: leg.total, sox: leg.sox, nox: leg.nox });
      res.total += leg.total; res.sox += leg.sox; res.nox += leg.nox;
      for (const [k, v] of Object.entries(leg.byArea)) res.byArea[k] = (res.byArea[k] || 0) + v;
    }
    res.usesSuez = res.path.includes('SUEZ');
    res.usesPanama = res.path.includes('PAN_A') && res.path.includes('PAN_P');
    return res;
  }
  // ---------- canal fit and indicative tolls ----------
  const CANALS = { panamax: [294.13, 32.31, 12.04], neo: [366, 51.25, 15.24], suez: [400, 77.5, 20.1] };
  function canalFit() {
    const s = [num('loa'), num('beam'), num('draft')], o = {};
    for (const [k, lim] of Object.entries(CANALS)) o[k] = s.every((v, i) => !(v > lim[i]));
    return o;
  }
  // Indicative only: scaled from ship size (LOA x B x T). Real tolls depend on SCNT/PC-UMS tonnage, cargo and load state.
  function estToll(canal) {
    const v = num('loa') * num('beam') * num('draft');
    if (!(v > 0)) return 0;
    const t = canal === 'suez' ? 110000 * Math.pow(v / 45000, 0.8) : 140000 * Math.pow(v / 45000, 0.9);
    return Math.round(t / 5000) * 5000;
  }
  function tollOf(canal) {
    const raw = $(canal === 'suez' ? 'tsuez' : 'tpan').value.trim();
    return raw === '' ? { v: estToll(canal), est: true } : { v: Math.max(0, parseFloat(raw) || 0), est: false };
  }
  // Fuel, CO2 and EU ETS for a voyage result
  function economics(res, date, Vset) {
    const V = Vset || num('speed') || 1, rate = num('cref') * Math.pow(V / (num('vref') || V), 3) + num('aux');
    const kM = num('kmgo') || 1, kH = num('khs') || 1;
    const year = +date.slice(0, 4), phase = DATA.ets.phaseIn[year] !== undefined ? DATA.ets.phaseIn[year] : (year < 2024 ? 0 : 1);
    const eua = num('eua') * (num('eurusd') || 1);
    let tMgo = 0, tVls = 0, tHs = 0, co2A = 0, co2B = 0, etsA = 0, etsB = 0;
    res.legs.forEach((l) => {
      const d = l.total / V / 24, ds = l.sox / V / 24;
      const m = ds * rate * kM, v = (d - ds) * rate, h = d * rate * kH;
      const cA = m * 3.206 + v * 3.114, cB = h * 3.114;
      const share = (EU.has(l.from) ? 1 : 0) + (EU.has(l.to) ? 1 : 0) === 2 ? 1 : (EU.has(l.from) || EU.has(l.to) ? 0.5 : 0);
      tMgo += m; tVls += v; tHs += h; co2A += cA; co2B += cB; etsA += cA * share * phase * eua; etsB += cB * share * phase * eua;
    });
    const days = res.total / V / 24;
    const fuelA = tMgo * num('pm') + tVls * num('pv'), fuelB = tHs * num('ph');
    const ts = res.usesSuez ? tollOf('suez') : null, tp = res.usesPanama ? tollOf('panama') : null;
    const toll = (ts ? ts.v : 0) + (tp ? tp.v : 0);
    const tollEst = !!((ts && ts.est) || (tp && tp.est)), tollMissing = !!((ts && ts.v <= 0) || (tp && tp.v <= 0));
    const war = res.usesSuez ? num('hullv') * 1e6 * num('wrisk') / 100 : 0;
    const wait = (res.usesSuez ? Math.max(0, num('wsuez')) : 0) + (res.usesPanama ? Math.max(0, num('wpan')) : 0);
    const hire = (days + wait) * num('hire');
    const fit = canalFit(), fits = !(res.usesSuez && !fit.suez) && !(res.usesPanama && !fit.neo);
    return { V, rate, days, wait, tMgo, tVls, tHs, co2A, co2B, etsA, etsB, fuelA, fuelB, toll, tollEst, tollMissing, war, hire, phase, year, fits,
      totalA: fuelA + etsA + toll + war + hire, soxDays: res.sox / V / 24, noxDays: res.nox / V / 24 };
  }
  function runs(res) {
    const out = []; let cur = null;
    res.samples.forEach((s) => {
      if (!cur || cur.kind !== s.kind) { cur = { kind: s.kind, pts: [s.p], start: cur ? cur.end : 0 }; out.push(cur); } else cur.pts.push(s.p);
      cur.end = s.nm;
    });
    return out;
  }

  // ---------- rendering ----------
  function mapSVG(res, stops, date, keel) {
    const view = computeView(res), sc = view.sc, px = (sc * 100) / Math.max(280, ($('out') && $('out').clientWidth) || 600);
    const fs = Math.max(sc * 2.6, 12.5 * px), rr = Math.max(sc * 0.7, 4.5 * px);
    let g = '';
    for (let lo = -180; lo < 180; lo += 30) g += `<path d="${polyPath([[lo, -80], [lo, 0], [lo, 80]], view.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`;
    [-60, -30, 0, 30, 60].forEach((la) => { g += `<path d="${polyPath([[-180, la], [-90, la], [0, la], [90, la], [180, la]], view.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`; });
    for (const a of Object.values(ECA)) {
      const st = areaState(a, date, keel), c = st.sox && st.nox ? COL.both : st.sox ? COL.seca : st.nox ? COL.neca : COL.future;
      g += `<path d="${polyPath(a.pts, view.lon0, true)}" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-opacity="0.6" stroke-width="${sc * 0.12}"/>`;
    }
    if (window.WORLD_LAND) g += WORLD_LAND.svg(view.lon0, view.vb.split(' ').map(Number), '#e9e4d8', '#c9c1ad');
    else LAND.forEach((poly) => { g += `<path d="${polyPath(poly, view.lon0, true)}" fill="#e9e4d8"/>`; });
    runs(res).forEach((r) => { g += `<path d="${polyPath(r.pts, view.lon0)}" fill="none" stroke="${COL[r.kind]}" stroke-width="${sc * (r.kind === 'none' ? 0.45 : 0.65)}" stroke-linecap="round" stroke-linejoin="round"/>`; });
    const vbn = view.vb.split(' ').map(Number);
    stops.forEach((k) => {
      const [x, y] = project(PORTS[k].c, view.lon0), right = x > vbn[0] + vbn[2] * 0.7;
      g += `<circle cx="${x}" cy="${y}" r="${rr}" fill="#fff" stroke="#1d2330" stroke-width="${rr * 0.35}"/><text x="${right ? x - rr * 1.4 : x + rr * 1.4}" y="${y - rr}" text-anchor="${right ? 'end' : 'start'}" font-size="${fs}" font-weight="600" fill="#1d2330" style="paint-order:stroke;stroke:#f3f7fb;stroke-width:${fs * 0.25}px">${esc(pname(k))}</text>`;
    });
    return `<svg viewBox="${view.vb}" style="width:100%;display:block;background:#f3f7fb;border-radius:10px" role="img" aria-label="Route map">${g}</svg>`;
  }
  function tape(res) {
    const rr = runs(res);
    const bars = rr.map((r) => `<div title="${T.kind[r.kind]}: ${f0(r.end - r.start)} nm" style="width:${((r.end - r.start) / res.total) * 100}%;background:${COL[r.kind]}"></div>`).join('');
    const legend = ['seca', 'both', 'neca', 'future', 'none'].filter((k) => rr.some((r) => r.kind === k))
      .map((k) => `<span style="white-space:nowrap;margin-right:12px"><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${COL[k]};margin-right:4px"></i>${T.kind[k]}</span>`).join('');
    return `<div style="display:flex;height:16px;border-radius:5px;overflow:hidden;margin:12px 0 6px">${bars}</div><div class="hint">${legend}</div>`;
  }
  const stat = (v, l, hl) => `<div class="stat"${hl ? ' style="background:#e8f0fe"' : ''}><b>${v}</b><span>${l}</span></div>`;

  let last = null;
  function calc() {
    writeHash();
    const out = $('out');
    const raw = ['from', 'via1', 'via2', 'to'].map((id) => ({ id, v: $(id).value.trim() })).filter((x) => x.v);
    const stops = [];
    for (const x of raw) {
      const k = resolvePort(x.v);
      if (!k) { out.innerHTML = `<p>${T.badPort} (“${esc(x.v)}”)</p>`; return; }
      if (stops[stops.length - 1] !== k) stops.push(k);
    }
    if (stops.length < 2) { out.innerHTML = `<p>${T.same}</p>`; return; }
    const date = $('date').value || new Date().toISOString().slice(0, 10);
    const keel = ($('keel').value || '2020') + '-06-30';
    let res = analyzeVoyage(stops, $('pass').value, date, keel), skipped = null;
    if (!res) { out.innerHTML = `<p>${T.noRoute}</p>`; return; }
    if ($('pass').value === 'auto') { // Auto = shortest route the ship can actually use
      const f = canalFit(), ok = (r) => !(r.usesSuez && !f.suez) && !(r.usesPanama && !f.neo);
      if (!ok(res)) {
        const alt = ['suez', 'panama', 'cape'].map((p) => analyzeVoyage(stops, p, date, keel)).filter((r) => r && ok(r)).sort((a, b) => a.total - b.total)[0];
        if (alt) { skipped = res.usesPanama ? 'panama' : 'suez'; res = alt; }
      }
    }
    const e = economics(res, date);
    const fit = canalFit();
    $('tsuez').placeholder = (LANG === 'ko' ? '자동 ≈ ' : 'auto ≈ ') + usd(estToll('suez'));
    $('tpan').placeholder = (LANG === 'ko' ? '자동 ≈ ' : 'auto ≈ ') + usd(estToll('panama'));

    // scrubber annual comparison
    const n = num('voy') || 0, yrs = num('yrs') || 1, r = num('disc') / 100;
    const AF = r === 0 ? yrs : (1 - Math.pow(1 + r, -yrs)) / r;
    const urea = e.noxDays * e.rate * num('ureapct') / 100, ureaCost = urea * num('pu');
    const annA = (e.fuelA + e.etsA) * n, annB = (e.fuelB + e.etsB) * n + num('sopex') * 1000, save = annA - annB, capex = num('capex') * 1000;
    const npv = -capex + save * AF, pay = save > 0 ? capex / save : null;

    const tollCell = (x) => (x.tollMissing ? `<span class="hint">${T.tollNone}</span>` : x.toll ? (x.tollEst ? '≈' : '') + usdM(x.toll) + (x.tollEst ? '*' : '') : usdM(0));
    const fitWhy = (p) => (p === 'panama' ? (fit.neo ? '' : T.noFitPan) : p === 'suez' ? (fit.suez ? '' : T.noFitSuez) : '');
    // headline
    let h = `<div class="eca-hero"><span>${T.voyCost}</span><b>${usd(e.totalA)}</b><small>${T.heroSub}${e.tollEst ? ' · ' + T.tollEstShort : ''}</small></div>`;
    if (skipped) h += `<p class="hint">${T.autoSkip(T.pass[skipped])}</p>`;
    if (!e.fits) h += `<p class="eca-warn">${res.usesPanama ? T.noFitPan : T.noFitSuez}. ${T.noFitHint}</p>`;
    if (e.tollMissing) h += `<p class="eca-warn">${T.tollMissingMsg}</p>`;
    h += '<div class="grid eca-kpis">' + stat(f0(res.total) + ' nm', T.total) + stat(f0(res.sox) + ' nm', T.ecaNm) + stat(f1(e.days), T.days) + stat(usd(e.fuelA), T.cost) + '</div>';
    // hand the year's distance and sea fuel to the CII calculator (same folder depth in both languages)
    const nV = Math.round(num('voy') || 0);
    if (nV > 0) {
      const sp = CII_SHIP[$('preset').value], cy = Math.min(2030, Math.max(2023, e.year || 2026));
      const q = new URLSearchParams(sp ? { type: sp[0], cap: sp[1] } : {});
      q.set('year', cy); q.set('dist', Math.round(res.total * nV)); q.set('f_lfo', Math.round(e.tVls * nV)); q.set('f_mgo', Math.round(e.tMgo * nV));
      ['hfo', 'lng', 'lpg', 'meoh'].forEach((k) => q.set('f_' + k, '')); q.set('src', 'eca'); q.set('voy', nV);
      h += `<p class="small eca-cii">📊 <a href="../cii-calculator/#${q}">${T.ciiLink(nV)}</a></p>`;
    }
    h += '<div style="margin-top:12px">' + mapSVG(res, stops, date, keel) + '</div>' + tape(res);
    const via = res.path.filter((k) => GATE_LABEL_EN[k] || stops.includes(k)).map((k) => PORTS[k] ? esc(pname(k)) : (LANG === 'ko' ? GATE_LABEL[k] : GATE_LABEL_EN[k]));
    h += `<p class="hint">${T.route}: ${via.join(' → ')}.</p>`;
    let rowsCmp = null;

    // route options comparison
    const opts = ['suez', 'panama', 'cape'].map((p) => ({ p, res: analyzeVoyage(stops, p, date, keel) })).filter((o) => o.res);
    const uniq = []; opts.forEach((o) => { if (!uniq.some((u) => Math.abs(u.res.total - o.res.total) < 1)) uniq.push(o); });
    if (uniq.length > 1) {
      const rows = uniq.map((o) => ({ ...o, e: economics(o.res, date) }));
      rowsCmp = rows;
      const ok = rows.filter((x) => x.e.fits && !x.e.tollMissing), best = ok.length ? Math.min(...ok.map((x) => x.e.totalA)) : null;
      const anyWar = rows.some((x) => x.e.war > 0);
      h += `<h3>${T.cmpTitle}</h3><div class="tablewrap"><table class="eca-cmp"><tr><th>${T.passage}</th><th class="num">nm</th><th class="num">${T.days}</th><th class="num">${T.cost}</th><th class="num">${T.hire}</th><th class="num">${T.toll}</th>${anyWar ? `<th class="num">${T.warT}</th>` : ''}<th class="num">EU ETS</th><th class="num">${T.totalCost}</th></tr>` +
        rows.map((x) => {
          const isBest = best !== null && x.e.fits && !x.e.tollMissing && x.e.totalA === best, nf = !x.e.fits;
          const tag = nf ? ` <span class="eca-tag" title="${esc(fitWhy(x.p))}">✕ ${T.noFitShort}</span>` : isBest ? ' ✓ ' + T.cheapest : '';
          return `<tr class="${isBest ? 'best' : ''}${nf ? ' eca-nofit' : ''}"><td>${T.pass[x.p]}${tag}</td><td class="num">${f0(x.res.total)}</td><td class="num">${f1(x.e.days)}${x.e.wait ? `<br><span class="hint" style="white-space:nowrap">+${f1(x.e.wait)}${T.waitShort}</span>` : ''}</td><td class="num">${usdM(x.e.fuelA)}</td><td class="num">${usdM(x.e.hire)}</td><td class="num">${tollCell(x.e)}</td>${anyWar ? `<td class="num">${usdM(x.e.war)}</td>` : ''}<td class="num">${usdM(x.e.etsA)}</td><td class="num">${usdM(x.e.totalA)}</td></tr>`;
        }).join('') + '</table></div>';
      const notes = [];
      if (rows.some((x) => x.e.tollEst)) notes.push(T.tollEstNote);
      if (rows.some((x) => x.e.wait)) notes.push(T.waitNote);
      rows.filter((x) => !x.e.fits).forEach((x) => notes.push(fitWhy(x.p) + '.'));
      if (rows.some((x) => x.e.tollMissing)) notes.push(T.tollMissingMsg);
      if (notes.length) h += `<p class="hint">${notes.join(' ')}</p>`;
    } else if (e.tollEst) h += `<p class="hint">${T.tollEstNote}</p>`;
    // canal fit
    const ship = { loa: num('loa'), beam: num('beam'), draft: num('draft') };
    const canals = [['Panamax', ...CANALS.panamax], ['Neopanamax', ...CANALS.neo], ['Suez', ...CANALS.suez]];
    h += `<p class="small eca-fit"><b>${T.canal}:</b> ` + canals.map(([nm, l, b, d]) => {
      const why = []; if (ship.loa > l) why.push(`LOA > ${l} m`); if (ship.beam > b) why.push(`B > ${b} m`); if (ship.draft > d) why.push(`T > ${d} m`);
      return `${nm} ${why.length ? '✕ ' + T.no + ' (' + why.join(', ') + ')' : '✓ ' + T.fits}`;
    }).join(' · ') + (fit.neo && !fit.panamax ? ` <span class="hint">(${T.neoOnly})</span>` : '') + '</p>';

    h += `<h3 id="ecaCostH">${T.costT}</h3><div id="ecaCost"></div><h3>${T.splitT}</h3><div id="ecaSplit"></div><h3>${T.speedT}</h3><div id="ecaSpeed"></div><p class="hint">${T.speedHint}</p>`;

    // more figures
    h += `<details class="adv eca-more"><summary>${T.moreFig} <span class="hint">· ${T.moreFigSub}</span></summary><div class="body"><div class="grid">` +
      stat(((res.sox / res.total) * 100).toFixed(1) + '%', T.share) + stat(f1(e.tMgo) + ' t', T.mgo) + stat(f1(e.tVls) + ' t', T.vlsfo) +
      stat(f0(e.co2A) + ' t', T.co2) + stat(usd(e.etsA), T.ets) + stat(e.tollMissing ? T.tollNone : (e.tollEst ? '≈' : '') + usd(e.toll), T.toll) + '</div>' +
      `<p class="hint">${T.etsNote(Math.round(e.phase * 100), e.year)}</p></div></details>`;

    // areas table
    const rowsA = Object.entries(res.byArea).sort((a, b) => b[1] - a[1]).map(([k, nm]) => {
      const a = ECA[k], st = areaState(a, date, keel);
      const s = a.sox ? (st.sox ? T.inForce : `0.10% S ${T.from} ${a.sox}`) : T.noSox;
      const x = a.noxEff ? (st.nox ? T.tier3 : (date < a.noxEff ? `Tier III ${T.from} ${a.noxEff}` : T.tier3no)) : '';
      return `<tr><td>${esc(a[LANG])}</td><td class="num">${f0(nm)}</td><td>${s}${x ? '<br><span class="hint">' + x + '</span>' : ''}</td></tr>`;
    }).join('');
    const nA = Object.keys(res.byArea).length;
    h += `<details class="adv"><summary>${T.crossed} <span class="hint">· ${nA || T.none}</span></summary><div class="body"><div class="tablewrap"><table><tr><th>${T.area}</th><th class="num">${T.nm}</th><th>${T.status}</th></tr>${rowsA || `<tr><td colspan="3">${T.none}</td></tr>`}</table></div></div></details>`;

    // compliance comparison
    h += `<details class="adv"><summary>${T.compliance(n)} <span class="hint">· ${T.npv} ${usd(npv)}</span></summary><div class="body"><div class="tablewrap"><table>
      <tr><th></th><th class="num">${T.cost} ${T.perVoy}</th><th class="num">EU ETS ${T.perVoy}</th><th class="num">${T.annual} + ETS</th><th class="num">${T.co2} / ${T.yr}</th></tr>
      <tr><td>${T.optA}</td><td class="num">${usd(e.fuelA)}</td><td class="num">${usd(e.etsA)}</td><td class="num">${usd(annA)}</td><td class="num">${f0(e.co2A * n)} t</td></tr>
      <tr><td>${T.optB}</td><td class="num">${usd(e.fuelB)}</td><td class="num">${usd(e.etsB)}</td><td class="num">${usd(annB)}</td><td class="num">${f0(e.co2B * n)} t</td></tr></table></div>` +
      (urea > 0 ? `<p class="hint">${T.ureaNote(f1(urea), usd(ureaCost), f1(urea * n), usd(ureaCost * n))}</p>` : '') +
      '<div class="grid" style="margin-top:10px">' + stat(usd(save), T.saving) + stat(usd(npv), T.npv + ` (${yrs} ${T.years}, ${num('disc')}%)`) +
      stat(pay === null ? T.never : f1(pay) + ' ' + T.years, T.payback) + '</div></div></details>';
    h += `<p class="hint">${T.asOf} ${DATA.asOf}. ${DATA.sources.regulations}. ${T.mapNote}</p>`;

    const openD = [...out.querySelectorAll('details')].map((d) => d.open);
    out.innerHTML = h;
    out.querySelectorAll('details').forEach((d, i) => { if (openD[i]) d.open = true; });
    last = { stops, res, e, date };
    drawCharts(res, e, date, rowsCmp);
  }

  // ---------- charts (NTChart) ----------
  const usdM = (x) => { const a = Math.abs(x); return (x < 0 ? '-$' : '$') + (a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : f0(a)); };
  const usdK = (x) => { const a = Math.abs(x); return (x < 0 ? '-$' : '$') + (a >= 1e6 ? (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : f0(a)); };
  function splitNm(r) {
    const o = { none: 0, sox: 0, neca: 0 };
    runs(r).forEach((x) => { const d = x.end - x.start; if (x.kind === 'seca' || x.kind === 'both') o.sox += d; else if (x.kind === 'neca') o.neca += d; else o.none += d; });
    return o;
  }
  function drawCharts(res, e, date, rows) {
    if (!window.NTChart || !$('ecaSplit')) return;
    const same = (r) => Math.abs(r.total - res.total) < 1;
    const opts = rows ? rows : [{ p: null, res, e }];
    const lab = (o) => (o.p ? T.pass[o.p] + (o.e && !o.e.fits ? ' ✕' : '') : T.total);
    const GREY = ['#c3cad3', '#aab3be', '#d5dae1', '#b9c1cb', '#e1e5ea'];
    // 1. distance split
    const sp = opts.map((o) => ({ o, s: splitNm(o.res) })), hasNox = sp.some((x) => x.s.neca > 0.5);
    const parts = [T.outEca, T.soxEca].concat(hasNox ? [T.noxOnly] : []);
    NTChart.bars($('ecaSplit'), {
      parts, unit: 'nm', fmt: (v) => f0(v),
      items: sp.map(({ o, s }) => ({ label: lab(o), parts: [s.none, s.sox].concat(hasNox ? [s.neca] : []), hl: rows ? same(o.res) : false,
        note: `${((s.sox / (o.res.total || 1)) * 100).toFixed(1)}% ${T.soxEca}` })),
    });
    // 2. cost breakdown
    const C = NTChart.C, comps = [
      { name: T.vlsfo, k: (x) => x.tVls * num('pv'), color: C[0] }, { name: T.mgo, k: (x) => x.tMgo * num('pm'), color: C[1] },
      { name: 'EU ETS', k: (x) => x.etsA, color: C[2] }, { name: T.canalT, k: (x) => x.toll + x.war, color: C[3] }, { name: T.hire, k: (x) => x.hire, color: '#9aa5b1' },
    ].filter((c) => opts.some((o) => c.k(o.e) > 0.5));
    if (rows) {
      $('ecaCostH').textContent = T.costCmpT;
      NTChart.cols($('ecaCost'), {
        cats: opts.map(lab), hlIndex: opts.findIndex((o) => same(o.res)), fmt: usdK, yLabel: 'USD', height: 230,
        series: comps.map((c, j) => ({ name: c.name, color: c.color, colors: opts.map((o) => (o.e.fits ? c.color : GREY[j % GREY.length])), values: opts.map((o) => c.k(o.e)) })),
      });
    } else {
      NTChart.bars($('ecaCost'), { fmt: usd, items: comps.map((c) => ({ label: c.name, value: c.k(e), color: c.color })) });
    }
    // 3. cost vs speed
    const V = e.V, lo = Math.max(4, Math.floor(V * 0.6)), hi = Math.ceil(V * 1.3);
    const curve = (r) => { const a = []; for (let v = lo; v <= hi + 1e-9; v += 0.25) a.push([v, economics(r, date, v).totalA]); return a; };
    const others = rows ? rows.filter((o) => !same(o.res)) : [];
    const cur = rows ? rows.find((o) => same(o.res)) : null;
    const series = [{ name: cur ? T.pass[cur.p] : T.voyCost, points: curve(res), color: C[0] }]
      .concat(others.map((o, i) => ({ name: T.pass[o.p] + (o.e.fits ? '' : ' (' + T.noFitShort + ')'), points: curve(o.res), color: o.e.fits ? C[i + 1] : '#9aa5b1', dash: true })));
    if (cur && !cur.e.fits) series[0].name += ' (' + T.noFitShort + ')';
    const minY = Math.min(...series.flatMap((x) => x.points.map((q) => q[1])));
    const yt = NTChart.ticks(minY * 0.85, Math.max(...series.flatMap((x) => x.points.map((q) => q[1]))));
    NTChart.line($('ecaSpeed'), {
      series, yMin: Math.max(0, yt[0]), xLabel: T.speedX, yLabel: T.costY, xMin: lo, xMax: hi, xFmt: (x) => String(+x.toFixed(2)), yFmt: usdK,
      dots: [{ x: V, y: e.totalA, label: `${T.now} ${V} kn · ${usdK(e.totalA)}`, pos: 'below' }],
      onPick: (x) => { const v = Math.round(x * 2) / 2; if (v > 0) { $('speed').value = v; calc(); } },
    });
  }

  function csv() {
    if (!last) return;
    const { stops, res, e, date } = last;
    const rows = [['NavalTool ECA Route Planner', location.href], ['Voyage date', date], ['Stops', stops.map(pname).join(' > ')],
      ['Total distance (nm)', res.total.toFixed(0)], ['In SOx ECA (nm)', res.sox.toFixed(0)], ['In NOx Tier III ECA (nm)', res.nox.toFixed(0)],
      ['Speed (kn)', e.V], ['Sea days', e.days.toFixed(2)], ['Fuel rate (t/day)', e.rate.toFixed(2)], ['MGO (t)', e.tMgo.toFixed(1)], ['VLSFO (t)', e.tVls.toFixed(1)],
      ['Fuel cost (USD)', e.fuelA.toFixed(0)], ['CO2 (t)', e.co2A.toFixed(0)], ['EU ETS cost (USD)', e.etsA.toFixed(0)], ['Hire (USD)', e.hire.toFixed(0)],
      ['Canal toll (USD)' + (e.tollEst ? ' indicative estimate' : ''), e.toll.toFixed(0)], ['War-risk premium (USD)', e.war.toFixed(0)], ['Canal wait/transit days', e.wait], ['Voyage cost (USD)', e.totalA.toFixed(0)], [], ['Leg from', 'Leg to', 'nm', 'SOx ECA nm', 'NOx ECA nm']];
    res.legs.forEach((l) => rows.push([pname(l.from), pname(l.to), l.total.toFixed(0), l.sox.toFixed(0), l.nox.toFixed(0)]));
    rows.push([], ['Area', 'nm']);
    Object.entries(res.byArea).forEach(([k, v]) => rows.push([ECA[k].en, v.toFixed(0)]));
    const text = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' }));
    a.download = `navaltool-eca-${stops.join('-')}.csv`; a.click();
  }

  document.querySelectorAll('#ecaForm input, #ecaForm select').forEach((el) => el.addEventListener('change', calc));
  $('calc').addEventListener('click', calc);
  $('share').addEventListener('click', () => { writeHash(); navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = T.copied; }); });
  $('csv').addEventListener('click', csv);
  $('print').addEventListener('click', () => window.print());
  calc();
})();
