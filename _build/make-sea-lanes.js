/* Generates assets/js/sea-lanes.js: for every link of the ECA/sea-distance route network whose
   great circle crosses land, a list of intermediate sea points so the drawn track and the
   measured distance follow the sea. Land: Natural Earth 50m (public domain), rasterised at 0.1 deg.
   Run after changing waypoints in assets/js/eca-route-data.js:  node _build/make-sea-lanes.js */
const path = require('path'), fs = require('fs'), vm = require('vm');
const NM = path.join(__dirname, 'warship/node_modules');
const topojson = require(path.join(NM, 'topojson-client'));
const ROOT = path.join(__dirname, '..');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/eca-route-data.js'), 'utf8') + ';this.X={NODES,ALL_EDGES,dist,gcPoint,PORTS};', ctx);
const { NODES, ALL_EDGES, dist, gcPoint, PORTS } = ctx.X;

// ---- raster ----
const RES = 0.1, LAT0 = -80, LAT1 = 85, NX = Math.round(360 / RES), NY = Math.round((LAT1 - LAT0) / RES);
const land = new Uint8Array(NX * NY);
const topo = JSON.parse(fs.readFileSync(path.join(NM, 'world-atlas/land-50m.json')));
const fc = topojson.feature(topo, topo.objects.land);
const rings = [];
fc.features.forEach((f) => (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]).forEach((p) => p.forEach((r) => rings.push(r))));
for (let j = 0; j < NY; j++) {
  const lat = LAT0 + (j + 0.5) * RES, xs = [];
  for (const r of rings) for (let i = 0, k = r.length - 1; i < r.length; k = i++) {
    const [x1, y1] = r[i], [x2, y2] = r[k];
    if ((y1 > lat) !== (y2 > lat)) xs.push(x1 + (lat - y1) / (y2 - y1) * (x2 - x1));
  }
  xs.sort((a, b) => a - b);
  for (let q = 0; q + 1 < xs.length; q += 2) {
    const c0 = Math.ceil((xs[q] + 180) / RES - 0.5), c1 = Math.floor((xs[q + 1] + 180) / RES - 0.5);
    for (let c = Math.max(0, c0); c <= Math.min(NX - 1, c1); c++) land[j * NX + c] = 1;
  }
}
const cellOf = (lon, lat) => { const c = ((Math.floor((lon + 180) / RES) % NX) + NX) % NX, r = Math.floor((lat - LAT0) / RES); return r < 0 || r >= NY ? -1 : r * NX + c; };
const lonOf = (i) => -180 + ((i % NX) + 0.5) * RES, latOf = (i) => LAT0 + (Math.floor(i / NX) + 0.5) * RES;
// carve canals and narrow straits that vanish at this resolution
const CHANNELS = [
  [[32.31, 31.32], [32.32, 30.85], [32.33, 30.58], [32.42, 30.35], [32.56, 30.0], [32.57, 29.88]], // Suez Canal
  [[-79.92, 9.40], [-79.90, 9.27], [-79.75, 9.15], [-79.65, 9.05], [-79.57, 8.93], [-79.53, 8.85]], // Panama Canal
  [[29.15, 41.25], [29.05, 41.12], [28.99, 41.0], [28.98, 40.95]], // Bosporus
  [[26.15, 40.03], [26.38, 40.15], [26.6, 40.35], [26.75, 40.45], [26.95, 40.55]], // Dardanelles
  [[12.65, 56.1], [12.7, 55.9], [12.8, 55.6]], // Oresund
];
CHANNELS.forEach((ch) => { for (let i = 0; i + 1 < ch.length; i++) { const [a, b] = [ch[i], ch[i + 1]], n = 40;
  for (let s = 0; s <= n; s++) { const lo = a[0] + (b[0] - a[0]) * s / n, la = a[1] + (b[1] - a[1]) * s / n, c = cellOf(lo, la); land[c] = 0; land[c + 1] = 0; } } });
