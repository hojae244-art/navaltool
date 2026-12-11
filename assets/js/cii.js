/* CII (Carbon Intensity Indicator) attained vs required and A-E rating.
   Reference lines: MEPC.353(78) (G2). Reduction factors: MEPC.338(76) as amended by MEPC.400(83) (G3).
   Rating boundaries: MEPC.354(78) (G4). CO2 factors and lower calorific values: MEPC.364(79).
   Hand-off: other tools can open this page with #type=..&cap=..&dist=..&f_lfo=.. (any form field id) and src=eca&voy=N. */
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
    // MEPC.353(78) prints a = 14479E10 for 65,000-100,000 DWT and 14779E10 (capacity fixed at 65,000) below 65,000 DWT
    lng: ['LNG carrier', 'LNG 운반선', 'DWT', (x) => (x >= 100000 ? { a: 9.827, c: 0, cap: x } : x >= 65000 ? { a: 14479e10, c: 2.673, cap: x } : { a: 14779e10, c: 2.673, cap: 65000 }), (x) => (x >= 100000 ? [0.89, 0.98, 1.06, 1.13] : [0.78, 0.92, 1.10, 1.37])],
    pctc: ['Ro-ro cargo ship (vehicle carrier)', '자동차 운반선 (PCTC)', 'GT', (x) => (x >= 30000 ? { a: 3627, c: 0.59, cap: Math.min(x, 57700) } : { a: 330, c: 0.329, cap: x }), () => [0.86, 0.94, 1.06, 1.16]],
    roro: ['Ro-ro cargo ship', '로로 화물선', 'GT', (x) => ({ a: 1967, c: 0.485, cap: x }), () => [0.76, 0.89, 1.08, 1.27]],
    ropax: ['Ro-ro passenger ship', '로로 여객선 (카페리)', 'GT', (x) => ({ a: 2023, c: 0.46, cap: x }), () => [0.76, 0.92, 1.14, 1.30]],
    hsc: ['High-speed passenger craft (SOLAS ch. X)', '고속 여객선 (SOLAS 제X장)', 'GT', (x) => ({ a: 4196, c: 0.46, cap: x }), () => [0.76, 0.92, 1.14, 1.30]],
    cruise: ['Cruise passenger ship', '크루즈선', 'GT', (x) => ({ a: 930, c: 0.383, cap: x }), () => [0.87, 0.95, 1.06, 1.16]]
  };
  const Z = { 2023: 5, 2024: 7, 2025: 9, 2026: 11, 2027: 13.625, 2028: 16.25, 2029: 18.875, 2030: 21.5 };
  // [id, label, Cf (t CO2 / t fuel), lower calorific value (MJ/kg)]
  const FUELS = [['hfo', 'HFO', 3.114, 40.2], ['lfo', 'LFO / VLSFO', 3.151, 41.2], ['mgo', 'MGO / MDO', 3.206, 42.7], ['lng', 'LNG', 2.75, 48.0], ['lpg', 'LPG (propane)', 3.0, 46.3], ['meoh', ko ? '메탄올' : 'Methanol', 1.375, 19.9]];
  const FB = Object.fromEntries(FUELS.map((x) => [x[0], x]));
  const COL = { A: '#15803d', B: '#65a30d', C: '#ca8a04', D: '#ea580c', E: '#c62828' };
  const GR = ['A', 'B', 'C', 'D', 'E'];
  // percentages: at most one decimal, no trailing ".0"
  const pct = (x) => f(x, Math.abs(x - Math.round(x)) < 0.05 ? 0 : 1) + '%';
  const T = ko ? {
    fill: '선종, 재화중량(또는 GT), 연간 항해 거리, 연료 소모량을 입력하세요.', att: '달성 CII', req: '요구 CII',
    ratio: '요구치 대비', co2: '연간 CO2', unit: 'gCO2/(용량·해리)', ys: '연도별 등급 전망 (같은 운항일 때)', yr: '연도', z: '감축률',
    band: 'A / B / C / D 경계', grade: '등급', climit: 'C 상한',
    sup: '이 값보다 낮으면 등급이 올라가요', plan: 'D 등급 3년 연속 또는 E 등급 1회면 SEEMP에 시정 조치 계획을 넣어야 해요.',
    speedNote: '같은 거리, 연료 ∝ 속력² 가정', cap: '용량', capped: '규정 상한 적용',
    chartT: '2023~2030년 요구 CII와 등급 구간', chartNote: '파란 선은 올해 운항을 그대로 유지했을 때의 달성 CII예요. 아래 칸은 해마다 받게 될 등급이에요. 연도를 누르거나 마우스를 올리면 경계값이 보여요.',
    ax: 'CII (gCO2/용량·해리)', bandsLeg: 'A~E 등급 구간', cutT: '연도별 C 등급 유지에 필요한 CO2 감축', cutAx: 'CO2 감축 (%)',
    cutNote: '올해 운항 기준 추정치예요. 속력 감축률은 표에 있어요.', cutNone: '지금처럼 운항해도 2030년까지 C 등급 이상이에요.',
    cutC: 'C 유지 감축', tblNote: 'C 유지 감축: 위는 CO2, 아래는 속력만 줄일 때(같은 거리, 연료 ∝ 속력² 가정)예요.', cutCo2: 'C 유지 CO2 감축', speed: '속력', now: '올해',
    hero: (g, y) => `${y}년 <b>${g}</b> 등급이에요.`,
    toC: (p) => ` C 등급이 되려면 CO2를 <b>${p}</b> 줄여야 해요.`,
    next: (y, p) => ` ${y}년에도 C 이상을 지키려면 CO2를 <b>${p}</b> 줄여야 해요.`,
    later: (y, p) => ` ${y - 1}년까지는 C 이상이고, ${y}년에도 C 이상을 지키려면 CO2를 <b>${p}</b> 줄여야 해요.`,
    safe: ' 지금처럼 운항해도 2030년까지 C 이상이에요.', last: ' C 이상이에요.',
    speedAlt: (p) => `속력만 줄인다면 약 ${p}`,
    excl: (ft, ct, nm) => `G1 보정·항해 조정으로 제외: 연료 ${ft} t (CO2 약 ${ct} t)${nm ? `, 거리 ${nm} 해리` : ''}`,
    exclBad: '제외 값이 전체 연료나 거리보다 커요. 확인해 주세요.',
    scT: '이렇게 바꾸면', today: '지금', okUntil: 'C 이상 유지 기간', thru: '2030년까지', untilY: (y) => `${y}년까지`, below: (y) => `${y}년부터 C 미만`,
    scHero: (a, d, g, y) => `바꾸면 달성 CII <b>${a}</b> (${d}), ${y}년 <b>${g}</b> 등급`, scWhat: (s) => `가정: ${s}`,
    scSpd: (p) => `속력 ${p}`, scSave: (p) => `연료 ${p} 절감`, scSw: (p, fu) => `에너지 ${p}를 ${fu}로`, scGain: (n) => `C 이상을 ${n}년 더 지켜요`, scSame: 'C 이상 유지 기간은 같아요',
    capT: '시정 조치 계획', capNeed: (y, w) => `${y}년 등급 뒤 SEEMP에 넣어야 해요 (${w}).`, w3d: 'D 3년 연속', wE: 'E 등급',
    capNone: '지금처럼 운항하면 2030년까지 대상이 아니에요.', capSc: (t) => ` 바꾸면: ${t}`, capScNone: '2030년까지 대상 아님',
    nextT: '다음 단계', nReg: '이 배에 적용되는 IMO·EU 규제, 기한, EU 탄소 비용 보기', nRegGt: '(총톤수는 그 화면에서 넣어 주세요)', nAdm: (a, b) => `${a}노트 대신 ${b}노트로 갈 때 마력과 연료 계산`, nAdmP: (p) => `속력을 ${p} 줄일 때 마력과 연료 계산`, nEca: '한 항차의 연료비, ECA 구간, EU ETS 비용 계산',
    est: (nm, t, p) => `연간 약 ${nm}해리, 항해 중 연료 ${t} t + 항구 MGO ${p} t`, estDone: '위 칸을 채웠어요 ✓',
    fromTce: (n) => `TCE 계산기에서 가져온 값이에요: 이 항차를 연 ${n}번 반복, 항해·항만·운하 연료 포함. 선종과 크기를 확인하세요.`,
    fromEca: (n) => `ECA 항로 계획에서 가져온 값이에요: 연 ${n}항차, 항해 중 연료만 포함. 선종과 크기를 확인하고, 항구에서 쓴 연료를 더하면 더 정확해요.`
  } : {
    fill: 'Enter ship type, deadweight (or GT), annual distance and fuel burned.', att: 'Attained CII', req: 'Required CII',
    ratio: 'vs required', co2: 'Annual CO2', unit: 'gCO2 per capacity-nm', ys: 'Rating outlook by year (same operation)', yr: 'Year', z: 'Reduction',
    band: 'A / B / C / D boundaries', grade: 'Rating', climit: 'C limit',
    sup: 'stay below each value to move up a grade', plan: 'Three years at D, or one year at E, requires a corrective action plan in the SEEMP.',
    speedNote: 'same distance, fuel ∝ speed² assumed', cap: 'Capacity', capped: 'regulatory cap applied',
    chartT: 'Required CII and rating bands, 2023–2030', chartNote: 'The blue line is your attained CII if this year\'s operation stays the same. The boxes below show the rating it would get each year. Hover or tap a year for the boundary values.',
    ax: 'CII (gCO2 per capacity-nm)', bandsLeg: 'A–E rating bands', cutT: 'CO2 cut needed to stay at C, by year', cutAx: 'CO2 cut (%)',
    cutNote: 'Estimate based on this year\'s operation. The matching speed cut is in the table.', cutNone: 'At the current operation the ship stays at C or better through 2030.',
    cutC: 'Cut to keep C', tblNote: 'Cut to keep C: CO2 on top, speed alone below (same distance, fuel ∝ speed² assumed).', cutCo2: 'CO2 cut for C', speed: 'speed', now: 'now',
    hero: (g, y) => `Rated <b>${g}</b> in ${y}`,
    toC: (p) => ` – needs a <b>${p}</b> CO2 cut to reach C.`,
    next: (y, p) => ` – needs a <b>${p}</b> CO2 cut by ${y} to stay at C or better.`,
    later: (y, p) => ` – stays at C or better until ${y - 1}; needs a <b>${p}</b> CO2 cut by ${y} to keep C.`,
    safe: ' – stays at C or better through 2030 at this operation.', last: ' (C or better).',
    speedAlt: (p) => `or about ${p} lower speed`,
    excl: (ft, ct, nm) => `Excluded under G1 corrections / voyage adjustments: ${ft} t fuel (≈${ct} t CO2)${nm ? `, ${nm} nm` : ''}`,
    exclBad: 'The excluded amounts are larger than the totals. Please check them.',
    scT: 'What if', today: 'Today', okUntil: 'years at C or better', thru: 'through 2030', untilY: (y) => `until ${y}`, below: (y) => `below C from ${y}`,
    scHero: (a, d, g, y) => `What if: attained <b>${a}</b> (${d}), rated <b>${g}</b> in ${y}`, scWhat: (s) => `Assumes ${s}`,
    scSpd: (p) => `speed ${p}`, scSave: (p) => `${p} less fuel`, scSw: (p, fu) => `${p} of energy from ${fu}`, scGain: (n) => `${n} more year${n > 1 ? 's' : ''} at C or better`, scSame: 'same years at C or better',
    capT: 'Corrective action plan', capNeed: (y, w) => `needed in the SEEMP after the ${y} rating (${w}).`, w3d: 'third D in a row', wE: 'rated E',
    capNone: 'not triggered through 2030 at this operation.', capSc: (t) => ` With the what-if: ${t}`, capScNone: 'not triggered through 2030.',
    nextT: 'Next steps', nReg: 'All IMO and EU rules for this ship, deadlines and EU carbon cost', nRegGt: '(enter the GT there)', nAdm: (a, b) => `Power and fuel at ${b} kn instead of ${a} kn`, nAdmP: (p) => `Power and fuel at a ${p} lower speed`, nEca: 'Fuel, ECA and EU ETS cost of one voyage',
    est: (nm, t, p) => `≈ ${nm} nm a year, ${t} t fuel at sea + ${p} t MGO in port`, estDone: 'Filled in above ✓',
    fromTce: (n) => `Distance and fuel came from the TCE calculator: the voyage repeated ${n} times a year, fuel at sea, in port and in canals included. Check the ship type and size.`,
    fromEca: (n) => `Distance and fuel came from the ECA route planner: ${n} voyages a year, fuel at sea only. Check the ship type and size, and add the fuel burned in port for a fuller figure.`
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
  const pill = (g) => `<span style="display:inline-block;min-width:26px;text-align:center;padding:1px 7px;border-radius:6px;background:${COL[g]};color:#fff;font-weight:800">${g}</span>`;
  const INK = '#0b2545', INK2 = '#5b6b7f', GRID = '#e6ecf3', BLUE = '#257de0', PURP = '#7c3aed';
  // charts are drawn at the container's real width (like NTChart) so 11-12 px text stays 11-12 px on phones
  const cw = (el) => Math.max(300, Math.min(720, el.clientWidth || (el.parentNode && el.parentNode.clientWidth) || 560));
  const yLab = (y, short) => (short ? '’' + String(y).slice(2) : String(y));
  function hover(el, W, m, step, n, html) {
    const host = el.querySelector('.ntc-host'), svg = host.querySelector('svg'), tip = host.querySelector('.ntc-tip'), cl = svg.querySelector('.ntc-x');
    const move = (ev) => {
      const r = svg.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev;
      const i = Math.max(0, Math.min(n - 1, Math.floor(((pt.clientX - r.left) / r.width * W - m.l) / step))), cx = m.l + step * i + step / 2;
      if (cl) { cl.setAttribute('x1', cx); cl.setAttribute('x2', cx); cl.setAttribute('visibility', 'visible'); }
      tip.innerHTML = html(i); tip.hidden = false;
      const w = tip.offsetWidth, px = cx / W * r.width; let lx = px + 12; if (lx + w > r.width) lx = px - w - 12; if (lx < 0) lx = 0;
      tip.style.left = lx + 'px'; tip.style.top = Math.max(0, pt.clientY - r.top - tip.offsetHeight - 10) + 'px';
    };
    const hide = () => { tip.hidden = true; if (cl) cl.setAttribute('visibility', 'hidden'); };
    const hit = svg.querySelector('.ntc-hit');
    hit.addEventListener('mousemove', move); hit.addEventListener('mouseleave', hide);
    hit.addEventListener('touchstart', move, { passive: true }); hit.addEventListener('touchmove', move, { passive: true });
  }

  // Year-by-year chart: shaded A-E bands (they step down every year), required CII line, attained CII line.
  // NTChart.line only supports constant horizontal bands, so this chart is drawn here in the same style.
  function bandChart(el, yrs, att, year, att2) {
    const sc = att2 > 0, W = cw(el), H = Math.round(Math.min(300, Math.max(250, W * 0.55))) + (sc ? 22 : 0), n = yrs.length;
    const both = sc ? [att, att2] : [att];
    let lo = Math.min(...both, ...yrs.map((o) => o.b[0])) * 0.85, hi = Math.max(...both, ...yrs.map((o) => o.b[3])) * 1.12;
    const tk = NTChart.ticks(lo, hi); lo = Math.max(0, tk[0]); hi = tk[tk.length - 1];
    const tl = (v) => f(v, v < 10 ? 1 : 0);
    const m = { l: Math.max(sc ? 52 : 0, Math.max(...tk.map((v) => tl(v).length)) * 6.6 + 30), r: 30, t: 14, b: sc ? 70 : 48 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
    const step = pw / n, short = step < 38, X = (i) => m.l + step * i, Y = (v) => m.t + ph - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * ph;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${T.chartT}">`;
    yrs.forEach((o, i) => {
      const e = [lo, ...o.b, hi];
      GR.forEach((k, j) => { const y1 = Y(e[j + 1]), y0 = Y(e[j]); if (y0 - y1 > 0) g += `<rect x="${X(i)}" y="${y1}" width="${step + 0.5}" height="${y0 - y1}" fill="${COL[k]}" opacity="${o.y === year ? .3 : .17}"/>`; });
    });
    tk.filter((v) => v >= lo && v <= hi).forEach((v) => { g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}" opacity=".7"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${INK2}">${tl(v)}</text>`; });
    // every band labelled in the right margin, centred on the last year's band and pushed apart when bands are thin
    const eN = [lo, ...yrs[n - 1].b, hi], lab = GR.map((k, j) => ({ k, y: (Y(eN[j]) + Y(eN[j + 1])) / 2 }));
    for (let j = 1; j < 5; j++) if (lab[j - 1].y - lab[j].y < 15) lab[j].y = lab[j - 1].y - 15; // A is lowest on the chart
    const top = m.t + 7; if (lab[4].y < top) { const s = top - lab[4].y; lab.forEach((o) => (o.y += s)); }
    lab.forEach(({ k, y }) => { g += `<rect x="${m.l + pw + 6}" y="${y - 7}" width="17" height="14" rx="3" fill="${COL[k]}"/><text x="${m.l + pw + 14.5}" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${k}</text>`; });
    // required CII (step line through each year)
    let dr = ''; yrs.forEach((o, i) => { dr += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(o.r).toFixed(1) + 'L' + X(i + 1).toFixed(1) + ' ' + Y(o.r).toFixed(1); });
    g += `<path d="${dr}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    // attained CII (same every year if operation is unchanged)
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(att)}" y2="${Y(att)}" stroke="${BLUE}" stroke-width="2.2"/>`;
    if (sc) g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(att2)}" y2="${Y(att2)}" stroke="${PURP}" stroke-width="2.2" stroke-dasharray="7 4"/>`;
    yrs.forEach((o, i) => {
      const cx = X(i) + step / 2, cur = o.y === year;
      g += `<circle cx="${cx}" cy="${Y(att)}" r="${cur ? 5.5 : 3.5}" fill="${cur ? INK : BLUE}" stroke="#fff" stroke-width="${cur ? 2 : 1.5}"/>`;
      g += `<text x="${cx}" y="${m.t + ph + 15}" text-anchor="middle" font-size="11.5" fill="${cur ? INK : INK2}"${cur ? ' font-weight="700"' : ''}>${yLab(o.y, short)}</text>`;
      g += `<rect x="${cx - 11}" y="${m.t + ph + 22}" width="22" height="18" rx="4" fill="${COL[o.g]}"/><text x="${cx}" y="${m.t + ph + 35}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${o.g}</text>`;
      if (sc) {
        g += `<circle cx="${cx}" cy="${Y(att2)}" r="${cur ? 5 : 3}" fill="${PURP}" stroke="#fff" stroke-width="1.5"/>`;
        g += `<rect x="${cx - 11}" y="${m.t + ph + 44}" width="22" height="18" rx="4" fill="${COL[o.g2]}" stroke="${PURP}" stroke-width="1.5"/><text x="${cx}" y="${m.t + ph + 57}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${o.g2}</text>`;
      }
    });
    if (sc) [[T.today, 35, BLUE], [T.scT, 57, PURP]].forEach(([t, dy, c]) => (g += `<text x="${m.l - 6}" y="${m.t + ph + dy}" text-anchor="end" font-size="10.5" font-weight="700" fill="${c}">${t}</text>`));
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${m.t + ph}" y2="${m.t + ph}" stroke="#c5d1df"/>`;
    g += `<text x="12" y="${m.t + ph / 2}" text-anchor="middle" font-size="12" fill="${INK2}" transform="rotate(-90 12 ${m.t + ph / 2})">${T.ax}</text>`;
    g += `<line class="ntc-x" x1="0" x2="0" y1="${m.t}" y2="${m.t + ph}" stroke="${INK2}" visibility="hidden"/>`;
    g += `<rect class="ntc-hit" x="${m.l}" y="${m.t}" width="${pw}" height="${ph + m.b - 8}" fill="transparent"/></svg>`;
    el.innerHTML = `<div class="ntc-host">${g}<div class="ntc-tip" hidden></div></div>` +
      `<div class="ntc-legend"><span><i style="background:${BLUE}"></i>${T.att}${sc ? ' · ' + T.today : ''}</span>` + (sc ? `<span><i style="height:3px;width:16px;vertical-align:3px;border-radius:0;background:repeating-linear-gradient(90deg,${PURP} 0 7px,transparent 7px 11px)"></i>${T.att} · ${T.scT}</span>` : '') + `<span><i style="height:3px;width:16px;vertical-align:3px;border-radius:0;background:repeating-linear-gradient(90deg,${INK} 0 5px,transparent 5px 8px)"></i>${T.req}</span><span><i style="background:linear-gradient(90deg,${COL.A},${COL.C},${COL.E})"></i>${T.bandsLeg}</span></div>`;
    hover(el, W, m, step, n, (i) => {
      const o = yrs[i];
      return `<div class="ntc-th">${o.y} · ${T.z} ${pct(Z[o.y])}</div><div>${T.req}: <b>${f(o.r, 2)}</b></div><div>${T.att}: <b>${f(att, 2)}</b> → ${pill(o.g)}</div>` +
        (sc ? `<div>${T.scT}: <b>${f(att2, 2)}</b> → ${pill(o.g2)}</div>` : '') +
        `<div style="margin-top:3px">${GR.slice(0, 4).map((k, j) => `${k} ≤ <b>${f(o.b[j], 2)}</b>`).join('<br>')}<br>E &gt; <b>${f(o.b[3], 2)}</b></div>`;
    });
  }

  // CO2 cut needed each year to keep C. Current year marked with a bold label and a small marker, not a shaded column.
  function cutChart(el, yrs, year) {
    const W = cw(el), H = Math.round(Math.min(230, Math.max(190, W * 0.42))), n = yrs.length;
    const vals = yrs.map((o) => o.cut * 100), tk = NTChart.ticks(0, Math.max(...vals, 1) * 1.15), yMax = tk[tk.length - 1];
    const tl = (v) => f(v, v % 1 ? 1 : 0) + '%';
    const m = { l: Math.max(...tk.map((v) => tl(v).length)) * 6.6 + 30, r: 10, t: 18, b: 30 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
    const step = pw / n, short = step < 38, bw = Math.min(40, step * 0.62), Y = (v) => m.t + ph - v / yMax * ph;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${T.cutT}">`;
    tk.forEach((v) => (g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${INK2}">${tl(v)}</text>`));
    g += `<text x="12" y="${m.t + ph / 2}" text-anchor="middle" font-size="12" fill="${INK2}" transform="rotate(-90 12 ${m.t + ph / 2})">${T.cutAx}</text>`;
    const iLast = n - 1;
    yrs.forEach((o, i) => {
      const cx = m.l + step * i + step / 2, v = vals[i], cur = o.y === year;
      if (v > 0) g += `<rect x="${cx - bw / 2}" y="${Y(v)}" width="${bw}" height="${Y(0) - Y(v)}" rx="3" fill="${cur ? INK : BLUE}"/>`;
      g += `<text x="${cx}" y="${m.t + ph + 16}" text-anchor="middle" font-size="11.5" fill="${cur ? INK : INK2}"${cur ? ' font-weight="700"' : ''}>${yLab(o.y, short)}</text>`;
      if (cur) g += `<path d="M${cx - 5} ${Y(0) + 0.5}l5 -6l5 6z" fill="${INK}"/>`;
      // direct labels only on the current year and on 2030
      if (cur || (i === iLast && v > 0)) {
        const txt = pct(v) + (cur ? ` (${T.now})` : ''), ty = (v > 0 ? Y(v) : Y(0) - 8) - 6;
        const anc = cx > m.l + pw - 50 ? 'end' : cx < m.l + 40 ? 'start' : 'middle', tx = anc === 'end' ? cx + bw / 2 : anc === 'start' ? cx - bw / 2 : cx;
        g += `<text x="${tx}" y="${ty}" text-anchor="${anc}" font-size="12" font-weight="700" fill="${INK}" paint-order="stroke" stroke="#fff" stroke-width="3">${txt}</text>`;
      }
    });
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(0)}" y2="${Y(0)}" stroke="#c5d1df"/>`;
    g += `<rect class="ntc-hit" x="${m.l}" y="${m.t}" width="${pw}" height="${ph + 22}" fill="transparent"/></svg>`;
    el.innerHTML = `<div class="ntc-host">${g}<div class="ntc-tip" hidden></div></div>`;
    hover(el, W, m, step, n, (i) => {
      const o = yrs[i];
      return `<div class="ntc-th">${o.y}</div><div>${T.cutCo2}: <b>${pct(o.cut * 100)}</b></div>` + (o.cut > 0 ? `<div>${T.speedAlt(pct(o.vcut * 100))}</div>` : '');
    });
  }
  let redraw = null, rw = window.innerWidth;
  window.addEventListener('resize', () => { if (Math.abs(window.innerWidth - rw) < 40) return; rw = window.innerWidth; clearTimeout(redraw && redraw.t); if (redraw) redraw.t = setTimeout(redraw, 150); });

  // ship type -> regulation timeline type (reg-timeline.js uses GT and its own type list)
  const RT_TYPE = { bulk: 'bulk', gas: 'gas', lng: 'gas', tanker: 'tanker', container: 'container', general: 'general', reefer: 'general', combo: 'bulk', pctc: 'roro', roro: 'roro', ropax: 'ropax', hsc: 'ropax', cruise: 'cruise' };
  const P = document.querySelector('script[src*="cii.js"]').src.replace(/assets\/js\/cii\.js.*$/, '') + (ko ? 'ko/' : '');
  const GOOD = ['A', 'B', 'C'];
  // last year (from the reporting year on) that keeps C or better before the first slip; null if the reporting year is already below C
  function okUntil(yrs, year, key) {
    let last = null;
    for (const o of yrs) { if (o.y < year) continue; if (!GOOD.includes(o[key])) break; last = o.y; }
    return last;
  }
  const untilTxt = (u, year) => (u === null ? T.below(year) : u >= 2030 ? T.thru : T.untilY(u));
  // corrective action plan: three D ratings in a row, or one E (Reg. 28.8). Past ratings come from the form.
  function capYear(yrs, year, key) {
    let run = 0;
    for (const o of yrs) {
      const past = o.y < year ? ($('p' + o.y) ? $('p' + o.y).value : '') : null;
      const g = o.y < year ? (past || (o.y >= 2026 ? o[key] : '')) : o[key];
      if (g === 'E') return { y: o.y, w: T.wE };
      run = g === 'D' ? run + 1 : 0;
      if (run >= 3) return { y: o.y, w: T.w3d };
    }
    return null;
  }

  $('calc').onclick = () => {
    capLabel();
    const t = TYPES[sel.value], capIn = num('cap'), dist0 = num('dist'), year = +$('year').value;
    let co2a = 0, fuel = 0, energy = 0; FUELS.forEach(([id, , cf, lcv]) => { const q = num('f_' + id) || 0; co2a += q * cf; fuel += q; energy += q * lcv; });
    const out = $('out');
    estPreview();
    if (!(capIn > 0 && dist0 > 0 && co2a > 0)) { out.innerHTML = `<div class="msg">${T.fill}</div>`; redraw = null; return; }
    // G1 corrections / voyage adjustments (MEPC.355(78)): excluded fuel at the average carbon factor of the mix, excluded distance
    const xf = Math.max(0, num('xfuel') || 0), xd = Math.max(0, num('xdist') || 0), cfAvg = co2a / fuel;
    const bad = xf >= fuel || xd >= dist0;
    const xco2 = bad ? 0 : xf * cfAvg, co2 = co2a - xco2, dist = bad ? dist0 : dist0 - xd;
    const ref = t[3](capIn), d = t[4](capIn);
    const att = co2 * 1e6 / (capIn * dist);
    // what-if: switch a share of the energy (pro rata across the mix) to another fuel, then speed (fuel ∝ v², same distance) and saving
    const sSpd = Math.max(-60, Math.min(50, num('s_spd') || 0)), sSave = Math.max(0, Math.min(90, num('s_save') || 0)), sSw = Math.max(0, Math.min(100, num('s_sw') || 0)), sTo = FB[$('s_to').value];
    const scOn = sSpd !== 0 || sSave > 0 || sSw > 0;
    const co2Sw = co2 * (1 - sSw / 100) + (co2 / co2a) * energy * (sSw / 100) * sTo[2] / sTo[3];
    const co2Sc = co2Sw * Math.pow(1 + sSpd / 100, 2) * (1 - sSave / 100);
    const att2 = scOn ? co2Sc * 1e6 / (capIn * dist) : 0;
    const refV = ref.a * Math.pow(ref.cap, -ref.c);
    const reqY = (y) => refV * (1 - Z[y] / 100);
    const req = reqY(year), g = grade(att, req, d);
    const years = Object.keys(Z).map(Number);
    const yrs = years.map((y) => {
      const r = reqY(y), b = d.map((x) => r * x), cut = Math.max(0, 1 - b[2] / att);
      return { y, r, b, g: grade(att, r, d), g2: scOn ? grade(att2, r, d) : '', cut, vcut: 1 - Math.sqrt(1 - cut) };
    });
    // headline sentence
    const cur = yrs.find((o) => o.y === year);
    let s = T.hero(g, year);
    if (cur.cut > 0) s += T.toC(pct(cur.cut * 100));
    else {
      const nx = yrs.find((o) => o.y > year && o.cut > 0);
      if (nx) s += (nx.y === year + 1 ? T.next(nx.y, pct(nx.cut * 100)) : T.later(nx.y, pct(nx.cut * 100)));
      else s += year === 2030 ? T.last : T.safe;
    }
    let h = '';
    if (srcEca) h += `<p class="hint cii-src">${(srcKind === 'tce' ? T.fromTce : T.fromEca)(srcEca)}</p>`;
    h += `<div class="cii-hero"><div class="cii-letter" style="background:${COL[g]}">${g}</div><div><p>${s}</p>` +
      `<small>${T.att} ${f(att, 2)} · ${T.req} ${f(req, 2)} (${pct(att / req * 100)})</small></div></div>`;
    if (scOn) {
      const parts = [];
      if (sSpd) parts.push(T.scSpd((sSpd > 0 ? '+' : '−') + pct(Math.abs(sSpd))));
      if (sSave) parts.push(T.scSave(pct(sSave)));
      if (sSw) parts.push(T.scSw(pct(sSw), sTo[1]));
      const g2 = cur.g2, u1 = okUntil(yrs, year, 'g'), u2 = okUntil(yrs, year, 'g2');
      const n1 = u1 === null ? 0 : u1 - year + 1, n2 = u2 === null ? 0 : u2 - year + 1, dlt = (att2 / att - 1) * 100;
      h += `<div class="cii-sc"><div class="cii-letter sm" style="background:${COL[g2]}">${g2}</div><div><p>${T.scHero(f(att2, 2), (dlt > 0 ? '+' : '−') + pct(Math.abs(dlt)), g2, year)}</p>` +
        `<small>${T.scWhat(parts.join(', '))}. ${n2 > n1 ? T.scGain(n2 - n1) : n2 === n1 ? T.scSame : ''}</small></div></div>`;
      h += '<div class="grid kpis cii-two">' + stat(untilTxt(u1, year), `${T.today}: ${T.okUntil}`) + stat(untilTxt(u2, year), `${T.scT}: ${T.okUntil}`, true) + '</div>';
    }
    h += '<div class="grid kpis">' + stat(f(att, 2), `${T.att} · ${T.unit}`) + stat(f(req, 2), `${T.req} ${year}`) +
      stat(pct(att / req * 100), T.ratio) + stat(f(co2) + ' t', T.co2) + '</div>';
    if (bad) h += `<div class="msg">${T.exclBad}</div>`;
    else if (xf > 0 || xd > 0) h += `<p class="hint">${T.excl(f(xf), f(xco2), xd > 0 ? f(xd) : '')}</p>`;
    if (ref.cap !== capIn) h += `<p class="hint">${T.cap} (${T.req}): ${f(ref.cap)} ${t[2]} · ${T.capped}</p>`;
    // boundaries
    const bnd = d.map((x) => req * x);
    h += `<p style="margin-top:12px">${T.band}: <b>${bnd.map((x) => f(x, 2)).join(' / ')}</b> <span class="hint">(${T.sup})</span></p>`;
    if (!GOOD.includes(g)) h += `<div class="msg">⚠️ ${T.cutCo2}: <b>${pct(cur.cut * 100)}</b> (${f(co2 * cur.cut)} t), ${T.speedAlt(pct(cur.vcut * 100))} (${T.speedNote}).</div>`;
    // corrective action plan check
    const cp = capYear(yrs, year, 'g'), cp2 = scOn ? capYear(yrs, year, 'g2') : null;
    const capLine = cp ? T.capNeed(cp.y, cp.w) : T.capNone;
    const capSc = scOn ? T.capSc(cp2 ? T.capNeed(cp2.y, cp2.w) : T.capScNone) : '';
    h += `<p class="cii-cap${cp ? ' bad' : ''}"><b>${T.capT}:</b> ${capLine}${capSc}</p>`;
    let rows = '';
    yrs.forEach((o) => {
      rows += `<tr${o.y === year ? ' class="best"' : ''}><td>${o.y}</td><td class="num">${f(o.r, 2)}</td><td class="num">${f(o.b[2], 2)}</td><td class="num">${pill(o.g)}</td>` + (scOn ? `<td class="num">${pill(o.g2)}</td>` : '') +
        `<td class="num">${o.cut > 0 ? '−' + pct(o.cut * 100) + `<br><span class="hint">${T.speed} −${pct(o.vcut * 100)}</span>` : '–'}</td></tr>`;
    });
    h += `<h3>${T.chartT}</h3><div id="ciiBands"></div><p class="hint">${T.chartNote}</p>`;
    const anyCut = yrs.some((o) => o.cut > 0);
    h += `<h3>${T.cutT}</h3>` + (anyCut ? `<div id="ciiCut"></div><p class="hint">${T.cutNote}</p>` : `<p>✅ ${T.cutNone}</p>`);
    h += `<h3>${T.ys}</h3><div class="tablewrap"><table class="cii-tbl"><tr><th>${T.yr}</th><th class="num">${T.req}</th><th class="num">${T.climit}</th><th class="num">${T.grade}</th>${scOn ? `<th class="num">${T.scT}</th>` : ''}<th class="num">${T.cutC}</th></tr>${rows}</table></div><p class="hint">${T.tblNote}</p>`;
    // next steps: hand the ship to other tools
    const rt = new URLSearchParams({ rtType: RT_TYPE[sel.value] || 'other', rtFuel: Math.round(fuel) });
    if (t[2] === 'GT') rt.set('rtGt', Math.round(capIn));
    const nx = [`<li><a href="${P}regulation-timeline/#${rt}">${T.nReg}</a>${t[2] === 'GT' ? '' : ` <span class="hint">${T.nRegGt}</span>`}</li>`];
    const v1 = num('e_spd'), cutNow = cur.cut > 0 ? cur.vcut : (yrs.find((o) => o.y > year && o.cut > 0) || {}).vcut;
    // the estimator's speed is only the user's own figure when they have opened it
    if (cutNow > 0) {
      if (v1 > 0 && $('estBox').open) {
        const v2 = Math.round(v1 * (1 - cutNow) * 10) / 10;
        nx.push(`<li><a href="${P}admiralty-coefficient/#${new URLSearchParams({ v1, v2 })}">${T.nAdm(f(v1, 1), f(v2, 1))}</a></li>`);
      } else nx.push(`<li><a href="${P}admiralty-coefficient/">${T.nAdmP(pct(cutNow * 100))}</a></li>`);
    }
    nx.push(`<li><a href="${P}eca-route-planner/">${T.nEca}</a></li>`);
    h += `<h3>${T.nextT}</h3><ul class="cii-next">${nx.join('')}</ul>`;
    // rating scale bar
    const lo = Math.min(att, bnd[0]) * 0.8, max = Math.max(att, bnd[3]) * 1.12, x = (v) => Math.max(0, Math.min(100, (v - lo) / (max - lo) * 100));
    let bar = '<div style="position:relative;height:30px;border-radius:8px;overflow:hidden;display:flex;margin:16px 0 4px">';
    let prev = 0; ['A', 'B', 'C', 'D'].forEach((k, i) => { bar += `<div style="width:${x(bnd[i]) - prev}%;background:${COL[k]};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">${k}</div>`; prev = x(bnd[i]); });
    bar += `<div style="flex:1;background:${COL.E};color:#fff;font-weight:700;font-size:.8rem;display:flex;align-items:center;justify-content:center">E</div></div>`;
    const ax = x(att);
    bar += `<div style="position:relative;height:22px"><div style="position:absolute;${ax > 80 ? `right:calc(${100 - ax}% - 7px)` : `left:calc(${ax}% - 7px)`};top:0;font-size:.85rem;white-space:nowrap">${ax > 80 ? `<b>${f(att, 2)}</b> ▲` : `▲ <b>${f(att, 2)}</b>`}</div></div>`;
    out.innerHTML = h.replace('<h3>', bar + '<h3>');
    redraw = () => { if (!$('ciiBands')) return; bandChart($('ciiBands'), yrs, att, year, att2); if (anyCut) cutChart($('ciiCut'), yrs, year); };
    redraw();
    st.save(srcEca ? { src: srcKind, voy: srcEca } : undefined);
  };

  // estimate a year's distance and fuel from days at sea and daily consumption
  function estVals() {
    const days = Math.max(0, Math.min(366, num('e_days') || 0)), spd = num('e_spd') || 0, sea = num('e_sea') || 0, port = num('e_port') || 0;
    return { dist: Math.round(days * spd * 24 / 100) * 100, seaT: Math.round(days * sea / 10) * 10, portT: Math.round(Math.max(0, 365 - days) * port / 10) * 10, fu: $('e_fuel').value };
  }
  function estPreview() { const e = estVals(); $('estOut').textContent = e.dist > 0 ? T.est(f(e.dist), f(e.seaT), f(e.portT)) : ''; }
  $('estUse').addEventListener('click', () => {
    const e = estVals(); if (!(e.dist > 0)) return;
    $('dist').value = e.dist;
    FUELS.forEach(([id]) => ($('f_' + id).value = ''));
    $('f_' + e.fu).value = e.seaT; $('f_mgo').value = (e.fu === 'mgo' ? e.seaT : 0) + e.portT;
    srcEca = 0; $('estOut').textContent = T.estDone; $('calc').click();
  });
  $('estBox').addEventListener('toggle', () => $('calc').click());
  // example ships
  document.querySelectorAll('[data-cp]').forEach((b) => b.addEventListener('click', () => {
    const [ty, cap, dist, ...fu] = b.dataset.cp.split(',');
    sel.value = ty; $('cap').value = cap; $('dist').value = dist;
    FUELS.forEach(([id]) => ($('f_' + id).value = ''));
    fu.forEach((x) => { const [k, v] = x.split(':'); $('f_' + k).value = v; });
    $('xfuel').value = 0; $('xdist').value = 0; srcEca = 0;
    $('calc').click();
  }));
  // what-if quick picks
  document.querySelectorAll('[data-sc]').forEach((b) => b.addEventListener('click', () => {
    const [sp, sv, sw, to] = b.dataset.sc.split(',');
    $('s_spd').value = sp; $('s_save').value = sv; $('s_sw').value = sw; if (to) $('s_to').value = to;
    $('calc').click();
  }));
  const st = NT.state($('form'));
  const hp = new URLSearchParams(location.hash.slice(1));
  const srcKind = hp.get('src') === 'tce' ? 'tce' : 'eca';
  let srcEca = ['eca', 'tce'].includes(hp.get('src')) ? Math.max(0, parseInt(hp.get('voy'), 10) || 0) || 0 : 0;
  st.load(); capLabel();
  // the hand-off note only describes numbers that came from the route planner
  $('form').addEventListener('input', (e) => { if (srcEca && (e.target.id === 'dist' || e.target.id.startsWith('f_'))) srcEca = 0; });
  NT.share($('share'));
  $('calc').click();
})();
