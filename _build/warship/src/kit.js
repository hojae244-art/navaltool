// Low-poly kit of masts, weapons, sensors, boats and aircraft for the 3D view.
// Generic shapes for each class of system (not copies of any product). Sizes are typical public orders of magnitude.
// Three.js axes: X = forward, Y = up, Z = starboard. Every builder returns a Group with its base at y = 0.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp = THREE.MathUtils.clamp;

// ---------- geometry helpers ----------
export function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}
export const cyl = (r1, r2, h, n = 16) => new THREE.CylinderGeometry(r1, r2, h, n);
const box = (l, h, w) => new THREE.BoxGeometry(l, h, w);
// geometry moved/rotated in place (for merging)
function place(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry);
  g.translate(x, y, z); return g;
}
function merged(list, mat) { return mesh(mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g))), mat); }

// Closed loft through rings of equal point count (flat shaded). Rings are arrays of Vector3.
export function sweep(rings, caps = true) {
  const p = [], n = rings[0].length, e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), f = new THREE.Vector3();
  const ctrOf = (R) => R.reduce((s, v) => s.add(v), new THREE.Vector3()).multiplyScalar(1 / n);
  const C = rings.map(ctrOf);
  // each face is wound so that its normal points along `out`
  const tri = (a, b, c, out) => {
    f.crossVectors(e1.subVectors(b, a), e2.subVectors(c, a));
    if (f.dot(out) < 0) { const t = b; b = c; c = t; }
    p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };
  for (let r = 0; r < rings.length - 1; r++) {
    const A = rings[r], B = rings[r + 1], mc = C[r].clone().add(C[r + 1]).multiplyScalar(0.5);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, out = A[i].clone().add(A[j]).add(B[i]).add(B[j]).multiplyScalar(0.25).sub(mc);
      tri(A[i], B[i], B[j], out); tri(A[i], B[j], A[j], out);
    }
  }
  if (caps && rings.length > 1) {
    const cap = (R, c, away) => { const out = c.clone().sub(away); for (let i = 0; i < n; i++) tri(c, R[i], R[(i + 1) % n], out); };
    const k = rings.length - 1;
    cap(rings[0], C[0], C[1]); cap(rings[k], C[k], C[k - 1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}
// horizontal chamfered rectangle (octagon) at height y: x0..x1 fore-aft, half width hz, chamfer c
export function octH(y, x0, x1, hz, c = 0) {
  const V = (x, z) => new THREE.Vector3(x, y, z);
  c = Math.min(c, (x1 - x0) * 0.49, hz * 0.98);
  return [V(x1, -hz + c), V(x1, hz - c), V(x1 - c, hz), V(x0 + c, hz), V(x0, hz - c), V(x0, -hz + c), V(x0 + c, -hz), V(x1 - c, -hz)];
}
// vertical octagon at station x: centre height cy, half width hw, half height hh, chamfer c
function octV(x, cy, hw, hh, c = 0) {
  const V = (y, z) => new THREE.Vector3(x, cy + y, z);
  c = Math.min(c, hw * 0.98, hh * 0.98);
  return [V(hh, -hw + c), V(hh, hw - c), V(hh - c, hw), V(-hh + c, hw), V(-hh, hw - c), V(-hh, -hw + c), V(-hh + c, -hw), V(hh - c, -hw)];
}
// stacked horizontal sections [{y,x0,x1,hz,c}]
export function tower(secs) { return sweep(secs.map((s) => octH(s.y, s.x0, s.x1, s.hz, s.c || 0))); }

// put an object on a surface point with its local +Z along the outward normal
function onFace(o, p, n, lift = 0.03) { o.position.copy(p).addScaledVector(n, lift); o.lookAt(p.clone().add(n)); return o; }
// centre and outward normal of a tower face between two sections; side: 'f','a','s','p'
function faceOf(s0, s1, side, t = 0.5) {
  const lerp = (a, b) => a + (b - a) * t;
  const y = lerp(s0.y, s1.y), x0 = lerp(s0.x0, s1.x0), x1 = lerp(s0.x1, s1.x1), hz = lerp(s0.hz, s1.hz);
  let p, d;
  if (side === 'f') { p = new THREE.Vector3(x1, y, 0); d = new THREE.Vector3(s1.y - s0.y, -(s1.x1 - s0.x1), 0); }
  else if (side === 'a') { p = new THREE.Vector3(x0, y, 0); d = new THREE.Vector3(-(s1.y - s0.y), s1.x0 - s0.x0, 0); }
  else { const k = side === 's' ? 1 : -1; p = new THREE.Vector3((x0 + x1) / 2, y, k * hz); d = new THREE.Vector3(0, -k * (s1.hz - s0.hz), k * (s1.y - s0.y)); }
  return { p, n: d.normalize(), x0, x1, hz };
}
// octagonal array plate (normal +Z)
function octPlate(r, t) { const g = cyl(r, r, t, 8); g.rotateY(Math.PI / 8); g.rotateX(Math.PI / 2); return g; }

// ---------- sensors ----------
// rotating planar search radar (array tilted back, back frame, IFF bar on top); s = array width (m)
export function searchRadar(M, anim, s) {
  const g = new THREE.Group(), h = s * 0.42;
  g.add(mesh(cyl(s * 0.07, s * 0.1, s * 0.16, 12), M.sup, 0, s * 0.08, 0));
  const ant = new THREE.Group(); ant.position.y = s * 0.16;
  ant.add(mesh(cyl(s * 0.1, s * 0.1, s * 0.08, 12), M.metal, 0, s * 0.04, 0));
  const face = new THREE.Group(); face.position.y = s * 0.08 + h * 0.5; face.rotation.z = -0.26;
  face.add(mesh(box(s * 0.07, h, s), M.white, s * 0.05, 0, 0));
  face.add(mesh(box(s * 0.1, h * 0.7, s * 0.86), M.metal, -s * 0.04, -h * 0.05, 0));
  face.add(mesh(box(s * 0.05, h * 0.16, s * 1.04), M.dark, s * 0.05, h * 0.62, 0));
  ant.add(face); g.add(ant); anim.push({ o: ant, s: 1.6 });
  return g;
}
// navigation radar: slotted bar on a small gearbox; w = antenna length
export function navRadar(M, anim, w = 2.2) {
  const g = new THREE.Group();
  g.add(mesh(box(w * 0.16, w * 0.12, w * 0.16), M.sup, 0, w * 0.06, 0));
  const ant = new THREE.Group(); ant.position.y = w * 0.12;
  ant.add(mesh(cyl(w * 0.03, w * 0.03, w * 0.05, 8), M.metal, 0, w * 0.025, 0));
  ant.add(mesh(box(w * 0.07, w * 0.09, w), M.white, w * 0.02, w * 0.09, 0));
  g.add(ant); anim.push({ o: ant, s: 2.6 });
  return g;
}
function dome(M, r) { const g = new THREE.Group(); g.add(mesh(cyl(r * 0.35, r * 0.45, r * 0.6, 10), M.sup, 0, r * 0.3, 0)); g.add(mesh(new THREE.SphereGeometry(r, 14, 10), M.white, 0, r * 1.45, 0)); return g; }
function whip(M, h, x, y, z) { return mesh(cyl(0.025, 0.05, h, 5), M.metal, x, y + h / 2, z); }
// fire-control / tracking director: radome on a pedestal
function director(M, r) {
  const g = new THREE.Group();
  g.add(mesh(cyl(r * 0.45, r * 0.6, r * 0.8, 12), M.sup, 0, r * 0.4, 0));
  g.add(mesh(box(r * 0.9, r * 0.5, r * 1.2), M.sup, 0, r * 1.05, 0));
  const d = mesh(new THREE.SphereGeometry(r, 16, 12), M.white, r * 0.15, r * 1.9, 0); d.scale.set(0.8, 1, 1); g.add(d);
  return g;
}
export function eoir(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.18, 0.26, 0.55, 10), M.sup, 0, 0.27, 0));
  g.add(mesh(box(0.35, 0.12, 0.85), M.sup, 0, 0.6, 0));
  for (const z of [-0.38, 0.38]) g.add(mesh(box(0.3, 0.5, 0.08), M.sup, 0, 0.85, z));
  g.add(mesh(new THREE.SphereGeometry(0.33, 16, 12), M.white, 0, 0.95, 0));
  const w1 = mesh(new THREE.CircleGeometry(0.13, 12), M.glass, 0.33, 1.0, -0.1); w1.rotation.y = Math.PI / 2; g.add(w1);
  const w2 = mesh(new THREE.CircleGeometry(0.08, 10), M.glass, 0.33, 0.97, 0.13); w2.rotation.y = Math.PI / 2; g.add(w2);
  return g;
}

