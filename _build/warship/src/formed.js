// Hull form editor: coefficient sliders plus four drawings (sectional-area curve, waterline, profile, body plan).
// Every drawing is computed from the same generated hull the calculations use. Dragging a dot is a local edit: the dot
// goes where the finger is, the curve around it bends smoothly, and (with "keep coefficients" on) the rest of the hull
// is re-solved so Cp, LCB and Cwp stay where they were set.
import { makeFormPart, defaultForm, speedFit, ST, FLIM, secShape } from './form.js';

const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r4 = (x) => Math.round(x * 10000) / 10000;
const KEYS = ['Cp', 'Cm', 'lcb', 'cwp', 'iE', 'wT', 'tT', 'rake', 'sheer', 'flare', 'fore'];

export function encodeForm(F) {
  if (!F) return '';
  return [...KEYS.map((k) => r4(F[k])), F.lock === false ? 0 : 1, ...ST.map((_, i) => r4((F.sac || [])[i] || 0)), ...ST.map((_, i) => r4((F.wl || [])[i] || 0))].join('_');
}
export function decodeForm(s) {
  const a = String(s || '').split('_').map(Number), n = KEYS.length + 1 + 2 * ST.length;
  if (a.length !== n || a.some((v) => !isFinite(v))) return null;
  const F = {};
  KEYS.forEach((k, i) => { F[k] = clamp(a[i], ...FLIM[k]); });
  F.lock = a[KEYS.length] !== 0;
  const o = KEYS.length + 1;
  F.sac = ST.map((_, i) => clamp(a[o + i], ...FLIM.bump));
  F.wl = ST.map((_, i) => clamp(a[o + ST.length + i], ...FLIM.bump));
  return F;
}

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const path = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
export const mainBeam = (d) => (d.hull === 'cat' ? d.B * 0.3 : d.hull === 'tri' ? Math.min(d.B * 0.4, d.L / 8) : d.B);

// Waterlines that wiggle (slope changes sign) between the transom and the stem: a simple, honest fairness check.
export function fairCheck(p) {
  const Td = p.form.Td, out = [];
  for (const f of [0.25, 0.5, 0.75, 1, 1.25, 1.5]) {
    const z = Td * f, x0 = Math.max(0, p.lwlAt ? p.lwlAt(Math.min(z, Td))[0] : 0) + 0.02 * p.L, x1 = p.stemX(z) - 0.02 * p.L;
    if (x1 <= x0) continue;
    let prev = null, sign = 0, n = 0;
    const tol = 2e-4 * p.b;
    for (let i = 0; i <= 300; i++) {
      const x = x0 + ((x1 - x0) * i) / 300, y = p.hb(x, Math.min(z, p.deckH(x / p.L) - 1e-6));
      if (prev !== null && Math.abs(y - prev) > tol) { const s = Math.sign(y - prev); if (sign && s !== sign) n++; sign = s; prev = y; } else if (prev === null) prev = y;
    }
    // a waterline normally rises to the beam and falls again: one sign change; more means a wiggle
    if (n > 1) out.push({ f, n: n - 1 });
  }
  return out;
}

