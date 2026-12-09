/* NavalTool swept path simulator: tractor + semitrailer, low-speed kinematics, obstacle clearance from DXF. */
(function () {
  const KO = document.documentElement.lang === 'ko';
  const T = KO ? {
    turn: '회전', R: '후축 반경', Ro: '바깥 반경', Ri: '안쪽 반경', sw: '점유 폭',
    dir: { L: '좌회전', R: '우회전' }, turnTxt: (d, deg, st) => `${d}, 방향 ${deg}° 변경, 조향 ${st}°`,
    details: '회전별 반경 상세', detailsSub: '바깥·안쪽 반경, 점유 폭', fitAll: '도면 전체 보기', fitRoute: '경로 확대',
    eu: 'EU 96/53 회전 원 (단순화한 정상상태 검토)', euTxt: (ri) => `바깥 12.5 m일 때 안쪽 반경 ${ri} m (기준 ≥ 5.3 m)`, euBorder: '경계값이에요 (단순 모델 오차 범위)', euLock: (ro) => `최대 조향에서도 바깥 반경 ${ro} m > 12.5 m`, hitch: '최대 굴절각', clr: '최소 여유거리',
    hit: '충돌', tight: '여유 부족', ok: '통과', jack: '굴절각 한계 초과 (잭나이프 위험)', badScript: '경로 명령을 읽지 못했습니다',
    noObs: '장애물 없음 (도면을 불러오면 간섭을 검사합니다)', grade: '램프 구배', need: '최대 구배를 지키려면 필요한 램프 길이',
    layers: '레이어 (체크 = 장애물)', units: '도면 단위', loaded: '불러옴', clickHint: '도면을 클릭하면 시작 위치가 그곳으로 옮겨집니다.',
    copied: '링크를 복사했습니다', ss: '연속 선회 정상상태', never: '정상상태 없음 (R ≤ L2)', at: '위치',
    artT: '이동 거리별 굴절각', clrT: '이동 거리별 여유거리', dist: '이동 거리 (m)', artY: '굴절각 (°)', clrY: '여유거리 (m)', limit: '굴절각 한계',
    belowM: '필요 여유거리 미만', minLbl: '최소', maxLbl: '최대', hitBand: '충돌', pos: '현재 위치',
    chartHint: (cap) => `20 cm 간격으로 계산한 값이에요. ${cap} m보다 큰 여유거리는 ${cap} m로 표시해요. 충돌 구간은 0 m로 표시해요. 슬라이더를 움직이면 위치 표시가 따라가요.`,
    chartHint0: '20 cm 간격으로 계산한 값이에요. 슬라이더를 움직이면 위치 표시가 따라가요.',
    presets: { custom: '직접 입력', eu: 'EU 세미트레일러 (16.5 m)', us: '미국 53 ft 트레일러', terminal: '터미널 트랙터 + 40 ft 로로 트레일러', chassis: '트랙터 + 40 ft 컨테이너 섀시' },
  } : {
    turn: 'Turn', R: 'Rear-axle R', Ro: 'Outer radius', Ri: 'Inner radius', sw: 'Swept width',
    dir: { L: 'Left', R: 'Right' }, turnTxt: (d, deg, st) => `${d}, ${deg}° heading change, ${st}° steer`,
    details: 'Turn radii details', detailsSub: 'outer/inner radius, swept width', fitAll: 'Show whole drawing', fitRoute: 'Zoom to route',
    eu: 'EU 96/53 turning circle (simplified steady-state check)', euTxt: (ri) => `inner radius ${ri} m with outer 12.5 m (needs ≥ 5.3 m)`, euBorder: 'borderline (within the accuracy of this simple model)', euLock: (ro) => `outer radius ${ro} m > 12.5 m even at full lock`, hitch: 'Max articulation', clr: 'Min clearance',
    hit: 'Collision', tight: 'Below margin', ok: 'Clear', jack: 'Articulation limit exceeded (jackknife risk)', badScript: 'Could not read the route commands',
    noObs: 'No obstacles (load a drawing to check clearances)', grade: 'Ramp grade', need: 'Ramp length needed for the max grade',
    layers: 'Layers (ticked = obstacle)', units: 'Drawing units', loaded: 'Loaded', clickHint: 'Click the drawing to move the start position there.',
    copied: 'Link copied', ss: 'Steady-state circle', never: 'no steady state (R ≤ L2)', at: 'at',
    artT: 'Articulation angle along the path', clrT: 'Clearance along the path', dist: 'Distance travelled (m)', artY: 'Articulation (°)', clrY: 'Clearance (m)', limit: 'articulation limit',
    belowM: 'below required clearance', minLbl: 'min', maxLbl: 'max', hitBand: 'collision', pos: 'position',
    chartHint: (cap) => `Sampled every 20 cm. Clearances above ${cap} m are shown as ${cap} m; collisions are shown as 0 m. Move the slider to follow the position.`,
    chartHint0: 'Sampled every 20 cm. Move the slider to follow the position.',
    presets: { custom: 'Custom', eu: 'EU semitrailer (16.5 m)', us: 'US 53 ft trailer', terminal: 'Terminal tractor + 40 ft Ro-Ro trailer', chassis: 'Tractor + 40 ft container chassis' },
  };
  // L1 wheelbase; c kingpin ahead of rear axle; tf/tb tractor front/rear from rear axle; L2 kingpin to trailer axle group; rf/rb trailer front/rear from kingpin
  const PRESETS = {
    eu: { L1: 3.8, c: 0.6, tf: 5.2, tb: 0.9, tw: 2.55, L2: 7.7, rf: 1.6, rb: 12.0, rw: 2.55, steer: 35 },
    us: { L1: 5.8, c: 0.3, tf: 7.3, tb: 0.9, tw: 2.6, L2: 12.5, rf: 0.9, rb: 15.25, rw: 2.6, steer: 32 },
    terminal: { L1: 3.0, c: 0.4, tf: 4.0, tb: 0.9, tw: 2.6, L2: 9.6, rf: 1.0, rb: 11.2, rw: 2.6, steer: 45 },
    chassis: { L1: 4.0, c: 0.0, tf: 5.0, tb: 1.0, tw: 2.5, L2: 8.23, rf: 1.0, rb: 11.2, rw: 2.6, steer: 32 },
  };
  const VEH = ['L1', 'c', 'tf', 'tb', 'tw', 'L2', 'rf', 'rb', 'rw', 'steer'];
  const FIELDS = ['preset', ...VEH, 'hitchMax', 'margin', 'sx', 'sy', 'sh', 'script', 'rise', 'rlen', 'gmax'];
  const $ = (id) => document.getElementById(id);
  const v = (id) => { const x = parseFloat($(id).value); return isFinite(x) ? x : 0; };
  const f2 = (x) => x.toFixed(2);
  const D2R = Math.PI / 180;

  // ---------- presets / URL ----------
  $('preset').innerHTML = Object.entries(T.presets).map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  $('preset').addEventListener('change', () => { const p = PRESETS[$('preset').value]; if (p) VEH.forEach((k) => { $(k).value = p[k]; }); });
  (function () {
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.has('preset') || q.has('L1')) FIELDS.forEach((k) => { if (q.has(k)) $(k).value = q.get(k); });
    else { $('preset').value = 'eu'; VEH.forEach((k) => { $(k).value = PRESETS.eu[k]; }); }
  })();
  function writeHash() { const q = new URLSearchParams(); FIELDS.forEach((k) => q.set(k, $(k).value)); history.replaceState(null, '', '#' + q.toString()); }

  // ---------- kinematics ----------
  function spec() { const s = {}; VEH.forEach((k) => { s[k] = v(k); }); s.steerRad = s.steer * D2R; s.hitchMax = v('hitchMax') * D2R; return s; }
  // state: rear axle x,y; tractor heading t1; trailer heading t2; ds may be negative (reverse)
  function step(s, ds, delta, p) {
    const d = (q) => {
      const tn = Math.tan(delta), ph = q.t1 - q.t2;
      return { x: Math.cos(q.t1), y: Math.sin(q.t1), t1: tn / p.L1, t2: (Math.sin(ph) - (p.c / p.L1) * tn * Math.cos(ph)) / p.L2 };
    };
    const add = (q, k, h) => ({ x: q.x + k.x * h, y: q.y + k.y * h, t1: q.t1 + k.t1 * h, t2: q.t2 + k.t2 * h });
    const k1 = d(s), k2 = d(add(s, k1, ds / 2)), k3 = d(add(s, k2, ds / 2)), k4 = d(add(s, k3, ds));
    const w = (a) => (k1[a] + 2 * k2[a] + 2 * k3[a] + k4[a]) * ds / 6;
    return { x: s.x + w('x'), y: s.y + w('y'), t1: s.t1 + w('t1'), t2: s.t2 + w('t2') };
  }
  function rect(x, y, th, fwd, back, wd) {
    const c = Math.cos(th), s = Math.sin(th), h = wd / 2;
    return [[fwd, h], [fwd, -h], [-back, -h], [-back, h]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
  }
  function bodies(s, p) {
    const kx = s.x + p.c * Math.cos(s.t1), ky = s.y + p.c * Math.sin(s.t1);
    return { tr: rect(s.x, s.y, s.t1, p.tf, p.tb, p.tw), tl: rect(kx, ky, s.t2, p.rf, p.rb, p.rw) };
  }
  // Route script: S12 = forward 12 m, B5 = reverse 5 m, L90 / R45 = forward turn by heading change, optional @steer e.g. L90@25
  function parseScript(txt) {
    const cmds = [];
    for (const tok of txt.toUpperCase().split(/[\s,;]+/).filter(Boolean)) {
      const m = tok.match(/^(S|B|L|R)(\d+(?:\.\d+)?)(?:@(\d+(?:\.\d+)?))?$/);
      if (!m) return null;
      cmds.push({ k: m[1], n: +m[2], steer: m[3] ? +m[3] : null });
    }
    return cmds;
  }
  function simulate(p, start, cmds) {
    const ds = 0.05;
    let s = { x: start.x, y: start.y, t1: start.h, t2: start.h };
    const states = [s], turns = [];
    for (const c of cmds) {
      if (c.k === 'S' || c.k === 'B') {
        const dir = c.k === 'S' ? 1 : -1;
        for (let d = 0; d < c.n; d += ds) { s = step(s, dir * ds, 0, p); states.push(s); }
      } else {
        const steer = Math.min(c.steer !== null ? c.steer : p.steer, 60) * D2R * (c.k === 'L' ? 1 : -1);
        const R = p.L1 / Math.tan(Math.abs(steer)), sign = c.k === 'L' ? 1 : -1;
        const centre = { x: s.x - sign * R * Math.sin(s.t1), y: s.y + sign * R * Math.cos(s.t1) };
        const t0 = s.t1, i0 = states.length, target = c.n * D2R;
        let g = 0;
        while (Math.abs(s.t1 - t0) < target && g++ < 400000) { s = step(s, ds, steer, p); states.push(s); }
        turns.push({ k: c.k, deg: c.n, steer: Math.abs(steer) / D2R, R, centre, i0, i1: states.length });
      }
    }
    return { states, turns };
  }

  // ---------- geometry helpers ----------
  const segPt = (p, a, b) => { const abx = b[0] - a[0], aby = b[1] - a[1], L = abx * abx + aby * aby; let t = L ? ((p[0] - a[0]) * abx + (p[1] - a[1]) * aby) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(a[0] + abx * t - p[0], a[1] + aby * t - p[1]); };
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const segX = (a, b, c, d) => (cross(c, d, a) > 0) !== (cross(c, d, b) > 0) && (cross(a, b, c) > 0) !== (cross(a, b, d) > 0);
  const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
  function polyClear(poly, obs) {
    // returns min clearance (negative = overlap) between polygon and obstacles
    let best = Infinity;
    const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]);
    const bb = [Math.min(...xs) - 3, Math.min(...ys) - 3, Math.max(...xs) + 3, Math.max(...ys) + 3];
    for (const sg of obs.segs) {
      if (Math.max(sg.a[0], sg.b[0]) < bb[0] || Math.min(sg.a[0], sg.b[0]) > bb[2] || Math.max(sg.a[1], sg.b[1]) < bb[1] || Math.min(sg.a[1], sg.b[1]) > bb[3]) continue;
      for (let k = 0; k < 4; k++) {
        const a = poly[k], b = poly[(k + 1) % 4];
        if (segX(a, b, sg.a, sg.b)) return -1;
        best = Math.min(best, segPt(sg.a, a, b), segPt(sg.b, a, b), segPt(a, sg.a, sg.b));
      }
      if (inPoly(sg.a, poly)) return -1;
    }
    for (const ci of obs.circles) {
      if (ci.c[0] + ci.r < bb[0] || ci.c[0] - ci.r > bb[2] || ci.c[1] + ci.r < bb[1] || ci.c[1] - ci.r > bb[3]) continue;
      if (inPoly(ci.c, poly)) return -1;
      let d = Infinity; for (let k = 0; k < 4; k++) d = Math.min(d, segPt(ci.c, poly[k], poly[(k + 1) % 4]));
      best = Math.min(best, d - ci.r);
    }
    return best;
  }

  // ---------- drawing (DXF) ----------
  let dwg = null; // { segs, circles, layers: {name:{count, on}} } in metres
  const OFF_BY_DEFAULT = /^(ramp|lane|text|dim|hatch|defpoints|centre|center|grid|mark)/i;
  function loadDXF(text, name) {
    const d = DXFLite.parse(text);
    const sel = $('units').value;
    const auto = { 1: 0.0254, 2: 0.3048, 4: 0.001, 5: 0.01, 6: 1 }[d.units];
    let k = sel === 'auto' ? (auto || null) : +sel;
    if (!k) { // guess: very large drawings are in mm
      const xs = d.segments.flatMap((s) => [s.a[0], s.b[0]]); const span = Math.max(...xs) - Math.min(...xs);
      k = span > 2000 ? 0.001 : 1;
    }
    const sc = (p) => [p[0] * k, p[1] * k];
    const layers = {};
    Object.entries(d.layers).forEach(([n, c]) => { layers[n] = { count: c, on: !OFF_BY_DEFAULT.test(n) }; });
    dwg = { name, k, segs: d.segments.map((s) => ({ a: sc(s.a), b: sc(s.b), layer: s.layer })), circles: d.circles.map((c) => ({ c: sc(c.c), r: c.r * k, layer: c.layer })), layers };
    $('layers').innerHTML = `<b>${T.layers}</b> · ${name} (${T.units}: ${k === 1 ? 'm' : k === 0.001 ? 'mm' : k})<br>` + Object.entries(layers).map(([n, L]) =>
      `<label style="display:inline-block;font-weight:400;margin:4px 12px 0 0"><input type="checkbox" data-layer="${n.replace(/"/g, '')}" ${L.on ? 'checked' : ''} style="width:auto"> ${n} (${L.count})</label>`).join('');
    $('layers').querySelectorAll('input').forEach((el) => el.addEventListener('change', () => { dwg.layers[el.dataset.layer].on = el.checked; calc(); }));
  }
  function obstacles() {
    if (!dwg) return { segs: [], circles: [] };
    return { segs: dwg.segs.filter((s) => dwg.layers[s.layer].on), circles: dwg.circles.filter((c) => dwg.layers[c.layer].on) };
  }

  // ---------- main ----------
  let sim = null, fitAll = false;
  function draw(idx) {
    if (!sim) return;
    const { p, states, bb, clr } = sim;
    const W = bb[2] - bb[0], H = bb[3] - bb[1], sc = Math.max(W, H) / 100;
    const pt = (q) => `${q[0].toFixed(3)},${(-q[1]).toFixed(3)}`;
    let g = '';
    for (let x = Math.ceil(bb[0] / 5) * 5; x <= bb[2]; x += 5) g += `<line x1="${x}" y1="${-bb[3]}" x2="${x}" y2="${-bb[1]}" stroke="#e8ecf2" stroke-width="${sc * 0.12}"/>`;
    for (let y = Math.ceil(bb[1] / 5) * 5; y <= bb[3]; y += 5) g += `<line x1="${bb[0]}" y1="${-y}" x2="${bb[2]}" y2="${-y}" stroke="#e8ecf2" stroke-width="${sc * 0.12}"/>`;
    if (dwg) {
      dwg.segs.forEach((s) => { const on = dwg.layers[s.layer].on; g += `<line x1="${s.a[0]}" y1="${-s.a[1]}" x2="${s.b[0]}" y2="${-s.b[1]}" stroke="${on ? '#1d2330' : '#b8c0cc'}" stroke-width="${sc * (on ? 0.3 : 0.18)}"${on ? '' : ` stroke-dasharray="${sc} ${sc * 0.6}"`}/>`; });
      dwg.circles.forEach((c) => { const on = dwg.layers[c.layer].on; g += `<circle cx="${c.c[0]}" cy="${-c.c[1]}" r="${c.r}" fill="${on ? '#1d2330' : 'none'}" stroke="${on ? '#1d2330' : '#b8c0cc'}" stroke-width="${sc * 0.15}"/>`; });
    }
    for (let i = 0; i < states.length; i += 10) {
      const b = bodies(states[i], p), bad = clr[i] !== undefined && clr[i] < 0, warn = clr[i] !== undefined && clr[i] < v('margin');
      const ft = bad ? '#d9484a' : '#4aa3c7', fr = bad ? '#d9484a' : warn ? '#f08c2e' : '#e8a33d';
      g += `<polygon points="${b.tl.map(pt).join(' ')}" fill="${ft}" fill-opacity="${bad ? 0.25 : 0.05}"/><polygon points="${b.tr.map(pt).join(' ')}" fill="${fr}" fill-opacity="${bad || warn ? 0.2 : 0.06}"/>`;
    }
    const trace = (fn, col) => `<polyline points="${states.filter((_, i) => i % 4 === 0).map((s) => pt(fn(s))).join(' ')}" fill="none" stroke="${col}" stroke-width="${sc * 0.3}"/>`;
    g += trace((s) => bodies(s, p).tr[0], '#d9484a') + trace((s) => bodies(s, p).tr[1], '#d9484a') + trace((s) => bodies(s, p).tl[2], '#2f6fed') + trace((s) => bodies(s, p).tl[3], '#2f6fed');
    const s = states[Math.min(idx, states.length - 1)], b = bodies(s, p);
    g += `<polygon points="${b.tl.map(pt).join(' ')}" fill="#4aa3c7" fill-opacity="0.6" stroke="#1d2330" stroke-width="${sc * 0.2}"/><polygon points="${b.tr.map(pt).join(' ')}" fill="#e8a33d" fill-opacity="0.85" stroke="#1d2330" stroke-width="${sc * 0.2}"/>`;
    if (sim.worst) g += `<circle cx="${sim.worst.x}" cy="${-sim.worst.y}" r="${sc * 1.6}" fill="none" stroke="#d9484a" stroke-width="${sc * 0.4}"/>`;
    const tg = dwg ? `<button type="button" class="ghost sp-fit" id="spFit">${fitAll ? T.fitRoute : T.fitAll}</button>` : '';
    $('svg').innerHTML = tg + `<svg id="spSvg" xmlns="http://www.w3.org/2000/svg" viewBox="${bb[0]} ${-bb[3]} ${W} ${H}" style="width:100%;max-height:70vh;background:#fafbfc;border-radius:10px;display:block;cursor:crosshair">${g}</svg>`;
    if ($('spFit')) $('spFit').onclick = () => { fitAll = !fitAll; calc(); };
    $('spSvg').addEventListener('click', (ev) => {
      const r = ev.currentTarget.getBoundingClientRect(), vb = ev.currentTarget.viewBox.baseVal;
      const k = Math.max(vb.width / r.width, vb.height / r.height), ox = (r.width - vb.width / k) / 2, oy = (r.height - vb.height / k) / 2;
      $('sx').value = (vb.x + (ev.clientX - r.left - ox) * k).toFixed(1); $('sy').value = (-(vb.y + (ev.clientY - r.top - oy) * k)).toFixed(1); calc();
    });
  }

  function calc() {
    writeHash();
    const p = spec(), out = $('out');
    const cmds = parseScript($('script').value);
    if (!cmds || !(p.L1 > 0 && p.L2 > 0)) { out.innerHTML = `<p style="color:#d33">${T.badScript}</p>`; return; }
    const run = simulate(p, { x: v('sx'), y: v('sy'), h: v('sh') * D2R }, cmds), states = run.states;
    const obs = obstacles(), hasObs = obs.segs.length + obs.circles.length > 0;
    const clr = {}; let minC = Infinity, worst = null, maxHitch = 0;
    states.forEach((s, i) => {
      maxHitch = Math.max(maxHitch, Math.abs(s.t1 - s.t2));
      if (hasObs && i % 4 === 0) {
        const b = bodies(s, p), c = Math.min(polyClear(b.tr, obs), polyClear(b.tl, obs));
        for (let j = i; j < i + 4; j++) clr[j] = c;
        if (c < minC) { minC = c; worst = { x: s.x, y: s.y, i }; }
      }
    });
    // per-turn radii about each turn centre
    const segD = (c, a, b) => segPt([c.x, c.y], a, b);
    const rows = run.turns.map((t) => {
      let ro = 0, ri = Infinity;
      for (let i = t.i0; i < t.i1; i += 2) {
        const b = bodies(states[i], p);
        b.tr.forEach((q) => { ro = Math.max(ro, Math.hypot(q[0] - t.centre.x, q[1] - t.centre.y)); });
        for (const poly of [b.tr, b.tl]) for (let k = 0; k < 4; k++) ri = Math.min(ri, segD(t.centre, poly[k], poly[(k + 1) % 4]));
      }
      const Rk = Math.hypot(t.R, p.c), Rt = Rk > p.L2 ? Math.sqrt(Rk * Rk - p.L2 * p.L2) : null;
      return `<tr><td>${T.turnTxt(T.dir[t.k], t.deg, t.steer.toFixed(0))}</td><td class="num">${f2(t.R)}</td><td class="num">${f2(ro)}</td><td class="num">${f2(ri)}</td><td class="num">${f2(ro - ri)}</td><td class="num">${Rt ? f2(Rt) : '—'}</td></tr>`;
    }).join('');
    // bounds
    const xs = [], ys = [];
    states.forEach((s, i) => { if (i % 8 === 0) { const b = bodies(s, p); b.tr.concat(b.tl).forEach((q) => { xs.push(q[0]); ys.push(q[1]); }); } });
    const routeOnly = !fitAll && dwg;
    if (dwg && !routeOnly) { dwg.segs.forEach((s) => { xs.push(s.a[0], s.b[0]); ys.push(s.a[1], s.b[1]); }); dwg.circles.forEach((c) => { xs.push(c.c[0]); ys.push(c.c[1]); }); }
    const pad = routeOnly ? 5 : 3, bb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad];
    // keep the drawing from getting too flat: at least 0.55 high per unit width (phones: 0.8)
    const asp = window.innerWidth < 600 ? 0.8 : 0.55, bw = bb[2] - bb[0], bh = bb[3] - bb[1];
    if (bh < bw * asp) { const cy = (bb[1] + bb[3]) / 2; bb[1] = cy - bw * asp / 2; bb[3] = cy + bw * asp / 2; }
    sim = { p, states, bb, clr, worst: hasObs && minC < v('margin') ? worst : null, hasObs, minC, minAt: worst ? worst.i : null };

    const st = (val, lab, cls) => `<div class="stat"${cls ? ` style="background:${cls}"` : ''}><b>${val}</b><span>${lab}</span></div>`;
    let h = '<div class="grid">';
    if (hasObs) h += st(minC < 0 ? T.hit : f2(minC) + ' m', T.clr, minC < 0 ? '#fdecec' : minC < v('margin') ? '#fff4e5' : '#eaf7ee');
    h += st((maxHitch / D2R).toFixed(1) + '°', T.hitch, maxHitch > p.hitchMax ? '#fdecec' : '') + '</div>';
    if (!hasObs) h += `<p class="hint">${T.noObs}</p>`;
    else h += `<p>${minC < 0 ? '❌ ' + T.hit : minC < v('margin') ? '⚠️ ' + T.tight + ` (< ${v('margin')} m)` : '✅ ' + T.ok}${worst && minC < v('margin') ? ` · ${T.at} x ${f2(worst.x)}, y ${f2(worst.y)}` : ''}</p>`;
    if (maxHitch > p.hitchMax) h += `<p style="color:#d33">${T.jack}</p>`;
    let extra = '', tbl = '';
    const det = $('spDetails');
    if (det) {
      const wasOpen = det.querySelector('details') && det.querySelector('details').open;
      tbl = rows ? `<details class="adv"${wasOpen ? ' open' : ''}><summary>${T.details} <span class="hint">· ${T.detailsSub}</span></summary><div class="body"><div class="tablewrap"><table class="small"><tr><th>${T.turn}</th><th class="num">${T.R} (m)</th><th class="num">${T.Ro} (m)</th><th class="num">${T.Ri} (m)</th><th class="num">${T.sw} (m)</th><th class="num">${T.ss} R<sub>t</sub></th></tr>${rows}</table></div></div></details>` : '';
    }
    // EU 96/53 turning circle, steady state: outer radius 12.5 m, inner radius must stay >= 5.3 m
    { const Rr = Math.sqrt(Math.max(0, 12.5 * 12.5 - p.tf * p.tf)) - p.tw / 2, needSteer = Math.atan(p.L1 / Math.max(Rr, 0.01));
      let line;
      if (Rr <= 0 || needSteer > p.steerRad) { const R0 = p.L1 / Math.tan(p.steerRad), ro = Math.hypot(R0 + p.tw / 2, p.tf); line = '✕ ' + T.euLock(f2(ro)); }
      else { const q = Rr * Rr + p.c * p.c - p.L2 * p.L2, ri = q > 0 ? Math.sqrt(q) - p.rw / 2 : 0; line = (ri >= 5.3 ? '✓ ' : ri >= 5.15 ? '≈ ' : '✕ ') + T.euTxt(f2(ri)) + (ri < 5.3 && ri >= 5.15 ? ' · ' + T.euBorder : ''); }
      extra += `<p class="hint sp-eu">${T.eu}: ${line}</p>`; }
    const rise = v('rise'), len = v('rlen'), gmax = v('gmax');
    if (rise > 0 && len > 0) {
      const gr = rise / len * 100;
      extra += `<p class="small"><b>${T.grade}:</b> ${gr.toFixed(1)}% (${(Math.atan(rise / len) / D2R).toFixed(1)}°) ${gmax > 0 ? (gr <= gmax ? '✅' : '❌') + ` ≤ ${gmax}% · ${T.need}: ${f2(rise / (gmax / 100))} m` : ''}</p>`;
    }
    out.innerHTML = h;
    if (det) det.innerHTML = extra + tbl;
    const sl = $('slider'); sl.max = states.length - 1; sl.value = states.length - 1;
    draw(states.length - 1);
    charts(null);
  }

  // ---------- charts along the path (NTChart) ----------
  const CAP = 3;
  function charts(idx) {
    if (!window.NTChart || !sim) return;
    let box = $('spCharts');
    if (!box) {
      box = document.createElement('div'); box.id = 'spCharts';
      box.innerHTML = `<h3>${T.artT}</h3><div id="spArt"></div><h3 id="spClrH">${T.clrT}</h3><div id="spClr"></div><p class="hint" id="spChartHint"></p>`;
      $('out').parentNode.appendChild(box);
    }
    const { states, p, clr, hasObs } = sim, DS = 0.05, n = states.length;
    const mk = idx != null ? [{ x: idx * DS, label: T.pos }] : [];
    const art = []; let mi = 0, mv = 0;
    for (let i = 0; i < n; i += 4) { const a = Math.abs(states[i].t1 - states[i].t2) / D2R; art.push([i * DS, a]); if (a > mv) { mv = a; mi = i; } }
    const lim = p.hitchMax / D2R, showLim = mv > 0.7 * lim;
    const xMax = Math.max((n - 1) * DS, 0.1);
    NTChart.line($('spArt'), {
      series: [{ name: T.artY, points: art }], xLabel: T.dist, yLabel: T.artY, xMin: 0, xMax, height: 200,
      yMax: showLim ? Math.max(mv, lim) * 1.12 : undefined, yFmt: (y) => (+y.toFixed(1)).toString(), xFmt: (x) => (+x.toFixed(1)).toString(),
      bands: showLim ? [{ y0: lim, y1: 1e9, color: '#d9484a', label: T.limit + ' ' + lim.toFixed(0) + '°' }] : [],
      dots: [{ x: mi * DS, y: mv, label: `${T.maxLbl} ${mv.toFixed(1)}°` }], markers: mk,
    });
    $('spClrH').hidden = $('spClr').hidden = !hasObs;
    if (hasObs) {
      const pts = [], hits = []; let h0 = null;
      for (let i = 0; i < n; i += 4) {
        const c = clr[i]; if (c === undefined) continue;
        pts.push([i * DS, Math.max(0, Math.min(CAP, c))]);
        if (c < 0 && h0 === null) h0 = i * DS; if (c >= 0 && h0 !== null) { hits.push({ x0: h0, x1: i * DS, color: '#d9484a' }); h0 = null; }
      }
      if (h0 !== null) hits.push({ x0: h0, x1: xMax, color: '#d9484a' });
      if (hits.length) hits[0].label = T.hitBand;
      const mg = v('margin'), mc = Math.max(0, Math.min(CAP, sim.minC));
      NTChart.line($('spClr'), {
        series: [{ name: T.clrY, points: pts, color: NTChart.C[2] }], xLabel: T.dist, yLabel: T.clrY, xMin: 0, xMax, yMin: 0, yMax: CAP * 1.05, height: 200,
        yFmt: (y) => (+y.toFixed(2)).toString(), xFmt: (x) => (+x.toFixed(1)).toString(),
        bands: mg > 0 ? [{ y0: 0, y1: mg, color: '#f08c2e', label: `${T.belowM} (< ${mg} m)` }] : [], xbands: hits, markers: mk,
        dots: sim.minAt != null ? [{ x: sim.minAt * DS, y: mc, label: `${T.minLbl} ${sim.minC < 0 ? T.hitBand : sim.minC.toFixed(2) + ' m'}` }] : [],
      });
    }
    $('spChartHint').textContent = hasObs ? T.chartHint(CAP) : T.chartHint0;
  }

  document.querySelectorAll('#spForm input, #spForm select').forEach((el) => { if (el.id !== 'dxf') el.addEventListener('change', calc); });
  $('calc').addEventListener('click', calc);
  $('slider').addEventListener('input', (e) => { draw(+e.target.value); charts(+e.target.value); });
  let timer = null;
  $('play').addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; return; }
    const sl = $('slider'), n = +sl.max; let i = 0;
    timer = setInterval(() => { i += Math.max(1, Math.round(n / 200)); if (i >= n) { i = n; clearInterval(timer); timer = null; charts(null); } sl.value = i; draw(i); }, 30);
  });
  $('dxf').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { loadDXF(r.result, f.name); calc(); }; r.readAsText(f);
  });
  $('sample').addEventListener('click', () => {
    fetch($('sample').dataset.src).then((r) => r.text()).then((t) => {
      loadDXF(t, 'roro-deck-sample.dxf');
      $('sx').value = -12; $('sy').value = 14; $('sh').value = 0; $('script').value = 'S22 L20@15 S4 R20@15 S30';
      calc();
    });
  });
  $('share').addEventListener('click', () => { writeHash(); navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = T.copied; }); });
  $('png').addEventListener('click', () => {
    const svg = $('spSvg'); if (!svg) return;
    const vb = svg.viewBox.baseVal, w = 1600, hgt = Math.round(w * vb.height / vb.width);
    const img = new Image(), data = new XMLSerializer().serializeToString(svg);
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = hgt;
      const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, hgt); cx.drawImage(img, 0, 0, w, hgt);
      cx.fillStyle = '#5d6675'; cx.font = '20px sans-serif'; cx.fillText('navaltool.com · swept path', 16, hgt - 16);
      const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'navaltool-swept-path.png'; a.click();
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(data);
  });
  if (!location.hash) $('sample').click(); else calc();
})();
