/* NavalTool ECA Route Planner UI. Requires eca-route-data.js. */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';

  // Regulation dates. sox = date the 0.10% S limit applies; noxEff = Tier III area effective date;
  // noxKeel = ships with keel laid (or three-date criteria) on/after this date must meet Tier III.
  const ECA = {
    NA_PAC: { en: 'North American ECA (Pacific)', ko: '북미 ECA (태평양)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-121, 32.3], [-125, 34], [-128, 40], [-129, 48], [-134, 54], [-145, 59], [-150, 59], [-140, 60], [-133, 54], [-127, 50], [-124, 48], [-124, 42], [-122, 37], [-118, 33], [-117, 32.5]] },
    NA_ATL: { en: 'North American ECA (Atlantic)', ko: '북미 ECA (대서양)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-80, 24.5], [-77, 28], [-73, 32], [-70, 36], [-65, 41], [-60, 44], [-57, 47], [-53, 50], [-52, 55], [-58, 60], [-60, 55], [-56, 52], [-60, 47], [-66, 44], [-70, 41], [-74, 39], [-76, 35], [-81, 31], [-80, 25]] },
    NA_GULF: { en: 'North American ECA (Gulf of Mexico)', ko: '북미 ECA (멕시코만)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-97, 25], [-94, 22], [-88, 23], [-84, 24], [-81, 24], [-83, 29], [-89, 28.5], [-94, 29], [-97, 26]] },
    US_CARIB: { en: 'US Caribbean Sea ECA', ko: '미국 카리브해 ECA', sox: '2015-01-01', noxEff: '2014-01-01', noxKeel: '2016-01-01', pts: [[-68.5, 17], [-64, 17], [-64, 19.5], [-68.5, 19.5]] },
    BALTIC: { en: 'Baltic Sea ECA', ko: '발트해 ECA', sox: '2015-01-01', noxEff: '2021-01-01', noxKeel: '2021-01-01', pts: [[10, 54], [13, 54], [20, 54], [21, 56], [24, 58], [26, 60], [30, 60], [25, 65], [21, 66], [17, 60], [12, 56]] },
    NORTH_SEA: { en: 'North Sea ECA', ko: '북해 ECA', sox: '2015-01-01', noxEff: '2021-01-01', noxKeel: '2021-01-01', pts: [[-4, 62], [5, 62], [9, 58], [9, 54], [4, 52], [1.5, 51], [-2, 50.5], [-5, 49], [-5, 51], [-4, 55]] },
    MED: { en: 'Mediterranean Sea SOx ECA', ko: '지중해 SOx ECA', sox: '2025-05-01', noxEff: null, noxKeel: null, pts: [[-5.6, 36], [3, 43], [9, 44], [13, 45], [18, 42], [20, 40], [24, 40], [26, 41], [30, 37], [36, 36], [35, 31], [28, 31], [20, 31], [12, 33], [3, 37]] },
    NORWEGIAN: { en: 'Norwegian Sea ECA', ko: '노르웨이해 ECA', sox: '2027-03-01', noxEff: '2026-03-01', noxKeel: '2026-03-01', pts: [[-5, 62], [15, 62], [20, 65], [25, 70], [32, 71], [35, 72], [20, 75], [5, 72], [-5, 68]] },
    CAN_ARCTIC: { en: 'Canadian Arctic ECA', ko: '캐나다 북극 ECA', sox: '2027-03-01', noxEff: '2026-03-01', noxKeel: '2025-01-01', pts: [[-140, 68], [-100, 68], [-80, 72], [-60, 78], [-90, 82], [-125, 75], [-140, 70]] },
    NE_ATLANTIC: { en: 'North-East Atlantic ECA', ko: '북동대서양 ECA', sox: '2028-09-01', noxEff: '2027-09-01', noxKeel: '2027-01-01', pts: [[-6, 36], [-14, 36], [-25, 45], [-30, 55], [-40, 58], [-50, 63], [-48, 70], [-25, 70], [-12, 66], [-8, 62], [-6, 58], [-10, 54], [-10, 51], [-5, 48.5], [-2, 47], [-2, 43.5], [-9, 43], [-9, 39], [-7, 37]] },
  };
  const COL = { seca: '#e8a33d', neca: '#b45fa8', both: '#d9484a', none: '#4aa3c7', future: '#9aa5b1' };

  const T = {
    en: {
      kind: { seca: 'SOx ECA: MGO', neca: 'NOx Tier III only', both: 'SOx + NOx ECA', none: 'Outside ECA: VLSFO', future: 'ECA not yet in force' },
      total: 'Total distance', ecaNm: 'In SOx ECA', share: 'ECA share', days: 'Sea days',
      mgo: 'MGO', vlsfo: 'VLSFO', cost: 'Fuel cost', co2: 'CO2', perVoy: 'per voyage',
      area: 'Area', nm: 'Distance (nm)', status: 'Status on voyage date', inForce: '0.10% S in force', from: 'from', noSox: 'NOx only',
      tier3: 'Tier III applies', tier3no: 'Tier III not required for this ship', notYet: 'not yet in force',
      route: 'Route via', noRoute: 'No route found between these ports with the selected passage. Try "Auto".',
      same: 'Choose two different ports.', canal: 'Canal fit', fits: 'Fits', no: 'Too large',
      optA: 'A: VLSFO + MGO in ECA', optB: 'B: Scrubber + HSFO', annual: 'Annual fuel cost', urea: 'Urea (SCR in NOx ECA)',
      saving: 'Annual saving of B vs A', npv: 'NPV of scrubber', payback: 'Simple payback', years: 'years', never: 'never',
      copied: 'Link copied', mgoNote: 'MGO tonnes include the LCV factor.', none: 'none',
    },
    ko: {
      kind: { seca: 'SOx ECA: MGO', neca: 'NOx Tier III 전용', both: 'SOx + NOx ECA', none: 'ECA 밖: VLSFO', future: '시행 전 ECA' },
      total: '총 거리', ecaNm: 'SOx ECA 거리', share: 'ECA 비중', days: '항해 일수',
      mgo: 'MGO', vlsfo: 'VLSFO', cost: '연료비', co2: 'CO2', perVoy: '항차당',
      area: '해역', nm: '거리 (nm)', status: '항해일 기준 상태', inForce: '0.10% S 시행 중', from: '시행 예정', noSox: 'NOx만',
      tier3: 'Tier III 적용', tier3no: '이 선박은 Tier III 비대상', notYet: '아직 미시행',
      route: '경유', noRoute: '선택한 통항로로는 항로를 찾지 못했습니다. "자동"을 선택해 보세요.',
      same: '서로 다른 항구를 고르세요.', canal: '운하 통과 가능 여부', fits: '통과 가능', no: '초과',
      optA: 'A: VLSFO + ECA 내 MGO', optB: 'B: 스크러버 + HSFO', annual: '연간 연료비', urea: '요소수 (NOx ECA 내 SCR)',
      saving: 'A 대비 B의 연간 절감액', npv: '스크러버 NPV', payback: '단순 회수 기간', years: '년', never: '회수 불가',
      copied: '링크를 복사했습니다', mgoNote: 'MGO 톤수에는 발열량 보정계수가 반영되어 있습니다.', none: '없음',
    },
  }[LANG];

  const $ = (id) => document.getElementById(id);
  const num = (id) => { const v = parseFloat($(id).value); return isFinite(v) ? v : 0; };
  const f0 = (x) => Math.round(x).toLocaleString('en-US');
  const f1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const usd = (x) => (x < 0 ? '-$' : '$') + f0(Math.abs(x));
  const name = (k) => (LANG === 'ko' ? PORTS[k].ko : PORTS[k].en);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- port pickers ----------
  const portKeys = Object.keys(PORTS).sort((a, b) => name(a).localeCompare(name(b), LANG));
  function fillSelect(sel, withNone) {
    sel.innerHTML = (withNone ? `<option value="">${LANG === 'ko' ? '(경유 없음)' : '(none)'}</option>` : '') +
      portKeys.map((k) => `<option value="${k}">${esc(name(k))}</option>`).join('');
  }
  ['from', 'to', 'via1', 'via2'].forEach((id) => fillSelect($(id), id.startsWith('via')));

  // ---------- state <-> URL ----------
  const FIELDS = ['from', 'to', 'via1', 'via2', 'pass', 'date', 'keel', 'speed', 'vref', 'cref', 'aux', 'kmgo', 'voy',
    'pv', 'pm', 'ph', 'khs', 'capex', 'sopex', 'disc', 'yrs', 'ureapct', 'pu', 'loa', 'beam', 'draft'];
  function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    FIELDS.forEach((k) => { if (q.has(k) && $(k)) $(k).value = q.get(k); });
  }
  function writeHash() {
    const q = new URLSearchParams();
    FIELDS.forEach((k) => q.set(k, $(k).value));
    history.replaceState(null, '', '#' + q.toString());
  }
  $('from').value = 'PUS'; $('to').value = 'RTM';
  if (!$('date').value) $('date').value = new Date().toISOString().slice(0, 10);
  readHash();

  // ---------- analysis ----------
  function areaState(a, date, keel) {
    const sox = !!a.sox && date >= a.sox;
    const nox = !!a.noxEff && date >= a.noxEff && keel >= a.noxKeel;
    return { sox, nox };
  }
  function analyzeLeg(from, to, pass, date, keel) {
    const r = findRoute(from, to, pass);
    if (!r) return null;
    const out = { path: r.path, total: 0, sox: 0, nox: 0, byArea: {}, samples: [] };
    for (let i = 0; i < r.path.length - 1; i++) {
      const a = NODES[r.path[i]], b = NODES[r.path[i + 1]];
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
    const res = { path: [], total: 0, sox: 0, nox: 0, byArea: {}, samples: [] };
    for (let i = 0; i < stops.length - 1; i++) {
      const leg = analyzeLeg(stops[i], stops[i + 1], pass, date, keel);
      if (!leg) return null;
      if (i > 0) res.path.pop();
      res.path.push(...leg.path);
      leg.samples.forEach((s) => res.samples.push({ ...s, nm: s.nm + res.total }));
      res.total += leg.total; res.sox += leg.sox; res.nox += leg.nox;
      for (const [k, v] of Object.entries(leg.byArea)) res.byArea[k] = (res.byArea[k] || 0) + v;
    }
    return res;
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
  function mapSVG(res, stops) {
    const view = computeView(res), sc = view.sc, rr = runs(res);
    let g = '';
    for (let lo = -180; lo < 180; lo += 30) g += `<path d="${polyPath([[lo, -80], [lo, 0], [lo, 80]], view.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`;
    [-60, -30, 0, 30, 60].forEach((la) => { g += `<path d="${polyPath([[-180, la], [-90, la], [0, la], [90, la], [180, la]], view.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`; });
    const date = $('date').value, keel = $('keel').value + '-06-30';
    for (const a of Object.values(ECA)) {
      const st = areaState(a, date, keel), c = st.sox && st.nox ? COL.both : st.sox ? COL.seca : st.nox ? COL.neca : COL.future;
      g += `<path d="${polyPath(a.pts, view.lon0, true)}" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-opacity="0.6" stroke-width="${sc * 0.12}"/>`;
    }
    LAND.forEach((poly) => { g += `<path d="${polyPath(poly, view.lon0, true)}" fill="#e9e4d8" stroke="#c9c1ad" stroke-width="${sc * 0.1}"/>`; });
    rr.forEach((r) => { g += `<path d="${polyPath(r.pts, view.lon0)}" fill="none" stroke="${COL[r.kind]}" stroke-width="${sc * (r.kind === 'none' ? 0.45 : 0.65)}" stroke-linecap="round" stroke-linejoin="round"/>`; });
    stops.forEach((k) => {
      const [x, y] = project(PORTS[k].c, view.lon0);
      g += `<circle cx="${x}" cy="${y}" r="${sc * 0.7}" fill="#fff" stroke="#1d2330" stroke-width="${sc * 0.22}"/><text x="${x + sc}" y="${y - sc * 0.7}" font-size="${sc * 2.6}" font-weight="600" fill="#1d2330" style="paint-order:stroke;stroke:#f3f7fb;stroke-width:${sc * 0.6}px">${esc(name(k))}</text>`;
    });
    return `<svg viewBox="${view.vb}" style="width:100%;display:block;background:#f3f7fb;border-radius:10px" role="img" aria-label="Route map">${g}</svg>`;
  }
  function tape(res) {
    const rr = runs(res);
    const bars = rr.map((r) => `<div title="${T.kind[r.kind] || r.kind}: ${f0(r.end - r.start)} nm" style="width:${((r.end - r.start) / res.total) * 100}%;background:${COL[r.kind]}"></div>`).join('');
    const legend = ['seca', 'both', 'neca', 'future', 'none'].filter((k) => rr.some((r) => r.kind === k))
      .map((k) => `<span style="white-space:nowrap;margin-right:12px"><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${COL[k]};margin-right:4px"></i>${T.kind[k]}</span>`).join('');
    return `<div style="display:flex;height:16px;border-radius:5px;overflow:hidden;margin:12px 0 6px">${bars}</div><div class="hint">${legend}</div>`;
  }
  const stat = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;

  function calc() {
    writeHash();
    const out = $('out');
    const stops = [$('from').value, $('via1').value, $('via2').value, $('to').value].filter(Boolean).filter((s, i, a) => i === 0 || s !== a[i - 1]);
    if (stops.length < 2 || stops[0] === stops[stops.length - 1] && stops.length === 2) { out.innerHTML = `<p>${T.same}</p>`; return; }
    const date = $('date').value || new Date().toISOString().slice(0, 10);
    const keel = ($('keel').value || '2020') + '-06-30';
    const res = analyzeVoyage(stops, $('pass').value, date, keel);
    if (!res) { out.innerHTML = `<p>${T.noRoute}</p>`; return; }

    // fuel per voyage
    const V = num('speed') || 1, rate = num('cref') * Math.pow(V / (num('vref') || V), 3) + num('aux');
    const days = res.total / V / 24, soxDays = res.sox / V / 24, noxDays = res.nox / V / 24;
    const kM = num('kmgo') || 1, kH = num('khs') || 1;
    const tMgo = soxDays * rate * kM, tVls = (days - soxDays) * rate;
    const costA = tMgo * num('pm') + tVls * num('pv');
    const tHs = days * rate * kH, costB = tHs * num('ph');
    const urea = noxDays * rate * num('ureapct') / 100, ureaCost = urea * num('pu');
    const co2A = tMgo * 3.206 + tVls * 3.114, co2B = tHs * 3.114;

    // annual & NPV
    const n = num('voy') || 0, yrs = num('yrs') || 1, r = num('disc') / 100;
    const AF = r === 0 ? yrs : (1 - Math.pow(1 + r, -yrs)) / r;
    const annA = costA * n, annB = costB * n + num('sopex') * 1000, save = annA - annB, capex = num('capex') * 1000;
    const npv = -capex + save * AF, pay = save > 0 ? capex / save : null;

    let h = mapSVG(res, stops) + tape(res);
    h += '<div class="grid" style="margin-top:12px">' + stat(f0(res.total) + ' nm', T.total) + stat(f0(res.sox) + ' nm', T.ecaNm) +
      stat(((res.sox / res.total) * 100).toFixed(1) + '%', T.share) + stat(f1(days), T.days) +
      stat(f1(tMgo) + ' t', T.mgo + ' ' + T.perVoy) + stat(f1(tVls) + ' t', T.vlsfo + ' ' + T.perVoy) + stat(usd(costA), T.cost + ' (A)') + stat(f0(co2A) + ' t', T.co2) + '</div>';
    h += `<p class="hint">${T.route}: ${res.path.filter((k, i) => GATE_LABEL_EN[k] || (PORTS[k] && stops.includes(k))).map((k) => PORTS[k] ? esc(name(k)) : (LANG === 'ko' ? GATE_LABEL[k] : GATE_LABEL_EN[k])).join(' → ')}. ${T.mgoNote}</p>`;

    // areas table
    const rows = Object.entries(res.byArea).sort((a, b) => b[1] - a[1]).map(([k, nm]) => {
      const a = ECA[k], st = areaState(a, date, keel);
      const s = a.sox ? (st.sox ? T.inForce : `0.10% S ${T.from} ${a.sox}`) : T.noSox;
      const x = a.noxEff ? (st.nox ? T.tier3 : (date < a.noxEff ? `Tier III ${T.from} ${a.noxEff}` : T.tier3no)) : '';
      return `<tr><td>${esc(a[LANG])}</td><td class="num">${f0(nm)}</td><td>${s}${x ? '<br><span class="hint">' + x + '</span>' : ''}</td></tr>`;
    }).join('');
    h += `<h3>${LANG === 'ko' ? '통과하는 ECA' : 'ECAs crossed'}</h3><div class="tablewrap"><table><tr><th>${T.area}</th><th class="num">${T.nm}</th><th>${T.status}</th></tr>${rows || `<tr><td colspan="3">${T.none}</td></tr>`}</table></div>`;

    // compliance comparison
    h += `<h3>${LANG === 'ko' ? '준수 방식 비교 (연간 ' + n + '항차)' : 'Compliance options (' + n + ' voyages/year)'}</h3><div class="tablewrap"><table>
      <tr><th></th><th class="num">${T.perVoy}</th><th class="num">${T.annual}</th><th class="num">${T.co2} / ${LANG === 'ko' ? '연' : 'yr'}</th></tr>
      <tr><td>${T.optA}</td><td class="num">${usd(costA)}</td><td class="num">${usd(annA)}</td><td class="num">${f0(co2A * n)} t</td></tr>
      <tr><td>${T.optB}</td><td class="num">${usd(costB)}</td><td class="num">${usd(annB)}</td><td class="num">${f0(co2B * n)} t</td></tr>
      <tr><td>${T.urea}</td><td class="num">${usd(ureaCost)}</td><td class="num">${usd(ureaCost * n)}</td><td class="num">${f1(urea * n)} t urea</td></tr></table></div>`;
    h += '<div class="grid" style="margin-top:10px">' + stat(usd(save), T.saving) + stat(usd(npv), T.npv + ` (${yrs} ${T.years}, ${num('disc')}%)`) +
      stat(pay === null ? T.never : f1(pay) + ' ' + T.years, T.payback) + '</div>';

    // canal fit
    const ship = { loa: num('loa'), beam: num('beam'), draft: num('draft') };
    const canals = [['Panamax', 294.13, 32.31, 12.04], ['Neopanamax', 366, 51.25, 15.24], ['Suez', 400, 77.5, 20.1]];
    h += `<h3>${T.canal}</h3><p class="small">` + canals.map(([nm, l, b, d]) => {
      const why = []; if (ship.loa > l) why.push(`LOA > ${l} m`); if (ship.beam > b) why.push(`B > ${b} m`); if (ship.draft > d) why.push(`T > ${d} m`);
      return `<b>${nm}</b>: ${why.length ? '❌ ' + T.no + ' (' + why.join(', ') + ')' : '✅ ' + T.fits}`;
    }).join(' &nbsp;·&nbsp; ') + '</p>';

    out.innerHTML = h;
    window.__eca = { res, tMgo, tVls, costA, costB };
  }

  document.querySelectorAll('#ecaForm input, #ecaForm select').forEach((el) => el.addEventListener('change', calc));
  $('calc').addEventListener('click', calc);
  $('share').addEventListener('click', () => { writeHash(); navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = T.copied; }); });
  calc();
})();
