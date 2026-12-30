// Checks what a user would download: every ship, every mast with every letter, the 3 fits, the test pieces, and the press movement.
//  closed  - in the STL triangles every edge is shared by exactly two faces, one connected piece
//  thin    - 0.1 mm voxels, opened with a 0.8 mm ball (two lines of a 0.4 mm nozzle). What the ball cannot reach is thinner
//            than 0.8 mm. A plain 90 degree edge always leaves a sliver 0.17 mm deep (a corner 0.29 mm), which prints fine,
//            so a spot counts only when it sticks out more than REACH mm: a thin wall, a thin pin or an edge under 60 degrees.
//  hang    - faces flatter than 35 degrees above empty air, with their size: these are the spots that could need support
// Usage: node check.mjs [shard/of]
import Module from 'manifold-3d';
import * as S from './src/ship.js';
import { meshOf, stl, inspect } from './src/files.js';

const [shard, of] = (process.argv[2] || '0/1').split('/').map(Number);
const { LETTERS } = await import('./src/glyphs.js');
const w = await Module(); w.setup(); S.setup(w);
const H = 0.1, LIMIT = 0.03, REACH = 0.42;

/** Re-read the STL bytes the way a slicer does: weld equal coordinates. */
function readStl(b) {
  const d = new DataView(b.buffer, b.byteOffset), n = d.getUint32(80, true), id = new Map(), v = [], t = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const o = 84 + i * 50 + 12 + k * 12, p = [0, 4, 8].map((q) => d.getFloat32(o + q, true)), key = p.join(); if (!id.has(key)) { id.set(key, v.length / 3); v.push(...p); } t.push(id.get(key)); }
  return { v, t };
}
/** Fill voxels by scanning along z with ray parity. */
function voxels({ v, t }) {
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9];
  for (let i = 0; i < v.length; i++) { lo[i % 3] = Math.min(lo[i % 3], v[i]); hi[i % 3] = Math.max(hi[i % 3], v[i]); }
  const pad = 7, o = lo.map((x) => x - pad * H + 0.0137), n = hi.map((x, k) => Math.ceil((x - lo[k]) / H) + 2 * pad), [nx, ny, nz] = n, hits = new Map();
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [t[i], t[i + 1], t[i + 2]].map((j) => [v[j * 3], v[j * 3 + 1], v[j * 3 + 2]]);
    const den = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(den) < 1e-12) continue;
    const r = (k) => [Math.max(0, Math.ceil((Math.min(a[k], b[k], c[k]) - o[k]) / H)), Math.min(n[k] - 1, Math.floor((Math.max(a[k], b[k], c[k]) - o[k]) / H))], X = r(0), Y = r(1);
    for (let x = X[0]; x <= X[1]; x++) for (let y = Y[0]; y <= Y[1]; y++) {
      const px = o[0] + x * H, py = o[1] + y * H, u = ((px - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (py - a[1])) / den, q = ((b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1])) / den;
      if (u < 0 || q < 0 || u + q > 1) continue; const key = x * ny + y; let l = hits.get(key); if (!l) hits.set(key, l = []); l.push(a[2] + u * (b[2] - a[2]) + q * (c[2] - a[2]));
    }
  }
  const g = new Uint8Array(nx * ny * nz); let odd = 0;
  for (const [key, l] of hits) { l.sort((p, q) => p - q); const u = l.filter((z, i) => !i || z - l[i - 1] > 1e-6); if (u.length % 2) { odd++; continue; } for (let i = 0; i < u.length; i += 2) for (let z = Math.ceil((u[i] - o[2]) / H); z <= Math.floor((u[i + 1] - o[2]) / H); z++) g[key * nz + z] = 1; }
  return { g, n, o, odd };
}
/** Squared distance (voxels) to the nearest cell where on(cell) is true. */
function edt(g, [nx, ny, nz], val) {
  const INF = 1e9, d = new Float32Array(g.length), m = Math.max(nx, ny, nz), f = new Float64Array(m), z = new Float64Array(m + 1), p = new Int32Array(m);
  for (let i = 0; i < d.length; i++) d[i] = g[i] === val ? 0 : INF;
  const line = (s, st, n) => {
    let any = false; for (let i = 0; i < n; i++) { f[i] = d[s + i * st]; if (f[i] < INF) any = true; } if (!any) return;
    let k = -1;
    for (let q = 0; q < n; q++) { if (f[q] >= INF) continue; let x = -Infinity; while (k >= 0) { x = ((f[q] + q * q) - (f[p[k]] + p[k] * p[k])) / (2 * q - 2 * p[k]); if (x <= z[k]) k--; else break; } if (k < 0) x = -Infinity; k++; p[k] = q; z[k] = x; z[k + 1] = Infinity; }
    for (let q = 0, j = 0; q < n; q++) { while (z[j + 1] < q) j++; d[s + q * st] = (q - p[j]) ** 2 + f[p[j]]; }
  };
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) line((x * ny + y) * nz, 1, nz);
  for (let x = 0; x < nx; x++) for (let q = 0; q < nz; q++) line(x * ny * nz + q, nz, ny);
  for (let y = 0; y < ny; y++) for (let q = 0; q < nz; q++) line(y * nz + q, ny * nz, nx);
  return d;
}
function thin(mesh, dia) {
  const { g, n, o, odd } = voxels(mesh), r = dia / 2 / H, inD = edt(g, n, 0), core = new Uint8Array(g.length);
  for (let i = 0; i < g.length; i++) core[i] = inD[i] >= r * r ? 1 : 0; // ball centres that fit (cell to first empty cell)
  const out = edt(core, n, 1), left = new Uint8Array(g.length), [, ny, nz] = n, rr = (r + 0.6) ** 2;
  for (let i = 0; i < g.length; i++) left[i] = g[i] && out[i] > rr ? 1 : 0;
  const spots = [], st = [ny * nz, -ny * nz, nz, -nz, 1, -1];
  for (let i = 0; i < left.length; i++) if (left[i]) { const q = [i], c = [0, 0, 0]; let k = 0, deep = 0; left[i] = 0; while (q.length) { const j = q.pop(); k++; deep = Math.max(deep, out[j]); c[0] += Math.floor(j / ny / nz); c[1] += Math.floor(j / nz) % ny; c[2] += j % nz; for (const s of st) if (left[j + s]) { left[j + s] = 0; q.push(j + s); } } const vol = k * H ** 3; if (vol > 0.02) spots.push({ vol: +vol.toFixed(3), reach: +((Math.sqrt(deep) - r) * H).toFixed(2), at: c.map((s, a) => +(s / k * H + o[a]).toFixed(1)) }); }
  return { spots: spots.sort((a, b) => b.vol - a.vol), odd };
}
/** Downward faces flatter than 35 degrees that are not on the bed, grouped by neighbourhood; reports the widest. */
function hang({ v, t }) {
  const cells = new Map();
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [t[i], t[i + 1], t[i + 2]].map((j) => [v[j * 3], v[j * 3 + 1], v[j * 3 + 2]]), p = b.map((x, k) => x - a[k]), q = c.map((x, k) => x - a[k]);
    const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n), m = a.map((x, k) => (x + b[k] + c[k]) / 3);
    if (l < 1e-9 || n[2] / l > -Math.cos(35 * Math.PI / 180) || m[2] < 0.5) continue;
    const key = m.map((x) => Math.round(x / 3)).join(), e = cells.get(key) || { mm2: 0, at: m.map((x) => +x.toFixed(1)) }; e.mm2 += l / 2; cells.set(key, e);
  }
  return [...cells.values()].filter((e) => e.mm2 > 1.5).sort((a, b) => b.mm2 - a.mm2).map((e) => ({ mm2: +e.mm2.toFixed(1), at: e.at }));
}

