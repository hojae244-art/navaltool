// STL and 3MF writers (no server: files are made in the browser).
import { zipSync, strToU8 } from 'three/examples/jsm/libs/fflate.module.js';

/** Manifold → {v: Float32Array xyz, t: Uint32Array}, with split vertices joined again. */
export function meshOf(m) {
  const g = m.getMesh(), n = g.numProp, nv = g.vertProperties.length / n, map = new Uint32Array(nv).map((_, i) => i);
  if (g.mergeFromVert) for (let i = 0; i < g.mergeFromVert.length; i++) map[g.mergeFromVert[i]] = g.mergeToVert[i];
  const v = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) v[i * 3 + k] = g.vertProperties[i * n + k];
  return { v, t: Uint32Array.from(g.triVerts, (i) => map[i]) };
}
export function stl({ v, t }) {
  const n = t.length / 3, buf = new ArrayBuffer(84 + 50 * n), d = new DataView(buf);
  new Uint8Array(buf).set(strToU8('navaltool.com ship keycap, units mm'));
  d.setUint32(80, n, true);
  for (let i = 0, o = 84; i < n; i++, o += 50) {
    const p = [0, 1, 2].map((k) => { const j = t[i * 3 + k] * 3; return [v[j], v[j + 1], v[j + 2]]; });
    const a = p[1].map((x, k) => x - p[0][k]), b = p[2].map((x, k) => x - p[0][k]);
    let c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...c) || 1;
    [...c.map((x) => x / l), ...p.flat()].forEach((x, k) => d.setFloat32(o + 4 * k, x, true));
  }
  return new Uint8Array(buf);
}
/** pieces: [{name, parts: [{name, color '#rrggbb', mesh}]}] → one object per printed piece, each made of coloured parts. */
export function threeMF(pieces, title) {
  const f = (x) => String(+x.toFixed(4)), up = (p) => p.color.toUpperCase(), colors = [...new Set(pieces.flatMap((o) => o.parts.map(up)))], items = [];
  let id = 1, res = '';
  for (const o of pieces) {
    const ids = o.parts.map((p) => {
      const { v, t } = p.mesh, vs = [], ts = []; id++;
      for (let k = 0; k < v.length; k += 3) vs.push(`<vertex x="${f(v[k])}" y="${f(v[k + 1])}" z="${f(v[k + 2])}"/>`);
      for (let k = 0; k < t.length; k += 3) ts.push(`<triangle v1="${t[k]}" v2="${t[k + 1]}" v3="${t[k + 2]}"/>`);
      res += `<object id="${id}" type="model" name="${o.name} ${p.name}" pid="1" pindex="${colors.indexOf(up(p))}"><mesh><vertices>${vs.join('')}</vertices><triangles>${ts.join('')}</triangles></mesh></object>`;
      return id;
    });
    res += `<object id="${++id}" type="model" name="${o.name}"><components>${ids.map((k) => `<component objectid="${k}"/>`).join('')}</components></object>`; items.push(id);
  }
  const model = `<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02"><metadata name="Title">${title}</metadata><metadata name="Designer">navaltool.com</metadata><resources><m:colorgroup id="1">${colors.map((c) => `<m:color color="${c}FF"/>`).join('')}</m:colorgroup>${res}</resources><build>${items.map((k) => `<item objectid="${k}"/>`).join('')}</build></model>`;
  return zipSync({
    '[Content_Types].xml': strToU8('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),
    '_rels/.rels': strToU8('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
    '3D/3dmodel.model': strToU8(model),
  }, { level: 6 });
}
/** Closed-surface test on the triangles that go into the file: every edge used once in each direction, one piece. */
export function inspect({ v, t }) {
  const nv = v.length / 3, e = new Set(), up = new Int32Array(nv).map((_, i) => i); let bad = 0, vol = 0;
  const root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < t.length; i += 3) {
    const q = [t[i], t[i + 1], t[i + 2]];
    for (let k = 0; k < 3; k++) { const a = q[k], b = q[(k + 1) % 3], key = a * nv + b; if (a === b || e.has(key)) bad++; e.add(key); up[root(a)] = root(b); }
    const [a, b, c] = q.map((j) => [v[j * 3], v[j * 3 + 1], v[j * 3 + 2]]);
    vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
  }
  for (const key of e) { const a = Math.floor(key / nv), b = key % nv; if (!e.has(b * nv + a)) bad++; }
  const pieces = new Set(); for (const i of t) pieces.add(root(i));
  let min = [9e9, 9e9, 9e9], max = [-9e9, -9e9, -9e9];
  for (let i = 0; i < v.length; i++) { min[i % 3] = Math.min(min[i % 3], v[i]); max[i % 3] = Math.max(max[i % 3], v[i]); }
  return { bad, pieces: pieces.size, vol, size: max.map((x, k) => x - min[k]), tris: t.length / 3 };
}