// host: element to fill. ctx: { getD(), onChange(F, end), T (labels), f (number format) }
export function createFormEditor(host, ctx) {
  const { T, f } = ctx;
  host.innerHTML = '';
  const W = 360;
  const sl = (k, min, max, step, label, tip) => `<div class="wb-fm"><label for="fm_${k}">${label} <b id="fm_${k}O"></b>${tip ? `<span class="tip" tabindex="0" data-tip="${tip}">?</span>` : ''}</label><input type="range" id="fm_${k}" data-k="${k}" min="${min}" max="${max}" step="${step}"></div>`;
  const ck = (k, label) => `<label class="ck wb-fmck"><input type="checkbox" id="fm_${k}A" data-auto="${k}"> ${label}</label>`;
  const box = document.createElement('div'); box.className = 'wb-fmbox';
  box.innerHTML = `<div class="wb-fmgrid">
${sl('Cp', 0.52, 0.74, 0.005, T.fm.Cp, T.fm.CpTip)}${sl('Cm', 0.62, 0.94, 0.01, T.fm.Cm, T.fm.CmTip)}
${sl('lcb', -6, 2, 0.1, T.fm.lcb, T.fm.lcbTip)}
<div class="wb-fm">${ck('cwp', T.fm.auto)}${sl('cwp', 0.66, 0.86, 0.005, T.fm.cwp, T.fm.cwpTip)}</div>
<div class="wb-fm">${ck('iE', T.fm.auto)}${sl('iE', 4, 30, 0.5, T.fm.iE, T.fm.iETip)}</div>
${sl('wT', 0.3, 0.98, 0.01, T.fm.wT, T.fm.wTTip)}${sl('tT', 0, 0.6, 0.01, T.fm.tT, T.fm.tTTip)}
${sl('flare', 0, 0.6, 0.01, T.fm.flare, '')}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${T.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${T.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${T.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${T.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${T.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${T.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`;
  host.appendChild(box);
  const panels = {};
  const mk = (id, h, title, hint) => {
    const b = document.createElement('div'); b.className = 'wb-ln';
    b.innerHTML = `<div class="wb-ln-h"><b>${title}</b><span>${hint}</span></div>`;
    const svg = el('svg', { viewBox: `0 0 ${W} ${h}`, class: 'wb-ln-svg', role: 'img', 'aria-label': title });
    b.appendChild(svg); host.appendChild(b);
    panels[id] = { svg, h };
  };
  mk('sac', 116, T.fm.pSac, T.fm.pSacHint);
  mk('plan', 120, T.lnPlan, T.fm.pPlanHint);
  mk('prof', 120, T.lnProf, T.fm.pProfHint);
  mk('body', 150, T.lnBody, T.fm.pBodyHint);
  const coefBox = document.createElement('div'); coefBox.className = 'wb-ln-coef'; host.appendChild(coefBox);

  let F = null, part = null, base = null, drag = null, note = '';
  const $ = (id) => box.querySelector('#' + id);
  const full = () => {
    const d = ctx.getD(), fz = defaultForm(d.hull, d.L), u = d.form || {};
    for (const k in u) fz[k] = Array.isArray(u[k]) ? u[k].slice() : u[k];
    return fz;
  };
  const build = (Fx) => { const d = ctx.getD(); return makeFormPart({ L: d.L, b: mainBeam(d), D: d.D, Td: d._Td || d._T || d.D * 0.45, F: Fx }); };
  const fmtK = { Cp: 3, Cm: 2, lcb: 1, cwp: 3, iE: 1, wT: 2, tT: 2, flare: 2 };

  function syncControls() {
    box.querySelectorAll('input[type=range][data-k]').forEach((inp) => {
      const k = inp.dataset.k;
      let v = F[k];
      if (k === 'cwp' && !(v > 0)) v = part.form.got.Cwp;
      if (k === 'iE' && !(v > 0)) v = part.form.iEset;
      inp.value = v; inp.disabled = (k === 'cwp' || k === 'iE') && !(F[k] > 0);
      const o = $('fm_' + k + 'O'); if (o) o.textContent = f(v, fmtK[k]) + (k === 'lcb' ? ' %' : k === 'iE' ? '°' : '');
    });
    $('fm_cwpA').checked = !(F.cwp > 0); $('fm_iEA').checked = !(F.iE > 0);
    $('fm_lock').checked = F.lock !== false;
    const miss = F.cwp > 0 && Math.abs(part.form.got.Cwp - F.cwp) > 0.004;
    $('fm_msg').textContent = note || (miss ? T.fm.cwpMiss(f(part.form.got.Cwp, 3)) : '');
  }

  function draw() {
    F = full(); part = build(F);
    base = (F.sac || []).some((v) => v) || (F.wl || []).some((v) => v) ? build(Object.assign({}, F, { sac: [], wl: [] })) : null;
    syncControls();
    const p = part, L = p.L, b2 = p.b / 2, Td = p.form.Td, xs = p.form.xs, Dmax = p.deckH(1), st = p.curves.station;
    // ---- sectional-area curve
    {
      const { svg, h } = panels.sac; svg.innerHTML = '';
      const pad = 14, sx = (W - 2 * pad) / L, y0 = h - 16, sy = h - 32;
      const P = (u, a) => [pad + u * xs * sx, y0 - a * sy];
      const cur = [], bas = [];
      for (let i = 0; i <= 120; i++) { const u = i / 120; cur.push(P(u, st(u).a)); if (base) bas.push(P(u, base.curves.station(u).a)); }
      el('path', { d: path([P(0, 0), ...cur, P(1, 0)]) + 'Z', class: 'ln-fill' }, svg);
      if (base) el('path', { d: path(bas), class: 'ln-base' }, svg);
      el('line', { x1: pad, x2: pad + xs * sx, y1: y0, y2: y0, class: 'ln-cl' }, svg);
      const xb = (0.5 + p.form.got.lcb / 100);
      const [lx, ly] = P(xb, 0);
      el('path', { d: `M${lx} ${ly}l-5 8h10z`, class: 'ln-lcb' }, svg);
      ST.forEach((u, i) => {
        if (i === 3) return; // the midship section is the reference (a = 1)
        const [x, y] = P(u, st(u).a);
        const c = el('circle', { cx: x, cy: y, r: 7, class: 'ln-h' }, svg); c.dataset.k = 'sac'; c.dataset.i = i;
        c._map = (px, py) => setCurve('sac', i, clamp((y0 - py) / sy, 0.02, 1));
      });
      el('text', { x: pad, y: 11, class: 'ln-t' }, svg).textContent = `Cp ${f(p.form.got.Cp, 3)} · LCB ${f(p.form.got.lcb, 1)} %`;
      el('text', { x: W - pad, y: 11, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = base ? T.fm.dashed : '';
      el('text', { x: pad, y: h - 3, class: 'ln-t' }, svg).textContent = T.lnAft;
      el('text', { x: W - pad, y: h - 3, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnFwd;
    }
    // ---- waterline (top view)
    {
      const { svg, h } = panels.plan; svg.innerHTML = '';
      const pad = 14, sx = (W - 2 * pad) / L, cy = h / 2, sy = Math.min((h / 2 - 10) / b2, sx * 3.2);
      const top = [], wl = [], wlb = [];
      for (let i = 0; i <= 120; i++) {
        const x = (L * i) / 120;
        top.push([pad + x * sx, cy - p.hb(x, p.deckH(x / L) - 1e-6) * sy]);
        if (x <= xs) { wl.push([pad + x * sx, cy - b2 * st(x / xs).w * sy]); if (base) wlb.push([pad + x * sx, cy - b2 * base.curves.station(x / xs).w * sy]); }
      }
      el('path', { d: path(top.concat(top.map(([x, y]) => [x, 2 * cy - y]).reverse())) + 'Z', class: 'ln-fill' }, svg);
      el('path', { d: path(wl), class: 'ln-dwl' }, svg);
      el('path', { d: path(wl.map(([x, y]) => [x, 2 * cy - y])), class: 'ln-dwl' }, svg);
      if (base) el('path', { d: path(wlb), class: 'ln-base' }, svg);
      el('line', { x1: pad, x2: W - pad, y1: cy, y2: cy, class: 'ln-cl' }, svg);
      ST.forEach((u, i) => {
        if (i === 3) return; // the beam amidships is set by B
        const x = pad + u * xs * sx, y = cy - b2 * st(u).w * sy;
        const c = el('circle', { cx: x, cy: y, r: 7, class: 'ln-h' }, svg); c.dataset.k = 'wl'; c.dataset.i = i;
        c._map = (px, py) => setCurve('wl', i, clamp((cy - py) / (b2 * sy), 0.02, 1));
      });
      el('text', { x: pad, y: h - 3, class: 'ln-t' }, svg).textContent = `Cwp ${f(p.form.got.Cwp, 3)} · ${T.fm.iEs} ${f(p.form.iE, 1)}°`;
      el('text', { x: W - pad, y: h - 3, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnFwd;
    }
    // ---- profile
    {
      const { svg, h } = panels.prof; svg.innerHTML = '';
      const pad = 14, sx = (W - 2 * pad) / L, sz = Math.min((h - 26) / (Dmax * 1.05), sx * 3.2), z0 = h - 14;
      const P = (x, z) => [pad + x * sx, z0 - z * sz];
      const keel = [], deck = [];
      for (let i = 0; i <= 120; i++) { const x = (L * i) / 120; if (x <= p.stemX(0) + 1e-6 || p.keel(x / L) < Td) keel.push(P(x, Math.max(0, p.keel(x / L)))); deck.push(P(x, p.deckH(x / L))); }
      const stem = []; for (let i = 0; i <= 30; i++) { const z = (Dmax * i) / 30; stem.push(P(p.stemX(z), z)); }
      const kz = keel.filter(([x]) => x <= P(p.stemX(0), 0)[0] + 0.5);
      el('path', { d: path([P(0, p.deckH(0)), ...kz, ...stem, ...deck.slice().reverse()]) + 'Z', class: 'ln-fill' }, svg);
      el('line', { x1: pad - 6, x2: W - pad + 6, y1: z0 - Td * sz, y2: z0 - Td * sz, class: 'ln-wl' }, svg);
      const hs = [
        { k: 'rake', x: xs, z: Td, map: (px) => { const x = (px - pad) / sx; setF('rake', clamp((L - x) / Math.max(0.1, Dmax - Td), ...FLIM.rake)); } },
        { k: 'sheer', x: L * 0.82, z: p.deckH(0.82), map: (px, py) => { setF('sheer', clamp(((z0 - py) / sz / p.D - 1) / 0.4096, ...FLIM.sheer)); } },
        { k: 'tT', x: 0, z: p.keel(0), map: (px, py) => { setF('tT', clamp(1 - (z0 - py) / sz / Td, ...FLIM.tT)); } },
        { k: 'fore', x: p.form.uff * xs, z: 0, map: (px) => { setF('fore', clamp(1 - (px - pad) / sx / xs, ...FLIM.fore)); } }
      ];
      hs.forEach((q) => { const [x, y] = P(q.x, q.z); const c = el('circle', { cx: x, cy: y, r: 7, class: 'ln-h' }, svg); c.dataset.k = q.k; c._map = q.map; });
      el('text', { x: pad, y: 12, class: 'ln-t' }, svg).textContent = T.lnStern;
      el('text', { x: W - pad, y: 12, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnBow;
    }
    // ---- body plan: aft half on the left, forward half on the right
    {
      const { svg, h } = panels.body; svg.innerHTML = '';
      const cx = W / 2, zb = h - 12, s = Math.min((W / 2 - 16) / (b2 * 1.12), (h - 22) / (Dmax * 1.02));
      const P = (y, z) => [cx + y * s, zb - z * s];
      el('line', { x1: cx, x2: cx, y1: 6, y2: h - 4, class: 'ln-cl' }, svg);
      el('line', { x1: 8, x2: W - 8, y1: zb - Td * s, y2: zb - Td * s, class: 'ln-wl' }, svg);
      const sec = (u, side) => {
        const x = Math.min(u * xs, L - 1e-3), k = p.keel(x / L), dh = p.deckH(x / L), pts = [];
        for (let j = 0; j <= 40; j++) { const z = k + ((dh - k) * j) / 40, y = p.hb(x, Math.min(dh - 1e-6, z)); pts.push(P(side * y, z)); }
        return pts;
      };
      for (let k = 0; k <= 10; k++) { const u = k / 20; el('path', { d: path(sec(Math.max(0.005, u), -1)), class: k === 10 ? 'ln-mid' : 'ln-sec' }, svg); }
      for (let k = 10; k <= 20; k++) { const u = k / 20; el('path', { d: path(sec(Math.min(0.995, u), 1)), class: k === 10 ? 'ln-mid' : 'ln-sec' }, svg); }
      // handles: half-breadth at half the local depth; dragging changes the section area there (a local edit of the area curve)
      ST.forEach((u, i) => {
        if (i === 3) return;
        const side = u < 0.5 ? -1 : 1, s0 = st(u), x = u * xs, zk = Td * (1 - s0.t), zh = zk + 0.5 * (Td - zk);
        const [px, py] = P(side * p.hb(x, zh), zh);
        const c = el('circle', { cx: px, cy: py, r: 7, class: 'ln-h' }, svg); c.dataset.k = 'body'; c.dataset.i = i;
        c._map = (mx) => {
          const sNow = part.curves.station(u), bw = b2 * sNow.w; if (bw <= 0) return;
          const want = clamp(Math.abs(mx - cx) / s / bw, 0.3, 0.995);
          let lo = 0.42, hi = 0.96; for (let it = 0; it < 30; it++) { const m = (lo + hi) / 2; if (secShape(0.5, m) < want) lo = m; else hi = m; }
          setCurve('sac', i, clamp(((lo + hi) / 2) * sNow.w * sNow.t / F.Cm, 0.02, 1));
        };
      });
      el('text', { x: 10, y: 14, class: 'ln-t' }, svg).textContent = T.lnAftSt;
      el('text', { x: W - 10, y: 14, class: 'ln-t', 'text-anchor': 'end' }, svg).textContent = T.lnFwdSt;
    }
  }

  // move one handle of the area curve or the waterline to value v (fraction), re-solving the rest.
  // With "keep coefficients" on, an edit can only go as far as the rest of the hull can still hold Cp, LCB (and Cwp):
  // beyond that the dot stops and a note says why.
  const holds = (q) => {
    if (F.lock === false) return true;
    const g = q.form.got, t = q.form.target;
    return Math.abs(g.Cp - t.Cp) < 0.002 && Math.abs(g.lcb - t.lcb) < 0.08 && (!t.Cwp || Math.abs(g.Cwp - t.Cwp) < 0.004 || Math.abs(g.Cwp - t.Cwp) <= Math.abs(part.form.got.Cwp - t.Cwp) + 1e-4);
  };
  function setCurve(kind, i, v) {
    const arr0 = (F[kind] || ST.map(() => 0)).slice(), arr = arr0.slice();
    const at = (h) => { const a = arr.slice(); a[i] = h; return build(Object.assign({}, F, { [kind]: a })); };
    const val = (q) => (kind === 'wl' ? q.curves.station(ST[i]).w : q.curves.station(ST[i]).a);
    // find the handle's edit value that puts the curve under the finger: bracket, then regula falsi (Illinois)
    {
      const g = (h) => val(at(h)) - v;
      let a = arr[i], fa = g(a);
      if (Math.abs(fa) >= 0.002) {
        const cur = fa + v;
        let b = clamp((1 + a) * (v / Math.max(1e-3, cur)) - 1, ...FLIM.bump), fb = g(b), best = Math.abs(fa) < Math.abs(fb) ? a : b, bf = Math.min(Math.abs(fa), Math.abs(fb));
        for (let k = 0; k < 4 && fa * fb > 0; k++) {
          const nb = clamp(b + 2 * (b - a), ...FLIM.bump); if (nb === b) break;
          a = b; fa = fb; b = nb; fb = g(b);
          if (Math.abs(fb) < bf) { bf = Math.abs(fb); best = b; }
        }
        if (fa * fb < 0) {
          let side = 0;
          for (let k = 0; k < 10 && bf >= 0.002; k++) {
            const c = (a * fb - b * fa) / (fb - fa), fc = g(c);
            if (Math.abs(fc) < bf) { bf = Math.abs(fc); best = c; }
            if (fc * fb > 0) { b = c; fb = fc; if (side === -1) fa /= 2; side = -1; } else { a = c; fa = fc; if (side === 1) fb /= 2; side = 1; }
          }
        }
        arr[i] = best;
      }
    }
    let limited = false;
    if (!holds(at(arr[i]))) {
      let lo = arr0[i], hi = arr[i];
      for (let it = 0; it < 10; it++) { const m = (lo + hi) / 2; if (holds(at(m))) lo = m; else hi = m; }
      arr[i] = lo; limited = true;
    }
    note = limited ? T.fm.limit : '';
    F[kind] = arr; emit();
  }
  function setF(k, v) { F[k] = v; emit(); }
  function emit(end) { ctx.onChange(JSON.parse(JSON.stringify(F)), end); }

  // sliders and buttons
  box.addEventListener('input', (e) => {
    const k = e.target.dataset.k; if (!k) return;
    F[k] = +e.target.value; note = ''; emit(); draw();
  });
  box.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.k) { F[t.dataset.k] = +t.value; emit(true); return; }
    if (t.dataset.auto) { const k = t.dataset.auto; F[k] = t.checked ? 0 : +(k === 'cwp' ? r4(part.form.got.Cwp) : r4(part.form.iEset)); emit(true); return; }
    if (t.id === 'fm_lock') { F.lock = t.checked; emit(true); }
  });
  $('fm_clear').addEventListener('click', () => { F.sac = ST.map(() => 0); F.wl = ST.map(() => 0); note = ''; emit(true); });
  $('fm_reset').addEventListener('click', () => { note = ''; ctx.onChange(null, true); });
  $('fm_fit').addEventListener('click', () => {
    const d = ctx.getD(), Fn = (d.vmax * 0.5144) / Math.sqrt(9.81 * Math.max(1, part.form.Lwl)), s = speedFit(Fn);
    F.Cp = clamp(s.Cp, ...FLIM.Cp); F.lcb = clamp(s.lcb, ...FLIM.lcb);
    note = T.fm.fitDone(f(Fn, 2), f(F.Cp, 3), f(F.lcb, 1)); emit(true);
    if (window.ntTrack) window.ntTrack('wb_form_fit');
  });

  // exports for CAD: an offset table (half-breadths at stations and waterlines) and a surface mesh (OBJ, metres, z up)
  const save = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const fname = (ext) => ((ctx.getD().name || 'hull').replace(/[^\w\-가-힣]+/g, '_') + '-lines.' + ext);
  $('fm_csv').addEventListener('click', () => {
    const p = part, Td = p.form.Td, zs = [0.1, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((k) => k * Td).filter((z) => z < p.deckH(1));
    const rows = [['station', 'x_m', 'keel_z_m', 'deck_z_m', ...zs.map((z) => 'y@z=' + z.toFixed(2)), 'y_deck'].join(',')];
    for (let k = 0; k <= 20; k++) {
      const x = Math.min((p.L * k) / 20, p.L - 1e-3), u = x / p.L, dh = p.deckH(u);
      rows.push([k, x.toFixed(3), Math.max(0, p.keel(u)).toFixed(3), dh.toFixed(3), ...zs.map((z) => p.hb(x, Math.min(z, dh - 1e-6)).toFixed(3)), p.hb(x, dh - 1e-6).toFixed(3)].join(','));
    }
    const g = p.form.got;
    rows.push('', `# L ${p.L} m, B ${p.b} m, D ${p.D} m, design draught ${Td.toFixed(3)} m, Cp ${g.Cp.toFixed(4)}, Cm ${p.form.Cm}, LCB ${g.lcb.toFixed(2)} %, Cwp ${g.Cwp.toFixed(4)}`, '# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)');
    save(fname('csv'), rows.join('\n'), 'text/csv'); if (window.ntTrack) window.ntTrack('wb_form_csv');
  });
  $('fm_obj').addEventListener('click', () => {
    const p = part, nx = 120, nr = 32, v = [], fc = [];
    for (let i = 0; i <= nx; i++) {
      const x = Math.min((p.L * i) / nx, p.L - 1e-4), u = x / p.L, k = Math.max(0, p.keel(u)), dh = p.deckH(u);
      for (let j = 0; j <= nr; j++) { const z = k + ((dh - k) * j) / nr; v.push([x, p.hb(x, Math.min(dh - 1e-6, z)), z]); }
    }
    const n = v.length, id = (i, j, s) => s * n + i * (nr + 1) + j + 1;
    const lines = ['# navaltool.com Warship Builder hull (metres, x forward from transom, z up)'];
    for (const s of [1, -1]) v.forEach(([x, y, z]) => lines.push(`v ${x.toFixed(4)} ${(s * y).toFixed(4)} ${z.toFixed(4)}`));
    for (let s = 0; s < 2; s++) for (let i = 0; i < nx; i++) for (let j = 0; j < nr; j++) {
      const a = id(i, j, s), b = id(i + 1, j, s), c = id(i + 1, j + 1, s), dd = id(i, j + 1, s);
      fc.push(s === 0 ? `f ${a} ${b} ${c} ${dd}` : `f ${a} ${dd} ${c} ${b}`);
    }
    save(fname('obj'), lines.concat(fc).join('\n'), 'text/plain'); if (window.ntTrack) window.ntTrack('wb_form_obj');
  });

  function toSvg(svg, e) { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
  Object.values(panels).forEach(({ svg }) => {
    svg.addEventListener('pointerdown', (e) => {
      const c = e.target.closest('.ln-h'); if (!c) return;
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      drag = { svg, k: c.dataset.k, i: c.dataset.i, map: c._map, raf: 0, q: null };
      c.classList.add('on');
    });
    svg.addEventListener('pointermove', (e) => {
      if (!drag || drag.svg !== svg) return;
      drag.q = toSvg(svg, e);
      if (drag.raf) return;
      drag.raf = requestAnimationFrame(() => {
        if (!drag) return;
        drag.raf = 0; drag.map(drag.q.x, drag.q.y); draw();
        const again = [...svg.querySelectorAll('.ln-h')].find((hd) => hd.dataset.k === drag.k && hd.dataset.i === drag.i);
        if (again) { again.classList.add('on'); drag.map = again._map; }
      });
    });
    const end = () => { if (drag) { if (drag.raf) cancelAnimationFrame(drag.raf); drag = null; emit(true); if (window.ntTrack) window.ntTrack('wb_form_edit'); } };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  });

  return {
    draw,
    // table of targets and results: at the design waterline the generator works on, and at the loaded draught
    setResult(r, coefs) {
      const g = part.form.got, tg = part.form.target, fair = fairCheck(part);
      const row = (k, a, b, c) => `<tr><th>${k}</th><td>${a}</td><td>${b}</td><td><b>${c}</b></td></tr>`;
      let hh = `<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${T.fm.colT}</th><th>${T.fm.colD}</th><th>${T.fm.colL}</th></tr></thead><tbody>`;
      hh += row('Cp', f(tg.Cp, 3), f(g.Cp, 3), f(coefs.Cp, 3));
      hh += row('Cm', f(F.Cm, 2), f(F.Cm, 3), f(coefs.Cm, 3));
      hh += row('Cb', '–', f(g.Cp * F.Cm, 3), f(coefs.Cb, 3));
      hh += row('Cwp', tg.Cwp ? f(tg.Cwp, 3) : T.fm.auto, f(g.Cwp, 3), f(coefs.Cwp, 3));
      hh += row('LCB %', f(tg.lcb, 1), f(g.lcb, 1), f(coefs.lcb, 1));
      hh += row(T.fm.iEs, F.iE > 0 ? f(F.iE, 1) + '°' : T.fm.auto, f(part.form.iE, 1) + '°', '–');
      hh += row(T.fm.Tcol, '–', f(part.form.Td, 2) + ' m', f(r.h.T, 2) + ' m');
      hh += '</tbody></table>';
      hh += `<p class="hint">${fair.length ? '<span class="wb-bad">✕</span> ' + T.fm.fairBad(fair.map((q) => f(q.f, 2) + 'T').join(', ')) : '<span class="wb-ok">✓</span> ' + T.fm.fairOk}</p>`;
      coefBox.innerHTML = hh;
    }
  };
}
