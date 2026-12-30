/* UKC & squat calculator: under keel clearance for port entry and depth-limited channels.
   Squat by Barrass (2004, K = 5.74 S^0.76) and Huuska/Guliev (PIANC 2014, ICORELS form), heel, waves,
   water density; required UKC rule; safe speed, tide needed and max draft by bisection; tide window. */
(function () {
  const { ko, $, num, f } = NT;
  const P = (document.querySelector('script[src*="ukc.js"]').getAttribute('src') || '').replace(/assets\/js\/ukc\.js.*$/, '') + (ko ? 'ko/' : '');
  const g = 9.81, KN = 0.514444;
  const T = ko ? {
    ok: '통과 가능', no: '물이 부족해요', okL: (n, r, m) => `순 여유수심(UKC) <b>${n} m</b>, 요구 ${r} m보다 <b>${m} m</b> 여유가 있어요.`,
    noL: (n, r, m) => `순 여유수심(UKC) <b>${n} m</b>로 요구 ${r} m보다 <b>${m} m</b> 모자라요.`,
    mar: '요구 UKC 대비 여유', vs: '안전 최대 속력', vsNone: '없음', vsNoneT: '멈춰 있어도 요구 UKC가 안 나와요', vsMax: '25 kn 이상',
    tideN: '필요한 최소 조고', tideNT: (v) => `${v} kn에서`, tmax: '이 조고·속력에서 최대 흘수', light: (t) => `약 ${t} t 줄여야 해요`, more: (t) => `약 ${t} t 더 실을 수 있어요 (다른 제한 별도)`,
    secT: '수심 단면도', secNote: '배 아래 구간은 확대해서 그렸어요(축척이 끊긴 그림). 색 블록이 정적 흘수에 더해지는 침하량이에요.',
    surf: '수면', cd: '해도 기준면(CD)', tide: '조고', sea: '해저', chart: (d) => `해도 수심 ${d} m`, keel: '정적 용골', dyn: '동적 용골',
    seg: { rho: '수밀도 침하', sq: '스쿼트', heel: '횡경사', wave: '파랑', net: '순 UKC', short: '부족', allow: '수심 여유' }, req: '요구 UKC',
    spT: '속력별 여유수심', spX: '대수속력 (kn)', spY: '순 UKC (m)', spNote: (v) => `빨간 영역은 요구 UKC 미만이에요. 점선은 지금 속력, 점은 안전 최대 속력(${v})이에요.`,
    bar: 'Barrass', huu: 'Huuska/PIANC', use: '사용값', now: '지금', safe: '안전',
    budT: '수심 예산', item: '항목', val: 'm', how: '계산', avail: '쓸 수 있는 수심', avH: '해도 수심 + 조고 − 수심 여유', stat: '정적 흘수(가장 깊은 쪽)',
    dynD: '동적 흘수', netU: '순 UKC', statU: '정적 UKC', statUH: (p) => `흘수의 ${p}% (항만 규칙이 정적 UKC 기준이면 이 줄과 비교)`, reqH: (m, p) => `${m} m 또는 흘수의 ${p}% 중 큰 값`,
    mT: '스쿼트 공식 비교', m: '방법', sqm: '스쿼트 (m)', vld: '유효범위', inR: '범위 안', outR: '범위 밖',
    rule: '경험칙(도선사 암산)', ruleH: (k) => `C<sub>B</sub>·V²/${k}`, whereMax: (e) => `최대 스쿼트는 ${e}에서 생겨요`, bow: '선수', stern: '선미', even: '선체 전체(평행 침하)',
    crit: (fn) => `수심 프루드 수 Fnh ${fn}: 임계 속력에 가까워 스쿼트가 급히 커지고 공식이 맞지 않아요. 속력을 줄이세요.`,
    hT: (r) => `수심/흘수 비 h/T = ${r}`, piancT: 'PIANC(1997) 경험 기준: 잔잔한 곳 1.10, 파고 1 m까지 1.30, 더 높은 파도 1.50',
    twT: '통과 가능한 시간대', twNone: '이 날은 요구 조고에 닿는 시간이 없어요.', twAll: '하루 내내 요구 조고 이상이에요.', twAt: (t, h) => `${t} 조고 약 ${h} m`, twUse: '이 조고 쓰기',
    twX: '시각', twY: '조고 (m, CD 기준)', twNote: '고조·저조 사이를 코사인 곡선으로 이었어요(12분의 1 규칙과 비슷). 실제 통과는 공식 조석표와 항만 예보로 확인하세요.',
    nextT: '이 결과로 이어서', nAdm: (a, b) => `속력·마력: ${a} → ${b} kn으로 줄이면 마력·연료는?`, nHull: '선형계수: C<sub>B</sub>를 모르면 계산하기', nDist: '해상 거리: 항해 일수와 ETA',
    nDS: '드래프트 서베이: 실제 흘수 재기', copyS: '요약 복사', copied: '복사됨 ✓',
    from: { 'draft-survey-calculator': '드래프트 서베이', 'hull-coefficients': '선형계수', 'tce-calculator': 'TCE 계산기' }, inB: (s, w) => `${s}에서 ${w} 값을 가져왔어요.`, back: '돌아가기',
    wDraft: '흘수', wShip: '선박', badInp: '흘수, 수심, 길이, 폭, C<sub>B</sub>를 확인해 주세요.',
    sumT: 'UKC 점검 (NavalTool)', sumOk: '통과 가능', sumNo: '부족', disclaimer: '계획용 참고치이며 항만·도선 UKC 규정을 대신하지 않음.',
    open: '넓은 바다', chan: (w) => `양안 수로 폭 ${w} m`
  } : {
    ok: 'Enough water', no: 'Not enough water', okL: (n, r, m) => `Net under keel clearance <b>${n} m</b>, <b>${m} m</b> more than the ${r} m required.`,
    noL: (n, r, m) => `Net under keel clearance <b>${n} m</b>, <b>${m} m</b> short of the ${r} m required.`,
    mar: 'Margin over required UKC', vs: 'Max safe speed', vsNone: 'None', vsNoneT: 'Not enough even when stopped', vsMax: '25 kn or more',
    tideN: 'Lowest tide needed', tideNT: (v) => `at ${v} kn`, tmax: 'Max draft at this tide and speed', light: (t) => `lighten about ${t} t`, more: (t) => `about ${t} t more (other limits apply)`,
    secT: 'Depth cross-section', secNote: 'The part under the keel is drawn larger (broken scale). Coloured blocks are the extra sinkage added to the static draft.',
    surf: 'Water level', cd: 'Chart datum (CD)', tide: 'Tide', sea: 'Seabed', chart: (d) => `Charted depth ${d} m`, keel: 'Static keel', dyn: 'Dynamic keel',
    seg: { rho: 'Density', sq: 'Squat', heel: 'Heel', wave: 'Waves', net: 'Net UKC', short: 'Short', allow: 'Depth allowance' }, req: 'Required UKC',
    spT: 'Under keel clearance vs speed', spX: 'Speed through water (kn)', spY: 'Net UKC (m)', spNote: (v) => `The red zone is below the required UKC. The dashed line is your speed, the dot the max safe speed (${v}).`,
    bar: 'Barrass', huu: 'Huuska/PIANC', use: 'Used', now: 'now', safe: 'safe',
    budT: 'Depth budget', item: 'Item', val: 'm', how: 'How', avail: 'Usable depth', avH: 'charted depth + tide − depth allowance', stat: 'Static draft (deepest end)',
    dynD: 'Dynamic draft', netU: 'Net UKC', statU: 'Static UKC', statUH: (p) => `${p}% of draft (compare with this line if your port's rule is a static UKC)`, reqH: (m, p) => `the larger of ${m} m or ${p}% of draft`,
    mT: 'Squat methods compared', m: 'Method', sqm: 'Squat (m)', vld: 'Validity', inR: 'in range', outR: 'outside range',
    rule: "Rule of thumb (pilot's mental check)", ruleH: (k) => `C<sub>B</sub>·V²/${k}`, whereMax: (e) => `Maximum squat occurs at the ${e}`, bow: 'bow', stern: 'stern', even: 'whole ship (even sinkage)',
    crit: (fn) => `Depth Froude number Fnh ${fn}: close to critical speed, squat grows fast and the formulas stop working. Slow down.`,
    hT: (r) => `Depth/draft ratio h/T = ${r}`, piancT: 'PIANC (1997) rule of thumb: 1.10 in sheltered water, 1.30 with waves up to 1 m, 1.50 in higher waves',
    twT: 'When can you pass?', twNone: 'The tide never reaches the height needed on this day.', twAll: 'The tide stays above the height needed all day.', twAt: (t, h) => `Tide at ${t} about ${h} m`, twUse: 'Use this tide',
    twX: 'Time', twY: 'Tide (m above CD)', twNote: 'High and low water are joined by a cosine curve (close to the rule of twelfths). Check the real passage against official tide tables and the port forecast.',
    nextT: 'Use this result in other tools', nAdm: (a, b) => `Speed & Power: power and fuel when slowing from ${a} to ${b} kn`, nHull: 'Hull Coefficients: work out C<sub>B</sub> if you do not know it', nDist: 'Sea Distance: sailing days and ETA',
    nDS: 'Draft Survey: measure the real drafts', copyS: 'Copy summary', copied: 'Copied ✓',
    from: { 'draft-survey-calculator': 'Draft Survey', 'hull-coefficients': 'Hull Coefficients', 'tce-calculator': 'TCE Calculator' }, inB: (s, w) => `${w} brought in from ${s}.`, back: 'Back to it',
    wDraft: 'Drafts', wShip: 'Ship data', badInp: 'Check the drafts, depth, length, beam and C<sub>B</sub>.',
    sumT: 'UKC check (NavalTool)', sumOk: 'OK', sumNo: 'NOT ENOUGH', disclaimer: 'Planning aid only; port and pilot UKC rules apply.',
    open: 'open water', chan: (w) => `channel ${w} m wide`
  };
  const COL = { rho: '#7fb3e6', sq: '#f47230', heel: '#6a4ce2', wave: '#0e9aa7', ok: '#2e9d57', bad: '#d64545', navy: '#0b2545', ink2: '#5b6b7f' };
  const m2 = (x) => (x < 0 ? '−' : '') + f(Math.abs(x), 2), sgn = (x) => (x >= 0 ? '+' : '−') + f(Math.abs(x), 2);

  function read() {
    const o = {};
    ['tf', 'ta', 'lpp', 'b', 'cb', 'tpc', 'depth', 'tide', 'dallow', 'cw', 'slope', 'v', 'heel', 'wave', 'rho', 'rho0', 'rmin', 'rpct'].forEach((k) => (o[k] = num(k)));
    o.wtype = $('wtype').value; o.method = $('method').value;
    ['tpc', 'dallow', 'slope', 'heel', 'wave'].forEach((k) => { if (!isFinite(o[k])) o[k] = 0; });
    if (!isFinite(o.rho)) o.rho = 1.025; if (!isFinite(o.rho0)) o.rho0 = 1.025;
    if (!isFinite(o.rmin)) o.rmin = 0; if (!isFinite(o.rpct)) o.rpct = 0;
    if (!isFinite(o.tide)) o.tide = 0;
    return o;
  }
  const valid = (o) => o.tf > 0 && o.ta > 0 && o.lpp > 0 && o.b > 0 && o.cb > 0.3 && o.cb < 1 && o.depth > 0 && o.v >= 0 && (o.wtype !== 'chan' || o.cw > 0);

  // Everything for one condition. dT shifts both drafts (parallel sinkage), tideX overrides the tide, V the speed.
  function model(o, V, tideX, dT) {
    const tide = tideX ?? o.tide, d = dT || 0;
    const tf = o.tf + d, ta = o.ta + d, Tg = Math.max(tf, ta), Tm = (tf + ta) / 2;
    const L = o.lpp, B = o.b, Cb = o.cb;
    const cwp = o.tpc > 0 ? Math.max(0.55, Math.min(1, (o.tpc * 100 / o.rho0) / (L * B))) : (1 + 2 * Cb) / 3;
    const rhoS = Tm * (Cb / cwp) * (o.rho0 / o.rho - 1);
    const T = Tg + rhoS, h = o.depth + tide, As = 0.98 * B * T;
    // Barrass: blockage S = As/Ac; in open water the width is Barrass's width of influence FB
    const FB = 7.04 / Math.pow(Cb, 0.85) * B;
    let Ac, open = o.wtype !== 'chan';
    if (!open) { const wMean = o.cw + o.slope * h; if (wMean >= FB) open = true; else Ac = wMean * h; }
    if (open) Ac = FB * h;
    const S = As / Ac, K = 5.74 * Math.pow(S, 0.76), sqB = K * Cb * V * V / 100;
    // Huuska/Guliev (ICORELS with channel factor Ks)
    const Fnh = V * KN / Math.sqrt(g * h), vol = Cb * L * B * (Tm + rhoS);
    const s1 = o.wtype === 'chan' && !open ? As / Ac : 0, Ks = s1 > 0.03 ? 7.45 * s1 + 0.76 : 1;
    const sqH = Fnh < 0.98 ? 2.4 * vol / (L * L) * Fnh * Fnh / Math.sqrt(1 - Fnh * Fnh) * Ks : Infinity;
    const sq = o.method === 'barrass' ? sqB : o.method === 'huuska' ? sqH : Math.max(sqB, sqH);
    const th = o.heel * Math.PI / 180, heelS = Math.max(0, Tg * Math.cos(th) + B / 2 * Math.sin(th) - Tg);
    const D = T + sq + heelS + o.wave;
    const avail = o.depth + tide - o.dallow;
    const net = avail - D, statU = avail - T;
    const req = Math.max(o.rmin, o.rpct / 100 * Tg);
    return { tide, tf, ta, Tg, Tm, T, h, rhoS, FB, open, S, K, sqB, Fnh, Ks, sqH, sq, heelS, D, avail, net, statU, req, margin: net - req, cwp };
  }
  function solve(fn, lo, hi, it = 50) { // fn increasing in x, find x with fn(x) = 0
    let flo = fn(lo), fhi = fn(hi);
    if (!(flo <= 0 && fhi >= 0)) return null;
    for (let i = 0; i < it; i++) { const mid = (lo + hi) / 2, fm = fn(mid); if (fm >= 0) hi = mid; else lo = mid; }
    return (lo + hi) / 2;
  }

  // ---------- cross-section drawing (broken vertical scale) ----------
  function section(o, r) {
    const W = 440, top = 34, H1 = 96, H2 = 230, H = top + H1 + H2 + 26;
    const zSeabed = o.depth + r.tide, zb = Math.max(0.3, r.Tg - 1.2), zBot = Math.max(zSeabed, r.D) + 0.5;
    const s2 = H2 / (zBot - zb);
    const Y = (z) => z <= zb ? top + Math.max(-26, z) / zb * H1 : top + H1 + (z - zb) * s2;
    const hx0 = 18, hx1 = 214, cx0 = 230, cx1 = 256, lx = 264;
    let s = `<svg viewBox="0 0 ${W} ${H}" class="ukc-sec" role="img" aria-label="${T.secT}"><defs>` +
      `<linearGradient id="ukW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7ecfb"/><stop offset="1" stop-color="#9fcdeb"/></linearGradient>` +
      `<pattern id="ukH" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e9d9b9"/><line x1="0" y1="0" x2="0" y2="6" stroke="#b89a64" stroke-width="2"/></pattern>` +
      `<pattern id="ukR" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fde2e2"/><line x1="0" y1="0" x2="0" y2="6" stroke="${COL.bad}" stroke-width="2"/></pattern></defs>`;
    const yS = Y(0), ySb = Y(zSeabed);
    s += `<rect x="0" y="${yS}" width="${W}" height="${ySb - yS}" fill="url(#ukW)"/>`;
    s += `<rect x="0" y="${ySb}" width="${W}" height="${H - ySb}" fill="#c9a66b"/>`;
    // depth allowance band above seabed
    if (o.dallow > 0) s += `<rect x="0" y="${Y(zSeabed - o.dallow)}" width="${W}" height="${ySb - Y(zSeabed - o.dallow)}" fill="url(#ukH)" opacity=".9"/>`;
    // surface waves
    let wv = `M0 ${yS}`; for (let x = 0; x <= W; x += 20) wv += ` q5 -3 10 0 t10 0`;
    s += `<path d="${wv}" fill="none" stroke="#257de0" stroke-width="1.6"/>`;
    // hull: side profile, bow on the right, deck above water; break mark at zb
    const yK = Y(r.T), yDk = yS - 22, yBr = top + H1 - 6;
    s += `<path d="M${hx0} ${yDk} L${hx1 - 22} ${yDk} L${hx1} ${yDk - 8} L${hx1 - 4} ${yBr - 4} L${hx1 - 10} ${yK - 10} Q${hx1 - 20} ${yK} ${hx1 - 40} ${yK} L${hx0 + 26} ${yK} Q${hx0 + 6} ${yK} ${hx0 + 2} ${yK - 14} L${hx0} ${yDk} Z" fill="#33475f" stroke="${COL.navy}" stroke-width="1.5"/>`;
    s += `<rect x="${hx0 + 8}" y="${yDk - 16}" width="34" height="16" fill="#e6ecf3" stroke="${COL.navy}"/>`;
    // broken-scale zigzag across the hull
    s += `<path d="M${hx0 - 4} ${yBr} l12 -6 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -6" fill="none" stroke="#fff" stroke-width="3"/>`;
    // dynamic keel (ghost outline)
    const yD = Y(r.D);
    s += `<path d="M${hx0 + 26} ${yD} L${hx1 - 40} ${yD}" stroke="${r.margin >= 0 ? COL.navy : COL.bad}" stroke-width="2" stroke-dasharray="6 4"/>`;
    s += `<text x="${hx0 + 30}" y="${yK - 6}" font-size="12" fill="#fff">${T.keel} ${m2(r.T)} m</text>`;
    s += `<text x="${hx0 + 30}" y="${yD + 14}" font-size="12" fill="${COL.navy}" paint-order="stroke" stroke="#d7ecfb" stroke-width="3">${T.dyn} ${m2(r.D)} m</text>`;
    // chart datum + tide arrow
    const yCD = Y(r.tide);
    s += `<line x1="0" x2="${W}" y1="${yCD}" y2="${yCD}" stroke="${COL.navy}" stroke-dasharray="5 4" opacity=".55"/>`;
    // the upper of the two lines is labelled above it, the lower one below it, so they never collide
    const cdLow = yCD >= yS, yCDt = cdLow ? yCD + 14 : yCD - 5, ySt = cdLow ? yS - 6 : yS + 15;
    s += `<text x="${W - 4}" y="${yCDt}" font-size="11.5" text-anchor="end" fill="${COL.navy}">${T.cd}</text>`;
    s += `<text x="${W - 4}" y="${ySt}" font-size="11.5" text-anchor="end" fill="${COL.navy}">${T.surf} · ${T.tide} ${sgn(r.tide)} m</text>`;
    // seabed label sits bottom-left, away from the segment labels on the right
    s += `<text x="6" y="${H - 8}" font-size="11.5" fill="#4a3714">${T.chart(m2(o.depth))} · CD</text>`;
    // stacked segments column
    const segs = [['rho', r.rhoS], ['sq', r.sq], ['heel', r.heelS], ['wave', o.wave]];
    let z = r.Tg; const labels = [];
    segs.forEach(([k, v]) => {
      if (!(Math.abs(v) > 0.004)) return;
      const z0 = Math.min(z, z + v), z1 = Math.max(z, z + v);
      s += `<rect x="${cx0}" y="${Y(z0)}" width="${cx1 - cx0}" height="${Math.max(1.5, Y(z1) - Y(z0))}" fill="${COL[k]}"/>`;
      labels.push({ y: (Y(z0) + Y(z1)) / 2, t: `${T.seg[k]} ${v < 0 ? '−' : '+'}${m2(Math.abs(v))} m`, c: COL[k] });
      z += v;
    });
    const zA = zSeabed - o.dallow;
    if (r.net >= 0) {
      s += `<rect x="${cx0}" y="${yD}" width="${cx1 - cx0}" height="${Math.max(1.5, Y(zA) - yD)}" fill="${r.margin >= 0 ? COL.ok : COL.bad}"/>`;
      labels.push({ y: (yD + Y(zA)) / 2, t: `${T.seg.net} ${m2(r.net)} m`, c: r.margin >= 0 ? COL.ok : COL.bad, b: 1 });
    } else {
      s += `<rect x="${cx0}" y="${Y(zA)}" width="${cx1 - cx0}" height="${Math.max(1.5, yD - Y(zA))}" fill="url(#ukR)" opacity=".75" stroke="${COL.bad}"/>`;
      labels.push({ y: (yD + Y(zA)) / 2, t: `${T.seg.short} ${m2(-r.net)} m`, c: COL.bad, b: 1 });
    }
    if (o.dallow > 0) labels.push({ y: (Y(zA) + ySb) / 2, t: `${T.seg.allow} ${m2(o.dallow)} m`, c: '#8a6a2f' });
    // required UKC marker
    const yR = Y(r.D + r.req);
    if (yR < H - 4) {
      s += `<line x1="${cx0 - 8}" x2="${cx1 + 6}" y1="${yR}" y2="${yR}" stroke="${COL.navy}" stroke-width="2"/>`;
      s += `<path d="M${cx0 - 8} ${yD} L${cx0 - 8} ${yR}" stroke="${COL.navy}" stroke-width="1" marker-end="none" stroke-dasharray="2 2"/>`;
      labels.push({ y: yR, t: `${T.req} ${m2(r.req)} m`, c: COL.navy, line: 1 });
    }
    // de-overlap labels (min 15 px apart)
    labels.sort((a, b) => a.y - b.y);
    const ly = labels.map((l) => l.y);
    for (let i = 1; i < ly.length; i++) if (ly[i] - ly[i - 1] < 15) ly[i] = ly[i - 1] + 15;
    const over = ly.length ? ly[ly.length - 1] - (H - 8) : 0;
    if (over > 0) for (let i = ly.length - 1; i >= 0; i--) { ly[i] -= over; if (i && ly[i] - ly[i - 1] < 15) ly[i - 1] = ly[i] - 15; }
    labels.forEach((l, i) => {
      s += `<path d="M${cx1} ${l.y} L${lx - 2} ${ly[i]}" stroke="${l.c}" stroke-width="1" fill="none"/>`;
      s += `<text x="${lx}" y="${ly[i] + 4}" font-size="12.5" fill="${l.c === COL.wave || l.c === COL.rho ? COL.navy : l.c}"${l.b ? ' font-weight="700"' : ''} paint-order="stroke" stroke="rgba(255,255,255,.85)" stroke-width="3">${l.t}</text>`;
    });
    return s + '</svg>';
  }

  let redraw = () => {};
  const out = $('out');
  const st = NT.state($('form'));

  function run() {
    const o = read();
    if (!valid(o)) { out.innerHTML = `<p class="msg">${T.badInp}</p>`; return; }
    const r = model(o, o.v);
    const okk = r.margin >= 0;
    // solves
    const fV = (V) => -model(o, V).margin; // increasing in V
    let vSafe;
    if (model(o, 0).margin < 0) vSafe = -1; else if (model(o, 25).margin >= 0) vSafe = 99; else vSafe = solve(fV, 0, 25);
    const tideReq = solve((t) => model(o, o.v, t).margin, -10, 40);
    const dMax = solve((d) => -model(o, o.v, undefined, d).margin, -Math.min(o.tf, o.ta) + 0.3, 15);
    const Tmax = dMax == null ? null : r.Tg + dMax;
    const vTxt = vSafe < 0 ? T.vsNone : vSafe > 90 ? T.vsMax : f(vSafe, 1) + ' kn';
    let h = `<div class="ukc-hero ${okk ? 'ok' : 'bad'}"><span class="ukc-ico">${okk ? '✓' : '!'}</span><div><p><b>${okk ? T.ok : T.no}</b></p><p>${(okk ? T.okL : T.noL)(m2(r.net), m2(r.req), m2(Math.abs(r.margin)))}</p></div></div>`;
    h += '<div class="grid ukc-kpi">' + NT.stat(sgn(r.margin) + ' m', T.mar, true) +
      NT.stat(vTxt, vSafe < 0 ? T.vsNoneT : T.vs) +
      NT.stat(tideReq == null ? '–' : sgn(tideReq) + ' m', T.tideN + ' · ' + T.tideNT(f(o.v, 1))) +
      NT.stat(Tmax == null ? '–' : m2(Tmax) + ' m', T.tmax + (o.tpc > 0 && dMax != null ? ` · ${dMax < 0 ? T.light(f(-dMax * 100 * o.tpc)) : T.more(f(dMax * 100 * o.tpc))}` : '')) + '</div>';
    if (r.Fnh > 0.6) h += `<p class="msg">⚠️ ${T.crit(f(r.Fnh, 2))}</p>`;
    h += `<h3>${T.secT}</h3><div class="ukc-fig">${section(o, r)}</div><p class="hint">${T.secNote}</p>`;
    h += `<h3>${T.spT}</h3><div id="ukcSpd"></div><p class="hint">${T.spNote(vTxt)}</p>`;
    // tide window
    const tw = tideWindow(o, tideReq);
    if (tw) h += tw.html;
    // budget table
    const rowsB = [
      [T.avail, m2(r.avail), T.avH], [T.stat, m2(r.Tg), `F ${m2(o.tf)} / A ${m2(o.ta)}`],
      ['+ ' + T.seg.rho, m2(r.rhoS), `ρ ${f(o.rho0, 3)} → ${f(o.rho, 3)} t/m³`], ['+ ' + T.seg.sq, m2(r.sq), o.method === 'barrass' ? T.bar : o.method === 'huuska' ? T.huu : `max(${T.bar}, ${T.huu})`],
      ['+ ' + T.seg.heel, m2(r.heelS), `${f(o.heel, 1)}° · T·cosθ + B/2·sinθ − T`], ['+ ' + T.seg.wave, m2(o.wave), ''],
      ['= ' + T.dynD, m2(r.D), ''], [T.netU, `<b>${m2(r.net)}</b>`, `${f(r.net / r.Tg * 100, 1)}%`],
      [T.req, m2(r.req), T.reqH(f(o.rmin, 2), f(o.rpct, 0))], [T.statU, m2(r.statU), T.statUH(f(r.statU / r.Tg * 100, 1))]
    ];
    h += `<h3>${T.budT}</h3><div class="tablewrap"><table class="ukc-tbl"><tr><th>${T.item}</th><th class="num">${T.val}</th><th>${T.how}</th></tr>` + rowsB.map((x) => `<tr><td>${x[0]}</td><td class="num">${x[1]}</td><td class="hint">${x[2]}</td></tr>`).join('') + '</table></div>';
    // method comparison with validity
    const L = o.lpp, B = o.b, ht = r.h / r.Tg;
    const inB = ht >= 1.1 && ht <= 1.4 && r.S >= 0.1 && r.S <= 0.265;
    const inH = o.cb >= 0.6 && o.cb <= 0.8 && B / r.Tg >= 2.19 && B / r.Tg <= 3.5 && L / B >= 5.5 && L / B <= 8.5 && ht >= 1.1 && ht <= 2.0 && r.Fnh <= 0.7;
    const why = (arr) => arr.filter(Boolean).join(', ');
    const whyB = why([!(ht >= 1.1 && ht <= 1.4) && `h/T ${f(ht, 2)} (1.10–1.40)`, !(r.S >= 0.1 && r.S <= 0.265) && `S ${f(r.S, 3)} (0.100–0.265)`]);
    const whyH = why([!(o.cb >= 0.6 && o.cb <= 0.8) && `C<sub>B</sub> ${f(o.cb, 2)} (0.6–0.8)`, !(B / r.Tg >= 2.19 && B / r.Tg <= 3.5) && `B/T ${f(B / r.Tg, 2)} (2.19–3.5)`, !(L / B >= 5.5 && L / B <= 8.5) && `L/B ${f(L / B, 2)} (5.5–8.5)`, !(ht >= 1.1 && ht <= 2.0) && `h/T ${f(ht, 2)} (1.1–2.0)`, r.Fnh > 0.7 && `Fnh ${f(r.Fnh, 2)} (≤0.7)`]);
    const pill = (ok, w) => `<span class="ukc-pill ${ok ? 'in' : 'out'}">${ok ? T.inR : T.outR}</span>${w ? ` <span class="hint">${w}</span>` : ''}`;
    const conf = o.wtype === 'chan' && !r.open;
    h += `<h3>${T.mT}</h3><div class="tablewrap"><table class="ukc-tbl"><tr><th>${T.m}</th><th class="num">${T.sqm}</th><th>${T.vld}</th></tr>` +
      `<tr${o.method !== 'huuska' && (o.method === 'barrass' || r.sqB >= r.sqH) ? ' class="best"' : ''}><td>${T.bar} (2004)<br><span class="hint">K = 5.74·S<sup>0.76</sup> = ${f(r.K, 2)}, S = ${f(r.S, 3)}</span></td><td class="num">${m2(r.sqB)}</td><td>${pill(inB, whyB)}</td></tr>` +
      `<tr${o.method !== 'barrass' && (o.method === 'huuska' || r.sqH > r.sqB) ? ' class="best"' : ''}><td>${T.huu} (2014)<br><span class="hint">Fnh = ${f(r.Fnh, 2)}, K<sub>s</sub> = ${f(r.Ks, 2)}</span></td><td class="num">${isFinite(r.sqH) ? m2(r.sqH) : '–'}</td><td>${pill(inH, whyH)}</td></tr>` +
      `<tr><td>${T.rule}<br><span class="hint">${T.ruleH(conf ? 50 : 100)}</span></td><td class="num">${m2(o.cb * o.v * o.v / (conf ? 50 : 100))}</td><td class="hint">${conf ? T.chan(f(o.cw)) : T.open}</td></tr></table></div>`;
    h += `<p class="hint">${T.whereMax(o.cb > 0.705 ? T.bow : o.cb < 0.695 ? T.stern : T.even)} (C<sub>B</sub> ${f(o.cb, 2)}). ${T.hT(f(ht, 2))}. ${T.piancT}.</p>`;
    // next steps
    const d1 = Math.round(o.cb * L * B * r.Tm * o.rho0);
    const nx = [];
    if (vSafe > 0 && vSafe < 90 && vSafe < o.v) nx.push(`<a class="ukc-go" href="${P}admiralty-coefficient/#${new URLSearchParams({ d1, v1: f2(o.v), d2: d1, v2: f2(vSafe) })}"><b>→</b>${T.nAdm(f(o.v, 1), f(vSafe, 1))}</a>`);
    else nx.push(`<a class="ukc-go" href="${P}admiralty-coefficient/#${new URLSearchParams({ d1, v1: f2(o.v), d2: d1 })}"><b>→</b>${T.nAdm(f(o.v, 1), '…')}</a>`);
    nx.push(`<a class="ukc-go" href="${P}hull-coefficients/"><b>→</b>${T.nHull}</a>`);
    nx.push(`<a class="ukc-go" href="${P}sea-distance/"><b>→</b>${T.nDist}</a>`);
    h += `<h3>${T.nextT}</h3><div class="ukc-next">${nx.join('')}</div>`;
    h += `<div class="actions"><button class="ghost" type="button" id="copySum">${T.copyS}</button></div>`;
    out.innerHTML = h;
    if ($('usTide') && tideReq != null) $('usTide').href = P + 'us-port-tides/#' + new URLSearchParams({ mode: 'need', need: Math.max(tideReq, -9).toFixed(2), unit: 'm' });
    $('copySum').addEventListener('click', (e) => copy(e.target, summary(o, r, vTxt, tideReq)));
    const useB = $('twUse'); if (useB) useB.addEventListener('click', () => { $('tide').value = useB.dataset.h; run(); });
    redraw = () => { speedChart(o, r, vSafe); if (tw) tw.draw(); };
    redraw();
    st.save(src ? { src } : undefined);
  }
  const f2 = (x) => Math.round(x * 10) / 10;

  function speedChart(o, r, vSafe) {
    const el = $('ukcSpd'); if (!el) return;
    const vRaw = Math.min(25, Math.max(12, o.v * 1.5, vSafe > 0 && vSafe < 90 ? vSafe * 1.3 : 0));
    const step = vRaw <= 12 ? 2 : vRaw <= 20 ? 4 : 5, vMax = Math.ceil(vRaw / step) * step;
    const xTicks = []; for (let x = 0; x <= vMax + 1e-9; x += step) xTicks.push(x);
    const pts = (fn) => { const a = []; for (let i = 0; i <= 50; i++) { const V = vMax * i / 50; const y = fn(V); if (isFinite(y)) a.push([V, y]); } return a; };
    const used = pts((V) => model(o, V).net);
    const oB = Object.assign({}, o, { method: 'barrass' }), oH = Object.assign({}, o, { method: 'huuska' });
    const series = [];
    if (o.method === 'max') { series.push({ name: T.bar, color: NTChart.C[0], dash: true, points: pts((V) => model(oB, V).net) }); series.push({ name: T.huu, color: NTChart.C[1], dash: true, points: pts((V) => model(oH, V).net) }); }
    series.push({ name: `${T.req} ${m2(r.req)} m`, color: COL.bad, dash: true, points: [[0, r.req], [vMax, r.req]] });
    series.push({ name: T.use, color: COL.navy, points: used }); // drawn last so the used line sits on top
    const ys = used.map((p) => p[1]), yMin = Math.min(0, r.req - 0.5, ...ys), yMax = Math.max(r.req + 0.5, ...ys);
    const dots = [{ x: o.v, y: r.net, label: `${T.now} ${m2(r.net)} m`, color: r.margin >= 0 ? COL.ok : COL.bad }];
    if (vSafe > 0 && vSafe < 90 && Math.abs(vSafe - o.v) > vMax * 0.06) dots.push({ x: vSafe, y: r.req, label: `${T.safe} ${f(vSafe, 1)} kn`, color: COL.navy });
    NTChart.line(el, { series, xLabel: T.spX, yLabel: T.spY, xMin: 0, xMax: vMax, yMin: Math.floor(yMin * 2) / 2, yMax: Math.ceil(yMax * 2) / 2,
      bands: [{ y0: -50, y1: r.req, color: COL.bad }], markers: [{ x: o.v }], dots, xTicks, xFmt: (v) => f(v, 0), yFmt: (v) => f(v, 1), title: T.spT });
  }

  // ---------- tide window (cosine between HW and LW) ----------
  const tmin = (s) => { const m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : NaN; };
  const hhmm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  function tideWindow(o, need) {
    const tH = tmin($('hwt').value), tL = tmin($('lwt').value), hH = num('hwh'), hL = num('lwh');
    if (!(isFinite(tH) && isFinite(tL) && isFinite(hH) && isFinite(hL)) || hH <= hL || !$('twBox').open) return null;
    let dt = tL - tH; if (dt > 720) dt -= 1440; if (dt < -720) dt += 1440;
    const half = Math.abs(dt) || 372, mean = (hH + hL) / 2, amp = (hH - hL) / 2;
    const ht = (t) => mean + amp * Math.cos(Math.PI * (t - tH) / half);
    const pts = []; for (let t = 0; t <= 1440; t += 10) pts.push([t / 60, ht(t)]);
    const wins = []; let s0 = null;
    if (need != null) pts.forEach(([x, y], i) => { const on = y >= need; if (on && s0 == null) s0 = x; if ((!on || i === pts.length - 1) && s0 != null) { wins.push([s0, on ? x : pts[i - 1][0]]); s0 = null; } });
    const at = tmin($('pt').value);
    let txt;
    if (need == null) txt = '';
    else if (!wins.length) txt = `<p class="msg">${T.twNone}</p>`;
    else if (wins.length === 1 && wins[0][0] === 0 && wins[0][1] === 24) txt = `<p>✅ ${T.twAll}</p>`;
    else txt = '<ul class="ukc-win">' + wins.map((w) => `<li><b>${hhmm(w[0] * 60)} – ${hhmm(w[1] * 60)}</b> <span class="hint">(${f(w[1] - w[0], 1)} h)</span></li>`).join('') + '</ul>';
    let atTxt = '';
    if (isFinite(at)) { const hv = Math.round(ht(at) * 100) / 100; atTxt = `<p>${T.twAt(hhmm(at), m2(hv))} <button type="button" class="ghost ukc-sm" id="twUse" data-h="${hv}">${T.twUse}</button></p>`; }
    const html = `<h3>${T.twT}</h3>${txt}${atTxt}<div id="ukcTide"></div><p class="hint">${T.twNote}</p>`;
    const draw = () => {
      const el = $('ukcTide'); if (!el) return;
      const series = [{ name: T.tide, color: NTChart.C[0], points: pts, area: false }];
      if (need != null) series.push({ name: T.tideN, color: COL.bad, dash: true, points: [[0, need], [24, need]] });
      NTChart.line(el, { series, xLabel: T.twX, yLabel: T.twY, xMin: 0, xMax: 24, xTicks: [0, 3, 6, 9, 12, 15, 18, 21, 24], xFmt: (v) => String(v).padStart(2, '0') + ':00', yFmt: (v) => f(v, 1),
        xbands: wins.map((w) => ({ x0: w[0], x1: w[1], color: COL.ok })), markers: isFinite(at) ? [{ x: at / 60 }] : [], title: T.twT });
    };
    return { html, draw };
  }

  function summary(o, r, vTxt, tideReq) {
    const L = ko ? [
      `${T.sumT}: ${r.margin >= 0 ? T.sumOk : T.sumNo}`,
      `흘수 선수/선미 ${m2(o.tf)}/${m2(o.ta)} m, 해도 수심 ${m2(o.depth)} m + 조고 ${m2(r.tide)} m, 대수속력 ${f(o.v, 1)} kn, ${o.wtype === 'chan' ? T.chan(f(o.cw)) : T.open}`,
      `스쿼트 ${m2(r.sq)} m, 횡경사 ${f(o.heel, 1)}° ${m2(r.heelS)} m, 파랑 ${m2(o.wave)} m, 수밀도 ${m2(r.rhoS)} m, 수심 여유 ${m2(o.dallow)} m`,
      `순 UKC ${m2(r.net)} m / 요구 ${m2(r.req)} m → 여유 ${sgn(r.margin)} m`,
      `안전 최대 속력 ${vTxt}, 필요한 최소 조고 ${tideReq == null ? '–' : m2(tideReq) + ' m'}`,
      T.disclaimer, location.href
    ] : [
      `${T.sumT}: ${r.margin >= 0 ? T.sumOk : T.sumNo}`,
      `Draft F/A ${m2(o.tf)}/${m2(o.ta)} m, charted depth ${m2(o.depth)} m + tide ${m2(r.tide)} m, ${f(o.v, 1)} kn through the water, ${o.wtype === 'chan' ? T.chan(f(o.cw)) : T.open}`,
      `Squat ${m2(r.sq)} m, heel ${f(o.heel, 1)}° ${m2(r.heelS)} m, waves ${m2(o.wave)} m, density ${m2(r.rhoS)} m, depth allowance ${m2(o.dallow)} m`,
      `Net UKC ${m2(r.net)} m vs required ${m2(r.req)} m → margin ${sgn(r.margin)} m`,
      `Max safe speed ${vTxt}, lowest tide needed ${tideReq == null ? '–' : m2(tideReq) + ' m'}`,
      T.disclaimer, location.href
    ];
    return L.join('\n');
  }
  function copy(btn, text) {
    const old = btn.textContent, done = () => { btn.textContent = T.copied; setTimeout(() => (btn.textContent = old), 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
  }

  // ---------- inputs, examples, hand-off ----------
  function wtypeUi() { $('chanBox').hidden = $('wtype').value !== 'chan'; }
  $('wtype').addEventListener('change', wtypeUi);
  document.querySelectorAll('[data-ex]').forEach((btn) => btn.addEventListener('click', () => {
    btn.dataset.ex.split(',').forEach((kv) => { const [k, v] = kv.split(':'); const e = $(k); if (e) e.value = v; });
    src = ''; $('inBanner').hidden = true; wtypeUi(); run();
  }));
  document.querySelectorAll('[data-heel]').forEach((btn) => btn.addEventListener('click', () => { $('heel').value = btn.dataset.heel; run(); }));
  $('twBox').addEventListener('toggle', run);
  const hp = new URLSearchParams(location.hash.slice(1));
  const SRC_ALIAS = { 'draft-survey': 'draft-survey-calculator' }; // short names other tools may send
  let src = /^[a-z0-9-]{2,40}$/.test(hp.get('src') || '') ? hp.get('src') : '';
  src = SRC_ALIAS[src] || src;
  st.load();
  // other tools may call the length "lbp"
  if (!hp.has('lpp') && /^\d+(\.\d+)?$/.test(hp.get('lbp') || '')) $('lpp').value = hp.get('lbp');
  // a draft survey's density is the water where the drafts were read; assume the ship stays in that water
  if (src === 'draft-survey-calculator' && hp.has('rho') && !hp.has('rho0')) $('rho0').value = $('rho').value;
  if (hp.has('tw')) $('twBox').open = true;   // came from the US port tide page with high and low water filled in
  wtypeUi();
  if (src) {
    const name = T.from[src];
    if (name) {
      const what = hp.has('tf') || hp.has('ta') ? T.wDraft : T.wShip;
      $('inBanner').innerHTML = `<span>↘</span><div>${T.inB(name, what)} <a href="${P}${src}/">${T.back}</a></div>`;
      $('inBanner').hidden = false;
    } else src = '';
  }
  $('form').addEventListener('input', (e) => { if (src && ['tf', 'ta'].includes(e.target.id)) { src = ''; $('inBanner').hidden = true; } });
  NT.share($('share'));
  $('calc').addEventListener('click', run);
  run();
})();
