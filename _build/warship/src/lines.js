// Hull line editor: waterline (top view), profile (side view) and body plan, each with handles to drag.
// The drawings are generated from the same hull function the calculations use, so what you see is what is computed.
import { buildParts, standardLines, PLAN_U } from './hull.js';

const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r3 = (x) => Math.round(x * 1000) / 1000;

export const LIMITS = { plan: [0.05, 1], rake: [0, 2.5], cut: [0, 1], sheer: [0, 0.5], flare: [0, 0.6], qAft: [0.7, 10], qMid: [0.7, 10], qFwd: [0.7, 10] };

export function encodeLines(ln) {
  if (!ln) return '';
  return [...ln.plan, ln.rake, ln.cut, ln.sheer, ln.flare, ln.qAft, ln.qMid, ln.qFwd].map((v) => r3(v)).join('_');
}
export function decodeLines(s) {
  const a = String(s || '').split('_').map(Number);
  if (a.length !== PLAN_U.length + 7 || a.some((v) => !isFinite(v))) return null;
  const n = PLAN_U.length, ln = { plan: a.slice(0, n).map((v) => clamp(v, ...LIMITS.plan)) };
  ['rake', 'cut', 'sheer', 'flare', 'qAft', 'qMid', 'qFwd'].forEach((k, i) => { ln[k] = clamp(a[n + i], ...LIMITS[k]); });
  return ln;
}

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const path = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');

