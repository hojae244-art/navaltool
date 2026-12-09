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
    speedcut: '속력만 줄여서 C를 맞추려면', speedNote: '(같은 거리, 연료 ∝ 속력² 가정)', cap: '용량', capped: '규정 상한 적용',
    chartT: '2023~2030년 요구 CII와 등급 구간', chartNote: '파란 선은 올해 운항을 그대로 유지했을 때의 달성 CII예요. 아래 칸은 해마다 받게 될 등급이에요.',
    ax: 'CII (gCO2/용량·해리)', bandsLeg: 'A~E 등급 구간', cutT: '연도별 C 등급 유지에 필요한 CO2 감축', cutAx: 'CO2 감축 (%)',
    cutNote: '올해 운항 기준 추정치예요. 속력 감축률은 표에 있어요(같은 거리, 연료 ∝ 속력² 가정).', cutNone: '지금처럼 운항해도 2030년까지 C 등급 이상이에요.',
    cutCo2: 'C 유지 CO2 감축', cutV: '또는 속력 감축'
  } : {
    fill: 'Enter ship type, deadweight (or GT), annual distance and fuel burned.', att: 'Attained CII', req: 'Required CII', rating: 'Rating',
    ratio: 'vs required', co2: 'Annual CO2', unit: 'gCO2 per capacity-nm', ys: 'Rating outlook by year (same operation)', yr: 'Year', z: 'Reduction',
    reqc: 'Required CII', band: 'A / B / C / D boundaries', grade: 'Rating', need: 'CO2 cut needed to stay at C', ok: 'Rated C or better this year.',
    sup: 'stay below this to move up a grade', plan: 'Three years at D, or one year at E, requires a corrective action plan in the SEEMP.',
    speedcut: 'Speed reduction alone to reach C', speedNote: '(same distance, fuel ∝ speed² assumed)', cap: 'Capacity', capped: 'regulatory cap applied',
    chartT: 'Required CII and rating bands, 2023–2030', chartNote: 'The blue line is your attained CII if this year\'s operation stays the same. The boxes below show the rating it would get each year.',
    ax: 'CII (gCO2 per capacity-nm)', bandsLeg: 'A–E rating bands', cutT: 'CO2 cut needed to stay at C, by year', cutAx: 'CO2 cut (%)',
    cutNote: 'Estimate based on this year\'s operation. The speed cut is in the table (same distance, fuel ∝ speed² assumed).', cutNone: 'At the current operation the ship stays at C or better through 2030.',
    cutCo2: 'CO2 cut for C', cutV: 'or speed cut'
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

  // Year-by-year chart: shaded A-E bands (they step down every year), required CII line, attained CII line.
  // NTChart.line only supports constant horizontal bands, so this small chart is drawn here in the same style.
  function bandChart(el, yrs, att, year) {
    const W = 560, H = 270, m = { l: 52, r: 30, t: 14, b: 46 }, pw = W - m.l - m.r, ph = H - m.t - m.b, n = yrs.length;
    const INK = '#0b2545', INK2 = '#5b6b7f', GRID = '#e6ecf3', BLUE = '#257de0';
    let lo = Math.min(att, ...yrs.map((o) => o.b[0])) * 0.85, hi = Math.max(att, ...yrs.map((o) => o.b[3])) * 1.12;
    const tk = NTChart.ticks(lo, hi); lo = Math.max(0, tk[0]); hi = tk[tk.length - 1];
    const step = pw / n, X = (i) => m.l + step * i, Y = (v) => m.t + ph - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * ph;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${T.chartT}">`;
    yrs.forEach((o, i) => {
      const e = [lo, ...o.b, hi];
      ['A', 'B', 'C', 'D', 'E'].forEach((k, j) => { const y1 = Y(e[j + 1]), y0 = Y(e[j]); if (y0 - y1 > 0) g += `<rect x="${X(i)}" y="${y1}" width="${step + 0.5}" height="${y0 - y1}" fill="${COL[k]}" opacity="${o.y === year ? .3 : .17}"/>`; });
    });
    tk.filter((v) => v >= lo && v <= hi).forEach((v) => { g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}" opacity=".7"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${INK2}">${f(v, v < 10 ? 1 : 0)}</text>`; });
    // band letters in the right margin, centred on the last year's bands
    const eN = [lo, ...yrs[n - 1].b, hi];
    ['A', 'B', 'C', 'D', 'E'].forEach((k, j) => { const yc = (Y(eN[j]) + Y(eN[j + 1])) / 2; if (Y(eN[j]) - Y(eN[j + 1]) > 12) g += `<text x="${m.l + pw + 8}" y="${yc + 4}" font-size="11" font-weight="700" fill="${INK2}">${k}</text>`; });
    // required CII (step line through each year)
    let dr = ''; yrs.forEach((o, i) => { dr += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(o.r).toFixed(1) + 'L' + X(i + 1).toFixed(1) + ' ' + Y(o.r).toFixed(1); });
    g += `<path d="${dr}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    // attained CII (same every year if operation is unchanged)
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(att)}" y2="${Y(att)}" stroke="${BLUE}" stroke-width="2.2"/>`;
    yrs.forEach((o, i) => {
      const cx = X(i) + step / 2, cur = o.y === year;
      g += `<circle cx="${cx}" cy="${Y(att)}" r="${cur ? 5.5 : 3.5}" fill="${cur ? INK : BLUE}" stroke="#fff" stroke-width="${cur ? 2 : 1.5}"/>`;
      g += `<text x="${cx}" y="${m.t + ph + 15}" text-anchor="middle" font-size="11" fill="${INK2}"${cur ? ' font-weight="700"' : ''}>${o.y}</text>`;
      g += `<rect x="${cx - 11}" y="${m.t + ph + 21}" width="22" height="16" rx="4" fill="${COL[o.g]}"/><text x="${cx}" y="${m.t + ph + 33}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${o.g}</text>`;
    });
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${m.t + ph}" y2="${m.t + ph}" stroke="#c5d1df"/>`;
    g += `<text x="12" y="${m.t + ph / 2}" text-anchor="middle" font-size="12" fill="${INK2}" transform="rotate(-90 12 ${m.t + ph / 2})">${T.ax}</text>`;
    g += `<line class="ntc-x" x1="0" x2="0" y1="${m.t}" y2="${m.t + ph}" stroke="${INK2}" visibility="hidden"/>`;
    g += `<rect class="ntc-hit" x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
    el.innerHTML = `<div class="ntc-host">${g}<div class="ntc-tip" hidden></div></div>` +
      `<div class="ntc-legend"><span><i style="background:${BLUE}"></i>${T.att}</span><span><i style="background:repeating-linear-gradient(90deg,${INK} 0 5px,transparent 5px 8px)"></i>${T.req}</span><span><i style="background:linear-gradient(90deg,${COL.A},${COL.C},${COL.E})"></i>${T.bandsLeg}</span></div>`;
    const host = el.querySelector('.ntc-host'), svg = host.querySelector('svg'), tip = host.querySelector('.ntc-tip'), cl = svg.querySelector('.ntc-x');
    const move = (ev) => {
      const r = svg.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev;
      const i = Math.max(0, Math.min(n - 1, Math.floor(((pt.clientX - r.left) / r.width * W - m.l) / step))), o = yrs[i], cx = X(i) + step / 2;
      cl.setAttribute('x1', cx); cl.setAttribute('x2', cx); cl.setAttribute('visibility', 'visible');
      tip.innerHTML = `<div class="ntc-th">${o.y} · ${T.z} ${Z[o.y]}%</div><div>${T.req}: <b>${f(o.r, 2)}</b></div><div>${T.att}: <b>${f(att, 2)}</b> → ${pill(o.g)}</div><div>C ≤ <b>${f(o.b[2], 2)}</b></div>`;
      tip.hidden = false;
      const w = tip.offsetWidth, px = cx / W * r.width; let lx = px + 12; if (lx + w > r.width) lx = px - w - 12; if (lx < 0) lx = 0;
      tip.style.left = lx + 'px'; tip.style.top = Math.max(0, pt.clientY - r.top - tip.offsetHeight - 10) + 'px';
    };
    const hide = () => { tip.hidden = true; cl.setAttribute('visibility', 'hidden'); };
    const hit = svg.querySelector('.ntc-hit');
    hit.addEventListener('mousemove', move); hit.addEventListener('mouseleave', hide);
    hit.addEventListener('touchstart', move, { passive: true }); hit.addEventListener('touchmove', move, { passive: true });
  }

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
    // per-year outlook: required CII, boundaries, grade if unchanged, cut needed to reach C
    const years = Object.keys(Z).map(Number);
    const yrs = years.map((y) => {
      const r = reqY(y), b = d.map((x) => r * x), cut = Math.max(0, 1 - b[2] / att);
      return { y, r, b, g: grade(att, r, d), cut, vcut: 1 - Math.sqrt(1 - cut) };
    });
    let rows = '';
    yrs.forEach((o) => {
      rows += `<tr${o.y === year ? ' class="best"' : ''}><td>${o.y}</td><td class="num">${Z[o.y]}%</td><td class="num">${f(o.r, 2)}</td><td class="num">${o.b.map((x) => f(x, 2)).join(' / ')}</td><td class="num">${pill(o.g)}</td>` +
        `<td class="num">${o.cut > 0 ? '−' + f(o.cut * 100, 1) + '%' : '–'}</td><td class="num">${o.cut > 0 ? '−' + f(o.vcut * 100, 1) + '%' : '–'}</td></tr>`;
    });
    h += `<h3>${T.chartT}</h3><div id="ciiBands"></div><p class="hint">${T.chartNote}</p>`;
    const anyCut = yrs.some((o) => o.cut > 0);
    h += `<h3>${T.cutT}</h3>` + (anyCut ? `<div id="ciiCut"></div><p class="hint">${T.cutNote}</p>` : `<p>✅ ${T.cutNone}</p>`);
    h += `<h3>${T.ys}</h3><div class="tablewrap"><table class="nw"><tr><th>${T.yr}</th><th class="num">${T.z}</th><th class="num">${T.reqc}</th><th class="num">${T.band}</th><th class="num">${T.grade}</th><th class="num">${T.cutCo2}</th><th class="num">${T.cutV}</th></tr>${rows}</table></div>`;
    // rating scale bar
    const lo = Math.min(att, bnd[0]) * 0.8, max = Math.max(att, bnd[3]) * 1.12, x = (v) => Math.max(0, Math.min(100, (v - lo) / (max - lo) * 100));
    let bar = '<div style="position:relative;height:30px;border-radius:8px;overflow:hidden;display:flex;margin:16px 0 4px">';
    let prev = 0; ['A', 'B', 'C', 'D'].forEach((k, i) => { bar += `<div style="width:${x(bnd[i]) - prev}%;background:${COL[k]};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">${k}</div>`; prev = x(bnd[i]); });
    bar += `<div style="flex:1;background:${COL.E};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">E</div></div>`;
    bar += `<div style="position:relative;height:22px"><div style="position:absolute;left:calc(${x(att)}% - 7px);top:0;font-size:.85rem">▲ <b>${f(att, 2)}</b></div></div>`;
    out.innerHTML = h.replace('<h3>', bar + '<h3>');
    bandChart($('ciiBands'), yrs, att, year);
    if (anyCut && window.NTChart) {
      NTChart.cols($('ciiCut'), {
        cats: yrs.map((o) => String(o.y)), series: [{ name: T.cutCo2, values: yrs.map((o) => +(o.cut * 100).toFixed(2)) }],
        hlIndex: years.indexOf(year), unit: '%', yLabel: T.cutAx, height: 190, fmt: (v) => f(v, v % 1 ? 1 : 0)
      });
    }
    st.save();
  };
  const st = NT.state($('form'));
  st.load(); capLabel();
  NT.share($('share'));
  $('calc').click();
})();
