/* Voyage Carbon Cost: EU ETS allowances, the FuelEU Maritime penalty and an indicative CII rating for one voyage,
   from the same route network as the Sea Distance Calculator. Needs eca-route-data.js, sea-lanes.js,
   navaltool-data.js, ntchart.js and toolkit.js.
   FuelEU: Regulation (EU) 2023/1805, Annex II default factors (GWP100 CH4 25, N2O 298), Annex IV penalty
   (EUR 2,400 per t of VLSFO-equivalent energy short, 41,000 MJ/t). EU ETS: Directive 2003/87/EC as amended,
   CH4 and N2O from 2026 (GWP100 CH4 28, N2O 265). CII: MEPC.353(78), 354(78) and 338(76) reference lines. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const DATA = NAVALTOOL_DATA, EU = new Set(DATA.euPorts);
  const pname = (k) => (ko ? PORTS[k].ko : PORTS[k].en);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = document.querySelector('script[src*="voyage-carbon.js"]').src.replace(/assets\/js\/voyage-carbon\.js.*$/, '') + (ko ? 'ko/' : '');

  // fuels: lower calorific value (MJ/kg), CO2 factor (t/t), well-to-tank (gCO2e/MJ), methane slip (share of fuel), CH4 and N2O factors (t/t)
  const FUEL = {
    vlsfo: { en: 'VLSFO (0.5% S)', ko: 'VLSFO (황 0.5%)', sen: 'VLSFO', sko: 'VLSFO', lcv: 41.0, cf: 3.151, wtt: 13.2, slip: 0, ch4: 0.00005, n2o: 0.00018, pr: 'pV' },
    hsfo: { en: 'HSFO with scrubber', ko: 'HSFO + 스크러버', sen: 'HSFO + scrubber', sko: 'HSFO + 스크러버', lcv: 40.5, cf: 3.114, wtt: 13.5, slip: 0, ch4: 0.00005, n2o: 0.00018, pr: 'pH' },
    mgo: { en: 'MGO', ko: 'MGO', sen: 'MGO', sko: 'MGO', lcv: 42.7, cf: 3.206, wtt: 14.4, slip: 0, ch4: 0.00005, n2o: 0.00018, pr: 'pM' },
    lngd: { en: 'LNG, 2-stroke diesel cycle', ko: 'LNG, 2행정 디젤 사이클', sen: 'LNG diesel (2-stroke)', sko: 'LNG 디젤 (2행정)', lcv: 49.1, cf: 2.75, wtt: 18.5, slip: 0.002, ch4: 0, n2o: 0.00011, pr: 'pL' },
    lngo: { en: 'LNG, 4-stroke Otto (medium speed)', ko: 'LNG, 4행정 오토 (중속)', sen: 'LNG Otto (4-stroke)', sko: 'LNG 오토 (4행정)', lcv: 49.1, cf: 2.75, wtt: 18.5, slip: 0.031, ch4: 0, n2o: 0.00011, pr: 'pL' },
  };
  const wtw = (u) => u.wtt + ((1 - u.slip) * (u.cf + u.ch4 * 25 + u.n2o * 298) + u.slip * 25) / (u.lcv / 1000);
  const etsFactor = (u, yr) => (yr >= 2026 ? (1 - u.slip) * (u.cf + u.ch4 * 28 + u.n2o * 265) + u.slip * 28 : (1 - u.slip) * u.cf);
  const RED = [[2050, 80], [2045, 62], [2040, 31], [2035, 14.5], [2030, 6], [2025, 2]];
  const target = (yr) => { const r = RED.find((x) => yr >= x[0]); return 91.16 * (1 - (r ? r[1] : 0) / 100); };
  const phase = (yr) => (DATA.ets.phaseIn[yr] !== undefined ? DATA.ets.phaseIn[yr] : yr < 2024 ? 0 : 1);
  // CII (same lines as the CII calculator), capacity in DWT or GT for car carriers
  const CII = {
    container: { u: 'DWT', ref: (x) => ({ a: 1984, c: 0.489, cap: x }), dd: [0.83, 0.94, 1.07, 1.19] },
    bulk: { u: 'DWT', ref: (x) => ({ a: 4745, c: 0.622, cap: Math.min(x, 279000) }), dd: [0.86, 0.94, 1.06, 1.18] },
    tanker: { u: 'DWT', ref: (x) => ({ a: 5247, c: 0.61, cap: x }), dd: [0.82, 0.93, 1.08, 1.28] },
    pctc: { u: 'GT', ref: (x) => (x >= 30000 ? { a: 3627, c: 0.59, cap: Math.min(x, 57700) } : { a: 330, c: 0.329, cap: x }), dd: [0.86, 0.94, 1.06, 1.16] },
  };
  const Z = { 2023: 5, 2024: 7, 2025: 9, 2026: 11, 2027: 13.625, 2028: 16.25, 2029: 18.875, 2030: 21.5 };
  const SHIP = { feeder: ['container', 22000], neo: ['container', 145000], ulcv: ['container', 230000], supramax: ['bulk', 58000], capesize: ['bulk', 180000], mr: ['tanker', 50000], vlcc: ['tanker', 300000], pctc: ['pctc', 60000] };
  const GCOL = { A: '#15803d', B: '#65a30d', C: '#ca8a04', D: '#ea580c', E: '#c62828' };

  const T = ko ? {
    bad: '항구를 찾지 못했어요. 목록에서 골라 주세요.', same: '서로 다른 두 항구를 고르세요.', noRoute: '이 통항로로는 항로를 찾지 못했어요. "자동"을 골라 보세요.',
    hero: '이 항차의 탄소 비용', heroNo: 'EU 탄소 비용 (EU 항구 없음)', ifEU: '한쪽이 EU 항구라면', heroSub: (e) => `EU ETS + FuelEU · 하루 ${e}`, co2: 'CO2 배출', ets: 'EU ETS 배출권', fe: 'FuelEU 벌금', feOk: 'FuelEU 여유분', cii: 'CII 등급 (참고)',
    scope: { 1: 'EU 항구 사이 항해: 배출량 100%가 대상이에요.', 0.5: 'EU 항구로 들어오거나 나가는 항해: 배출량 50%가 대상이에요.', 0: 'EU·EEA 항구가 없어 EU ETS와 FuelEU 비용이 없어요. CII는 그대로 적용돼요.' },
    berth: (d) => `EU 항구 정박 ${d}일분 보조기관 연료는 100% 포함했어요.`,
    ghg: (a, t) => `연료 온실가스 집약도 ${a} gCO2e/MJ, 올해 기준 ${t}`, over: '기준 초과', under: '기준 이내',
    trend: '연도별 탄소 비용 (같은 항차, EUA 가격 고정)', trendY: 'USD', cmp: '연료별 비교 (같은 항차)', fuel: '연료', tons: '연료 t', fcost: '연료비', total: '합계', cheapest: '가장 쌈',
    first: (y) => (y ? `FuelEU: ${y}년부터 기준 초과` : 'FuelEU: 2050년까지 기준 이내'), carbon: '탄소 비용', cmpH: '연료 이름 아래 줄: 기본 계수로 FuelEU 기준을 처음 넘는 해.',
    ciiNote: (y) => `이 항차를 1년 내내 같은 조건으로 반복한다고 본 참고 등급이에요(공선 항해·항구 연료 제외).${y > 2030 ? ' 2031년 이후 감축률은 아직 정해지지 않아 2030년 값을 썼어요.' : ''}`,
    next: '다음 단계', tce: '이 항차의 TCE 수익에 FuelEU 벌금 넣어 보기', eca: '이 항로의 연료·ECA·운하 비용', ciiL: '1년 CII 등급 자세히', reg: '앞으로의 규제 일정', route: '이 항로의 거리·날씨 위험',
    daily: (t) => `하루 연료 ${t} t (주기관 + 보조기관)`, dist: (nm, d) => `${nm} 해리 · 항해 ${d}일`,
    pen: '벌금은 1년 동안 배 전체로 계산돼요. 풀링, 이월(banking), 바이오 연료 혼합으로 줄일 수 있어요.', srcNote: '연료 계수: FuelEU 부속서 II 기본값. 추정치이며 실제 정산은 검증된 MRV 자료로 해요.',
  } : {
    bad: 'Port not recognised. Pick one from the list.', same: 'Choose two different ports.', noRoute: 'No sea route with this passage. Try "Auto".',
    hero: 'Carbon cost of this voyage', heroNo: 'EU carbon cost (no EU port)', ifEU: 'If one end were an EU port', heroSub: (e) => `EU ETS + FuelEU · ${e} a day`, co2: 'CO2 emitted', ets: 'EU ETS allowances', fe: 'FuelEU penalty', feOk: 'FuelEU surplus', cii: 'CII rating (indicative)',
    scope: { 1: 'Voyage between EU/EEA ports: 100% of emissions count.', 0.5: 'Voyage into or out of the EU/EEA: 50% of emissions count.', 0: 'No EU/EEA port on this voyage: no EU ETS or FuelEU cost. CII still applies.' },
    berth: (d) => `Auxiliary fuel for ${d} day(s) at berth in EU ports is counted at 100%.`,
    ghg: (a, t) => `Fuel GHG intensity ${a} gCO2e/MJ vs this year's limit ${t}`, over: 'over the limit', under: 'within the limit',
    trend: 'Carbon cost by year (same voyage, EUA price held)', trendY: 'USD', cmp: 'Fuel comparison (same voyage)', fuel: 'Fuel', tons: 'Fuel t', fcost: 'Fuel cost', total: 'Total', cheapest: 'cheapest',
    first: (y) => (y ? `FuelEU: over the limit from ${y}` : 'FuelEU: within the limit to 2050'), carbon: 'Carbon', cmpH: 'Line under each fuel: the first year its default intensity is over the FuelEU limit.',
    ciiNote: (y) => `assumes the whole year looks like this voyage (no ballast legs or port fuel).${y > 2030 ? ' Reduction factors after 2030 are not set yet, so the 2030 value is used.' : ''}`,
    next: 'Next steps', tce: 'Add this FuelEU penalty to voyage earnings (TCE)', eca: 'Fuel, ECA and canal cost on this route', ciiL: 'Full-year CII rating', reg: 'Rule dates ahead', route: 'Distance and weather risks on this route',
    daily: (t) => `${t} t of fuel a day (main + auxiliary engines)`, dist: (nm, d) => `${nm} nm · ${d} days at sea`,
    pen: 'The penalty is settled per ship per year. Pooling, banking and biofuel blends can reduce it.', srcNote: 'Fuel factors: FuelEU Annex II defaults. Estimates only; real surrender uses verified MRV data.',
  };

  // ---------- ports ----------
  const keys = Object.keys(PORTS).filter((k) => !/^C/.test(k) || PORTS[k].en).sort((a, b) => pname(a).localeCompare(pname(b), ko ? 'ko' : 'en'));
  const label = (k) => `${pname(k)} (${k})`;
  $('portlist').innerHTML = keys.map((k) => `<option value="${esc(label(k))}">`).join('');
  const idx = {}; keys.forEach((k) => { [label(k), PORTS[k].en, PORTS[k].ko, k].forEach((s) => { idx[String(s).toLowerCase()] = k; }); });
  const resolve = (t) => { t = (t || '').trim(); if (!t) return null; const m = t.match(/\(([A-Z0-9]+)\)\s*$/); if (m && PORTS[m[1]]) return m[1];
    return idx[t.toLowerCase()] || keys.find((k) => pname(k).toLowerCase().startsWith(t.toLowerCase()) || PORTS[k].en.toLowerCase().startsWith(t.toLowerCase())) || null; };

  // ---------- ship presets ----------
  const sel = $('ship');
  Object.entries(DATA.ships).forEach(([k, s]) => sel.add(new Option(ko ? s.ko : s.en, k)));
  function preset(k) {
    const s = DATA.ships[k]; if (!s) return;
    $('v').value = s.v; $('vref').value = s.v; $('mref').value = s.me; $('aux').value = s.aux; $('cap').value = SHIP[k][1];
    $('capU').textContent = CII[SHIP[k][0]].u;
  }
  const yrSel = $('year'); for (let y = 2025; y <= 2035; y++) yrSel.add(new Option(String(y), String(y)));
  Object.entries(FUEL).forEach(([k, u]) => $('fuel').add(new Option(ko ? u.ko : u.en, k)));

  // ---------- model ----------
  function route(a, b, pass) {
    const r = findRoute(a, b, pass); if (!r) return null;
    let nm = 0; for (let j = 0; j < r.path.length - 1; j++) { const ep = edgePts(r.path[j], r.path[j + 1]); for (let q = 0; q < ep.length - 1; q++) nm += dist(ep[q], ep[q + 1]); }
    return { nm, suez: r.path.includes('SUEZ'), panama: r.path.includes('PAN_A') && r.path.includes('PAN_P'), cape: r.path.includes('CAPE') };
  }
  // one voyage with fuel key fk in year yr: tonnes in VLSFO energy terms are converted by calorific value
  function voyage(base, fk, yr) {
    const u = FUEL[fk], k = 41.0 / u.lcv, eua = num('eua') * (num('fx') || 1), price = num(u.pr) || 0;
    const sea = base.days * base.daily * k, berth = base.berthEU * num('aux') * k, berthAll = base.berthAll * num('aux') * k;
    const inScope = sea * base.share + berth;                                     // tonnes of this fuel counted for ETS/FuelEU
    const co2 = (sea + berthAll) * (1 - u.slip) * u.cf;
    const etsT = inScope * etsFactor(u, yr) * phase(yr), ets = etsT * eua;
    const g = wtw(u), tg = target(yr), E = inScope * u.lcv * 1000;               // MJ
    const cb = (tg - g) * E;                                                      // gCO2e, negative = deficit
    const pen = cb < 0 ? -cb / (g * 41000) * 2400 * (num('fx') || 1) : 0;         // USD
    const fuelCost = (sea + berthAll) * price;
    return { fk, u, sea, co2, etsT, ets, g, tg, cb, pen, fuelCost, total: ets + pen, all: fuelCost + ets + pen };
  }
  function ciiOf(base, co2, yr) {
    const t = CII[SHIP[sel.value] ? SHIP[sel.value][0] : 'bulk'], cap = num('cap'); if (!(cap > 0) || !(base.nm > 0)) return null;
    const r = t.ref(cap), req = r.a * Math.pow(r.cap, -r.c) * (1 - (Z[Math.min(2030, Math.max(2023, yr))]) / 100);
    const att = co2 * 1e6 / (cap * base.nm), q = att / req;
    const g = ['A', 'B', 'C', 'D'].find((x, i) => q <= t.dd[i]) || 'E';
    return { att, req, g };
  }

  const usd = (x) => '$' + f(Math.round(x));
  const usdS = (x) => (Math.abs(x) >= 1e6 ? '$' + f(x / 1e6, 2) + 'M' : Math.abs(x) >= 1e4 ? '$' + f(x / 1e3, 0) + 'k' : usd(x));
  const out = $('out'), st = NT.state($('vcForm'));
  function calc() {
    const a = resolve($('from').value), b = resolve($('to').value);
    if (!a || !b) { out.innerHTML = `<p class="msg">${T.bad}</p>`; return; }
    if (a === b) { out.innerHTML = `<p class="msg">${T.same}</p>`; return; }
    const r = route(a, b, $('pass').value);
    if (!r) { out.innerHTML = `<p class="msg">${T.noRoute}</p>`; return; }
    st.save();
    const V = num('v') || 1, yr = +$('year').value, pd = Math.max(0, num('pd') || 0);
    const daily = (num('mref') || 0) * Math.pow(V / (num('vref') || V), 3) + (num('aux') || 0);
    const nEU = (EU.has(a) ? 1 : 0) + (EU.has(b) ? 1 : 0);
    const base = { nm: r.nm, days: r.nm / V / 24, daily, share: nEU === 2 ? 1 : nEU ? 0.5 : 0, berthEU: pd * nEU, berthAll: pd * 2 };
    const fk = $('fuel').value, x = voyage(base, fk, yr), c = ciiOf(base, x.co2, yr);
    const ifEU = base.share ? null : voyage(Object.assign({}, base, { share: 0.5, berthEU: pd }), fk, yr);
    let h = `<div class="grid kpis vc-kpis">${stat(usd(x.total), base.share ? T.hero : T.heroNo, true)}${stat(f(x.co2) + ' t', T.co2)}` +
      (base.share ? stat(usd(x.ets), `${T.ets} · ${f(x.etsT)} t CO2e`) + (x.cb < 0 ? stat(usd(x.pen), T.fe) : stat(f(x.cb / 1e6) + ' t CO2e', T.feOk)) : stat(usd(ifEU.total), T.ifEU)) +
      (c ? `<div class="stat"><b style="color:${GCOL[c.g]}">${c.g}</b><span>${T.cii} · ${f(c.att, 2)} / ${f(c.req, 2)}</span></div>` : '') + '</div>';
    h += `<p class="hint">${T.heroSub(usd(x.total / Math.max(base.days, 0.01)))} · ${T.dist(f(r.nm), f(base.days, 1))} · ${T.daily(f(daily, 1))}</p>`;
    h += `<p class="vc-scope">${T.scope[base.share]}${base.berthEU ? ' ' + T.berth(base.berthEU) : ''}</p>`;
    if (base.share) h += `<p class="vc-ghg">${T.ghg(f(x.g, 2), f(x.tg, 2))}: <b class="${x.cb < 0 ? 'bad' : 'ok'}">${x.cb < 0 ? T.over : T.under}</b></p>`;
    // trend by year
    if (base.share) h += `<h3>${T.trend}</h3><div id="vcTrend"></div>`;
    // fuel comparison
    const all = Object.keys(FUEL).map((k) => voyage(base, k, yr)), best = Math.min(...all.map((y) => y.all));
    const yrs = [2025, 2030, 2035, 2040, 2045, 2050], firstOver = (k) => yrs.find((q) => target(q) < wtw(FUEL[k]));
    h += `<h3>${T.cmp} · ${yr}</h3><div class="tablewrap"><table class="vc-cmp"><tr><th>${T.fuel}</th><th class="num h">${T.tons}</th><th class="num">${T.fcost}</th><th class="num h">EU ETS</th><th class="num h">FuelEU</th><th class="num m">${T.carbon}</th><th class="num">${T.total}</th></tr>` +
      all.map((y) => `<tr${y.fk === fk ? ' class="on"' : ''}><td><b>${esc(ko ? y.u.sko : y.u.sen)}</b>${y.all === best ? ` <span class="vc-best">${T.cheapest}</span>` : ''}<small>${esc(T.first(firstOver(y.fk)))}</small></td><td class="num h">${f(y.sea)}</td><td class="num">${usdS(y.fuelCost)}</td><td class="num h">${usdS(y.ets)}</td><td class="num h">${usdS(y.pen)}</td><td class="num m">${usdS(y.total)}</td><td class="num"><b>${usdS(y.all)}</b></td></tr>`).join('') + `</table></div><p class="hint">${T.cmpH}</p>`;
    if (c) h += `<p class="hint">${T.cii}: ${T.ciiNote(yr)}</p>`;
    if (base.share) h += `<p class="hint">${T.pen} ${T.srcNote}</p>`;
    // next steps
    const tq = new URLSearchParams({ lp: a, dp: b, vL: V, cL: f(daily - (num('aux') || 0), 1).replace(/,/g, ''), pass: $('pass').value, misc: Math.round(x.pen), ets: base.share ? 1 : 0, src: 'carbon' });
    const eq = new URLSearchParams({ from: a, to: b, pass: $('pass').value, speed: V, date: `${yr}-06-01` });
    const cq = new URLSearchParams({ type: SHIP[sel.value] ? SHIP[sel.value][0] : 'bulk', cap: num('cap') || '', year: Math.min(2030, yr), dist: Math.round(r.nm * 8), src: 'eca', voy: 8 });
    const fkey = { vlsfo: 'f_lfo', hsfo: 'f_hfo', mgo: 'f_mgo', lngd: 'f_lng', lngo: 'f_lng' }[fk];
    ['f_lfo', 'f_hfo', 'f_mgo', 'f_lng', 'f_lpg', 'f_meoh'].forEach((q) => cq.set(q, q === fkey ? Math.round((x.sea) * 8) : ''));
    const rs = window.NT_ROUTES && (NT_ROUTES[a + '-' + b] || NT_ROUTES[b + '-' + a]);
    h += `<h3>${T.next}</h3><div class="rt-next">` +
      `<a href="${P}tce-calculator/#${tq}">${T.tce} →</a><a href="${P}eca-route-planner/#${eq}">${T.eca} →</a><a href="${P}cii-calculator/#${cq}">${T.ciiL} →</a>` +
      (rs ? `<a href="${P}sea-distance/${rs}/">${T.route} →</a>` : `<a href="${P}sea-distance/#from=${a}&to=${b}">${T.route} →</a>`) + `<a href="${P}regulation-timeline/">${T.reg} →</a></div>`;
    out.innerHTML = h;
    if (base.share && window.NTChart) {
      const ys = []; for (let y = 2025; y <= 2035; y++) ys.push(y);
      const vs = ys.map((y) => voyage(base, fk, y));
      NTChart.cols($('vcTrend'), { cats: ys.map(String), yLabel: T.trendY, hlIndex: ys.indexOf(yr), height: 220, unit: 'USD',
        fmt: (v) => (v >= 1e6 ? f(v / 1e6, 1) + 'M' : v >= 1e3 ? f(v / 1e3, 0) + 'k' : f(v)),
        series: [{ name: 'EU ETS', values: vs.map((v) => v.ets) }, { name: 'FuelEU', values: vs.map((v) => v.pen) }] });
    }
  }

  // ---------- events and state ----------
  const restored = st.load();
  if (!restored || !$('from').value) {
    $('from').value = label('SHA'); $('to').value = label('RTM'); sel.value = 'neo'; preset('neo'); $('fuel').value = 'vlsfo';
    $('year').value = String(Math.min(2035, Math.max(2025, new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0)))); $('pd').value = 1;
    $('eua').value = DATA.ets.euaEur; $('fx').value = DATA.ets.eurUsd;
    $('pV').value = DATA.prices.vlsfo; $('pH').value = DATA.prices.hsfo; $('pM').value = DATA.prices.mgo; $('pL').value = 620;
  } else {
    ['from', 'to'].forEach((k) => { const c = resolve($(k).value); if (c) $(k).value = label(c); });
    const hp = new URLSearchParams(location.hash.slice(1));
    if (!hp.has('ship')) sel.value = 'neo';
    if (!hp.has('mref')) { const v = hp.get('v'); preset(sel.value); if (v) $('v').value = v; }
    if (!hp.has('year')) $('year').value = String(Math.min(2035, Math.max(2025, new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0))));
    if ($('pd').value === '') $('pd').value = 1;
    ['pV', 'pH', 'pM'].forEach((k, i) => { if (!$(k).value) $(k).value = DATA.prices[['vlsfo', 'hsfo', 'mgo'][i]]; }); if (!$('pL').value) $('pL').value = 620;
    if (!$('eua').value) $('eua').value = DATA.ets.euaEur;
    if (!$('fx').value) $('fx').value = DATA.ets.eurUsd;
    $('capU').textContent = CII[SHIP[sel.value] ? SHIP[sel.value][0] : 'bulk'].u;
  }
  sel.addEventListener('change', () => { preset(sel.value); calc(); });
  $('swap').addEventListener('click', () => { const t = $('from').value; $('from').value = $('to').value; $('to').value = t; calc(); });
  let tm; $('vcForm').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(calc, 250); });
  $('vcForm').addEventListener('change', calc);
  document.querySelectorAll('[data-pair]').forEach((bt) => bt.addEventListener('click', () => { const [p, q] = bt.dataset.pair.split('-'); $('from').value = label(p); $('to').value = label(q); calc(); }));
  NT.share($('share'));
  calc();
})();