// ---------- masts (o.x0..x1 = footprint, o.hz = half width, o.mh = height above its base, o.L = ship length) ----------
// enclosed integrated mast: broad, gently tapered faceted tower with four large flat array faces,
// a smaller upper section with secondary arrays, an ESM drum and a short topmast
export function integratedMast(M, anim, o) {
  const g = new THREE.Group(), { mh, L } = o, xc = (o.x0 + o.x1) / 2, hl = (o.x1 - o.x0) / 2, hz = o.hz;
  const S = (y, k, c) => ({ y, x0: xc - hl * k, x1: xc + hl * k, hz: hz * k, c: Math.min(hl, hz) * k * c });
  const s0 = S(0, 1, 0.16), s1 = S(mh * 0.66, 0.8, 0.16), s2 = S(mh * 0.66, 0.68, 0.16), s3 = S(mh * 0.86, 0.58, 0.16);
  g.add(mesh(tower([s0, s1]), M.sup), mesh(tower([s2, s3]), M.sup));
  g.add(mesh(tower([{ ...s1, y: s1.y - 0.05 }, { ...s1, y: s1.y + 0.12, hz: s1.hz + 0.05, x0: s1.x0 - 0.05, x1: s1.x1 + 0.05 }]), M.sup));
  // main arrays: large flat panels in a raised frame, sized to the face
  for (const side of ['f', 'a', 's', 'p']) {
    const f = faceOf(s0, s1, side, 0.62), half = side === 'f' || side === 'a' ? f.hz : (f.x1 - f.x0) / 2;
    const fs = Math.min(half * 2 * 0.8, mh * 0.44, clamp(L * 0.03, 1.8, 4.6)), pl = new THREE.Group();
    pl.add(mesh(box(fs * 1.1, fs * 1.1, 0.14), M.sup, 0, 0, 0.04), mesh(box(fs, fs, 0.1), M.panel, 0, 0, 0.13));
    g.add(onFace(pl, f.p, f.n, 0.02));
    const u = faceOf(s2, s3, side, 0.5), uh = side === 'f' || side === 'a' ? u.hz : (u.x1 - u.x0) / 2, q = Math.min(uh * 2 * 0.6, (s3.y - s2.y) * 0.7);
    const sp = new THREE.Group(); sp.add(mesh(box(q * 1.12, q * 0.8, 0.1), M.sup, 0, 0, 0.03), mesh(box(q, q * 0.68, 0.08), M.panel, 0, 0, 0.09)); g.add(onFace(sp, u.p, u.n, 0.02));
  }
  // nav radar on a bracket off the forward face
  const pf = faceOf(s0, s1, 'f', 0.2), pw = Math.min(hz * 0.9, 2.2);
  g.add(mesh(box(1.4, 0.16, pw * 2), M.sup, pf.p.x + 0.6, pf.p.y, 0));
  const nr = navRadar(M, anim, clamp(L * 0.018, 1.6, 2.8)); nr.position.set(pf.p.x + 0.75, pf.p.y + 0.08, 0); g.add(nr);
  // flat roof, ESM drum, comms radome and topmast
  const rr = Math.min(hl, hz) * 0.42, y4 = s3.y;
  g.add(mesh(tower([{ ...s3, y: y4 - 0.02 }, { ...s3, y: y4 + 0.2, x0: s3.x0 + 0.2, x1: s3.x1 - 0.2, hz: s3.hz - 0.2 }]), M.sup));
  g.add(mesh(cyl(rr, rr, mh * 0.07, 16), M.panel, xc, y4 + 0.2 + mh * 0.035, 0));
  const y5 = y4 + 0.2 + mh * 0.07;
  g.add(mesh(cyl(rr * 0.85, rr, 0.18, 16), M.sup, xc, y5 + 0.09, 0));
  g.add(mesh(cyl(rr * 0.7, rr * 0.7, mh * 0.05, 16), M.white, xc, y5 + 0.18 + mh * 0.025, 0));
  const y6 = y5 + 0.18 + mh * 0.05, tp = clamp(mh * 0.18, 1.4, 3.8);
  g.add(mesh(cyl(0.07, rr * 0.18, tp, 8), M.metal, xc, y6 + tp / 2, 0));
  const yy = y6 + tp * 0.4;
  g.add(mesh(box(0.14, 0.12, rr * 3), M.metal, xc, yy, 0));
  g.add(whip(M, tp * 0.5, xc, yy, rr * 1.4), whip(M, tp * 0.5, xc, yy, -rr * 1.4));
  const nr2 = navRadar(M, anim, clamp(L * 0.013, 1.1, 2)); nr2.position.set(xc, y6 + tp * 0.68, 0); g.add(nr2);
  g.add(mesh(new THREE.SphereGeometry(0.2, 10, 8), M.white, xc, y6 + tp + 0.1, 0));
  g.userData.top = y6 + tp + 0.3;
  return g;
}
// gas-turbine funnel: large faceted casing raked aft, louvred intakes on the sides, exhaust openings on top
export function funnel(M, fl, fw, fh) {
  const g = new THREE.Group(), c = fw * 0.28;
  const s0 = { y: 0, x0: -fl / 2, x1: fl / 2, hz: fw, c }, s1 = { y: fh, x0: -fl / 2 - fl * 0.1, x1: fl / 2 - fl * 0.32, hz: fw * 0.8, c: c * 0.8 };
  g.add(mesh(tower([s0, s1]), M.sup));
  g.add(mesh(tower([{ ...s1, y: fh - 0.02 }, { ...s1, y: fh + 0.18, x0: s1.x0 - 0.08, x1: s1.x1 + 0.08, hz: s1.hz + 0.08 }]), M.sup));
  const xt = (s1.x0 + s1.x1) / 2, lt = s1.x1 - s1.x0;
  for (const k of [-0.22, 0.2]) g.add(mesh(box(lt * 0.3, 0.12, s1.hz * 1.2), M.black, xt + k * lt, fh + 0.15, 0));
  const lv = [];
  for (const s of [1, -1]) {
    const y0 = fh * 0.35, y1 = fh * 0.8, n = 6, lean = (fw - s1.hz) / fh;
    for (let i = 0; i < n; i++) {
      const y = y0 + ((y1 - y0) * (i + 0.5)) / n, hzAt = fw - lean * y, xa = -fl * 0.32 - fl * 0.1 * (y / fh), len = fl * 0.42;
      const p = new THREE.BoxGeometry(len, (y1 - y0) / n * 0.55, 0.05); p.rotateX(-s * Math.atan(lean)); p.translate(xa + len / 2, y, s * (hzAt + 0.02)); lv.push(p);
    }
  }
  g.add(mesh(mergeGeometries(lv), M.black));
  return g;
}
// conventional enclosed tower with a top platform carrying a rotating search radar, a director and a nav radar
export function towerMast(M, anim, o) {
  const g = new THREE.Group(), { mh, L } = o, xc = (o.x0 + o.x1) / 2, hl = (o.x1 - o.x0) / 2, hz = o.hz;
  const S = (y, k, c = 0.25) => ({ y, x0: xc - hl * k, x1: xc + hl * k, hz: hz * k, c: Math.min(hl, hz) * k * c });
  const s0 = S(0, 1), s1 = S(mh * 0.55, 0.62), s2 = S(mh * 0.55, 0.5), s3 = S(mh * 0.92, 0.34);
  g.add(mesh(tower([s0, s1]), M.sup), mesh(tower([s2, s3]), M.sup));
  // ledge platform at mid height: nav radar forward, director aft
  const pl = S(mh * 0.55, 0.78, 0.3);
  g.add(mesh(tower([{ ...pl, y: mh * 0.55 - 0.18 }, pl]), M.sup));
  const nr = navRadar(M, anim, clamp(L * 0.02, 1.4, 2.6)); nr.position.set(pl.x1 - 0.6, pl.y, 0); g.add(nr);
  const dr = director(M, clamp(L * 0.008, 0.45, 0.9)); dr.position.set(pl.x0 + 0.9, pl.y, 0); g.add(dr);
  // top platform and the main radar
  const top = S(mh * 0.92, 0.48, 0.3);
  g.add(mesh(tower([{ ...top, y: top.y }, { ...top, y: top.y + 0.2 }]), M.sup));
  const s = clamp(L * 0.032, 1.6, 4.4);
  const sr = searchRadar(M, anim, s); sr.position.set(xc, top.y + 0.2, 0); g.add(sr);
  // yard with whips just below the top platform
  g.add(mesh(box(0.14, 0.12, hz * 2.6), M.metal, xc + hl * 0.2, mh * 0.8, 0));
  g.add(whip(M, mh * 0.3, xc + hl * 0.2, mh * 0.8, hz * 1.2), whip(M, mh * 0.3, xc + hl * 0.2, mh * 0.8, -hz * 1.2));
  g.userData.top = top.y + 0.2 + s * 0.65;
  return g;
}
// light mast for small craft: tapered post with a yard, search or nav radar on top, dome and whips
export function poleMast(M, anim, o) {
  const g = new THREE.Group(), { mh, L, radar } = o, xc = o.x;
  const r0 = clamp(L * 0.008, 0.12, 0.45);
  g.add(mesh(tower([{ y: 0, x0: xc - r0 * 1.6, x1: xc + r0 * 1.6, hz: r0 * 1.4, c: r0 * 0.6 }, { y: mh, x0: xc - r0 * 0.7, x1: xc + r0 * 0.7, hz: r0 * 0.6, c: r0 * 0.25 }]), M.sup));
  const yy = mh * 0.72, yw = clamp(L * 0.045, 0.8, 3.2);
  g.add(mesh(box(r0 * 0.8, r0 * 0.6, yw * 2), M.sup, xc, yy, 0));
  g.add(whip(M, mh * 0.45, xc, yy, yw * 0.95), whip(M, mh * 0.45, xc, yy, -yw * 0.95));
  const dm = dome(M, clamp(L * 0.009, 0.18, 0.5)); dm.position.set(xc - r0 * 2.2, yy, yw * 0.55); g.add(dm);
  g.add(mesh(box(r0 * 4.4, r0 * 0.4, r0 * 2), M.sup, xc - r0 * 1.4, yy, yw * 0.55));
  let top = mh;
  if (radar) { const s = clamp(L * 0.045, 1.1, 2.6); const sr = searchRadar(M, anim, s); sr.position.set(xc, mh, 0); g.add(sr); top += s * 0.65; const nr = navRadar(M, anim, clamp(L * 0.035, 0.8, 1.8)); nr.position.set(xc + r0 * 1.2, yy + 0.05, 0); g.add(nr); g.add(mesh(box(r0 * 4, r0 * 0.4, r0 * 2.4), M.sup, xc + r0 * 1.6, yy - 0.02, 0)); }
  else { const w = clamp(L * 0.08, 0.9, 2.4); const nr = navRadar(M, anim, w); nr.position.set(xc, mh, 0); g.add(nr); top += w * 0.2; }
  g.userData.top = top;
  return g;
}

