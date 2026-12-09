/* NavalTool minimal DXF reader: LINE, LWPOLYLINE (with bulges), POLYLINE/VERTEX, CIRCLE, ARC, INSERT (blocks).
   Returns { units, segments: [{a:[x,y], b:[x,y], layer}], circles: [{c:[x,y], r, layer}], layers: {name: count} }.
   Coordinates are returned in drawing units; the caller scales them. */
(function (root) {
  function pairs(text) {
    const lines = text.split(/\r\n|\r|\n/), out = [];
    for (let i = 0; i + 1 < lines.length; i += 2) out.push([lines[i].trim(), lines[i + 1].replace(/\s+$/, '')]);
    return out;
  }
  // bulge arc between p and q, tessellated (excluding p, including q)
  function bulgePts(p, q, bulge) {
    if (!bulge) return [q];
    const th = 4 * Math.atan(bulge), dx = q[0] - p[0], dy = q[1] - p[1], chord = Math.hypot(dx, dy);
    if (chord < 1e-9) return [q];
    const r = chord / (2 * Math.sin(th / 2)), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    const h = r * Math.cos(th / 2), nx = -dy / chord, ny = dx / chord;
    const cx = mx + nx * h, cy = my + ny * h;
    const a0 = Math.atan2(p[1] - cy, p[0] - cx), n = Math.max(2, Math.ceil(Math.abs(th) / (Math.PI / 18)));
    const out = [];
    for (let i = 1; i <= n; i++) { const a = a0 + th * i / n; out.push([cx + Math.abs(r) * Math.cos(a), cy + Math.abs(r) * Math.sin(a)]); }
    out[out.length - 1] = q;
    return out;
  }
  function arcPts(c, r, a0, a1) {
    let s = a0 * Math.PI / 180, e = a1 * Math.PI / 180;
    while (e <= s) e += 2 * Math.PI;
    const n = Math.max(2, Math.ceil((e - s) / (Math.PI / 18))), out = [];
    for (let i = 0; i <= n; i++) { const a = s + (e - s) * i / n; out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
    return out;
  }
  function parse(text) {
    const P = pairs(text);
    let units = 0, i = 0;
    const blocks = {}, top = [];
    // read one entity starting at P[i] (code 0 = type); returns raw entity
    function readEntity() {
      const type = P[i][1]; i++;
      const e = { type, layer: '0', v: [], g: {} };
      let cur = null;
      while (i < P.length && P[i][0] !== '0') {
        const [c, val] = P[i];
        if (c === '8') e.layer = val;
        else if (type === 'LWPOLYLINE' && c === '10') { cur = { x: +val, y: 0, b: 0 }; e.v.push(cur); }
        else if (type === 'LWPOLYLINE' && c === '20' && cur) cur.y = +val;
        else if (type === 'LWPOLYLINE' && c === '42' && cur) cur.b = +val;
        else if (!(c in e.g)) e.g[c] = val;
        i++;
      }
      if (type === 'POLYLINE') {
        while (i < P.length) {
          if (P[i][0] === '0' && P[i][1] === 'VERTEX') { const vx = readEntity(); e.v.push({ x: +vx.g['10'] || 0, y: +vx.g['20'] || 0, b: +vx.g['42'] || 0 }); }
          else if (P[i][0] === '0' && P[i][1] === 'SEQEND') { readEntity(); break; }
          else break;
        }
      }
      return e;
    }
    let section = null, curBlock = null;
    while (i < P.length) {
      const [c, val] = P[i];
      if (c === '0' && val === 'SECTION') { section = P[i + 1] && P[i + 1][1]; i += 2; continue; }
      if (c === '0' && val === 'ENDSEC') { section = null; i++; continue; }
      if (c === '0' && val === 'EOF') break;
      if (section === 'HEADER') { if (c === '9' && val === '$INSUNITS' && P[i + 1]) units = +P[i + 1][1]; i++; continue; }
      if (section === 'BLOCKS') {
        if (c === '0' && val === 'BLOCK') { const b = readEntity(); curBlock = { name: b.g['2'], base: [+b.g['10'] || 0, +b.g['20'] || 0], ents: [] }; blocks[curBlock.name] = curBlock; continue; }
        if (c === '0' && val === 'ENDBLK') { readEntity(); curBlock = null; continue; }
        if (c === '0' && curBlock) { curBlock.ents.push(readEntity()); continue; }
        i++; continue;
      }
      if (section === 'ENTITIES' && c === '0') { top.push(readEntity()); continue; }
      i++;
    }
    const segments = [], circles = [], layers = {};
    const add = (layer) => { layers[layer] = (layers[layer] || 0) + 1; };
    function emit(ents, tf, depth, parentLayer) {
      for (const e of ents) {
        const layer = e.layer === '0' && parentLayer ? parentLayer : e.layer;
        const g = e.g, pt = (x, y) => tf([+x || 0, +y || 0]);
        if (e.type === 'LINE') { segments.push({ a: pt(g['10'], g['20']), b: pt(g['11'], g['21']), layer }); add(layer); }
        else if (e.type === 'LWPOLYLINE' || e.type === 'POLYLINE') {
          const closed = (+g['70'] || 0) & 1, v = e.v; if (v.length < 2) continue;
          const n = closed ? v.length : v.length - 1;
          for (let k = 0; k < n; k++) {
            const p = [v[k].x, v[k].y], q = [v[(k + 1) % v.length].x, v[(k + 1) % v.length].y];
            let prev = p;
            for (const r of bulgePts(p, q, v[k].b)) { segments.push({ a: tf(prev), b: tf(r), layer }); prev = r; }
          }
          add(layer);
        } else if (e.type === 'CIRCLE') {
          const c0 = pt(g['10'], g['20']), edge = pt((+g['10'] || 0) + (+g['40'] || 0), g['20']);
          circles.push({ c: c0, r: Math.hypot(edge[0] - c0[0], edge[1] - c0[1]), layer }); add(layer);
        } else if (e.type === 'ARC') {
          const pts = arcPts([+g['10'] || 0, +g['20'] || 0], +g['40'] || 0, +g['50'] || 0, +g['51'] || 360);
          for (let k = 0; k < pts.length - 1; k++) segments.push({ a: tf(pts[k]), b: tf(pts[k + 1]), layer });
          add(layer);
        } else if (e.type === 'INSERT' && depth < 6) {
          const b = blocks[g['2']]; if (!b) continue;
          const ix = +g['10'] || 0, iy = +g['20'] || 0, sx = +g['41'] || 1, sy = +g['42'] || sx, rot = (+g['50'] || 0) * Math.PI / 180;
          const cr = Math.cos(rot), sr = Math.sin(rot);
          const local = (p) => { const x = (p[0] - b.base[0]) * sx, y = (p[1] - b.base[1]) * sy; return tf([ix + x * cr - y * sr, iy + x * sr + y * cr]); };
          emit(b.ents, local, depth + 1, layer);
        }
      }
    }
    emit(top, (p) => p, 0, null);
    return { units, segments, circles, layers };
  }
  root.DXFLite = { parse };
})(window);
