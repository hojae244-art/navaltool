// Large-angle stability: righting-arm (GZ) curve from the hull parts and the IMO intact stability criteria.
// Each hull part is cut into stations; every station section is a polygon (starboard side up, port side down,
// closed by the deck). For each heel angle the inclined waterline is moved until the immersed volume equals
// the upright volume, and GZ comes from the centre of the immersed volume. Superstructure is ignored (conservative).

// Section polygon of one part at local x, in ship coordinates (y to starboard, z up from the main baseline).
function section(p, x, nz) {
  const u = x / p.L, k = p.keel(u), dh = p.deckH(u), stb = [];
  for (let j = 0; j <= nz; j++) {
    const z = k + ((dh - k) * j) / nz;
    stb.push([p.hb(x, Math.min(dh - 1e-6, z)), z]);
  }
  const poly = [];
  stb.forEach(([y, z]) => poly.push([p.y0 + y, p.z0 + z]));
  for (let j = stb.length - 1; j >= 0; j--) poly.push([p.y0 - stb[j][0], p.z0 + stb[j][1]]);
  return poly;
}

// Area and centroid of the part of a polygon where ny*y + nz*z <= c (Sutherland–Hodgman against one half-plane).
function clipArea(poly, ny, nz, c) {
  const out = [], n = poly.length, s = (q) => ny * q[0] + nz * q[1] - c;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n], sa = s(a), sb = s(b);
    if (sa <= 0) out.push(a);
    if ((sa <= 0) !== (sb <= 0)) { const t = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  let A = 0, Cy = 0, Cz = 0;
  for (let i = 0, m = out.length; i < m; i++) {
    const a = out[i], b = out[(i + 1) % m], cr = a[0] * b[1] - b[0] * a[1];
    A += cr; Cy += (a[0] + b[0]) * cr; Cz += (a[1] + b[1]) * cr;
  }
  A /= 2;
  if (Math.abs(A) < 1e-9) return { A: 0, y: 0, z: 0 };
  return { A: Math.abs(A), y: Cy / (6 * A), z: Cz / (6 * A) };
}

export function stations(parts, nx = 30, nz = 20) {
  const st = [];
  for (const p of parts) {
    const dx = p.L / nx;
    for (let i = 0; i < nx; i++) st.push({ dx, poly: section(p, (i + 0.5) * dx, nz) });
  }
  return st;
}

function volumeAt(st, ny, nz, c) {
  let V = 0, My = 0, Mz = 0;
  for (const q of st) { const a = clipArea(q.poly, ny, nz, c); V += a.A * q.dx; My += a.A * a.y * q.dx; Mz += a.A * a.z * q.dx; }
  return { V, y: V ? My / V : 0, z: V ? Mz / V : 0 };
}

// GZ (m) every `step` degrees up to maxDeg, at draught T and centre of gravity KG (free surface already included).
export function gzCurve(parts, T, KG, step = 2.5, maxDeg = 80) {
  const st = stations(parts);
  const vol = volumeAt(st, 0, 1, T).V;
  let zTop = 0, yMax = 0;
  st.forEach((q) => q.poly.forEach(([y, z]) => { zTop = Math.max(zTop, z); yMax = Math.max(yMax, Math.abs(y)); }));
  const out = [];
  for (let deg = 0; deg <= maxDeg + 1e-9; deg += step) {
    const ph = (deg * Math.PI) / 180, ny = -Math.sin(ph), nz = Math.cos(ph);
    let lo = -yMax - 1, hi = zTop + yMax + 1, v = null;
    for (let i = 0; i < 28; i++) { const m = (lo + hi) / 2; v = volumeAt(st, ny, nz, m); if (v.V < vol) lo = m; else hi = m; }
    v = volumeAt(st, ny, nz, (lo + hi) / 2);
    out.push({ deg, gz: v.y * Math.cos(ph) + (v.z - KG) * Math.sin(ph) });
  }
  return out;
}

// IMO 2008 IS Code, Part A 2.2 general criteria. Multihulls use the 10° maximum-GZ angle of the HSC Code, Annex 7.
export function imoCheck(gz, GM, multihull) {
  const rad = Math.PI / 180;
  const area = (a, b) => {
    let s = 0;
    for (let i = 0; i < gz.length - 1; i++) {
      const p = gz[i], q = gz[i + 1]; if (q.deg <= a || p.deg >= b) continue;
      const d0 = Math.max(a, p.deg), d1 = Math.min(b, q.deg), g = (d) => p.gz + ((q.gz - p.gz) * (d - p.deg)) / (q.deg - p.deg);
      s += 0.5 * (g(d0) + g(d1)) * (d1 - d0) * rad;
    }
    return s;
  };
  let mx = gz[0];
  gz.forEach((p) => { if (p.gz > mx.gz) mx = p; });
  const gz30 = Math.max(...gz.filter((p) => p.deg >= 30).map((p) => p.gz));
  let vanish = null;
  for (let i = 1; i < gz.length; i++) if (gz[i].gz < 0 && gz[i - 1].gz >= 0 && gz[i].deg > 5) { vanish = gz[i - 1].deg + ((gz[i].deg - gz[i - 1].deg) * gz[i - 1].gz) / (gz[i - 1].gz - gz[i].gz); break; }
  const items = [
    { id: 'a30', val: area(0, 30), min: 0.055, unit: 'm·rad', d: 2 },
    { id: 'a40', val: area(0, 40), min: 0.09, unit: 'm·rad', d: 3 },
    { id: 'a3040', val: area(30, 40), min: 0.03, unit: 'm·rad', d: 3 },
    { id: 'gz30', val: gz30, min: 0.2, unit: 'm', d: 2 },
    { id: 'amax', val: mx.deg, min: multihull ? 10 : 25, unit: '°', d: 0 },
    { id: 'gm', val: GM, min: 0.15, unit: 'm', d: 2 }
  ];
  items.forEach((q) => { q.ok = q.val >= q.min; });
  return { items, pass: items.every((q) => q.ok), maxGz: mx.gz, maxDeg: mx.deg, vanish };
}
