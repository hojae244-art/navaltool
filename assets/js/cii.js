/* CII (Carbon Intensity Indicator) attained vs required and A-E rating.
   Reference lines: MEPC.353(78) (G2). Reduction factors: MEPC.338(76) as amended by MEPC.400(83) (G3).
   Rating boundaries: MEPC.354(78) (G4). CO2 factors: MEPC.364(79) (EEDI/CII Cf). */
(function () {
  const { ko, $, num, f, stat } = NT;
  // type: [label en, label ko, capacity unit, fn(cap) -> {a, c, capUsed}, dd fn(cap)]
  const TYPES = {
    bulk: ['Bulk carrier', '벌크선', 'DWT', (x) => ({ a: 4745, c: 0.622, cap: Math.min(x, 279000) }), () => [0.86, 0.94, 1.06, 1.18]],
    gas: ['Gas carrier (LPG etc.)', '가스 운반선 (LPG 등)', 'DWT', (x) => (x >= 65000 ? { a: 14405e7, c: 2.071, cap: x } : { a: 8104, c: 0.639, cap: x }), (x) => (x >= 65000 ? [0.81, 0.91, 1.12, 1.44] : [0.85, 0.95, 1.06, 1.25])],
    tanker: ['Tanker', '탱커', 'DWT', (x) => ({ a: 5247, c: 0.61, cap: x }), () => [0.82, 0.93, 1.08, 1.28]],
    container: ['Container ship', '컨테이너선', 'DWT', (x) => ({ a: 1984, c: 0.489, cap: x }), () => [0.83, 0.94, 1.07, 1.19]],
    general: ['General cargo ship', '일반 화물선', 'DWT', (x) => (x >= 20000 ? { a: 31948, c: 0.792, cap: x } : { a: 588, c: 0.3885, cap: x }), () => [0.83, 0.94, 1.06, 1.19]],
    reefer: ['Refrigerated cargo carrier', '냉동 화물선', 'DWT', (x) => ({ a: 4600, c: 0.557, cap: x }), () => [0.78, 0.91, 1.07, 1.20]],
    combo: ['Combination carrier', '겸용선', 'DWT', (x) => ({ a: 5119, c: 0.622, cap: x }), () => [0.87, 0.96, 1.06, 1.14]],
    lng: ['LNG carrier', 'LNG 운반선', 'DWT', (x) => (x >= 100000 ? { a: 9.827, c: 0, cap: x } : { a: 14479e10, c: 2.673, cap: Math.max(x, 65000) }), (x) => (x >= 100000 ? [0.89, 0.98, 1.06, 1.13] : [0.78, 0.92, 1.10, 1.37])],
    pctc: ['Ro-ro cargo ship (vehicle carrier)', '자동차 운반선 (PCTC)', 'GT', (x) => (x >= 30000 ? { a: 3627, c: 0.59, cap: Math.min(x, 57700) } : { a: 330, c: 0.329, cap: x }), () => [0.86, 0.94, 1.06, 1.16]],
    roro: ['Ro-ro cargo ship', '로로 화물선', 'DWT', (x) => ({ a: 1967, c: 0.485, cap: x }), () => [0.66, 0.90, 1.11, 1.37]],
    ropax: ['Ro-ro passenger ship', '로로 여객선 (카페리)', 'GT', (x) => ({ a: 2023, c: 0.46, cap: x }), () => [0.72, 0.90, 1.12, 1.41]],
    cruise: ['Cruise passenger ship', '크루즈선', 'GT', (x) => ({ a: 930, c: 0.383, cap: x }), () => [0.87, 0.95, 1.06, 1.16]]
  };
  const Z = { 2023: 5, 2024: 7, 2025: 9, 2026: 11, 2027: 13.625, 2028: 16.25, 2029: 18.875, 2030: 21.5 };
  const FUELS = [['hfo', 'HFO', 3.114], ['lfo', 'LFO / VLSFO', 3.151], ['mgo', 'MGO / MDO', 3.206], ['lng', 'LNG', 2.75], ['lpg', 'LPG (propane)', 3.0], ['meoh', 'Methanol', 1.375]];
  const COL = { A: '#15803d', B: '#65a30d', C: '#ca8a04', D: '#ea580c', E: '#c62828' };
  const T = ko ? {
    fill: '선종, 재화중량(또는 GT), 연간 항해 거리, 연료 소모량을 입력하세요.', att: '달성 CII', req: '요구 CII', rating: '등급',
    ratio: '요구치 대비', co2: '연간 CO2', unit: 'gCO2/(용량·해리)', ys: '연도별 등급 전망 (같은 운항일 때)', yr: '연도', z: '감축률',
    reqc: '요구 CII', band: 'A / B / C / D 경계', grade: '등급', need: 'C 등급 유지에 필요한 CO2 감축', ok: '이번 연도 C 이상입니다.',
    sup: '이 값보다 낮으면 등급이 오릅니다', plan: 'D 등급 3년 연속 또는 E 등급 1회면 SEEMP에 시정 조치 계획을 넣어야 합니다.',
    speedcut: '속력만 줄여서 C를 맞추려면', speedNote: '(같은 거리, 연료 ∝ 속력² 가정)', cap: '용량', capped: '규정 상한 적용'
  } : {
    fill: 'Enter ship type, deadweight (or GT), annual distance and fuel burned.', att: 'Attained CII', req: 'Required CII', rating: 'Rating',
    ratio: 'vs required', co2: 'Annual CO2', unit: 'gCO2 per capacity-nm', ys: 'Rating outlook by year (same operation)', yr: 'Year', z: 'Reduction',
    reqc: 'Required CII', band: 'A / B / C / D boundaries', grade: 'Rating', need: 'CO2 cut needed to stay at C', ok: 'Rated C or better this year.',
    sup: 'stay below this to move up a grade', plan: 'Three years at D, or one year at E, requires a corrective action plan in the SEEMP.',
    speedcut: 'Speed reduction alone to reach C', speedNote: '(same distance, fuel ∝ speed² assumed)', cap: 'Capacity', capped: 'regulatory cap applied'
  };
  // build fuel rows + type select
  const sel = $('type');
  Object.entries(TYPES).forEach(([k, t]) => sel.add(new Option(ko ? t[1] : t[0], k)));
  sel.value = 'bulk';
  const fb = $('fuels');
  fb.innerHTML = FUELS.map(([id, n, cf]) => `<div><label for="f_${id}">${n} (t)<span class="hint"> Cf ${cf}</span></label><input id="f_${id}" type="number" min="0" step="1"></div>`).join('');
  function capLabel() { const u = TYPES[sel.value][2]; $('capLab').textContent = u === 'GT' ? (ko ? '총톤수 (GT)' : 'Gross tonnage (GT)') : (ko ? '재화중량 (DWT)' : 'Deadweight (DWT)'); }
  sel.addEventListener('change', capLabel);
  const grade = (att, req, d) => { const r = att / req; return r <= d[0] ? 'A' : r <= d[1] ? 'B' : r <= d[2] ? 'C' : r <= d[3] ? 'D' : 'E'; };
  const pill = (g) => `<span style="display:inline-block;min-width:30px;text-align:center;padding:2px 8px;border-radius:7px;background:${COL[g]};color:#fff;font-weight:800">${g}</span>`;

  $('calc').onclick = () => {
    capLabel();
    const t = TYPES[sel.value], capIn = num('cap'), dist = num('dist'), year = +$('year').value;
    let co2 = 0; FUELS.forEach(([id, , cf]) => { co2 += (num('f_' + id) || 0) * cf; });
    const out = $('out');
    if (!(capIn > 0 && dist > 0 && co2 > 0)) { out.innerHTML = `<div class="msg">${T.fill}</div>`; return; }
    const ref = t[3](capIn), d = t[4](capIn).map((x) => x);
    // CII uses the capacity in the reference line (capped where the guideline says so)
    const attCap = capIn;
    const att = co2 * 1e6 / (attCap * dist);
    const refV = ref.a * Math.pow(ref.cap, -ref.c);
    const reqY = (y) => refV * (1 - Z[y] / 100);
    const req = reqY(year), g = grade(att, req, d);
    let h = '<div class="grid kpis">' +
      `<div class="stat hl"><b>${pill(g)} </b><span>${T.rating} ${year}</span></div>` +
      stat(f(att, 2), `${T.att} · ${T.unit}`) + stat(f(req, 2), `${T.req} ${year}`) +
      stat(f(att / req * 100) + '%', T.ratio) + stat(f(co2) + ' t', T.co2) + '</div>';
    if (ref.cap !== capIn) h += `<p class="hint">${T.cap} (${T.req}): ${f(ref.cap)} ${t[2]} · ${T.capped}</p>`;
    // boundaries
    const bnd = d.map((x) => req * x);
    h += `<p style="margin-top:12px">${T.band}: <b>${bnd.map((x) => f(x, 2)).join(' / ')}</b> <span class="hint">(${T.sup})</span></p>`;
    if (['A', 'B', 'C'].includes(g)) h += `<p>✅ ${T.ok}</p>`;
    else {
      const cut = 1 - bnd[2] / att, vcut = 1 - Math.sqrt(1 - cut);
      h += `<div class="msg">⚠️ ${T.need}: <b>${f(cut * 100, 1)}%</b> (${f(co2 * cut)} t). ${T.speedcut}: <b>−${f(vcut * 100, 1)}%</b> ${T.speedNote}. ${T.plan}</div>`;
    }
    let rows = '';
    for (const y of Object.keys(Z)) {
      const r = reqY(+y), gy = grade(att, r, d);
      rows += `<tr${+y === year ? ' class="best"' : ''}><td>${y}</td><td class="num">${Z[y]}%</td><td class="num">${f(r, 2)}</td><td class="num">${d.map((x) => f(r * x, 2)).join(' / ')}</td><td class="num">${pill(gy)}</td></tr>`;
    }
    h += `<h3>${T.ys}</h3><div class="tablewrap"><table class="nw"><tr><th>${T.yr}</th><th class="num">${T.z}</th><th class="num">${T.reqc}</th><th class="num">${T.band}</th><th class="num">${T.grade}</th></tr>${rows}</table></div>`;
    // rating scale bar
    const lo = Math.min(att, bnd[0]) * 0.8, max = Math.max(att, bnd[3]) * 1.12, x = (v) => Math.max(0, Math.min(100, (v - lo) / (max - lo) * 100));
    let bar = '<div style="position:relative;height:30px;border-radius:8px;overflow:hidden;display:flex;margin:16px 0 4px">';
    let prev = 0; ['A', 'B', 'C', 'D'].forEach((k, i) => { bar += `<div style="width:${x(bnd[i]) - prev}%;background:${COL[k]};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">${k}</div>`; prev = x(bnd[i]); });
    bar += `<div style="flex:1;background:${COL.E};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">E</div></div>`;
    bar += `<div style="position:relative;height:22px"><div style="position:absolute;left:calc(${x(att)}% - 7px);top:0;font-size:.85rem">▲ <b>${f(att, 2)}</b></div></div>`;
    out.innerHTML = h.replace('<h3>', bar + '<h3>');
    st.save();
  };
  const st = NT.state($('form'));
  st.load(); capLabel();
  NT.share($('share'));
  $('calc').click();
})();