// host: element to fill. getD(): current design. onChange(lines): called while dragging. T: labels.
export function createLinesEditor(host, getD, onChange, T) {
  host.innerHTML = '';
  const W = 360;
  const panels = {};
  const mk = (id, h, title, hint) => {
    const box = document.createElement('div'); box.className = 'wb-ln';
    box.innerHTML = `<div class="wb-ln-h"><b>${title}</b><span>${hint}</span></div>`;
    const svg = el('svg', { viewBox: `0 0 ${W} ${h}`, class: 'wb-ln-svg', role: 'img', 'aria-label': title });
    box.appendChild(svg); host.appendChild(box);
    panels[id] = { svg, h };
  };
  mk('plan', 120, T.lnPlan, T.lnPlanHint);
  mk('prof', 120, T.lnProf, T.lnProfHint);
  mk('body', 150, T.lnBody, T.lnBodyHint);
  const coefBox = document.createElement('div'); coefBox.className = 'wb-ln-coef'; host.appendChild(coefBox);

  let ln = null, drag = null;
  const cur = () => {
    const d = getD();
    return d.lines ? JSON.parse(JSON.stringify(d.lines)) : standardLines(d.hull, d.L);
  };

  function draw() {
    const d = getD(); ln = cur();
    const parts = buildParts(d.hull, d.L, d.B, d.D, ln), p = parts[0];
    const L = p.L, D = p.D, b2 = p.b / 2, Dmax = p.deckH(1);
    const T = d._T || D * 0.5;
    // ---- top view: deck outline (both sides) with handles on the upper side
    {
      const { svg, h } = panels.plan; svg.innerHTML = '';
      const pad = 14, sx = (W - 2 * pad) / L, cy = h / 2, sy = Math.min((h / 2 - 12) / b2, sx * 3.2);
      const zDeck = (x) => Math.min(p.deckH(x / L), D) * 0.999, zWl = Math.min(T, D * 0.99);
      const top = [], wl = [];
      for (let i = 0; i <= 80; i++) { const x = (L * i) / 80; top.push([pad + x * sx, cy - p.hb(x, zDeck(x)) * sy]); wl.push([pad + x * sx, cy - p.hb(x, zWl) * sy]); }
      const bot = top.map(([x, y]) => [x, 2 * cy - y]).reverse();
      el('path', { d: path(top.concat(bot)) + 'Z', class: 'ln-fill' }, svg);
      el('path', { d: path(wl), class: 'ln-wl' }, svg);
      el('path', { d: path(wl.map(([x, y]) => [x, 2 * cy - y])), class: 'ln-wl' }, svg);
      el('line', { x1: pad, x2: W - pad, y1: cy, y2: cy, class: 'ln-cl' }, svg);
      const xe = p.stemX(D);
      PLAN_U.forEach((uf, i) => {
        const x = uf * xe, y = cy - ln.plan[i] * b2 * sy;
        el('line', { x1: pad + x * sx, x2: pad + x * sx, y1: cy, y2: cy - b2 * sy, class: 'ln-st' }, svg);
        const c = el('circle', { cx: pad + x * sx, cy: y, r: 7, class: 'ln-h' }, svg);
        c.dataset.k = 'plan'; c.dataset.i = i;
        c._map = (px, py) => { ln.plan[i] = clamp((cy - py) / (b2 * sy), ...LIMITS.plan); };
      });
      el('text', { x: pad, y: h - 4, class: 'ln-t' }, svg).textContent = T.lnAft;
      el('text', { x: W - pad, y: h - 4, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnFwd;
    }
    // ---- side view: keel, stem, sheer, transom, waterline
    {
      const { svg, h } = panels.prof; svg.innerHTML = '';
      const pad = 14, sx = (W - 2 * pad) / L, sz = Math.min((h - 26) / (Dmax * 1.05), sx * 3.2), z0 = h - 14;
      const P = (x, z) => [pad + x * sx, z0 - z * sz];
      const keel = [], deck = [];
      for (let i = 0; i <= 80; i++) { const u = i / 80; keel.push(P(Math.min(u * L, p.stemX(p.keel(u) + 1e-3)), p.keel(u))); deck.push(P(u * L, p.deckH(u))); }
      const stem = []; for (let i = 0; i <= 20; i++) { const z = (Dmax * i) / 20; stem.push(P(p.stemX(z), z)); }
      const outline = [P(0, p.deckH(0)), P(0, p.keel(0)), ...keel.filter(([x]) => x < P(p.stemX(0), 0)[0]), ...stem, ...deck.slice().reverse()];
      el('path', { d: path(outline) + 'Z', class: 'ln-fill' }, svg);
      el('line', { x1: pad - 6, x2: W - pad + 6, y1: z0 - T * sz, y2: z0 - T * sz, class: 'ln-wl' }, svg);
      const hs = [
        { k: 'rake', x: p.stemX(Dmax), z: Dmax, map: (px) => { ln.rake = clamp((L - (px - pad) / sx) / Dmax, ...LIMITS.rake); } },
        { k: 'sheer', x: L * 0.82, z: p.deckH(0.82), map: (px, py) => { ln.sheer = clamp((((z0 - py) / sz) / D - 1) / 0.4096, ...LIMITS.sheer); } },
        { k: 'cut', x: 0, z: p.keel(0), map: (px, py) => { ln.cut = clamp(((z0 - py) / sz) / (0.4 * D), ...LIMITS.cut); } }
      ];
      hs.forEach((q) => { const [x, y] = P(q.x, q.z); const c = el('circle', { cx: x, cy: y, r: 7, class: 'ln-h' }, svg); c.dataset.k = q.k; c._map = q.map; });
      el('text', { x: pad, y: 12, class: 'ln-t' }, svg).textContent = T.lnStern;
      el('text', { x: W - pad, y: 12, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnBow;
    }
    // ---- body plan: aft stations on the left, forward stations on the right
    {
      const { svg, h } = panels.body; svg.innerHTML = '';
      const cx = W / 2, zb = h - 12, s = Math.min((W / 2 - 16) / (b2 * 1.15), (h - 22) / (Dmax * 1.02));
      const P = (y, z) => [cx + y * s, zb - z * s];
      el('line', { x1: cx, x2: cx, y1: 6, y2: h - 4, class: 'ln-cl' }, svg);
      el('line', { x1: 8, x2: W - 8, y1: zb - T * s, y2: zb - T * s, class: 'ln-wl' }, svg);
      const sec = (u, side) => {
        const x = u * L, k = p.keel(u), dh = p.deckH(u), pts = [];
        for (let j = 0; j <= 30; j++) { const z = k + ((dh - k) * j) / 30, y = p.hb(x, Math.min(dh - 1e-6, z)); pts.push(P(side * y, z)); }
        return pts;
      };
      [0.02, 0.1, 0.2, 0.3, 0.4, 0.5].forEach((u) => el('path', { d: path(sec(u, -1)), class: u === 0.5 ? 'ln-mid' : 'ln-sec' }, svg));
      [0.5, 0.6, 0.7, 0.8, 0.9, 0.95].forEach((u) => el('path', { d: path(sec(u, 1)), class: u === 0.5 ? 'ln-mid' : 'ln-sec' }, svg));
      // handles: fullness at half height of a station (aft, midship, forward) and flare at the bow deck edge.
      // Dragging solves for the parameter that puts the hull surface under the finger (bisection on the real hull).
      const solve = (k, measure, target) => {
        let lo = LIMITS[k][0], hi = LIMITS[k][1];
        const at = (v) => measure(buildParts(d.hull, d.L, d.B, d.D, Object.assign({}, ln, { [k]: v }))[0]);
        const up = at(hi) > at(lo);
        for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if ((at(m) < target) === up) lo = m; else hi = m; }
        ln[k] = (lo + hi) / 2;
      };
      const handle = (k, u, side, zf) => {
        const meas = (q) => { const kz = q.keel(u), dh = q.deckH(u); return q.hb(u * L, zf < 1 ? kz + (dh - kz) * zf : dh - 1e-6); };
        const kz = p.keel(u), dh = p.deckH(u), z = zf < 1 ? kz + (dh - kz) * zf : dh;
        const [px, py] = P(side * meas(p), z);
        const c = el('circle', { cx: px, cy: py, r: 7, class: 'ln-h' }, svg); c.dataset.k = k;
        c._map = (mx) => solve(k, meas, Math.abs(mx - cx) / s);
      };
      handle('qAft', 0.2, -1, 0.5); handle('qMid', 0.5, 1, 0.5); handle('qFwd', 0.8, 1, 0.5); handle('flare', 0.9, 1, 1);
      el('text', { x: 10, y: 14, class: 'ln-t' }, svg).textContent = T.lnAftSt;
      el('text', { x: W - 10, y: 14, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnFwdSt;
    }
  }

  function toSvg(svg, e) {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  Object.values(panels).forEach(({ svg }) => {
    svg.addEventListener('pointerdown', (e) => {
      const c = e.target.closest('.ln-h'); if (!c) return;
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      drag = { svg, k: c.dataset.k, i: c.dataset.i, map: c._map };
      c.classList.add('on');
    });
    svg.addEventListener('pointermove', (e) => {
      if (!drag || drag.svg !== svg) return;
      const q = toSvg(svg, e); drag.map(q.x, q.y);
      onChange(JSON.parse(JSON.stringify(ln)));
      // re-find the handle after redraw so the drag continues
      draw();
      const again = [...svg.querySelectorAll('.ln-h')].find((h) => h.dataset.k === drag.k && h.dataset.i === drag.i);
      if (again) { again.classList.add('on'); drag.map = again._map; }
    });
    const end = () => { if (drag) { drag = null; onChange(JSON.parse(JSON.stringify(ln)), true); } };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  });

  return {
    draw,
    setCoefs(html) { coefBox.innerHTML = html; }
  };
}
