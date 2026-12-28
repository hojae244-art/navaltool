// Parametric hull form, hull mesh and hydrostatics.
// Ship axes: x forward from the transom (0) to the bow (L), y to starboard, z up from the baseline.
// Three.js axes: X = ship x, Y = ship z (up), Z = ship y.
import * as THREE from 'three';
import { makeFormPart } from './form.js';

// Stations of the drawn waterline, as a fraction of the length from the transom to the stem.
export const PLAN_U = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9];
export const LINE_KEYS = ['rake', 'cut', 'sheer', 'flare', 'qAft', 'qMid', 'qFwd'];

// Monotone cubic interpolation (Fritsch–Carlson): no overshoot between the points the user drags.
function monotone(xs, ys) {
  const n = xs.length, dk = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) dk.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = dk[0]; m[n - 1] = dk[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = dk[i - 1] * dk[i] <= 0 ? 0 : (dk[i - 1] + dk[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (dk[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / dk[i], b = m[i + 1] / dk[i], h = a * a + b * b;
    if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * dk[i]; m[i + 1] = t * b * dk[i]; }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// The standard waterline of a part, sampled at PLAN_U (used to start the drawing).
export function standardPlan(tw) {
  return PLAN_U.map((uf) => (uf < 0.4 ? tw + (1 - tw) * Math.sin((Math.PI / 2) * (uf / 0.4)) : uf < 0.56 ? 1 : Math.pow(Math.cos((Math.PI / 2) * ((uf - 0.56) / 0.44)), 0.95)));
}

// A demihull ("part"): length L, max beam b, depth D, placed at (x0, y0, z0).
export function makePart(o) {
  const p = Object.assign({ x0: 0, y0: 0, z0: 0, tw: 0.78, rake: 0.9, sheer: 0.16, flare: 0.22, qMid: 6, qFwd: 1.3, qAft: 3, cut: 0.45 }, o);
  const D = p.D, L = p.L, b2 = p.b / 2;
  const deckH = (u) => D * (1 + p.sheer * Math.pow(Math.max(0, (u - 0.5) / 0.5), 2));
  const keel = (u) => (u < 0.14 ? D * 0.4 * p.cut * Math.pow(1 - u / 0.14, 1.6) : 0);
  const Dbow = deckH(1);
  // optional drawn waterline: half-breadth fractions at PLAN_U (the bow point at 1 is always 0)
  const planFn = Array.isArray(p.plan) && p.plan.length === PLAN_U.length ? monotone([...PLAN_U, 1], [...p.plan.map((v) => Math.min(1, Math.max(0, v))), 0]) : null;
  // x of the stem at height z (raked bow)
  const stemX = (z) => L - p.rake * Dbow * Math.max(0, 1 - z / Dbow);
  function hb(x, z) {
    if (x < 0 || x > L) return 0;
    const u = x / L, k = keel(u), dh = deckH(u);
    if (z < k || z > dh + 1e-9) return 0;
    const xe = stemX(z); if (x > xe) return 0;
    const uf = x / xe;
    // plan shape
    const kz0 = keel(0), twz = p.tw * Math.sqrt(Math.min(1, Math.max(0, (z - kz0) / (0.35 * D))));
    let plan;
    if (planFn) plan = Math.max(0, planFn(uf) - (p.tw - twz) * Math.max(0, 1 - uf / 0.4));
    else if (uf < 0.4) plan = twz + (1 - twz) * Math.sin((Math.PI / 2) * (uf / 0.4));
    else if (uf < 0.56) plan = 1;
    else plan = Math.pow(Math.cos((Math.PI / 2) * ((uf - 0.56) / 0.44)), 0.95);
    // section shape: round bilge amidships, V forward, flatter aft
    const t = Math.min(1, Math.max(0, (z - k) / (dh - k)));
    const q = u > 0.5 ? p.qMid + (p.qFwd - p.qMid) * Math.min(1, (u - 0.5) / 0.4) : p.qAft + (p.qMid - p.qAft) * Math.min(1, u / 0.45);
    let sec = 1 - Math.pow(1 - t, q);
    const fwd = Math.max(0, (u - 0.45) / 0.55);
    sec *= 1 + p.flare * fwd * Math.max(0, t - 0.45);
    return Math.max(0, b2 * plan * sec);
  }
  return Object.assign(p, { hb, deckH, keel, stemX });
}

// Build the parts for a hull family. L overall length, B overall beam, D depth.
// Default shape parameters of the main hull for a family and length (what the line drawing starts from).
export function standardLines(kind, L) {
  const p = Object.assign({ tw: 0.78, rake: 0.9, sheer: 0.16, flare: 0.22, qMid: 6, qFwd: 1.3, qAft: 3, cut: 0.45 },
    L < 50 ? { tw: 0.9, rake: 0.7, sheer: 0.12, flare: 0.15, qMid: 4, qFwd: 1.5, qAft: 2.2, cut: 0.2 } : {},
    kind === 'cat' ? { qMid: 3, qAft: 2, tw: 0.75 } : kind === 'tri' ? { qMid: 3.2, qAft: 2.2, tw: 0.7, rake: 0.4 } : {});
  return { plan: standardPlan(p.tw), rake: p.rake, cut: p.cut, sheer: p.sheer, flare: p.flare, qAft: p.qAft, qMid: p.qMid, qFwd: p.qFwd };
}

// form: { F, Td } builds the main hull(s) from form parameters (form.js); otherwise the older drawn-line hull is used,
// so links saved before the form hull existed open exactly as they were.
export function buildParts(kind, L, B, D, lines, form) {
  if (form && form.F) {
    const fp = (o) => makeFormPart({ L, D, Td: form.Td, F: form.F, ...o });
    if (kind === 'cat') { const bh = B * 0.3, off = B / 2 - bh / 2; return [fp({ b: bh, y0: -off }), fp({ b: bh, y0: off })]; }
    if (kind === 'tri') { const pr = buildParts(kind, L, B, D); pr[0] = fp({ b: Math.min(B * 0.4, L / 8) }); return pr; }
    return [fp({ b: B })];
  }
  const small = L < 50;
  const base = small ? { tw: 0.9, rake: 0.7, sheer: 0.12, flare: 0.15, qMid: 4, qFwd: 1.5, qAft: 2.2, cut: 0.2 } : {};
  // drawn lines override the main hull(s); the trimaran's outriggers keep their own shape
  const ln = lines && Array.isArray(lines.plan) ? Object.assign({ plan: lines.plan, tw: lines.plan[0] }, ...LINE_KEYS.filter((k) => isFinite(lines[k])).map((k) => ({ [k]: +lines[k] }))) : {};
  if (lines && Array.isArray(lines.plan)) {
    if (kind === 'cat') {
      const bh = B * 0.3, off = B / 2 - bh / 2;
      return [-1, 1].map((s) => makePart({ ...base, L, b: bh, D, y0: s * off, qMid: 3, qAft: 2, tw: 0.75, ...ln }));
    }
    if (kind === 'tri') {
      const pr = buildParts(kind, L, B, D);
      pr[0] = makePart({ ...base, L, b: Math.min(B * 0.4, L / 8), D, qMid: 3.2, qAft: 2.2, tw: 0.7, rake: 0.4, ...ln });
      return pr;
    }
    return [makePart({ ...base, L, b: B, D, ...ln })];
  }
  if (kind === 'cat') {
    const bh = B * 0.3;
    const off = B / 2 - bh / 2;
    return [makePart({ ...base, L, b: bh, D, y0: -off, qMid: 3, qAft: 2, tw: 0.75 }), makePart({ ...base, L, b: bh, D, y0: off, qMid: 3, qAft: 2, tw: 0.75 })];
  }
  if (kind === 'tri') {
    const bm = Math.min(B * 0.4, L / 8), la = L * 0.38, ba = Math.max(1, B * 0.07), off = B / 2 - ba / 2;
    const amaD = D * 0.62, z0 = D - amaD;
    return [
      makePart({ ...base, L, b: bm, D, qMid: 3.2, qAft: 2.2, tw: 0.7, rake: 0.4 }),
      makePart({ L: la, b: ba, D: amaD, x0: L * 0.06, y0: -off, z0, qMid: 2, qFwd: 1.2, qAft: 1.6, tw: 0.6, sheer: 0.05, flare: 0, rake: 0.6, cut: 0 }),
      makePart({ L: la, b: ba, D: amaD, x0: L * 0.06, y0: off, z0, qMid: 2, qFwd: 1.2, qAft: 1.6, tw: 0.6, sheer: 0.05, flare: 0, rake: 0.6, cut: 0 })
    ];
  }
  return [makePart({ ...base, L, b: B, D })];
}

// Hydrostatics at draught T (measured from the main hull baseline).
export function hydro(parts, T, NX = 70, NZ = 36) {
  let V = 0, Mz = 0, Mx = 0, Awp = 0, It = 0, Il = 0, S = 0, LwlMax = 0, BwlMax = 0, xa = 1e9, xf = -1e9;
  for (const p of parts) {
    const nx = NX, nz = NZ, dx = p.L / nx, Tl = T - p.z0;
    if (Tl <= 0) continue;
    let aw = 0, mxw = 0, ixx = 0, ixl = 0;
    let lwlA = 1e9, lwlF = -1e9, bmax = 0;
    for (let i = 0; i < nx; i++) {
      const x = (i + 0.5) * dx, dz = Tl / nz;
      let area = 0, mz = 0, girth = 0, yPrev = null, zPrev = 0;
      for (let j = 0; j <= nz; j++) {
        const z = Math.min(Tl, j * dz), y = p.hb(x, z);
        if (j < nz) { const zm = (j + 0.5) * dz, ym = p.hb(x, zm); area += 2 * ym * dz; mz += 2 * ym * dz * zm; }
        if (yPrev !== null && (y > 0 || yPrev > 0)) girth += 2 * Math.hypot(y - yPrev, z - zPrev);
        if (yPrev === null && y > 0) girth += 2 * y; // flat of keel
        yPrev = y; zPrev = z;
      }
      V += area * dx; Mz += (mz + area * p.z0) * dx; Mx += area * dx * (p.x0 + x);
      S += girth * dx;
      const yw = p.hb(x, Math.min(Tl, p.deckH(x / p.L)) * 0.999);
      if (yw > 0) { lwlA = Math.min(lwlA, x); lwlF = Math.max(lwlF, x); bmax = Math.max(bmax, 2 * yw); }
      aw += 2 * yw * dx; mxw += 2 * yw * dx * (p.x0 + x);
      ixx += ((2 / 3) * Math.pow(yw, 3) + 2 * yw * p.y0 * p.y0) * dx;
      ixl += 2 * yw * dx * Math.pow(p.x0 + x, 2);
    }
    Awp += aw; It += ixx; Il += ixl; Mx += 0;
    if (p.lwlAt) { const [a, f] = p.lwlAt(Tl); LwlMax = Math.max(LwlMax, f - a); xa = Math.min(xa, p.x0 + a); xf = Math.max(xf, p.x0 + f); } // exact for generated hulls
    else if (lwlF > lwlA) { LwlMax = Math.max(LwlMax, lwlF - lwlA + dx); xa = Math.min(xa, p.x0 + lwlA); xf = Math.max(xf, p.x0 + lwlF); }
    BwlMax += bmax;
    Mx += 0;
    p._mxw = mxw;
  }
  if (V <= 0) return { V: 0, disp: 0 };
  const KB = Mz / V, BM = It / V, LCB = Mx / V;
  return { V, disp: V * 1.025, KB, BM, LCB, Awp, S: S * 1.02, Lwl: LwlMax, Bwl: BwlMax, T, xa };
}

export function solveDraught(parts, disp, Dmax) {
  let lo = 0.02, hi = Dmax * 1.35;
  if (hydro(parts, hi).disp < disp) return { ...hydro(parts, hi), sunk: true };
  for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (hydro(parts, m).disp > disp) hi = m; else lo = m; }
  return hydro(parts, (lo + hi) / 2);
}

// ---------- mesh ----------
function colorAt(z, T, paint) {
  if (z < T - 0.02) return paint.anti;
  if (z < T + paint.bt) return paint.boot;
  return paint.hull;
}
export function hullMesh(parts, T, paint, mats) {
  const g = new THREE.Group();
  const cHull = new THREE.Color(paint.hull), cBoot = new THREE.Color('#1d2024'), cAnti = new THREE.Color('#7a2b23');
  // boot topping: a black band above the waterline that grows with ship size
  const pc = { hull: cHull, boot: cBoot, anti: cAnti, bt: THREE.MathUtils.clamp(0.25 + parts[0].L * 0.004, 0.35, 0.95) };
  for (const p of parts) {
    const nu = 30, nr = nu + 4;
    const pos = [], col = [], idx = [];
    // uniform rows from keel to deck plus a doubled row at each colour edge, so the boot topping and the red bottom have crisp edges
    const ring = (i) => {
      const u = i / nx, x = u * p.L, k = p.keel(u), dh = p.deckH(u);
      const rows = [];
      for (let j = 0; j <= nu; j++) { const z = k + (dh - k) * (j / nu); rows.push({ z, c: colorAt(p.z0 + z, T, pc), o: 1 }); }
      const cl = (z) => Math.min(dh, Math.max(k, z - p.z0));
      rows.push({ z: cl(T - 0.02), c: pc.anti, o: 0 }, { z: cl(T - 0.02), c: pc.boot, o: 2 }, { z: cl(T + pc.bt), c: pc.boot, o: 0 }, { z: cl(T + pc.bt), c: pc.hull, o: 2 });
      rows.sort((a, b) => a.z - b.z || a.o - b.o);
      return rows.map(({ z, c }) => [x, p.hb(x, Math.min(dh, z)), z, c]);
    };
    const nx = 96;
    const rings = []; for (let i = 0; i <= nx; i++) rings.push(ring(i));
    // vertices: starboard ring (j=0..nr), then port ring mirrored
    const stride = (nr + 1) * 2;
    rings.forEach((pts) => {
      for (const side of [1, -1]) for (const [x, y, z, c] of pts) {
        pos.push(p.x0 + x, p.z0 + z, p.y0 + side * y);
        col.push(c.r, c.g, c.b);
      }
    });
    for (let i = 0; i < nx; i++) for (let s = 0; s < 2; s++) for (let j = 0; j < nr; j++) {
      const a = i * stride + s * (nr + 1) + j, b = a + stride, c = a + 1, d = b + 1;
      if (s === 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mats.hull); m.castShadow = true; m.receiveShadow = true; g.add(m);
    // transom
    const tp = rings[0], tpos = [], tcol = [], tidx = [];
    tp.forEach(([x, y, z, c]) => { for (const side of [1, -1]) { tpos.push(p.x0, p.z0 + z, p.y0 + side * y); tcol.push(c.r, c.g, c.b); } });
    for (let j = 0; j < nr; j++) { const a = j * 2, b = a + 1, c = a + 2, d = a + 3; tidx.push(a, c, b, b, c, d); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tpos, 3)); tg.setAttribute('color', new THREE.Float32BufferAttribute(tcol, 3)); tg.setIndex(tidx); tg.computeVertexNormals();
    const tm = new THREE.Mesh(tg, mats.hull); tm.castShadow = true; g.add(tm);
    // deck
    const dpos = [], didx = [];
    rings.forEach((pts) => { const [x, y, z] = pts[nr]; dpos.push(p.x0 + x, p.z0 + z, p.y0 + y, p.x0 + x, p.z0 + z, p.y0 - y); });
    for (let i = 0; i < nx; i++) { const a = i * 2; didx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dpos, 3)); dg.setIndex(didx); dg.computeVertexNormals();
    const dm = new THREE.Mesh(dg, mats.deck); dm.receiveShadow = true; dm.castShadow = true; g.add(dm);
  }
  return g;
}

// Hydrostatic table: properties at evenly spaced draughts, interpolated by displacement.
export function hydroTable(parts, Dmax, n = 44, nx = 70, nz = 36) {
  const rows = [];
  for (let i = 1; i <= n; i++) rows.push(hydro(parts, (Dmax * i) / n, nx, nz));
  return rows;
}
export function solveTab(rows, disp) {
  if (disp <= rows[0].disp) return { ...rows[0] };
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    if (b.disp >= disp) {
      const t = (disp - a.disp) / Math.max(1e-9, b.disp - a.disp), o = {};
      for (const k in b) o[k] = typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * t : b[k];
      return o;
    }
  }
  return { ...rows[rows.length - 1], sunk: true };
}