// keep only water connected to the open ocean (lakes and closed seas count as land)
{ const seen = new Uint8Array(NX * NY), st = [cellOf(-30, 0)]; seen[st[0]] = 1;
  while (st.length) { const u = st.pop(), r = Math.floor(u / NX), c = u % NX;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const rr = r + dr; if (rr < 0 || rr >= NY) continue; const v = rr * NX + (c + dc + NX) % NX; if (!land[v] && !seen[v]) { seen[v] = 1; st.push(v); } } }
  for (let i = 0; i < NX * NY; i++) if (!seen[i]) land[i] = 1; }
// distance to land in cells (chebyshev, capped)
const CAP = 3, dl = new Uint8Array(NX * NY).fill(CAP);
for (let i = 0; i < NX * NY; i++) if (land[i]) dl[i] = 0;
for (let it = 0; it < CAP; it++) {
  const nd = dl.slice();
  for (let i = 0; i < NX * NY; i++) { if (dl[i] <= it) continue; const r = Math.floor(i / NX), c = i % NX; let m = CAP;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const rr = r + dr; if (rr < 0 || rr >= NY) continue; const v = dl[rr * NX + (c + dc + NX) % NX]; if (v < m) m = v; }
    if (m + 1 < nd[i]) nd[i] = m + 1; }
  dl.set(nd);
}
const isSea = (lon, lat) => { const c = cellOf(lon, lat); return c >= 0 && !land[c]; };
// river ports: where the ship actually leaves the open sea
const SNAP = { HAM: [8.35, 53.98], BRV: [8.3, 53.75], MTR: [-68.5, 48.9], ANR: [3.6, 51.45], LIS: [-9.45, 38.65], YGN: [96.3, 16.3] };
function snapSea(p, key) {
  if (key && SNAP[key]) p = SNAP[key];
  let best = cellOf(p[0], p[1]); if (!land[best] && dl[best] >= 1) return best;
  const r0 = Math.floor(best / NX), c0 = best % NX; let bd = 1e9;
  for (let rad = 1; rad < 60 && bd === 1e9; rad++) for (let dr = -rad; dr <= rad; dr++) for (let dc = -rad; dc <= rad; dc++) {
    if (Math.max(Math.abs(dr), Math.abs(dc)) !== rad) continue; const i = (r0 + dr) * NX + (c0 + dc + NX) % NX;
    if (!land[i] && dr * dr + dc * dc < bd) { bd = dr * dr + dc * dc; best = i; } }
  return best;
}
// ---- A* on the grid ----
const g = new Float64Array(NX * NY), from = new Int32Array(NX * NY), stamp = new Int32Array(NX * NY); let epoch = 0;
function heap() { const a = []; return { a, push(i, f) { a.push([f, i]); let k = a.length - 1; while (k) { const p = (k - 1) >> 1; if (a[p][0] <= a[k][0]) break; [a[p], a[k]] = [a[k], a[p]]; k = p; } },
  pop() { const t = a[0], l = a.pop(); if (a.length) { a[0] = l; let k = 0; for (;;) { const L = 2 * k + 1, R = L + 1; let m = k; if (L < a.length && a[L][0] < a[m][0]) m = L; if (R < a.length && a[R][0] < a[m][0]) m = R; if (m === k) break; [a[m], a[k]] = [a[k], a[m]]; k = m; } } return t; } }; }
