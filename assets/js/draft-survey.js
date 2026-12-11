/* Draft survey calculator: cargo quantity from initial and final draft surveys.
   Method (UN ECE Code of Uniform Standards and Procedures for Draught Surveys, 1992, and common practice):
   six drafts -> perpendicular corrections -> quarter mean (F + A + 6M) / 8 -> displacement from the user's
   hydrostatic table -> first trim correction (LCF) + second trim correction (Nemoto) -> dock water density
   -> minus deductibles = net displacement. Cargo = difference of net displacements.
   Hand-off: other tools can open this page with #bl=..&lbp=.. (any form field id) and src=<tool>.
   It hands cargo to laytime-calculator/#qty= and, when those pages exist, tce-calculator/ and ukc-calculator/. */
(function () {
  const { $, num, ko, loc } = NT;
  const f = (x, d = 0) => NT.f(x, d);
  const sg = (x, d = 0) => (isFinite(x) ? (x > 0 ? '+' : x < 0 ? '−' : '±') + NT.f(Math.abs(x), d) : '–');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const T = ko ? {
    ini: '첫 검정(Initial)', fin: '끝 검정(Final)', iniS: '처음', finS: '끝',
    cargo: (m) => (m === 'load' ? '적재 화물량' : '양하 화물량'), bl: 'B/L 대비', blNone: 'B/L 수치를 넣으면 차이를 보여 줘요',
    netI: '처음 순배수량', netF: '끝 순배수량', lt: '롱톤', st: '쇼트톤',
    trimS: (t) => (Math.abs(t) < 0.005 ? '등흘수' : t > 0 ? `선미 트림 ${f(t, 2)} m` : `선수 트림 ${f(-t, 2)} m`),
    hs: (d) => (Math.abs(d) < 0.005 ? '처짐·솟음 없음' : d > 0 ? `새깅(가운데 처짐) ${f(d, 3)} m` : `호깅(가운데 솟음) ${f(-d, 3)} m`),
    pos: ['선수', '중앙', '선미'], perp: ['FP', '중앙', 'AP'], marks: '마크', obs: '좌현 / 우현', mean: '평균', pc: '수선 보정', corr: '보정 흘수',
    mfa: '선수미 평균', mmm: '평균의 평균', qm: '쿼터 민 (F+A+6M)/8', keel: '용골 보정 후', trueTrim: '실제 트림', hsl: '선체 처짐',
    draftT: '흘수 정리', ladder: '배수량 보정 단계', step: '단계', eff: '화물량에 주는 영향',
    rows: ['수선표 배수량 (쿼터 민)', '1차 트림 보정 (LCF)', '2차 트림 보정 (네모토)', '밀도 보정', '공제 중량 합계', '순배수량'],
    effNote: '막대는 각 보정이 화물량을 얼마나 바꿨는지 보여 줘요. 위로 갈수록 기본값, 아래는 보정입니다.',
    comp: '배수량 구성', ship: '선박 + 상수', cargoL: '화물', bw: '밸러스트', fuel: '연료유·윤활유', fw: '청수', ot: '기타',
    hydro: '수선표 값 (쿼터 민에서 보간)', disp: '배수량', tpc: 'TPC', lcf: 'LCF', mtcP: 'MTC (+0.5 m)', mtcM: 'MTC (−0.5 m)',
    lcfF: (x) => (x >= 0 ? `중앙 앞 ${f(x, 2)} m` : `중앙 뒤 ${f(-x, 2)} m`),
    next: '이 결과로 이어서 하기', nextLead: '버튼을 누르면 값이 들어간 채로 열려요. 링크에 값만 담기고 서버로는 아무것도 보내지 않아요.',
    nLay: ['정박 기간·체선료', '화물량으로 허용 정박 기간(화물량 ÷ 하역률)과 체선료 계산'], nTce: ['TCE(항차 손익)', '화물량으로 운임 수입과 하루 손익 계산'], nUkc: ['UKC·스쿼트', '끝 검정 선수·선미 흘수로 수심 여유 확인'],
    carry: '넘어가는 값', open: '열기 →', fromSrc: (s) => `다른 도구(${s})에서 넘어온 값이 들어 있어요.`,
    exp: '보고서·내보내기', print: '인쇄 / PDF', xl: '엑셀용 복사', csv: 'CSV 받기', txt: '요약 복사', copied: '복사됨 ✓',
    w: {
      hyd: '수선표를 2줄 이상 붙여 넣어 주세요 (흘수, 배수량, TPC, LCF, MTC).',
      range: (s, q, a, b) => `${s}: 쿼터 민 ${f(q, 3)} m의 ±0.5 m(2차 트림 보정용)가 수선표 범위 ${f(a, 2)}~${f(b, 2)} m를 벗어나요. 앞뒤 줄을 더 붙여 넣으세요.`,
      trim: (s, t) => `${s}: 트림 ${f(Math.abs(t), 2)} m. 3 m를 넘으면 네모토 2차 보정 오차가 커져요. 트림을 줄이거나 승인된 트림 보정표를 쓰세요.`,
      list: (s, p, d) => `${s}: ${p} 좌우 흘수 차이 ${f(d, 2)} m. 횡경사나 읽기 오류를 확인하세요 (좌우 평균으로 계산함).`,
      hog: (s, d) => `${s}: 선체 처짐 ${f(Math.abs(d) * 100, 1)} cm. 쿼터 민에 이미 반영했지만 중앙 흘수를 다시 읽어 볼 만해요.`,
      rho: (s, r) => `${s}: 밀도 ${f(r, 4)} t/m³는 보통 범위(0.995~1.030) 밖이에요. 비중계 값을 확인하세요.`,
      bl: (p) => `B/L과 차이 ${f(p, 2)}%. 보통 ±0.5% 안이면 양호하다고 봐요. 흘수 읽기, 밀도, 공제 중량을 다시 확인하세요.`,
      neg: '화물량이 0 이하예요. 적재/양하 구분이나 처음/끝 입력이 바뀌지 않았는지 확인하세요.',
    },
    constant: (c) => `상수(Constant) ${f(c)} t: 빈 배 검정의 순배수량에서 경하중량을 뺀 값`,
    hint: '추정치입니다. 공식 검정은 승인된 수선표와 검정인의 관측을 따르고, 용선 계약과 대리점에 확인하세요.',
    svgVx: (n) => `세로 ${f(n, 0)}배 확대`, wl: '수선', mkTop: (p, v) => `${p} 마크 ${v}`,
    hydInfo: (n, a, b) => `${n}줄 인식 · 흘수 ${f(a, 2)}~${f(b, 2)} m`, hydBad: (n) => `${n}줄은 숫자 5개가 아니라서 건너뛰었어요.`,
    tbl: ['흘수 (m)', '배수량 (t)', 'TPC (t/cm)', 'LCF (m)', 'MTC (t·m/cm)'],
    csvH: ['항목', '처음', '끝'], vsl: '선명', port: '항구', date: '날짜', mode: { load: '적재', disch: '양하' },
    mini: (c) => `화물량 ${c} t ↓`,
  } : {
    ini: 'Initial survey', fin: 'Final survey', iniS: 'Initial', finS: 'Final',
    cargo: (m) => (m === 'load' ? 'Cargo loaded' : 'Cargo discharged'), bl: 'vs B/L', blNone: 'Enter the B/L figure to compare',
    netI: 'Initial net displacement', netF: 'Final net displacement', lt: 'long tons', st: 'short tons',
    trimS: (t) => (Math.abs(t) < 0.005 ? 'Even keel' : t > 0 ? `Trim ${f(t, 2)} m by the stern` : `Trim ${f(-t, 2)} m by the head`),
    hs: (d) => (Math.abs(d) < 0.005 ? 'No hog or sag' : d > 0 ? `Sagging ${f(d, 3)} m` : `Hogging ${f(-d, 3)} m`),
    pos: ['Forward', 'Midship', 'Aft'], perp: ['FP', 'Midship', 'AP'], marks: 'marks', obs: 'Port / Stbd', mean: 'Mean', pc: 'Perp. corr.', corr: 'Corrected',
    mfa: 'Mean fore & aft', mmm: 'Mean of means', qm: 'Quarter mean (F+A+6M)/8', keel: 'After keel correction', trueTrim: 'True trim', hsl: 'Hull deflection',
    draftT: 'Draft working', ladder: 'Displacement corrections', step: 'Step', eff: 'Effect on cargo',
    rows: ['Table displacement at quarter mean', '1st trim correction (LCF)', '2nd trim correction (Nemoto)', 'Density correction', 'Total deductibles', 'Net displacement'],
    effNote: 'The bars show how much each correction moved the cargo figure.',
    comp: 'What the displacement is made of', ship: 'Ship + constant', cargoL: 'Cargo', bw: 'Ballast', fuel: 'Fuel & lube oil', fw: 'Fresh water', ot: 'Other',
    hydro: 'Hydrostatics (interpolated at quarter mean)', disp: 'Displacement', tpc: 'TPC', lcf: 'LCF', mtcP: 'MTC (+0.5 m)', mtcM: 'MTC (−0.5 m)',
    lcfF: (x) => (x >= 0 ? `${f(x, 2)} m fwd of midship` : `${f(-x, 2)} m aft of midship`),
    next: 'Use this result in', nextLead: 'Each button opens the tool with the values already filled in. The values travel in the link only; nothing is sent to a server.',
    nLay: ['Laytime & demurrage', 'Laytime allowed from quantity ÷ rate, then demurrage or despatch'], nTce: ['TCE voyage result', 'Freight income and daily earnings from the cargo quantity'], nUkc: ['UKC & squat', 'Under-keel clearance with the final forward and aft drafts'],
    carry: 'Carries', open: 'Open →', fromSrc: (s) => `Some values were filled in from another tool (${s}).`,
    exp: 'Report & export', print: 'Print / PDF', xl: 'Copy for Excel', csv: 'Download CSV', txt: 'Copy summary', copied: 'Copied ✓',
    w: {
      hyd: 'Paste at least two rows of the hydrostatic table (draft, displacement, TPC, LCF, MTC).',
      range: (s, q, a, b) => `${s}: quarter mean ${f(q, 3)} m ± 0.5 m (needed for the 2nd trim correction) is outside the table, ${f(a, 2)} to ${f(b, 2)} m. Paste the rows around it.`,
      trim: (s, t) => `${s}: trim ${f(Math.abs(t), 2)} m. Above 3 m the Nemoto 2nd trim correction loses accuracy. Reduce the trim or use the ship's approved trim tables.`,
      list: (s, p, d) => `${s}: port and starboard differ by ${f(d, 2)} m at the ${p.toLowerCase()} marks. Check for list or a misread (the mean is used).`,
      hog: (s, d) => `${s}: hull deflection ${f(Math.abs(d) * 100, 1)} cm. The quarter mean allows for it, but re-reading the midship marks is worth it.`,
      rho: (s, r) => `${s}: density ${f(r, 4)} t/m³ is outside the usual 0.995 to 1.030. Check the hydrometer reading.`,
      bl: (p) => `${f(p, 2)}% from the B/L figure. Within ±0.5% is usually considered good. Re-check drafts, density and deductibles.`,
      neg: 'Cargo is zero or negative. Check loading/discharging and that the initial and final readings are not swapped.',
    },
    constant: (c) => `Constant ${f(c)} t: net displacement of the empty survey minus lightship`,
    hint: 'An estimate. An official survey follows the approved hydrostatic tables and the surveyor\'s readings; confirm with your charter party and agent.',
    svgVx: (n) => `vertical scale ×${f(n, 0)}`, wl: 'waterline', mkTop: (p, v) => `${p} ${v}`,
    hydInfo: (n, a, b) => `${n} rows read · drafts ${f(a, 2)} to ${f(b, 2)} m`, hydBad: (n) => `${n} line(s) skipped: not 5 numbers.`,
    tbl: ['Draft (m)', 'Displ. (t)', 'TPC (t/cm)', 'LCF (m)', 'MTC (t·m/cm)'],
    csvH: ['Item', 'Initial', 'Final'], vsl: 'Vessel', port: 'Port', date: 'Date', mode: { load: 'Loading', disch: 'Discharging' },
    mini: (c) => `Cargo ${c} t ↓`,
  };
  // series colours: fixed per item (validated with the dataviz palette checker, light mode)
  const COL = { ship: '#257de0', cargo: '#00a888', bw: '#f47230', fuel: '#8a6fd1', fw: '#d28e05', ot: '#ee7fac' };

  // ---------- hydrostatic table ----------
  function parseHyd(txt) {
    const rows = []; let bad = 0;
    String(txt || '').split(/\r?\n/).forEach((ln) => {
      ln = ln.trim(); if (!ln) return;
      let tok = /\t/.test(ln) ? ln.split(/\t+/) : /;/.test(ln) ? ln.split(/;+/) : ln.split(/\s+/);
      if (tok.length === 1 && /,/.test(ln)) tok = ln.split(/\s*,\s*/);
      const v = tok.map((s) => parseFloat(s.replace(/[,\s]/g, ''))).filter((x) => isFinite(x));
      if (v.length >= 5) rows.push(v.slice(0, 5)); else if (/\d/.test(ln) && !/[a-z가-힣]{3,}/i.test(ln)) bad++;
    });
    rows.sort((a, b) => a[0] - b[0]);
    return { rows: rows.filter((r, i) => i === 0 || r[0] !== rows[i - 1][0]), bad };
  }
  function interp(rows, d, col) {
    if (rows.length < 2 || d < rows[0][0] - 1e-9 || d > rows[rows.length - 1][0] + 1e-9) return NaN;
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      if (d <= b[0] + 1e-9) return a[col] + (b[col] - a[col]) * (d - a[0]) / (b[0] - a[0]);
    }
    return NaN;
  }
  // example: a synthetic Supramax-like table (not a real ship), 0.5 m steps
  function exampleTable() {
    const L = 190, B = 32.26, out = [];
    for (let t = 3; t <= 14.001; t += 0.5) {
      const disp = 1.025 * L * B * (0.8 * t + 0.004 * t * t), tpc = 1.025 * L * B * (0.8 + 0.008 * t) / 100;
      out.push([t.toFixed(2), Math.round(disp), tpc.toFixed(2), (4.2 - 0.55 * t).toFixed(2), (520 + 22 * t).toFixed(1)].join('\t'));
    }
    return out.join('\n');
  }
  const EX = {
    mode: 'load', bl: 53950, vsl: ko ? '예제 수프라막스' : 'Example Supramax', port: '', lbp: 190, rhoT: 1.025, keel: 0, ls: 10800,
    dF: 4.1, dFd: 'aft', dM: 0.5, dMd: 'aft', dA: 6.2, dAd: 'fwd', lcfs: 'fwd',
    i_fp: 4.62, i_fs: 4.58, i_mp: 6.03, i_ms: 6.07, i_ap: 7.28, i_as: 7.32, i_rho: 1.018, i_bw: 18200, i_fw: 280, i_fo: 1150, i_do: 120, i_lo: 25, i_ot: 60,
    f_fp: 12.38, f_fs: 12.42, f_mp: 12.52, f_ms: 12.5, f_ap: 12.7, f_as: 12.74, f_rho: 1.021, f_bw: 150, f_fw: 230, f_fo: 1110, f_do: 115, f_lo: 24, f_ot: 60,
  };
  function loadExample() {
    Object.keys(EX).forEach((k) => { const e = $(k); if (e) e.value = EX[k]; });
    $('hyd').value = exampleTable();
  }

  // ---------- one survey ----------
  function survey(p, ship, hyd, name) {
    const r = { name, warn: [] };
    const L = ship.L;
    const xF = L - (ship.dFd === 'aft' ? 1 : -1) * ship.dF, xA = (ship.dAd === 'fwd' ? 1 : -1) * ship.dA, xM = L / 2 + (ship.dMd === 'fwd' ? 1 : -1) * ship.dM;
    const obs = [[num(p + 'fp'), num(p + 'fs')], [num(p + 'mp'), num(p + 'ms')], [num(p + 'ap'), num(p + 'as')]];
    if (obs.some((o) => !isFinite(o[0]) || !isFinite(o[1]))) return null;
    const mean = obs.map((o) => (o[0] + o[1]) / 2);
    obs.forEach((o, i) => { const d = Math.abs(o[0] - o[1]); if (d > 0.1) r.warn.push(T.w.list(name, T.pos[i], d)); });
    const [F, M, A] = mean, lbm = xF - xA, s = (A - F) / lbm;
    const TF = F - s * (L - xF), TM = M + s * (xM - L / 2), TA = A + s * xA;
    const k = ship.keel || 0;
    const tf = TF - k, tm = TM - k, ta = TA - k;
    const trim = ta - tf, mfa = (tf + ta) / 2, mmm = (mfa + tm) / 2, qm = (mmm + tm) / 2, defl = tm - mfa;
    Object.assign(r, { obs, mean, x: [xF, xM, xA], pc: [TF - F, TM - M, TA - A], cor: [TF, TM, TA], k, tf, tm, ta, trim, mfa, mmm, qm, defl, appTrim: A - F, lbm });
    if (Math.abs(trim) > 3) r.warn.push(T.w.trim(name, trim));
    if (Math.abs(defl) > 0.1) r.warn.push(T.w.hog(name, defl));
    const rho = num(p + 'rho'); r.rho = rho;
    if (isFinite(rho) && (rho < 0.995 || rho > 1.03)) r.warn.push(T.w.rho(name, rho));
    const rows = hyd.rows;
    if (rows.length < 2) { r.noHyd = true; return r; }
    const g = (d, c) => interp(rows, d, c);
    r.disp = g(qm, 1); r.tpc = g(qm, 2); r.lcf = g(qm, 3); r.mtcP = g(qm + 0.5, 4); r.mtcM = g(qm - 0.5, 4);
    if (![r.disp, r.tpc, r.lcf, r.mtcP, r.mtcM].every(isFinite)) { r.warn.push(T.w.range(name, qm, rows[0][0], rows[rows.length - 1][0])); r.noHyd = true; return r; }
    const lcfFwd = ship.lcfs === 'fwd' ? r.lcf : -r.lcf; r.lcfFwd = lcfFwd;
    r.ftc = trim * (-lcfFwd) * r.tpc * 100 / L; // trim by stern (+) with LCF aft of midship (+) adds displacement
    r.stc = 50 * trim * trim * (r.mtcP - r.mtcM) / L;
    r.d1 = r.disp + r.ftc + r.stc;
    const rt = ship.rhoT || 1.025, rr = isFinite(rho) ? rho : rt;
    r.dd = r.d1 * rr / rt; r.dens = r.dd - r.d1;
    r.ded = { bw: num(p + 'bw') || 0, fw: num(p + 'fw') || 0, fo: num(p + 'fo') || 0, do: num(p + 'do') || 0, lo: num(p + 'lo') || 0, ot: num(p + 'ot') || 0 };
    r.dedT = Object.values(r.ded).reduce((a, b) => a + b, 0);
    r.net = r.dd - r.dedT;
    return r;
  }

  // ---------- visuals ----------
  function hullSVG(r, ship) {
    // drawn at the card's own width so labels stay 12 px on a phone; two caption rows when narrow
    const cw = ($('out') && $('out').clientWidth) || 0, W = Math.round(Math.min(720, Math.max(340, cw - 2))), wide = W >= 600;
    const H = wide ? 250 : 268, x0 = wide ? 46 : 34, x1 = W - x0, L = ship.L, kx = (x1 - x0) / L;
    const maxT = Math.max(r.cor[0], r.cor[1], r.cor[2]);
    const D = Math.max(8, maxT * 1.32 + 1.5), keelY = 196, deckY = 84, v = (keelY - deckY) / D;
    const X = (x) => x0 + x * kx, Y = (t) => keelY - t * v;
    const ex = v / kx;
    let s = `<svg viewBox="0 0 ${W} ${H}" class="ds-svg" role="img" aria-label="${esc(T.trimS(r.trim) + ', ' + T.hs(r.defl))}">`;
    // hull, bow to the right
    s += `<path d="M${X(-4)},${deckY - 4} L${X(L + 3)},${deckY - 10} C${X(L + 4.5)},${deckY + 30} ${X(L + 2)},${keelY - 30} ${X(L - 2)},${keelY - 8} Q${X(L - 6)},${keelY} ${X(L - 14)},${keelY} L${X(8)},${keelY} Q${X(1)},${keelY} ${X(-1)},${keelY - (keelY - deckY) * 0.42} L${X(-4)},${deckY - 4} Z" fill="#dfe7f1" stroke="#1d4e89" stroke-width="1.6"/>`;
    s += `<rect x="${X(2)}" y="${deckY - 46}" width="${X(16) - X(2)}" height="42" rx="2" fill="#eef3f8" stroke="#1d4e89" stroke-width="1.3"/>`;
    for (let i = 0; i < 6; i++) { const a = 30 + i * ((L - 42) / 6); s += `<rect x="${X(a)}" y="${deckY - 12}" width="${X(a + (L - 42) / 6 - 4) - X(a)}" height="7" rx="1.5" fill="#eef3f8" stroke="#1d4e89" stroke-width="1"/>`; }
    // water: waterline through AP, midship and FP drafts (hog/sag shown as curve)
    const pA = [X(0), Y(r.ta)], pM = [X(L / 2), Y(r.tm)], pF = [X(L), Y(r.tf)], c = [2 * pM[0] - (pA[0] + pF[0]) / 2, 2 * pM[1] - (pA[1] + pF[1]) / 2];
    const slope = (pF[1] - pA[1]) / (pF[0] - pA[0]);
    s += `<path d="M2,${pA[1] - slope * (pA[0] - 2)} L${pA[0]},${pA[1]} Q${c[0]},${c[1]} ${pF[0]},${pF[1]} L${W - 2},${pF[1] + slope * (W - 2 - pF[0])} L${W - 2},${keelY + 10} L2,${keelY + 10} Z" fill="#0e9aa7" fill-opacity=".28"/>`;
    s += `<path d="M2,${pA[1] - slope * (pA[0] - 2)} L${pA[0]},${pA[1]} Q${c[0]},${c[1]} ${pF[0]},${pF[1]} L${W - 2},${pF[1] + slope * (W - 2 - pF[0])}" fill="none" stroke="#0b7f8a" stroke-width="2"/>`;
    // perpendiculars
    [[0, T.perp[2], r.ta], [L / 2, '⊗', r.tm], [L, T.perp[0], r.tf]].forEach(([x, lb, t], i) => {
      s += `<line x1="${X(x)}" y1="${deckY - 48}" x2="${X(x)}" y2="${keelY + 8}" stroke="#5a6a80" stroke-dasharray="4 4" stroke-width="1"/>`;
      s += `<text x="${X(x)}" y="${keelY + 26}" text-anchor="${i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}" class="ds-t b">${esc(lb)} ${f(t, 3)} m</text>`;
    });
    // draft marks (forward, midship, aft)
    r.x.forEach((x, i) => {
      const t = r.mean[i];
      s += `<line x1="${X(x)}" y1="${keelY}" x2="${X(x)}" y2="${Y(t) - 10}" stroke="#c2410c" stroke-width="3"/>`;
      s += `<circle cx="${X(x)}" cy="${Y(t)}" r="4.5" fill="#fff" stroke="#c2410c" stroke-width="2.2"/>`;
      const anc = i === 0 ? 'end' : i === 2 ? 'start' : 'middle', dx = i === 0 ? 8 : i === 2 ? -8 : 0;
      s += `<text x="${X(x) + dx}" y="${i === 1 ? 16 : 32}" text-anchor="${anc}" class="ds-t m">${esc(T.mkTop(T.pos[i], f(t, 3) + ' m'))}</text>`;
    });
    s += `<text x="${wide ? x0 : 10}" y="${wide ? H - 10 : H - 28}" class="ds-t b">${esc(T.trimS(r.trim))} · ${esc(T.hs(r.defl))}</text>`;
    s += `<text x="${wide ? W - 10 : 10}" y="${H - 10}" text-anchor="${wide ? 'end' : 'start'}" class="ds-t s">${esc(T.svgVx(ex))}</text>`;
    return s + '</svg>';
  }
  function draftTable(r) {
    let h = `<div class="tablewrap"><table class="ds-tab"><tr><th></th><th>${T.obs}</th><th class="num">${T.mean}</th><th class="num">${T.pc}</th><th class="num">${T.corr}</th></tr>`;
    [0, 1, 2].forEach((i) => {
      h += `<tr><td>${T.pos[i]}</td><td class="num">${f(r.obs[i][0], 3)} / ${f(r.obs[i][1], 3)}</td><td class="num">${f(r.mean[i], 3)}</td><td class="num">${sg(r.pc[i], 3)}</td><td class="num"><b>${f(r.cor[i], 3)}</b></td></tr>`;
    });
    const line = (a, b, strong) => `<tr><td colspan="4">${a}</td><td class="num">${strong ? '<b>' + b + '</b>' : b}</td></tr>`;
    if (r.k) h += line(T.keel + ' (−' + f(r.k, 3) + ')', `${f(r.tf, 3)} / ${f(r.tm, 3)} / ${f(r.ta, 3)}`);
    h += line(T.trueTrim, sg(r.trim, 3) + ' m') + line(T.mfa, f(r.mfa, 3)) + line(T.mmm, f(r.mmm, 3)) + line(T.qm, f(r.qm, 3) + ' m', true) + line(T.hsl, T.hs(r.defl));
    if (!r.noHyd) {
      h += `<tr class="ds-sub"><td colspan="5">${T.hydro}</td></tr>`;
      h += line(T.disp, f(r.disp, 1) + ' t') + line(T.tpc, f(r.tpc, 3)) + line(T.lcf, T.lcfF(r.lcfFwd)) + line(T.mtcP + ' / ' + T.mtcM, f(r.mtcP, 1) + ' / ' + f(r.mtcM, 1));
    }
    return h + '</table></div>';
  }
  function ladder(I, F, mode) {
    const sgn = mode === 'load' ? 1 : -1;
    const items = [[I.disp, F.disp, 1], [I.ftc, F.ftc, 1], [I.stc, F.stc, 1], [I.dens, F.dens, 1], [I.dedT, F.dedT, -1]];
    const eff = items.map(([a, b, k]) => sgn * k * (b - a));
    const mx = Math.max(1, ...eff.slice(1).map(Math.abs));
    let h = `<div class="tablewrap"><table class="ds-tab ds-lad"><tr><th>${T.step}</th><th class="num">${T.iniS}</th><th class="num">${T.finS}</th><th class="num">${T.eff}</th></tr>`;
    items.forEach(([a, b, k], i) => {
      const e = eff[i], w = i ? Math.min(50, Math.abs(e) / mx * 50) : 0;
      const bar = i ? `<span class="ds-bar"><i style="${e >= 0 ? 'left:50%' : 'right:50%'};width:${w}%;background:${e >= 0 ? '#0e9aa7' : '#c2410c'}"></i></span>` : '';
      h += `<tr><td>${T.rows[i]}</td><td class="num">${(i && i < 4 ? sg : f)(a, 1)}</td><td class="num">${(i && i < 4 ? sg : f)(b, 1)}</td><td class="num">${bar}<b>${sg(e, 1)}</b></td></tr>`;
    });
    h += `<tr class="ds-tot"><td>${T.rows[5]}</td><td class="num">${f(I.net, 1)}</td><td class="num">${f(F.net, 1)}</td><td class="num"><b>${sg(sgn * (F.net - I.net), 1)}</b></td></tr>`;
    return h + `</table></div><p class="hint">${T.effNote}</p>`;
  }
  function composition(I, F, mode, cargo) {
    const empty = mode === 'load' ? I : F, base = empty.net;
    const parts = (r, withCargo) => [['ship', base], ['cargo', withCargo ? cargo : 0], ['bw', r.ded.bw], ['fuel', r.ded.fo + r.ded.do + r.ded.lo], ['fw', r.ded.fw], ['ot', r.ded.ot]];
    const rowsP = [[T.iniS, parts(I, mode !== 'load'), I.dd], [T.finS, parts(F, mode === 'load'), F.dd]];
    const mx = Math.max(I.dd, F.dd);
    let h = '<div class="ds-comp">';
    rowsP.forEach(([lb, ps, tot]) => {
      h += `<div class="ds-crow"><span class="ds-cl">${lb}<b>${f(tot)} t</b></span><div class="ds-cbar" style="width:${tot / mx * 100}%">`;
      ps.forEach(([k, v]) => { if (v > 0) h += `<i style="flex:${v};background:${COL[k]}" title="${esc(T[k === 'ship' ? 'ship' : k === 'cargo' ? 'cargoL' : k])}: ${f(v)} t"></i>`; });
      h += '</div></div>';
    });
    const fin = rowsP[1][1], ini = rowsP[0][1];
    h += '<div class="ds-leg">' + ini.map(([k], i) => {
      const v = Math.max(ini[i][1], fin[i][1]);
      if (!(v > 0)) return '';
      const val = k === 'ship' || k === 'cargo' ? f(v) : `${f(ini[i][1])} → ${f(fin[i][1])}`;
      return `<span><i style="background:${COL[k]}"></i>${T[k === 'ship' ? 'ship' : k === 'cargo' ? 'cargoL' : k]} <b>${val} t</b></span>`;
    }).join('') + '</div></div>';
    return h;
  }

  // ---------- connected tools ----------
  const NEXT = [
    { id: 'lay', path: 'laytime-calculator/', known: true, t: T.nLay, q: (c) => ({ qty: Math.round(c.cargo) }), carry: (c) => `${f(c.cargo)} t` },
    { id: 'tce', path: 'tce-calculator/', t: T.nTce, q: (c) => ({ qty: Math.round(c.cargo), src: 'draft-survey' }), carry: (c) => `${f(c.cargo)} t` },
    { id: 'ukc', path: 'ukc-calculator/', t: T.nUkc, q: (c) => ({ tf: c.F.tf.toFixed(2), ta: c.F.ta.toFixed(2), lbp: c.L, rho: isFinite(c.F.rho) ? c.F.rho : '', src: 'draft-survey' }), carry: (c) => `F ${f(c.F.tf, 2)} m · A ${f(c.F.ta, 2)} m` },
  ];
  const alive = {};
  NEXT.forEach((n) => {
    if (n.known) { alive[n.id] = true; return; }
    alive[n.id] = false;
    fetch('../' + n.path, { method: 'HEAD' }).then((r) => { if (r.ok) { alive[n.id] = true; if (last) render(); } }).catch(() => {});
  });
  function nextCards(c) {
    const list = NEXT.filter((n) => alive[n.id]);
    if (!list.length) return '';
    let h = `<div class="ds-noprint"><h3>${T.next}</h3><p class="hint">${T.nextLead}</p><div class="ds-next">`;
    list.forEach((n) => {
      const q = new URLSearchParams(n.q(c));
      h += `<a class="ds-ncard" href="../${n.path}#${q}" data-next="${n.id}"><b>${n.t[0]}</b><span>${n.t[1]}</span><em>${T.carry}: <strong>${n.carry(c)}</strong></em><span class="go">${T.open}</span></a>`;
    });
    return h + '</div></div>';
  }

  // ---------- export ----------
  function reportRows(c) {
    const { I, F } = c, r3 = (x) => (isFinite(x) ? x.toFixed(3) : ''), r1 = (x) => (isFinite(x) ? x.toFixed(1) : '');
    const R = [[T.vsl, $('vsl').value, ''], [T.port, $('port').value, ''], ['LBP (m)', c.L, ''], [ko ? '구분' : 'Operation', T.mode[c.mode], '']];
    [0, 1, 2].forEach((i) => { R.push([T.pos[i] + ' P/S (m)', I.obs[i].join(' / '), F.obs[i].join(' / ')]); R.push([T.pos[i] + ' ' + T.corr + ' (m)', r3(I.cor[i]), r3(F.cor[i])]); });
    R.push([T.trueTrim + ' (m)', r3(I.trim), r3(F.trim)], [T.qm + ' (m)', r3(I.qm), r3(F.qm)], [T.disp + ' (t)', r1(I.disp), r1(F.disp)], ['TPC', r3(I.tpc), r3(F.tpc)],
      ['LCF (m, +fwd)', r3(I.lcfFwd), r3(F.lcfFwd)], [T.mtcP, r1(I.mtcP), r1(F.mtcP)], [T.mtcM, r1(I.mtcM), r1(F.mtcM)], [T.rows[1] + ' (t)', r1(I.ftc), r1(F.ftc)],
      [T.rows[2] + ' (t)', r1(I.stc), r1(F.stc)], [ko ? '밀도 (t/m³)' : 'Dock water density (t/m³)', I.rho, F.rho], [T.rows[3] + ' (t)', r1(I.dens), r1(F.dens)]);
    [['bw', T.bw], ['fw', T.fw], ['fo', 'FO'], ['do', 'DO/GO'], ['lo', 'LO'], ['ot', T.ot]].forEach(([k, lb]) => R.push([lb + ' (t)', I.ded[k], F.ded[k]]));
    R.push([T.rows[4] + ' (t)', r1(I.dedT), r1(F.dedT)], [T.rows[5] + ' (t)', r1(I.net), r1(F.net)], [T.cargo(c.mode) + ' (t)', r1(c.cargo), '']);
    if (c.bl) R.push(['B/L (t)', c.bl, ''], [T.bl + ' (%)', ((c.cargo - c.bl) / c.bl * 100).toFixed(2), '']);
    return [T.csvH].concat(R);
  }
  function flash(btn) { const t = btn.textContent; btn.textContent = T.copied; setTimeout(() => (btn.textContent = t), 1600); }
  function copy(txt, btn) { const d = () => flash(btn); if (navigator.clipboard) navigator.clipboard.writeText(txt).then(d, d); else d(); }

  // ---------- main ----------
  let last = null, view = 'f';
  function render() {
    const hyd = parseHyd($('hyd').value);
    $('hydInfo').textContent = hyd.rows.length ? T.hydInfo(hyd.rows.length, hyd.rows[0][0], hyd.rows[hyd.rows.length - 1][0]) + (hyd.bad ? ' · ' + T.hydBad(hyd.bad) : '') : T.w.hyd;
    const ship = { L: num('lbp'), rhoT: num('rhoT') || 1.025, keel: num('keel') || 0, dF: num('dF') || 0, dFd: $('dFd').value, dM: num('dM') || 0, dMd: $('dMd').value, dA: num('dA') || 0, dAd: $('dAd').value, lcfs: $('lcfs').value };
    const mode = $('mode').value, out = $('out');
    if (!(ship.L > 0)) { out.innerHTML = '<p class="hint">LBP?</p>'; return; }
    const I = survey('i_', ship, hyd, T.ini), F = survey('f_', ship, hyd, T.fin);
    if (!I || !F) { out.innerHTML = `<p class="hint">${ko ? '여섯 곳 흘수를 모두 넣어 주세요.' : 'Enter all six drafts for both surveys.'}</p>`; return; }
    const warn = [...I.warn, ...F.warn];
    let h = '';
    const src = new URLSearchParams(location.hash.slice(1)).get('src');
    if (src && src !== 'draft-survey') h += `<p class="hint ds-src">↪ ${T.fromSrc(esc(src))}</p>`;
    const ok = !I.noHyd && !F.noHyd;
    const cargo = ok ? (mode === 'load' ? F.net - I.net : I.net - F.net) : NaN;
    const bl = num('bl');
    const c = { I, F, mode, cargo, bl: bl > 0 ? bl : 0, L: ship.L };
    if (ok) {
      if (cargo <= 0) warn.push(T.w.neg);
      const diff = c.bl ? (cargo - c.bl) / c.bl * 100 : NaN;
      if (isFinite(diff) && Math.abs(diff) > 0.5) warn.push(T.w.bl(diff));
      const tone = !isFinite(diff) ? '' : Math.abs(diff) <= 0.3 ? 'ok' : Math.abs(diff) <= 0.5 ? 'mid' : 'bad';
      h += '<div class="grid kpis ds-kpis">' +
        `<div class="stat hl"><b>${f(cargo)} t</b><span>${T.cargo(mode)} · ${f(cargo * 0.984207)} ${T.lt} · ${f(cargo * 1.102311)} ${T.st}</span></div>` +
        `<div class="stat ds-bl ${tone}"><b>${isFinite(diff) ? sg(diff, 2) + '%' : '–'}</b><span>${isFinite(diff) ? T.bl + ' ' + f(c.bl) + ' t (' + sg(cargo - c.bl) + ' t)' : T.blNone}</span></div>` +
        `<div class="stat"><b>${f(I.net)} t</b><span>${T.netI}</span></div><div class="stat"><b>${f(F.net)} t</b><span>${T.netF}</span></div></div>`;
      const ls = num('ls'), empty = mode === 'load' ? I : F;
      if (ls > 0) h += `<p class="hint">${T.constant(empty.net - ls)}</p>`;
      $('dsMini').innerHTML = `<button type="button" class="ds-minib">${T.mini(f(cargo))}</button>`; $('dsMini').hidden = false;
    } else $('dsMini').hidden = true;
    if (warn.length) h += '<ul class="ds-warn">' + warn.map((w) => `<li>${esc(w)}</li>`).join('') + '</ul>';
    // survey toggle + diagram + draft table (both rendered; print shows both)
    h += `<div class="chips ds-view" role="tablist">${[['i', T.ini], ['f', T.fin]].map(([k, lb]) => `<button type="button" data-v="${k}" role="tab" aria-selected="${view === k}"${view === k ? ' class="on"' : ''}>${lb}</button>`).join('')}</div>`;
    [['i', I], ['f', F]].forEach(([k, r]) => {
      h += `<section class="ds-sv${view === k ? ' on' : ''}" data-sv="${k}"><h3 class="ds-pt">${k === 'i' ? T.ini : T.fin}</h3>${hullSVG(r, ship)}<h3>${T.draftT}</h3>${draftTable(r)}</section>`;
    });
    if (ok) {
      h += `<h3>${T.ladder}</h3>` + ladder(I, F, mode);
      h += `<h3>${T.comp}</h3>` + composition(I, F, mode, cargo);
      if (cargo > 0) h += nextCards(c);
      h += `<h3 class="ds-noprint">${T.exp}</h3><div class="actions ds-noprint"><button type="button" class="ghost" id="dsPrint">${T.print}</button><button type="button" class="ghost" id="dsXl">${T.xl}</button><button type="button" class="ghost" id="dsCsv">${T.csv}</button><button type="button" class="ghost" id="dsTxt">${T.txt}</button></div>`;
    }
    h += `<p class="hint">${T.hint}</p>`;
    out.innerHTML = h;
    $('dsHead').innerHTML = [$('vsl').value, $('port').value, T.mode[mode], new Date().toLocaleDateString(loc)].filter(Boolean).map(esc).join(' · ');
    last = c;
    st.save();
  }
  const st = NT.state($('form'));
  $('out').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v) { view = b.dataset.v; document.querySelectorAll('.ds-view button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); document.querySelectorAll('.ds-sv').forEach((s) => s.classList.toggle('on', s.dataset.sv === view)); return; }
    if (!last || !last.I.net) return;
    const rows = reportRows(last);
    if (b.id === 'dsPrint') { window.ntTrack && window.ntTrack('print'); window.print(); }
    if (b.id === 'dsXl') copy(rows.map((r) => r.join('\t')).join('\n'), b);
    if (b.id === 'dsCsv') {
      const csv = '﻿' + rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'draft-survey.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    if (b.id === 'dsTxt') {
      const c = last, d = c.bl ? ` (B/L ${f(c.bl)} t, ${sg((c.cargo - c.bl) / c.bl * 100, 2)}%)` : '';
      copy([`${ko ? '드래프트 서베이' : 'Draft survey'}${$('vsl').value ? ' · ' + $('vsl').value : ''}${$('port').value ? ' · ' + $('port').value : ''}`,
        `${T.cargo(c.mode)}: ${f(c.cargo, 1)} t${d}`,
        `${T.iniS}: QM ${f(c.I.qm, 3)} m, ${T.trimS(c.I.trim)}, ${ko ? '밀도' : 'density'} ${c.I.rho}, ${T.rows[5]} ${f(c.I.net, 1)} t`,
        `${T.finS}: QM ${f(c.F.qm, 3)} m, ${T.trimS(c.F.trim)}, ${ko ? '밀도' : 'density'} ${c.F.rho}, ${T.rows[5]} ${f(c.F.net, 1)} t`,
        location.href].join('\n'), b);
    }
  });
  // form tabs for the two surveys
  document.querySelectorAll('.ds-ftabs button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.ds-ftabs button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    document.querySelectorAll('.ds-pane').forEach((p) => (p.hidden = p.dataset.pane !== b.dataset.pane));
    view = b.dataset.pane; if (last) render();
  }));
  $('dsEx').addEventListener('click', () => { loadExample(); history.replaceState(null, '', location.pathname); render(); });
  $('dsClear').addEventListener('click', () => {
    $('form').querySelectorAll('input[id^="i_"],input[id^="f_"]').forEach((e) => { if (!/rho$/.test(e.id)) e.value = ''; });
    $('bl').value = ''; render();
  });
  let tm; $('form').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(render, 250); });
  $('form').addEventListener('change', render);
  NT.share($('share'));
  // redraw the hull diagram at the new card width (only when the width really changes)
  let rw = 0, rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const w = $('out').clientWidth; if (last && Math.abs(w - rw) > 24) { rw = w; render(); } }, 200); });
  $('dsMini').addEventListener('click', () => $('outCard').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  loadExample(); // defaults; a link from another tool may carry only a few fields (e.g. #bl=..&src=..)
  st.load();
  if (!$('hyd').value.trim()) $('hyd').value = exampleTable();
  render();
})();