// ---------- weapons ----------
// faceted gun house with a long barrel; size follows the calibre
export function gun(M, cal, aft) {
  const g = new THREE.Group();
  const L = 1.5 + cal * 0.037, W = 1.1 + cal * 0.018, H = 0.9 + cal * 0.0118, b0 = cal >= 100 ? 0.35 : 0.25;
  const soft = cal >= 70 && cal < 100; // rounded cupola family
  const c = W * (soft ? 0.3 : 0.14);
  g.add(mesh(cyl(W * 0.56, W * 0.6, b0, 20), M.sup, -L * 0.05, b0 / 2, 0));
  g.add(mesh(tower([
    { y: b0, x0: -L * 0.5, x1: L * 0.5, hz: W / 2, c },
    { y: b0 + H * 0.5, x0: -L * 0.5, x1: L * (soft ? 0.36 : 0.32), hz: W / 2 * 0.94, c: c * 1.1 },
    { y: b0 + H, x0: -L * 0.44, x1: L * (soft ? 0.02 : 0.08), hz: W / 2 * (soft ? 0.62 : 0.78), c: c * (soft ? 1.3 : 1) }
  ]), M.sup));
  // barrel: root sleeve, tube, muzzle (brake on medium guns, jacket on small)
  const bl = cal * (cal >= 70 ? 0.062 : 0.07), br = clamp(cal * 0.00085, 0.03, 0.12), rootX = L * 0.36, rootY = b0 + H * 0.44;
  const pv = new THREE.Group(); pv.position.set(rootX, rootY, 0); pv.rotation.z = 0.06; g.add(pv);
  const tube = (r1, r2, len, x0, mat) => { const t = mesh(cyl(r2, r1, len, 12), mat); t.rotation.z = -Math.PI / 2; t.position.x = x0 + len / 2; return t; };
  pv.add(mesh(box(0.3, H * 0.3, W * 0.22), M.dark, -0.05, 0, 0));
  pv.add(tube(br * 3.2, br * 2.6, bl * 0.13, 0, M.sup));
  pv.add(tube(br * 1.35, br, bl, 0, M.metal));
  if (soft) { pv.add(tube(br * 1.7, br * 1.7, bl * 0.12, bl * 0.42, M.metal)); pv.add(tube(br * 1.5, br * 1.5, bl * 0.06, bl * 0.94, M.metal)); }
  else if (cal < 70) pv.add(tube(br * 1.9, br * 1.9, bl * 0.55, bl * 0.12, M.metal));
  else pv.add(tube(br * 1.6, br * 1.6, bl * 0.07, bl * 0.2, M.metal));
  if (aft) g.rotation.y = Math.PI;
  g.userData.fx = { kind: 'gun', pv, muzzle: bl, cal, base: g.rotation.y, px: rootX };
  return g;
}
export function rws(M, big, aft) {
  const g = new THREE.Group(), k = big ? 1 : 0.6;
  g.add(mesh(cyl(0.35 * k, 0.45 * k, 0.4 * k, 12), M.sup, 0, 0.2 * k, 0));
  g.add(mesh(tower([{ y: 0.4 * k, x0: -0.6 * k, x1: 0.6 * k, hz: 0.45 * k, c: 0.1 * k }, { y: 1 * k, x0: -0.55 * k, x1: 0.3 * k, hz: 0.36 * k, c: 0.1 * k }]), M.sup));
  const b = mesh(cyl(0.045 * k, 0.06 * k, 2 * k, 8), M.metal, 1.35 * k, 0.72 * k, -0.08 * k); b.rotation.z = -Math.PI / 2 + 0.05; g.add(b);
  if (big) { const j = mesh(cyl(0.09, 0.09, 0.6, 8), M.metal, 0.75, 0.72, -0.08); j.rotation.z = -Math.PI / 2; g.add(j); }
  g.add(mesh(box(0.4 * k, 0.32 * k, 0.3 * k), M.sup, 0.05 * k, 1.12 * k, 0.32 * k));
  const w = mesh(new THREE.PlaneGeometry(0.22 * k, 0.18 * k), M.glass, 0.26 * k, 1.12 * k, 0.32 * k); w.rotation.y = Math.PI / 2; g.add(w);
  if (aft) g.rotation.y = Math.PI;
  return g;
}
// gatling close-in weapon: pedestal, yoke, tall radome with a search bulge, barrel cluster and drum
export function ciws(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.62, 0.72, 0.9, 16), M.sup, 0, 0.45, 0));
  g.add(mesh(cyl(0.7, 0.7, 0.15, 16), M.metal, 0, 0.97, 0));
  for (const z of [-0.5, 0.5]) g.add(mesh(box(0.7, 1.1, 0.16), M.white, 0.05, 1.6, z));
  g.add(mesh(cyl(0.38, 0.38, 0.95, 12).rotateX(Math.PI / 2), M.white, -0.15, 1.65, 0));
  g.add(mesh(cyl(0.55, 0.55, 1.25, 16), M.white, -0.2, 2.75, 0));
  g.add(mesh(new THREE.SphereGeometry(0.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.white, -0.2, 3.37, 0));
  g.add(mesh(box(0.5, 0.45, 0.62), M.white, 0.3, 2.55, 0));
  const pv = new THREE.Group(); pv.position.set(0.25, 1.75, 0); pv.rotation.z = 0.12; g.add(pv);
  const bar = mesh(cyl(0.15, 0.15, 1.9, 10), M.metal, 1.05, 0, 0); bar.rotation.z = -Math.PI / 2; pv.add(bar);
  const clampR = mesh(cyl(0.19, 0.19, 0.12, 10), M.metal, 1.9, 0, 0); clampR.rotation.z = -Math.PI / 2; pv.add(clampR);
  const drum = mesh(cyl(0.28, 0.28, 0.9, 12), M.white, -0.55, -0.25, 0); drum.rotation.z = -Math.PI / 2; pv.add(drum);
  return g;
}
// short-range missile launcher: pedestal, trunnion arms, cell box, guidance pods
export function sam(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.72, 0.85, 0.9, 16), M.sup, 0, 0.45, 0));
  for (const z of [-0.78, 0.78]) g.add(mesh(box(0.8, 1.2, 0.18), M.sup, 0, 1.45, z));
  const bx = new THREE.Group();
  bx.add(mesh(box(2.2, 1.15, 1.3), M.sup));
  const face = mesh(new THREE.PlaneGeometry(1.2, 1.05), M.cells, 1.101, 0, 0); face.rotation.y = Math.PI / 2; bx.add(face);
  bx.add(mesh(box(0.7, 0.35, 0.35), M.dark, 0.6, 0.72, 0.35), mesh(box(0.7, 0.35, 0.35), M.dark, 0.6, 0.72, -0.35));
  bx.position.set(0, 1.75, 0); bx.rotation.z = 0.3; g.add(bx);
  return g;
}
// vertical launcher: raised plate, 8-cell modules (2 rows of 4 with the exhaust uptake between), hatches merged
export function vls(M, cells, room = 5) {
  const g = new THREE.Group(), c = 0.72, up = 0.42, gap = 0.3;
  const nMod = Math.max(1, Math.round(cells / 8)), fit = Math.max(1, Math.floor((room + gap) / (2 * c + up + gap))), across = Math.min(nMod >= 4 ? 4 : nMod >= 2 ? 2 : 1, fit), along = Math.ceil(nMod / across);
  const ml = 4 * c + 0.3, mw = 2 * c + up;
  const Lt = along * ml + (along - 1) * gap + 0.6, Wt = across * mw + (across - 1) * gap + 0.6;
  g.add(mesh(tower([{ y: -0.05, x0: -Lt / 2, x1: Lt / 2, hz: Wt / 2, c: 0.3 }, { y: 0.16, x0: -Lt / 2 + 0.12, x1: Lt / 2 - 0.12, hz: Wt / 2 - 0.12, c: 0.25 }]), M.deckDark));
  const hat = [], upt = [], cellsAt = [];
  for (let a = 0; a < along; a++) for (let b = 0; b < across; b++) {
    if (a * across + b >= nMod) continue;
    const cx = -Lt / 2 + 0.3 + ml / 2 + a * (ml + gap), cz = -Wt / 2 + 0.3 + mw / 2 + b * (mw + gap);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { hat.push(place(box(c * 0.88, 0.07, c * 0.88), cx - 1.5 * c + i * c, 0.19, cz + s * (up / 2 + c / 2))); cellsAt.push([cx - 1.5 * c + i * c, cz + s * (up / 2 + c / 2)]); }
    upt.push(place(box(4 * c - 0.1, 0.09, up * 0.6), cx, 0.2, cz));
  }
  const h = merged(hat, M.hatch); h.castShadow = false; g.add(h);
  const u = merged(upt, M.dark); u.castShadow = false; g.add(u);
  g.userData.fx = { kind: 'vls', cells: cellsAt, top: 0.24 };
  return g;
}
// anti-ship missiles: two box launchers back to back, raised ~35°, one firing to each side
export function ssm(M, n) {
  const g = new THREE.Group(), per = Math.max(1, n / 2), cols = Math.min(2, per), rows = Math.ceil(per / cols);
  const cs = 0.74, cl = 4.6, racks = [];
  for (const side of [1, -1]) {
    const la = new THREE.Group();
    const rack = new THREE.Group(), can = [], caps = [];
    for (let i = 0; i < per; i++) {
      const cx = (i % cols - (cols - 1) / 2) * (cs + 0.06), cy = Math.floor(i / cols) * (cs + 0.06) + cs / 2;
      can.push(place(box(cs, cs, cl), cx, cy, 0));
      caps.push(place(box(cs * 0.86, cs * 0.86, 0.05), cx, cy, cl / 2 + 0.02));
    }
    rack.add(merged(can, M.canister), merged(caps, M.dark));
    rack.add(mesh(box(cols * (cs + 0.06) + 0.2, 0.12, cl * 0.9), M.metal, 0, -0.06, 0));
    rack.rotation.x = -0.6; rack.position.set(0, 0.7 + rows * 0.2, 0);
    la.add(rack);
    racks.push({ rack, x: (cols - 1) / 2 * (cs + 0.06), y: cs / 2, z: cl / 2 });
    // A-frame supports
    la.add(mesh(box(cols * (cs + 0.06) + 0.25, 0.7, 0.2), M.sup, 0, 0.35, -cl * 0.32), mesh(box(cols * (cs + 0.06) + 0.25, 1.8 + rows * 0.5, 0.2), M.sup, 0, (1.8 + rows * 0.5) / 2, cl * 0.05));
    la.add(mesh(box(cols * (cs + 0.06) + 0.4, 0.15, cl * 0.75), M.sup, 0, 0.07, -cl * 0.1));
    la.position.x = side * ((cols * (cs + 0.06)) / 2 + 0.25);
    if (side < 0) la.rotation.y = Math.PI;
    g.add(la);
  }
  g.userData.fx = { kind: 'ssm', racks };
  return g;
}
// triple torpedo tubes on a training stand
export function tubes(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.32, 0.45, 0.55, 12), M.sup, 0, 0.27, 0));
  const t = [], caps = [];
  [[-0.31, 0.78], [0.31, 0.78], [0, 1.3]].forEach(([z, y]) => { t.push(place(cyl(0.27, 0.27, 3.3, 12), 0.2, y, z, 0, 0, Math.PI / 2)); caps.push(place(cyl(0.3, 0.3, 0.12, 12), 1.86, y, z, 0, 0, Math.PI / 2)); });
  g.add(merged(t, M.canister), merged(caps, M.sup));
  for (const x of [-0.7, 0.9]) g.add(mesh(box(0.14, 1.15, 1.25), M.sup, x, 1.0, 0));
  return g;
}
export function decoy(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.3, 0.38, 0.45, 10), M.sup, 0, 0.22, 0));
  const blk = new THREE.Group(); blk.position.set(0, 0.75, 0); blk.rotation.z = 0.7;
  blk.add(mesh(box(0.9, 0.55, 0.9), M.sup));
  const t = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) t.push(place(cyl(0.1, 0.1, 0.06, 8), 0.46, -0.17 + i * 0.17, -0.27 + j * 0.27, 0, 0, Math.PI / 2));
  blk.add(merged(t, M.dark)); g.add(blk);
  return g;
}
export function container(M) {
  const g = new THREE.Group();
  g.add(mesh(box(6.06, 2.59, 2.44), M.container, 0, 1.3, 0));
  const r = []; for (let i = -5; i <= 5; i++) { r.push(place(box(0.06, 2.3, 0.04), i * 0.52, 1.3, 1.23)); r.push(place(box(0.06, 2.3, 0.04), i * 0.52, 1.3, -1.23)); }
  g.add(merged(r, M.containerDark));
  return g;
}

