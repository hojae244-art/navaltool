/* Beaufort wind scale: an animated sea for each force, with wind speed, wave height and sea state. Data: beaufort-data.js (window.BEAUFORT). */
(function () {
  const { ko, $, f } = NT, D = window.BEAUFORT, cv = $('bfCv');
  if (!D || !cv) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = ko ? 1 : 0;
  const T = ko ? {
    force: (n) => `풍력 ${n}`, wind: '풍속', wave: '예상 파고', waveMax: (x) => `최대 ${x}`, sea: '해상 상태', gust: '돌풍', gustUp: (x) => `${x}쯤까지`, none: '거의 없음', atSea: '바다에서', onLand: '땅에서',
    play: '움직이기', pause: '멈추기', tour: '0부터 12까지 차례로 보기', tourStop: '차례로 보기 멈추기', share: '링크 복사',
    watch: '놓치기 쉬운 점', code: (c) => `${c}단계`, over: '이상', shipLen: '배 길이 60 m', waveLbl: (x) => `파고 약 ${x}`,
    w1: (m, g) => `풍속은 10 m 높이에서 잰 10분 평균이에요. 평균이 ${m}이면 돌풍은 ${g}쯤까지 불 수 있어요.`,
    w1b: '풍속은 10 m 높이에서 잰 10분 평균이에요. 돌풍은 평균보다 40%쯤 셀 수 있어요.',
    w2: (x) => `바람이 미는 힘은 풍속의 제곱에 비례해요. 이 계급은 풍력 4 때의 약 ${x}배예요.`, w2b: '바람이 미는 힘은 풍속의 제곱에 비례해요. 계급이 두 배라고 힘이 두 배인 게 아니에요.',
    w3: '표의 파고는 넓은 바다에서 바람이 충분히 오래 불었을 때의 풍파예요. 섬 뒤나 항구 안, 바람이 막 세진 때에는 더 낮고, 먼 곳에서 온 너울은 여기에 들어 있지 않아요.',
    w4: '바람이 세진 뒤 바다가 따라 커지기까지 시간이 걸려요. 바람이 잦아든 뒤에도 파도는 한동안 남아요.',
    conv: (v, u, n, name) => `${v} ${u} → 풍력 ${n} (${name})`, convBad: '풍속을 숫자로 넣어 주세요.',
    warn: { 7: '기상청 풍랑주의보의 풍속 기준(14 m/s 이상이 3시간 이상)에 드는 계급이에요.', 9: '기상청 풍랑경보의 풍속 기준(21 m/s 이상이 3시간 이상)에 드는 계급이에요.' },
    alt: (n, name) => `풍력 ${n} ${name}의 바다 모습`
  } : {
    force: (n) => `Force ${n}`, wind: 'Wind speed', wave: 'Probable wave height', waveMax: (x) => `max ${x}`, sea: 'Sea state', gust: 'Gusts', gustUp: (x) => `up to about ${x}`, none: 'almost none', atSea: 'At sea', onLand: 'On land',
    play: 'Play', pause: 'Pause', tour: 'Play through 0 to 12', tourStop: 'Stop the run-through', share: 'Copy link',
    watch: 'Easy to miss', code: (c) => `code ${c}`, over: 'or more', shipLen: '60 m ship', waveLbl: (x) => `waves about ${x}`,
    w1: (m, g) => `Wind speed is a 10-minute mean at 10 m above the surface. With a mean of ${m}, expect gusts to about ${g}.`,
    w1b: 'Wind speed is a 10-minute mean at 10 m above the surface. Gusts can run about 40% higher.',
    w2: (x) => `The push of the wind goes with the square of its speed. This force pushes about ${x} times as hard as force 4.`, w2b: 'The push of the wind goes with the square of its speed, so twice the force number is not twice the push.',
    w3: 'The wave heights are for wind waves in the open sea after the wind has blown long enough. In the lee of land, in harbour or soon after the wind picks up they are lower, and swell from far away is not included.',
    w4: 'The sea lags the wind. It takes time to build after the wind rises and stays up for a while after the wind drops.',
    conv: (v, u, n, name) => `${v} ${u} → force ${n} (${name})`, convBad: 'Enter the wind speed as a number.',
    warn: { 8: 'UK shipping forecasts call this a gale (force 8, or gusts of 43 to 51 knots).', 9: 'UK shipping forecasts call this a severe gale (force 9, or gusts of 52 to 60 knots).', 10: 'UK shipping forecasts call this a storm (force 10, or gusts of 61 to 68 knots).', 11: 'UK shipping forecasts call this a violent storm (force 11, or gusts of 69 knots or more).', 12: 'UK shipping forecasts call this hurricane force (64 knots or more).' },
    alt: (n, name) => `The sea at Beaufort force ${n}, ${name}`
  };
  const UNITS = { kn: [ko ? '노트' : 'kn', 1], ms: ['m/s', 0.514444], kmh: ['km/h', 1.852], mph: ['mph', 1.150779] };
  const lerp = (a, b, t) => a + (b - a) * t;
  const at = (arr, x) => { const i = Math.max(0, Math.min(arr.length - 2, Math.floor(x))), t = Math.max(0, Math.min(1, x - i)); return lerp(arr[i], arr[i + 1], t); };
  // what the picture shows at each force (0 to 12): our own reading of the official sea criteria
  const P = {
    h: [0, 0.1, 0.2, 0.6, 1, 2, 3, 4, 5.5, 7, 9, 11.5, 14],             // probable wave height, m (drawn to scale with the ship)
    cap: [0, 0, 0, 0.08, 0.28, 0.5, 0.75, 0.9, 1, 1, 1, 1, 1],            // share of crests that carry a whitecap
    ripple: [0, 1, 0.9, 0.6, 0.3, 0.1, 0, 0, 0, 0, 0, 0, 0],             // small ripples on the surface
    streak: [0, 0, 0, 0, 0, 0, 0.05, 0.35, 0.6, 0.85, 1, 1, 1],          // foam blown in streaks
    spray: [0, 0, 0, 0, 0, 0.04, 0.12, 0.25, 0.45, 0.65, 0.85, 1, 1],    // spray and spindrift
    white: [0, 0, 0, 0, 0, 0, 0.02, 0.06, 0.12, 0.25, 0.5, 0.72, 0.92],  // how white the sea surface is
    haze: [0, 0, 0, 0, 0, 0, 0, 0, 0.04, 0.12, 0.26, 0.42, 0.62],        // loss of visibility
    wind: [0, 2, 5, 9, 13, 19, 24, 30, 37, 44, 52, 60, 68],              // mean wind, knots
    droop: [88, 74, 46, 20, 10, 6, 4, 3, 2, 2, 2, 2, 2]                  // flag angle below horizontal, degrees
  };

  // ---- state ----
  let F = 5, unit = 'kn', ff = 5, paused = false, tour = 0, t0 = 0, tSim = 3.2, last = 0, W = 640, H = 360, dpr = 1;
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  paused = !!mq.matches;
  {
    const p = new URLSearchParams(location.hash.slice(1)), n = parseInt(p.get('f'), 10);
    if (n >= 0 && n <= 12) F = ff = n;
    if (UNITS[p.get('u')]) unit = p.get('u');
  }
  const save = () => history.replaceState(null, '', '#f=' + F + '&u=' + unit);

  // ---- text panel ----
  const row = () => D.rows[F];
  const fmtM = (m) => (ko ? `${f(m, m % 1 ? 1 : 0)} m` : `${f(m, m % 1 ? 1 : 0)} m (${f(m * 3.28084, m < 1 ? 1 : 0)} ft)`);
  const spd = (kn) => { const v = kn * UNITS[unit][1]; return f(v, unit === 'ms' ? 1 : 0) + ' ' + UNITS[unit][0]; };
  const stat = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  function panel() {
    const r = row(), name = r.name[L];
    $('bfName').innerHTML = `<span class="bf-n">${T.force(F)}</span> ${esc(name)}`;
    $('bfSpeed').textContent = r.speed[unit] + ' ' + UNITS[unit][0];
    const wave = r.wave == null ? T.none : (F === 12 ? fmtM(r.wave) + ' ' + T.over : fmtM(r.wave));
    const waveSub = r.waveMax != null && r.waveMax !== r.wave ? ' · ' + T.waveMax(ko ? `${f(r.waveMax, r.waveMax % 1 ? 1 : 0)} m` : `${f(r.waveMax, r.waveMax % 1 ? 1 : 0)} m`) : '';
    const gust = F >= 2 && F <= 11 ? T.gustUp(spd(P.wind[F] * 1.4)) : '–';
    $('bfStats').innerHTML = stat(r.speed[unit] + ' ' + UNITS[unit][0], T.wind, 1) + stat(wave, T.wave + waveSub) + stat(esc(r.seaTerm[L]), T.sea + ' · ' + T.code(r.seaCode)) + stat(gust, T.gust);
    const warn = Object.keys(T.warn).map(Number).filter((k) => (ko ? F >= k : F === k)).pop();
    $('bfDesc').innerHTML = `<dt>${T.atSea}</dt><dd>${esc(r.sea[L])}</dd><dt>${T.onLand}</dt><dd>${esc(r.land[L])}</dd>` + (warn ? `<dd class="bf-warn">${esc(T.warn[warn])}</dd>` : '');
    const push = Math.pow(P.wind[F] / P.wind[4], 2);
    $('bfWatch').innerHTML = `<h3>${T.watch}</h3><ul><li>${F >= 2 && F <= 11 ? T.w1(spd(P.wind[F]), spd(P.wind[F] * 1.4)) : T.w1b}</li><li>${F >= 1 && F <= 11 && F !== 4 ? T.w2(f(push, push < 10 ? 1 : 0)) : T.w2b}</li><li>${T.w3}</li><li>${T.w4}</li></ul>`;
    $('bfF').value = F; $('bfF').setAttribute('aria-valuetext', T.force(F) + ' ' + name);
    cv.setAttribute('aria-label', T.alt(F, name));
    document.querySelectorAll('#bfTicks button').forEach((b) => b.classList.toggle('on', +b.dataset.f === F));
    document.querySelectorAll('#bfUnit button').forEach((b) => b.classList.toggle('on', b.dataset.u === unit));
    document.querySelectorAll('#bfTable tbody tr').forEach((tr, i) => tr.classList.toggle('on', i === F));
    const cu = $('bfConvU'); if (cu) cu.textContent = UNITS[unit][0];
    convert(); save();
  }
  function setF(n, keepTour) { F = Math.max(0, Math.min(12, n)); if (!keepTour) stopTour(); if (paused) ff = F; panel(); if (paused) draw(tSim); }

  // ---- wind speed to force ----
  // lower bound of each force in each unit, as printed in the official tables (so 14 m/s is force 7 and 73 mph is force 12)
  const LOWER = { kn: [0, 1, 4, 7, 11, 17, 22, 28, 34, 41, 48, 56, 64], ms: [0, 0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], kmh: [0, 2, 7, 13, 20, 31, 41, 52, 63, 76, 88, 104, 118], mph: [0, 1, 4, 8, 13, 19, 25, 32, 39, 47, 55, 64, 73] };
  const forceOf = (v, u) => { const lo = LOWER[u], half = u === 'ms' ? 0.05 : 0.5; let i = 12; while (i > 0 && v < lo[i] - half) i--; return i; };
  function convert() {
    const inp = $('bfConv'), out = $('bfConvOut'); if (!inp || !out) return;
    const raw = String(inp.value).replace(',', '.').trim(); if (!raw) { out.textContent = ''; return; }
    const v = parseFloat(raw); if (!isFinite(v) || v < 0) { out.textContent = T.convBad; return; }
    const n = forceOf(v, unit);
    out.innerHTML = esc(T.conv(f(v, v % 1 ? 1 : 0), UNITS[unit][0], n, D.rows[n].name[L])) + ` <button type="button" class="bf-go" data-f="${n}">${ko ? '보기' : 'Show'}</button>`;
  }

  // ---- the animated sea (canvas) ----
  const ctx = cv.getContext && cv.getContext('2d');
  const SCENE = 140, G = 9.81;         // metres across the picture
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let comps = [], pxm = 4, seaY = 200, parts = [], smoke = [], lastEmit = 0;
  function size() {
    const box = cv.parentNode; W = Math.max(280, Math.min(1000, Math.round(box.clientWidth || 640))); H = Math.round(Math.max(210, Math.min(430, W * 0.58)));
    dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px';
    pxm = W / SCENE; seaY = H * 0.6;
  }
  function waves(x) { // wave train for a (possibly fractional) force
    const h = at(P.h, x), l1 = Math.min(95, Math.max(5, 11 * h + 6));
    return [[0.36 * h, l1, 0.3], [0.17 * h, l1 * 0.57, 1.9], [0.08 * h, l1 * 0.31, 4.1]].map(([a, l, ph]) => ({ a, k: 2 * Math.PI / l, w: Math.sqrt(G * 2 * Math.PI / l), ph, l }));
  }
  const eta = (xm, t) => comps.reduce((s, c) => s + c.a * Math.sin(c.k * xm - c.w * t + c.ph), 0);
  const mix = (c1, c2, t) => `rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], t))).join(',')})`;
  function ship(t, x0) { // 60 m coaster heading into the sea (bow to the left); returns heave and pitch
    const big = comps.slice(0, 2), e = (xm) => big.reduce((s, c) => s + c.a * Math.sin(c.k * xm - c.w * t + c.ph) * Math.min(1, c.l / 45), 0);
    let z = 0; for (let i = -3; i <= 3; i++) z += e(x0 + i * 9); z /= 7;
    return { z: z * 0.85, pitch: Math.atan((e(x0 + 26) - e(x0 - 26)) / 52) * 0.8 };
  }
  function drawShip(t, alpha, flip) {
    const x0 = SCENE * 0.6, m = ship(t, x0), wind = at(P.wind, ff);
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x0 * pxm, seaY - m.z * pxm); if (flip) ctx.scale(1, -1); ctx.rotate(-m.pitch); ctx.scale(pxm, -pxm);
    const poly = (pts, fill) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
    poly([[-30, 5.2], [-27.5, 0], [-25, -3.6], [26, -3.6], [29.5, 0.4], [30, 4.2], [14, 4.2], [12, 3.4], [-20, 3.4], [-22, 5.2]], '#16324f');
    poly([[-27.5, 0], [-25, -3.6], [26, -3.6], [29.5, 0.4]], '#9b2d20');
    poly([[-19, 3.4], [-19, 5], [-6, 5], [-6, 3.4]], '#c26a2e'); poly([[-4, 3.4], [-4, 5], [10, 5], [10, 3.4]], '#3f7a8c');
    poly([[15, 4.2], [15, 10.5], [27, 10.5], [27, 4.2]], '#f1f4f7'); poly([[17, 10.5], [17, 13], [25.5, 13], [25.5, 10.5]], '#f1f4f7');
    poly([[17.6, 11.2], [17.6, 12.3], [24.9, 12.3], [24.9, 11.2]], '#1d4e89');
    poly([[21, 13], [21.3, 16.6], [24, 16.6], [24.3, 13]], '#c2410c');
    poly([[-14.2, 3.4], [-14.2, 16], [-13.8, 16], [-13.8, 3.4]], '#42566e');
    // flag at the masthead, streaming downwind (to the right)
    if (!flip) {
      const droop = at(P.droop, ff) * Math.PI / 180, amp = Math.min(0.7, 0.15 + wind * 0.02) * (wind < 1 ? 0 : 1), om = 3 + wind * 0.35, n = 9, len = 6, top = [], bot = [];
      for (let i = 0; i <= n; i++) {
        const s = i / n, wob = amp * s * Math.sin(s * 5.5 - om * t), dx = Math.cos(droop) * len * s - Math.sin(droop) * wob, dy = -Math.sin(droop) * len * s - Math.cos(droop) * wob;
        top.push([-13.8 + dx, 16 + dy]); bot.push([-13.8 + dx, 16 + dy - 3]);
      }
      if (droop > 1.2) { poly([[-13.8, 16], [-13.8, 10], [-12.4 + 0.3 * Math.sin(t), 10.3], [-12.8, 16]], '#d6336c'); }
      else poly(top.concat(bot.reverse()), '#d6336c');
    }
    ctx.restore();
    return { x: (x0 + 22.6 * Math.cos(m.pitch)) * pxm, y: seaY - (m.z + 16.8) * pxm };
  }
  function draw(t) {
    if (!ctx) return;
    comps = waves(ff);
    const cap = at(P.cap, ff), ripple = at(P.ripple, ff), streak = at(P.streak, ff), spray = at(P.spray, ff), white = at(P.white, ff), haze = at(P.haze, ff), wind = at(P.wind, ff), h = at(P.h, ff), g = Math.min(1, ff / 11);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, seaY + 20);
    sky.addColorStop(0, mix([112, 178, 226], [92, 102, 112], g)); sky.addColorStop(1, mix([214, 236, 248], [168, 176, 182], g));
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    if (g < 0.55) { ctx.globalAlpha = 1 - g / 0.55; ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.arc(W * 0.14, H * 0.17, Math.max(10, W * 0.028), 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    // far sea
    const farY = seaY - Math.max(6, H * 0.05);
    ctx.fillStyle = mix([58, 124, 165], [120, 134, 142], Math.max(white, g * 0.6)); ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, farY);
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, farY - eta(x / pxm * 1.7 + 40, t * 0.8) * pxm * 0.35);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    // whitecaps far off
    if (cap > 0.05) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.75 * Math.min(1, cap)).toFixed(2) + ')'; ctx.lineWidth = 1.3; ctx.beginPath(); const n = Math.round(26 * cap); for (let i = 0; i < n; i++) { const x = (rnd(i + 900) * (W + 60) + t * (5 + wind * 0.25)) % (W + 60) - 30, y = farY + 2 + rnd(i + 950) * Math.max(4, seaY - farY - 2), l = 4 + rnd(i + 970) * 9; ctx.moveTo(x, y); ctx.lineTo(x + l, y); } ctx.stroke(); }
    const fun = drawShip(t, 1, false);
    // funnel smoke: straight up in a calm, laid flat by wind
    if (!paused && t - lastEmit > 0.12) { lastEmit = t; smoke.push({ x: fun.x, y: fun.y, a: 0, vx: wind * 0.5144 * pxm * 0.55, vy: -1.6 * pxm }); if (smoke.length > 60) smoke.shift(); }
    if (paused && !smoke.length) for (let i = 0; i < 14; i++) smoke.push({ x: fun.x + wind * 0.5144 * pxm * 0.55 * i * 0.25, y: fun.y - 1.6 * pxm * i * 0.25 * (1 / (1 + wind * 0.05)), a: i * 0.25, vx: 0, vy: 0 });
    smoke.forEach((s) => { const life = 3.5 / (1 + wind * 0.03); const k = s.a / life; if (k >= 1) return; ctx.globalAlpha = 0.34 * (1 - k); ctx.fillStyle = '#5b6672'; ctx.beginPath(); ctx.arc(s.x, s.y, (0.9 + 2.6 * k) * pxm, 0, 7); ctx.fill(); });
    ctx.globalAlpha = 1;
    // near sea
    const sea = ctx.createLinearGradient(0, seaY - h * pxm, 0, H);
    sea.addColorStop(0, mix([32, 104, 150], [214, 226, 232], white)); sea.addColorStop(1, mix([12, 52, 92], [120, 142, 156], white * 0.8));
    const ys = []; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + 3; x += 3) { const y = seaY - eta(x / pxm, t) * pxm; ys.push(y); ctx.lineTo(x, y); }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = sea; ctx.fill();
    const yAt = (x) => ys[Math.max(0, Math.min(ys.length - 1, Math.round(x / 3)))];
    // mirror image in a calm
    if (ff < 0.9) drawShip(t, 0.2 * (1 - ff / 0.9), true);
    // ripples and small wavelets
    if (ripple > 0.02) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 * ripple).toFixed(2) + ')'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 90; i++) { const x = (rnd(i) * W + t * (6 + wind * 2)) % W, y = seaY + 5 + rnd(i + 99) * (H - seaY - 8), l = 5 + rnd(i + 7) * 9; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + l / 2, y - 1.6, x + l, y); } ctx.stroke(); }
    // foam blown in streaks along the wind
    if (streak > 0.02) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 * streak).toFixed(2) + ')'; ctx.lineWidth = 1.4; ctx.beginPath(); const n = Math.round(46 * streak); for (let i = 0; i < n; i++) { const x = (rnd(i + 300) * (W + 120) + t * (30 + wind)) % (W + 120) - 60, y0 = seaY + 10 + rnd(i + 500) * (H - seaY - 12), l = 26 + rnd(i + 700) * 70; ctx.moveTo(x, y0); ctx.lineTo(x + l, y0 + 1.5); } ctx.stroke(); }
    // whitecaps on the crests of the two main wave trains
    if (cap > 0.01) {
      ctx.fillStyle = '#fff';
      comps.forEach((c, ci) => {
        const n0 = Math.floor((-c.w * t + c.ph - Math.PI / 2) / (2 * Math.PI)) - 1, n1 = n0 + Math.ceil(SCENE / c.l) + 3, share = ci === 2 ? Math.max(0, cap * 2 - 1.3) : ci ? Math.max(0, cap * 1.4 - 0.5) : cap;
        for (let n = n0; n <= n1; n++) {
          if (rnd(n * (ci + 1) + ci * 53) > share) continue;
          const xm = (Math.PI / 2 + 2 * Math.PI * n + c.w * t - c.ph) / c.k, x = xm * pxm; if (x < -40 || x > W + 40) continue;
          const wd = Math.max(7, c.l * (0.2 + 0.12 * white) * pxm * (0.6 + 0.4 * rnd(n + 9))), th = Math.max(1.6, (0.25 + c.a * 0.5) * pxm * (0.5 + cap * 0.5));
          ctx.beginPath(); for (let k = 0; k <= 8; k++) { const xx = x - wd * 0.3 + wd * k / 8; ctx.lineTo(xx, yAt(xx) - 1); } for (let k = 8; k >= 0; k--) { const xx = x - wd * 0.3 + wd * k / 8, e = Math.sin(Math.PI * k / 8); ctx.lineTo(xx, yAt(xx) + th * e); } ctx.closePath(); ctx.globalAlpha = 0.92; ctx.fill();
          if (!paused && spray > 0.02 && Math.random() < spray * 0.5) parts.push({ x: x + wd * 0.3, y: yAt(x) - 2, vx: (20 + wind * 1.6) * (0.6 + Math.random()), vy: -(8 + Math.random() * 26) * spray, a: 0 });
        }
      }); ctx.globalAlpha = 1;
    }
    // spray and spindrift
    if (paused && spray > 0.02 && !parts.length) for (let i = 0; i < 120 * spray; i++) { const x = rnd(i + 40) * W; parts.push({ x, y: yAt(x) - rnd(i + 41) * 26 * spray - 2, vx: 0, vy: 0, a: rnd(i + 42) * 0.8 }); }
    ctx.fillStyle = '#fff'; parts.forEach((p) => { const k = p.a / 1.1; if (k >= 1) return; ctx.globalAlpha = 0.75 * (1 - k); ctx.fillRect(p.x, p.y, 2, 1.4); }); ctx.globalAlpha = 1;
    if (parts.length > 500) parts.splice(0, parts.length - 500);
    // spray-filled air
    if (haze > 0.01) { ctx.fillStyle = 'rgba(236,241,244,' + (haze * 0.85).toFixed(2) + ')'; ctx.fillRect(0, 0, W, H); }
    // scale marks
    ctx.font = '600 11.5px system-ui,-apple-system,"Segoe UI",sans-serif'; ctx.textBaseline = 'alphabetic';
    const lab = (txt, x, y) => { const w = ctx.measureText(txt).width + 10; ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.fillRect(x, y - 13, w, 18); ctx.fillStyle = '#152238'; ctx.fillText(txt, x + 5, y); };
    lab(T.shipLen, 8, H - 9);
    if (h >= 0.5) { const hh = h * pxm, x = 14, y = seaY + hh / 2; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hh); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.moveTo(x - 4, y - hh); ctx.lineTo(x + 4, y - hh); ctx.stroke(); lab(T.waveLbl(f(Math.round(h * 10) / 10, (Math.round(h * 10) % 10) ? 1 : 0) + ' m'), x + 8, Math.max(16, y - hh - 6)); }
  }
  function tick(now) {
    if (paused) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; tSim += dt;
    ff += (F - ff) * Math.min(1, dt * 2.6); if (Math.abs(F - ff) < 0.002) ff = F;
    parts.forEach((p) => { p.a += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; }); parts = parts.filter((p) => p.a < 1.1);
    smoke.forEach((s) => { s.a += dt; s.x += s.vx * dt; s.y += s.vy * dt / (1 + at(P.wind, ff) * 0.05); });
    if (tour && now - t0 > 2600) { t0 = now; if (F >= 12) stopTour(); else setF(F + 1, true); }
    draw(tSim); raf = requestAnimationFrame(tick);
  }
  let raf = 0;
  function play(on) {
    paused = !on; $('bfPlay').textContent = paused ? T.play : T.pause; $('bfPlay').setAttribute('aria-pressed', String(!paused));
    cancelAnimationFrame(raf); parts = []; smoke = [];
    if (paused) { ff = F; draw(tSim); } else { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function stopTour() { tour = 0; const b = $('bfTour'); if (b) b.textContent = T.tour; }

  // ---- controls ----
  $('bfTicks').innerHTML = D.rows.map((r, i) => `<button type="button" data-f="${i}" aria-label="${esc(T.force(i) + ' ' + r.name[L])}">${i}</button>`).join('');
  $('bfTicks').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (b) setF(+b.dataset.f); });
  $('bfF').addEventListener('input', (e) => setF(+e.target.value));
  $('bfDown').addEventListener('click', () => setF(F - 1)); $('bfUp').addEventListener('click', () => setF(F + 1));
  $('bfPlay').addEventListener('click', () => { stopTour(); play(paused); });
  $('bfTour').addEventListener('click', () => { if (tour) { stopTour(); return; } tour = 1; $('bfTour').textContent = T.tourStop; setF(0, true); ff = 0; t0 = performance.now(); if (paused) play(true); });
  $('bfUnit').addEventListener('click', (e) => { const b = e.target.closest('button[data-u]'); if (b) { unit = b.dataset.u; panel(); } });
  $('bfConv').addEventListener('input', convert);
  $('bfConvOut').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (b) { setF(+b.dataset.f); cv.scrollIntoView && cv.scrollIntoView({ behavior: mq.matches ? 'auto' : 'smooth', block: 'center' }); } });
  const tb = $('bfTable'); if (tb) tb.addEventListener('click', (e) => { const tr = e.target.closest('tbody tr'); if (tr) { setF([...tr.parentNode.children].indexOf(tr)); cv.scrollIntoView && cv.scrollIntoView({ behavior: mq.matches ? 'auto' : 'smooth', block: 'center' }); } });
  NT.share($('share'));
  if (mq.addEventListener) mq.addEventListener('change', () => { if (mq.matches) { stopTour(); play(false); } });
  document.addEventListener('visibilitychange', () => { if (!paused && !document.hidden) { last = performance.now(); } });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); if (paused) draw(tSim); }, 150); });
  size(); panel(); play(!paused);
  window.__beaufort = { forceOf, P, state: () => ({ F, unit, paused, tour }) };
})();