// The ship depends only on bow x stern (16) and the mast only on sail x letter (4 x 51), so checking every one of
// each covers all 64 part combinations with every letter. Fits 1 and 3 are checked on one model each.
const jobs = [{ test: 1 }];
for (const bow of S.BOWS) for (const stern of S.STERNS) jobs.push({ k: 'body', sail: 'skull', bow, stern, letter: '' });
for (const f of [1, 3]) jobs.push({ k: 'body', sail: 'skull', bow: 'octopus', stern: 'flag', letter: '', f }, { k: 'mast', sail: 'skull', bow: 'octopus', stern: 'flag', letter: '', f });
for (const letter of ['', ...LETTERS]) for (const sail of S.SAILS) jobs.push({ k: 'mast', sail, bow: 'octopus', stern: 'flag', letter });
let fail = 0, n = 0; const seen = new Map(), size = { body: [0, 0, 0], mast: [0, 0, 0] };
function one(name, whole, parts, stemHere) {
  const mesh = readStl(stl(meshOf(whole))), q = inspect(mesh), errs = []; n++;
  if (q.bad || q.pieces !== 1 || q.vol <= 0) errs.push(`open edges ${q.bad}, pieces ${q.pieces}`);
  let sum = 0; for (const p of parts) { const k = inspect(meshOf(p.m)); sum += k.vol; if (k.bad) errs.push(`part ${p.slot}: open edges ${k.bad}`); }
  if (parts.length && Math.abs(sum - q.vol) > 0.5) errs.push(`colour parts ${sum.toFixed(1)} mm3 but whole ${q.vol.toFixed(1)} mm3`);
  const th = thin(mesh, 0.8); if (th.odd > 60) errs.push(`leaky columns ${th.odd}`);
  // the wall round the tips of the cross is fixed by the switch standard, so it is held to 0.5 mm instead
  const spots = th.spots.filter((s) => s.vol > LIMIT && s.reach > REACH && !(stemHere && s.at[2] < 4.6)); if (spots.length) errs.push('thin ' + JSON.stringify(spots.slice(0, 4)));
  if (stemHere) { const t5 = thin(mesh, 0.5).spots.filter((s) => s.vol > LIMIT && s.reach > REACH); if (t5.length) errs.push('under 0.5 mm ' + JSON.stringify(t5.slice(0, 3))); }
  for (const h of hang(mesh)) { const k = h.at.map((x) => Math.round(x / 3)).join(); if (!seen.has(k) || seen.get(k).mm2 < h.mm2) seen.set(k, { ...h, name }); }
  if (errs.length) { fail++; console.log('FAIL', name, errs.join(' | ')); }
  return q;
}
jobs.forEach((d, i) => {
  if (i % of !== shard) return;
  if (d.test) return void S.testPieces().forEach((m, j) => one('test piece ' + (j + 1), m, [], !j));
  const f = d.f || 2, r = S.build(d, { post: f, socket: f }), name = d.k + ' ' + (d.k === 'body' ? d.bow + '/' + d.stern : d.sail + '/' + (d.letter || '-')) + (d.f ? ' fit ' + f : '');
  const q = one(name, r[d.k].whole, r[d.k].parts, d.k === 'mast'); size[d.k] = size[d.k].map((x, k) => Math.max(x, q.size[k]));
  S.free(r);
});
if (shard === 0) { // press the mast fully down on every ship: it must touch neither the ship nor the switch
  const sw = S.switchSolid(); let m = 0;
  const fit = { post: 2, socket: 2 }, masts = S.SAILS.map((sail) => [sail, S.buildMast({ sail, letter: '' }, fit).whole]);
  for (const bow of S.BOWS) for (const stern of S.STERNS) {
    const ship = S.buildBody({ bow, stern }, fit);
    for (const [sail, mast] of masts) for (const z of [S.CAP_REST, S.CAP_REST - S.TRAVEL / 2, S.CAP_REST - S.TRAVEL]) {
      const t = mast.translate([0, 0, z]), id = `${sail}/${bow}/${stern} mast at ${z.toFixed(1)}`; m++;
      for (const [what, o] of [['ship', ship.whole], ['switch', sw]]) { const x = t.intersect(o).volume(); if (x > 1e-3) { fail++; console.log(`FAIL ${id} hits the ${what}: ${x.toFixed(2)} mm3`); } }
      const gap = t.minGap(ship.whole, 1); if (gap < 0.35) { fail++; console.log(`FAIL ${id} gap to ship only ${gap.toFixed(2)} mm`); }
    }
    S.freeHalf(ship); S.sweep();
  }
  console.log(`press test: ${m} positions`);
}
console.log(`shard ${shard}/${of}: ${n} models, ${fail} failed, largest body ${size.body.map((x) => x.toFixed(1))} mast ${size.mast.map((x) => x.toFixed(1))}`);
if (process.env.HANG) for (const h of [...seen.values()].sort((a, b) => b.mm2 - a.mm2).slice(0, 12)) console.log('hang', h.mm2, h.at.join(), h.name);
process.exit(fail ? 1 : 0);