// ---------- boats and aircraft ----------
// rigid inflatable boat: V hull, tubes swept along the sides, console; Lb = length (m)
export function rhib(M, Lb = 7) {
  const g = new THREE.Group(), b = Lb * 0.18, h = Lb * 0.12, n = 9, rings = [], tube = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, wv = u < 0.6 ? 1 : Math.cos(((u - 0.6) / 0.4) * Math.PI / 2) * 0.92 + 0.08, x = (u - 0.5) * Lb;
    const kz = -h * (u < 0.7 ? 1 : 1 - ((u - 0.7) / 0.3) * 0.75), half = b * wv;
    rings.push([new THREE.Vector3(x, kz, 0), new THREE.Vector3(x, kz * 0.45, half * 0.85), new THREE.Vector3(x, 0, half), new THREE.Vector3(x, 0.05, 0), new THREE.Vector3(x, 0, -half), new THREE.Vector3(x, kz * 0.45, -half * 0.85)]);
    tube.push({ x, z: half, r: Lb * 0.042 * (u > 0.85 ? 0.85 : 1) });
  }
  g.add(mesh(sweep(rings), M.boat));
  for (const s of [1, -1]) {
    const tr = tube.map((t) => { const R = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; R.push(new THREE.Vector3(t.x, 0.08 + Math.sin(a) * t.r, s * t.z + Math.cos(a) * t.r)); } return R; });
    g.add(mesh(sweep(tr), M.black));
  }
  g.add(mesh(box(Lb * 0.14, Lb * 0.12, b * 0.8), M.boat, 0, 0.1 + Lb * 0.06, 0));
  const ws = mesh(box(0.04, Lb * 0.06, b * 0.7), M.glass, Lb * 0.07, 0.15 + Lb * 0.12, 0); ws.rotation.z = 0.4; g.add(ws);
  g.add(mesh(box(Lb * 0.1, 0.3, b * 0.5), M.dark, -Lb * 0.48, 0.15, 0));
  return g;
}
// medium naval helicopter on deck, rotors spread
export function helicopter(M) {
  const g = new THREE.Group(), R = [];
  const stn = [[5.2, 1.35, 0.15, 0.2], [4.6, 1.45, 0.55, 0.55], [3.6, 1.6, 0.9, 0.85], [2.2, 1.7, 1.0, 0.95], [-1.2, 1.7, 1.0, 0.95], [-2.4, 1.85, 0.6, 0.6], [-3.4, 2.05, 0.38, 0.38], [-8.4, 2.35, 0.22, 0.25]];
  stn.forEach(([x, cy, hw, hh]) => R.push(octV(x, cy, hw, hh, Math.min(hw, hh) * 0.45)));
  g.add(mesh(sweep(R), M.heli));
  g.add(mesh(tower([{ y: 2.6, x0: -1.6, x1: 1.6, hz: 0.75, c: 0.3 }, { y: 3.35, x0: -1.3, x1: 0.9, hz: 0.55, c: 0.25 }]), M.heli));
  const cp = mesh(box(1.1, 0.42, 1.5), M.glass, 4.2, 1.92, 0); cp.rotation.z = -0.6; g.add(cp);
  g.add(mesh(tower([{ y: 2.3, x0: -9.1, x1: -7.9, hz: 0.1 }, { y: 4.1, x0: -9.7, x1: -9.0, hz: 0.08 }]), M.heli));
  g.add(mesh(box(0.7, 0.08, 2.8), M.heli, -7.6, 2.4, 0));
  const tail = new THREE.Group(); tail.position.set(-9.3, 3.4, -0.2); g.add(tail);
  const tr = []; for (let i = 0; i < 2; i++) tr.push(place(box(2.7, 0.18, 0.04), 0, 0, 0, 0, 0, i * Math.PI / 2 + 0.5)); tail.add(merged(tr, M.black));
  g.add(mesh(cyl(0.15, 0.15, 0.5, 8), M.metal, 0, 3.55, 0));
  const rotor = new THREE.Group(); rotor.position.set(0, 3.82, 0); g.add(rotor);
  const bl = []; for (let i = 0; i < 4; i++) bl.push(place(box(7.6, 0.05, 0.5).translate(3.8, 0, 0), 0, 0, 0, 0, i * Math.PI / 2 + 0.45, 0));
  rotor.add(merged(bl, M.black));
  rotor.add(mesh(cyl(0.3, 0.3, 0.2, 10), M.metal, 0, 0, 0));
  g.userData.fx = { kind: 'heli', rotor, tail, alt: 17 };
  for (const z of [-1.25, 1.25]) { g.add(mesh(box(1.2, 0.35, 0.6), M.heli, -0.6, 0.9, z * 0.85)); g.add(mesh(cyl(0.32, 0.32, 0.22, 12).rotateX(Math.PI / 2), M.black, -0.6, 0.32, z)); }
  g.add(mesh(cyl(0.18, 0.18, 0.14, 10).rotateX(Math.PI / 2), M.black, -6.2, 0.18, 0));
  g.add(mesh(box(0.12, 1.6, 0.1), M.heli, -6.2, 1.1, 0));
  return g;
}
// small rotary-wing drone
export function drone(M) {
  const g = new THREE.Group(), R = [];
  [[1.6, 0.85, 0.05, 0.08], [1.2, 0.9, 0.3, 0.35], [-0.6, 0.95, 0.35, 0.4], [-1.2, 1.0, 0.12, 0.12], [-3.2, 1.05, 0.06, 0.08]].forEach(([x, cy, hw, hh]) => R.push(octV(x, cy, hw, hh, Math.min(hw, hh) * 0.4)));
  g.add(mesh(sweep(R), M.heli));
  g.add(mesh(cyl(0.06, 0.06, 0.45, 8), M.metal, 0, 1.55, 0));
  const rotor = new THREE.Group(); rotor.position.set(0, 1.78, 0); g.add(rotor);
  const bl = []; for (let i = 0; i < 4; i++) bl.push(place(box(2.8, 0.04, 0.14).translate(1.4, 0, 0), 0, 0, 0, 0, i * Math.PI / 2 + 0.3, 0));
  rotor.add(merged(bl, M.black));
  g.userData.fx = { kind: 'heli', rotor, tail: null, alt: 11 };
  g.add(mesh(box(0.06, 0.6, 0.04), M.heli, -3.1, 1.3, 0));
  for (const z of [-0.45, 0.45]) { g.add(mesh(box(1.8, 0.05, 0.05), M.metal, -0.1, 0.05, z)); g.add(mesh(box(0.05, 0.6, 0.05), M.metal, 0.4, 0.35, z * 0.8), mesh(box(0.05, 0.6, 0.05), M.metal, -0.6, 0.35, z * 0.8)); }
  return g;
}
export { dome, whip, director, box, place, merged };