const nmBetween = (i, j) => dist([lonOf(i), latOf(i)], [lonOf(j), latOf(j)]);
function astar(s, t) {
  epoch++; const H = heap(), tp = [lonOf(t), latOf(t)];
  stamp[s] = epoch; g[s] = 0; from[s] = -1; H.push(s, 0);
  while (H.a.length) {
    const [, u] = H.pop(); if (u === t) break;
    const r = Math.floor(u / NX), c = u % NX, lat = latOf(u), cl = Math.cos(lat * Math.PI / 180);
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue; const rr = r + dr; if (rr < 0 || rr >= NY) continue; const v = rr * NX + (c + dc + NX) % NX;
      if (land[v]) continue;
      const step = 60 * RES * Math.hypot(dc * cl, dr) * (dl[v] >= 3 ? 1 : dl[v] === 2 ? 1.25 : 1.6);
      const ng = g[u] + step;
      if (stamp[v] !== epoch || ng < g[v]) { stamp[v] = epoch; g[v] = ng; from[v] = u; H.push(v, ng + dist([lonOf(v), latOf(v)], tp)); }
    }
  }
  if (stamp[t] !== epoch) return null;
  const out = []; for (let k = t; k !== -1; k = from[k]) out.unshift(k); return out;
}
// line of sight along a great circle, no closer to land than the path it replaces
function clearGC(a, b, minClear) {
  const d = dist(a, b), n = Math.max(2, Math.ceil(d / 2));
  for (let s = 1; s < n; s++) { const p = gcPoint(a, b, s / n), c = cellOf(p[0], p[1]); if (c < 0 || land[c] || dl[c] < minClear) return false; }
  return true;
}
function pull(cells) {
  const pts = cells.map((i) => [lonOf(i), latOf(i)]), out = [0]; let i = 0;
  while (i < cells.length - 1) {
    let best = i + 1, mc = Math.min(2, dl[cells[i + 1]], dl[cells[i]]);
    let runMin = mc;
    for (let j = i + 2; j < cells.length; j++) { runMin = Math.min(runMin, dl[cells[j]]); const need = Math.min(2, runMin); if (clearGC(pts[i], pts[j], need)) best = j; }
    out.push(best); i = best;
  }
  return out.map((k) => pts[k]);
}
function crosses(a, b, aPort, bPort) {
  const d = dist(a, b), n = Math.max(2, Math.ceil(d / 2));
  for (let s = 1; s < n; s++) { const t = s / n; if ((aPort && t * d < 6) || (bPort && (1 - t) * d < 6)) continue; const p = gcPoint(a, b, t); if (!isSea(p[0], p[1])) return true; }
  return false;
}
const REPORTED = new Set();
const VIA = {}, seen = new Set(); let nFix = 0, nFail = 0;
const coastal = (k) => !!PORTS[k] || !isSea(NODES[k][0], NODES[k][1]);
for (const [a, b] of ALL_EDGES) {
  const key = a < b ? a + '|' + b : b + '|' + a; if (seen.has(key)) continue; seen.add(key);
  const [ka, kb] = key.split('|'), A = NODES[ka], B = NODES[kb]; if (!A || !B) continue;
  if (!crosses(A, B, coastal(ka), coastal(kb))) continue;
  const sa = snapSea(A, ka), sb = snapSea(B, kb);
  [[ka, A, sa], [kb, B, sb]].forEach(([k, P, c]) => { const d = dist(P, [lonOf(c), latOf(c)]); if (d > 12 && !SNAP[k] && !REPORTED.has(k)) { REPORTED.add(k); console.log('far snap', k, Math.round(d), 'nm ->', lonOf(c).toFixed(2), latOf(c).toFixed(2)); } });
  const cells = astar(sa, sb);
  if (!cells) { console.log('no sea path', key); nFail++; continue; }
  let pts = pull(cells);
  // drop the snapped end points if the node itself can see the next point
  if (pts.length > 1 && dist(pts[0], A) < 30 && !SNAP[ka]) pts = pts.slice(1); if (pts.length > 1 && dist(pts[pts.length - 1], B) < 30 && !SNAP[kb]) pts = pts.slice(0, -1);
  VIA[key] = pts.map((p) => [+p[0].toFixed(2), +p[1].toFixed(2)]); nFix++;
}
const body = Object.entries(VIA).map(([k, v]) => `"${k}":${JSON.stringify(v)}`).join(',\n');
fs.writeFileSync(path.join(ROOT, 'assets/js/sea-lanes.js'), `/* Intermediate sea points for route-network links whose great circle would cross land.
   Key "A|B" (alphabetical); points run from A to B. Land: Natural Earth 50m (public domain).
   Generated by _build/make-sea-lanes.js - do not edit by hand. */
window.SEA_LANES = {
${body}
};
`);
console.log('links rerouted', nFix, 'failed', nFail, 'bytes', fs.statSync(path.join(ROOT, 'assets/js/sea-lanes.js')).size);
