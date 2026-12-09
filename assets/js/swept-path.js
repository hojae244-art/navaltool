/* NavalTool tractor-trailer swept path simulator (kinematic, low speed, no tyre slip). */
(function () {
  const KO = document.documentElement.lang === 'ko';
  const T = KO ? {
    R: '트랙터 후축 회전 반경', Rt: '트레일러 축 회전 반경 (정상상태)', off: '오프트래킹', Ro: '바깥 회전 반경 (시뮬레이션)',
    Ri: '안쪽 회전 반경 (시뮬레이션)', sw: '스웹트 패스 폭', hitch: '최대 굴절각', lane: '차로 폭 검토', ok: '통과', ng: '부족',
    jack: '굴절각 한계 초과 (잭나이프 위험)', tooTight: '이 조향각으로 계속 돌면 트레일러가 정상상태에 이르지 못하고 굴절각이 계속 커집니다 (R ≤ L2). 짧은 회전은 위 시뮬레이션 값을 보세요.', ss: '연속 원 선회(정상상태) 기준', grade: '램프 구배', need: '최대 구배를 지키려면 필요한 램프 길이',
    deg: '°', m: ' m', pos: '위치',
  } : {
    R: 'Tractor rear-axle radius', Rt: 'Trailer axle radius (steady state)', off: 'Off-tracking', Ro: 'Outer swept radius (simulated)',
    Ri: 'Inner swept radius (simulated)', sw: 'Swept path width', hitch: 'Max articulation angle', lane: 'Lane width check', ok: 'OK', ng: 'Too narrow',
    jack: 'Articulation limit exceeded (jackknife risk)', tooTight: 'At this steering angle a continuous circle never reaches steady state; articulation keeps growing (R ≤ L2). For a finite turn use the simulated values above.', ss: 'Continuous circle (steady state)', grade: 'Ramp grade', need: 'Ramp length needed for the max grade',
    deg: '°', m: ' m', pos: 'Position',
  };
  const $ = (id) => document.getElementById(id);
  const v = (id) => { const x = parseFloat($(id).value); return isFinite(x) ? x : 0; };
  const f2 = (x) => x.toFixed(2);
  const D2R = Math.PI / 180;

  function spec() {
    return { L1: v('L1'), L2: v('L2'), tf: v('tf'), tb: v('tb'), tw: v('tw'), rf: v('rf'), rb: v('rb'), rw: v('rw'), steer: v('steer') * D2R, hitchMax: v('hitchMax') * D2R };
  }
  // State: kingpin (on tractor rear axle) x,y; tractor heading t1; trailer heading t2.
  function step(s, ds, delta, p) {
    const d = (q) => ({ x: Math.cos(q.t1), y: Math.sin(q.t1), t1: Math.tan(delta) / p.L1, t2: Math.sin(q.t1 - q.t2) / p.L2 });
    const add = (q, k, h) => ({ x: q.x + k.x * h, y: q.y + k.y * h, t1: q.t1 + k.t1 * h, t2: q.t2 + k.t2 * h });
    const k1 = d(s), k2 = d(add(s, k1, ds / 2)), k3 = d(add(s, k2, ds / 2)), k4 = d(add(s, k3, ds));
    return { x: s.x + ds / 6 * (k1.x + 2 * k2.x + 2 * k3.x + k4.x), y: s.y + ds / 6 * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
      t1: s.t1 + ds / 6 * (k1.t1 + 2 * k2.t1 + 2 * k3.t1 + k4.t1), t2: s.t2 + ds / 6 * (k1.t2 + 2 * k2.t2 + 2 * k3.t2 + k4.t2) };
  }
  function rect(x, y, th, fwd, back, w) {
    const c = Math.cos(th), s = Math.sin(th), h = w / 2;
    return [[fwd, h], [fwd, -h], [-back, -h], [-back, h]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
  }
  function bodies(s, p) {
    return { tr: rect(s.x, s.y, s.t1, p.tf, p.tb, p.tw), tl: rect(s.x, s.y, s.t2, p.rf, p.rb, p.rw) };
  }
  function simulate(p, turnDeg, entry, exit) {
    const ds = 0.05, target = turnDeg * D2R, states = [];
    let s = { x: 0, y: 0, t1: Math.PI / 2, t2: Math.PI / 2 };
    for (let d = 0; d < entry; d += ds) { s = step(s, ds, 0, p); states.push(s); }
    const turnStart = states.length, c0 = { x: s.x - p.L1 / Math.tan(p.steer), y: s.y };
    let guard = 0;
    while (s.t1 - Math.PI / 2 < target && guard++ < 200000) { s = step(s, ds, p.steer, p); states.push(s); }
    const turnEnd = states.length;
    for (let d = 0; d < exit; d += ds) { s = step(s, ds, 0, p); states.push(s); }
    return { states, turnStart, turnEnd, c0 };
  }

  let sim = null;
  function draw(idx) {
    if (!sim) return;
    const { p, states, bb } = sim;
    const W = bb[2] - bb[0], H = bb[3] - bb[1], sc = Math.max(W, H) / 100;
    const pt = (q) => `${q[0].toFixed(3)},${(-q[1]).toFixed(3)}`;
    let g = '';
    // grid every 5 m
    for (let x = Math.floor(bb[0] / 5) * 5; x <= bb[2]; x += 5) g += `<line x1="${x}" y1="${-bb[3]}" x2="${x}" y2="${-bb[1]}" stroke="#e3e8ef" stroke-width="${sc * 0.15}"/>`;
    for (let y = Math.floor(bb[1] / 5) * 5; y <= bb[3]; y += 5) g += `<line x1="${bb[0]}" y1="${-y}" x2="${bb[2]}" y2="${-y}" stroke="#e3e8ef" stroke-width="${sc * 0.15}"/>`;
    // swept envelope: footprints every ~0.5 m
    const every = 10;
    for (let i = 0; i < states.length; i += every) {
      const b = bodies(states[i], p);
      g += `<polygon points="${b.tl.map(pt).join(' ')}" fill="#4aa3c7" fill-opacity="0.05" stroke="none"/><polygon points="${b.tr.map(pt).join(' ')}" fill="#e8a33d" fill-opacity="0.06" stroke="none"/>`;
    }
    // traces
    const trace = (fn, col) => `<polyline points="${states.filter((_, i) => i % 4 === 0).map((s) => pt(fn(s))).join(' ')}" fill="none" stroke="${col}" stroke-width="${sc * 0.35}"/>`;
    g += trace((s) => bodies(s, p).tr[1], '#d9484a'); // outer front corner (right side for left turn? computed below)
    g += trace((s) => bodies(s, p).tr[0], '#d9484a');
    g += trace((s) => bodies(s, p).tl[3], '#2f6fed');
    g += trace((s) => bodies(s, p).tl[2], '#2f6fed');
    // vehicle at idx
    const s = states[Math.min(idx, states.length - 1)], b = bodies(s, p);
    g += `<polygon points="${b.tl.map(pt).join(' ')}" fill="#4aa3c7" fill-opacity="0.55" stroke="#1d2330" stroke-width="${sc * 0.2}"/>`;
    g += `<polygon points="${b.tr.map(pt).join(' ')}" fill="#e8a33d" fill-opacity="0.8" stroke="#1d2330" stroke-width="${sc * 0.2}"/>`;
    g += `<circle cx="${s.x}" cy="${-s.y}" r="${sc * 0.5}" fill="#1d2330"/>`;
    $('svg').innerHTML = `<svg viewBox="${bb[0]} ${-bb[3]} ${W} ${H}" style="width:100%;max-height:560px;background:#fafbfc;border-radius:10px;display:block">${g}</svg>`;
  }

  function calc() {
    const p = spec(), out = $('out');
    if (!(p.L1 > 0 && p.L2 > 0 && p.steer > 0)) { out.textContent = '—'; return; }
    const R = p.L1 / Math.tan(p.steer);
    const steady = R > p.L2;
    const Rt = steady ? Math.sqrt(R * R - p.L2 * p.L2) : NaN;
    const Ro = Math.hypot(R + p.tw / 2, p.tf);
    const run = simulate(p, v('turn'), v('entry'), v('exit')), states = run.states;
    // simulated radii about the fixed turn centre, over the steering phase
    const segD = (c, a, b) => { const abx = b[0] - a[0], aby = b[1] - a[1]; let t = ((c.x - a[0]) * abx + (c.y - a[1]) * aby) / (abx * abx + aby * aby); t = Math.max(0, Math.min(1, t)); return Math.hypot(a[0] + abx * t - c.x, a[1] + aby * t - c.y); };
    let sRo = 0, sRi = Infinity;
    for (let i = run.turnStart; i < run.turnEnd; i += 2) {
      const b = bodies(states[i], p);
      for (let k = 0; k < 4; k++) sRo = Math.max(sRo, Math.hypot(b.tr[k][0] - run.c0.x, b.tr[k][1] - run.c0.y)); // outer edge: tractor front corner
      for (const poly of [b.tr, b.tl]) for (let k = 0; k < 4; k++) {
        sRi = Math.min(sRi, segD(run.c0, poly[k], poly[(k + 1) % 4]));
      }
    }
    // simulated swept path: distance band across all body points relative to steady turn centre
    let maxHitch = 0, xs = [], ys = [];
    states.forEach((s, i) => {
      maxHitch = Math.max(maxHitch, Math.abs(s.t1 - s.t2));
      if (i % 5 === 0) { const b = bodies(s, p); b.tr.concat(b.tl).forEach((q) => { xs.push(q[0]); ys.push(q[1]); }); }
    });
    // inner radius from the steady-state turn centre (left turn: centre at (-R, y) relative to kingpin path)
    const Ri = steady ? Math.max(0, Rt - p.rw / 2) : 0;
    const sw = Ro - Ri;
    const pad = 3, bb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad];
    sim = { p, states, bb };
    const st = (val, lab, warn) => `<div class="stat"${warn ? ' style="background:#fdecec"' : ''}><b>${val}</b><span>${lab}</span></div>`;
    let h = '<div class="grid">' + st(f2(R) + T.m, T.R) + st(f2(sRo) + T.m, T.Ro) + st(f2(sRi) + T.m, T.Ri) + st(f2(sRo - sRi) + T.m, T.sw) +
      st((maxHitch / D2R).toFixed(1) + T.deg, T.hitch, maxHitch > p.hitchMax) + '</div>';
    h += `<p class="hint">${T.ss}: ${steady ? `${T.Rt} ${f2(Rt)} m · ${T.off} ${f2(R - Rt)} m · ${T.sw} ${f2(sw)} m` : T.tooTight}</p>`;
    if (maxHitch > p.hitchMax) h += `<p style="color:#d33">${T.jack}</p>`;
    const lane = v('lane'), swS = sRo - sRi;
    if (lane > 0) h += `<p><b>${T.lane}:</b> ${f2(swS)} m / ${f2(lane)} m → ${swS <= lane ? '✅ ' + T.ok : '❌ ' + T.ng}</p>`;
    const rise = v('rise'), len = v('rlen'), gmax = v('gmax');
    if (rise > 0 && len > 0) {
      const gr = rise / len * 100;
      h += `<p><b>${T.grade}:</b> ${gr.toFixed(1)}% (${(Math.atan(rise / len) / D2R).toFixed(1)}°) ${gmax > 0 ? (gr <= gmax ? '✅' : '❌') + ` ≤ ${gmax}%` : ''}${gmax > 0 ? ` · ${T.need}: ${f2(rise / (gmax / 100))} m` : ''}</p>`;
    }
    out.innerHTML = h;
    const sl = $('slider'); sl.max = states.length - 1; sl.value = states.length - 1;
    draw(states.length - 1);
  }
  document.querySelectorAll('#spForm input').forEach((el) => el.addEventListener('change', calc));
  $('calc').addEventListener('click', calc);
  $('slider').addEventListener('input', (e) => draw(+e.target.value));
  let timer = null;
  $('play').addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; return; }
    const sl = $('slider'); let i = 0; const n = +sl.max;
    timer = setInterval(() => { i += Math.max(1, Math.round(n / 150)); if (i >= n) { i = n; clearInterval(timer); timer = null; } sl.value = i; draw(i); }, 30);
  });
  calc();
})();
