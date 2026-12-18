// Parametric hull form, hull mesh and hydrostatics.
// Ship axes: x forward from the transom (0) to the bow (L), y to starboard, z up from the baseline.
// Three.js axes: X = ship x, Y = ship z (up), Z = ship y.
import * as THREE from 'three';

// A demihull ("part"): length L, max beam b, depth D, placed at (x0, y0, z0).
export function makePart(o) {
  const p = Object.assign({ x0: 0, y0: 0, z0: 0, tw: 0.78, rake: 0.9, sheer: 0.16, flare: 0.22, qMid: 6, qFwd: 1.3, qAft: 3, cut: 0.45 }, o);
  const D = p.D, L = p.L, b2 = p.b / 2;
  const deckH = (u) => D * (1 + p.sheer * Math.pow(Math.max(0, (u - 0.5) / 0.5), 2));
  const keel = (u) => (u < 0.14 ? D * 0.4 * p.cut * Math.pow(1 - u / 0.14, 1.6) : 0);
  const Dbow = deckH(1);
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
    if (uf < 0.4) plan = twz + (1 - twz) * Math.sin((Math.PI / 2) * (uf / 0.4));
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
export function buildParts(kind, L, B, D) {
  const small = L < 50;
  const base = small ? { tw: 0.9, rake: 0.7, sheer: 0.12, flare: 0.15, qMid: 4, qFwd: 1.5, qAft: 2.2, cut: 0.2 } : {};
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
    if (lwlF > lwlA) { LwlMax = Math.max(LwlMax, lwlF - lwlA + dx); xa = Math.min(xa, p.x0 + lwlA); xf = Math.max(xf, p.x0 + lwlF); }
    BwlMax += bmax;
    Mx += 0;
    p._mxw = mxw;
  }
  if (V <= 0) return { V: 0, disp: 0 };
  const KB = Mz / V, BM = It / V, LCB = Mx / V;
  return { V, disp: V * 1.025, KB, BM, LCB, Awp, S: S * 1.02, Lwl: LwlMax, Bwl: BwlMax, T };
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
  if (z < T + 0.35) return paint.boot;
  return paint.hull;
}
export function hullMesh(parts, T, paint, mats) {
  const g = new THREE.Group();
  const cHull = new THREE.Color(paint.hull), cBoot = new THREE.Color('#1d2024'), cAnti = new THREE.Color('#6e2a22');
  const pc = { hull: cHull, boot: cBoot, anti: cAnti };
  for (const p of parts) {
    const nx = 96, nr = 30;
    const pos = [], col = [], idx = [];
    const ring = (i) => {
      const u = i / nx, x = u * p.L, k = p.keel(u), dh = p.deckH(u);
      const pts = [];
      for (let j = 0; j <= nr; j++) {
        const tt = j / nr, z = k + (dh - k) * tt;
        pts.push([x, p.hb(x, Math.min(dh, z)), z]);
      }
      return pts;
    };
    const rings = []; for (let i = 0; i <= nx; i++) rings.push(ring(i));
    // vertices: starboard ring (j=0..nr), then port ring mirrored
    const stride = (nr + 1) * 2;
    rings.forEach((pts) => {
      for (const side of [1, -1]) for (const [x, y, z] of pts) {
        pos.push(p.x0 + x, p.z0 + z, p.y0 + side * y);
        const c = colorAt(p.z0 + z, T, pc); col.push(c.r, c.g, c.b);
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
    tp.forEach(([x, y, z]) => { for (const side of [1, -1]) { tpos.push(p.x0, p.z0 + z, p.y0 + side * y); const c = colorAt(p.z0 + z, T, pc); tcol.push(c.r, c.g, c.b); } });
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
