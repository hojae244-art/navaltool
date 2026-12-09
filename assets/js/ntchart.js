/* NTChart: tiny dependency-free SVG charts shared by the calculators.
   NTChart.line(el, opts)  – lines over a numeric x axis, optional shaded bands / vertical markers / points,
                             crosshair tooltip on hover/touch.
   NTChart.bars(el, opts)  – horizontal bars (one series, or stacked segments), hover tooltip, direct labels.
   NTChart.cols(el, opts)  – vertical columns over categories (one series or stacked), hover tooltip.
   Categorical colours, in fixed order: NTChart.C = [blue, orange, teal, violet] (validated for CVD).
   Text always uses text inks; colour is carried by marks only. */
window.NTChart = (function () {
  const C = ['#257de0', '#f47230', '#0e9aa7', '#6a4ce2'];
  const INK = '#0b2545', INK2 = '#5b6b7f', GRID = '#e6ecf3';
  const loc = document.documentElement.lang === 'ko' ? 'ko-KR' : 'en-US';
  const fmt0 = (v) => (isFinite(v) ? (+v).toLocaleString(loc, { maximumFractionDigits: Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0 }) : '–');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // "nice" ticks
  function ticks(min, max, n = 5) {
    if (!(max > min)) { max = min + 1; }
    const span = max - min, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= n) || 10 * mag;
    const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step, out = [];
    for (let v = lo; v <= hi + step * 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }
  function tip(host) {
    let t = host.querySelector('.ntc-tip');
    if (!t) { t = document.createElement('div'); t.className = 'ntc-tip'; t.hidden = true; host.appendChild(t); }
    return t;
  }
  function place(t, host, px, py) {
    const r = host.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
    let x = px + 12, y = py - h - 10;
    if (x + w > r.width) x = px - w - 12;
    if (x < 0) x = 0;
    if (y < 0) y = py + 14;
    t.style.left = x + 'px'; t.style.top = y + 'px';
  }
  function legend(series) {
    if (series.length < 2) return '';
    return '<div class="ntc-legend">' + series.map((s, i) => `<span><i style="${s.dash ? 'height:3px;width:16px;vertical-align:3px;border-radius:0;background:repeating-linear-gradient(90deg,' + (s.color || C[i % 4]) + ' 0 5px,transparent 5px 8px)' : 'background:' + (s.color || C[i % 4])}"></i>${esc(s.name)}</span>`).join('') + '</div>';
  }

  /* opts: {series:[{name,color,points:[[x,y],...],dash,area}], xLabel, yLabel, xFmt, yFmt, yMin, yMax, xMin, xMax,
            bands:[{y0,y1,color,label}] (horizontal) | xbands:[{x0,x1,color,label}], markers:[{x,label}] (vertical),
            dots:[{x,y,label,color}], height, title(aria) } */
  const reg = new Map();
  let rw = window.innerWidth;
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - rw) < 40) return; rw = window.innerWidth;
    clearTimeout(reg.t); reg.t = setTimeout(() => reg.forEach((v, el) => { if (el.isConnected) v[0](el, v[1]); else reg.delete(el); }), 150);
  });
  const width = (el) => Math.max(300, Math.min(640, el.clientWidth || (el.parentNode && el.parentNode.clientWidth) || 560));
  function line(el, o) {
    reg.set(el, [line, o]);
    const W = width(el), H = o.height || Math.round(Math.min(280, Math.max(210, W * 0.5)));
    const yLab = (v) => (o.yFmt || fmt0)(v);
    const m = { l: 0, r: 16, t: 14, b: 40 };
    const all = o.series.flatMap((s) => s.points);
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]).filter(isFinite);
    (o.dots || []).forEach((d) => { xs.push(d.x); ys.push(d.y); });
    const xMin = o.xMin ?? Math.min(...xs), xMax = o.xMax ?? Math.max(...xs);
    let yMin = o.yMin ?? Math.min(0, ...ys), yMax = o.yMax ?? Math.max(...ys) * 1.08;
    const yt = ticks(yMin, yMax); yMin = o.yMin ?? yt[0]; yMax = o.yMax ?? yt[yt.length - 1];
    m.l = Math.max(...yt.map((v) => String(yLab(v)).length)) * 6.6 + (o.yLabel ? 24 : 10);
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const X = (v) => m.l + (v - xMin) / (xMax - xMin || 1) * pw, Y = (v) => m.t + ph - (v - yMin) / (yMax - yMin || 1) * ph;
    const xf = o.xFmt || fmt0, yf = o.yFmt || fmt0;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${esc(o.title || o.yLabel || '')}">`;
    (o.bands || []).forEach((b) => {
      const y0 = Math.max(yMin, Math.min(b.y0, yMax)), y1 = Math.max(yMin, Math.min(b.y1, yMax));
      if (y1 <= y0) return;
      g += `<rect x="${m.l}" y="${Y(y1)}" width="${pw}" height="${Y(y0) - Y(y1)}" fill="${b.color}" opacity=".16"/>`;
      if (b.label) g += `<text x="${m.l + pw - 4}" y="${Y(y1) + 13}" text-anchor="end" font-size="11" fill="${INK2}">${esc(b.label)}</text>`;
    });
    (o.xbands || []).forEach((b) => {
      g += `<rect x="${X(b.x0)}" y="${m.t}" width="${X(b.x1) - X(b.x0)}" height="${ph}" fill="${b.color}" opacity=".14"/>`;
      if (b.label) g += `<text x="${(X(b.x0) + X(b.x1)) / 2}" y="${m.t + 12}" text-anchor="middle" font-size="11" fill="${INK2}">${esc(b.label)}</text>`;
    });
    yt.filter((v) => v >= yMin && v <= yMax).forEach((v) => {
      g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${INK2}">${yf(v)}</text>`;
    });
    const xt = o.xTicks || ticks(xMin, xMax, W < 420 ? 4 : 6).filter((v) => v >= xMin && v <= xMax);
    xt.forEach((v) => (g += `<text x="${X(v)}" y="${m.t + ph + 16}" text-anchor="middle" font-size="11" fill="${INK2}">${xf(v)}</text>`));
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${m.t + ph}" y2="${m.t + ph}" stroke="#c5d1df"/>`;
    if (o.xLabel) g += `<text x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${INK2}">${esc(o.xLabel)}</text>`;
    if (o.yLabel) g += `<text x="12" y="${m.t + ph / 2}" text-anchor="middle" font-size="12" fill="${INK2}" transform="rotate(-90 12 ${m.t + ph / 2})">${esc(o.yLabel)}</text>`;
    (o.markers || []).forEach((k) => {
      g += `<line x1="${X(k.x)}" x2="${X(k.x)}" y1="${m.t}" y2="${m.t + ph}" stroke="${INK}" stroke-dasharray="4 3" opacity=".6"/>`;
      if (k.label) g += `<text x="${X(k.x) + 4}" y="${m.t + 12}" font-size="11" fill="${INK}">${esc(k.label)}</text>`;
    });
    o.series.forEach((s, i) => {
      const col = s.color || C[i % 4], pts = s.points.filter((p) => isFinite(p[1]));
      if (!pts.length) return;
      const d = pts.map((p, j) => (j ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
      if (s.area) g += `<path d="${d}L${X(pts[pts.length - 1][0])} ${Y(Math.max(yMin, 0))}L${X(pts[0][0])} ${Y(Math.max(yMin, 0))}Z" fill="${col}" opacity=".12"/>`;
      g += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"${s.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
    });
    (o.dots || []).forEach((d) => {
      g += `<circle cx="${X(d.x)}" cy="${Y(d.y)}" r="5.5" fill="${d.color || INK}" stroke="#fff" stroke-width="2"/>`;
      if (d.label) {
        const left = d.pos === 'left' || (d.pos !== 'right' && X(d.x) > m.l + pw - 90), below = d.pos === 'below' || Y(d.y) < m.t + 18;
        g += `<text x="${X(d.x) + (left ? -9 : 9)}" y="${Y(d.y) + (below ? 18 : -9)}" text-anchor="${left ? 'end' : 'start'}" font-size="12" font-weight="700" fill="${INK}" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(d.label)}</text>`;
      }
    });
    g += `<line class="ntc-x" x1="0" x2="0" y1="${m.t}" y2="${m.t + ph}" stroke="${INK2}" visibility="hidden"/>`;
    g += `<rect class="ntc-hit" x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
    el.innerHTML = `<div class="ntc-host">${g}<div class="ntc-tip" hidden></div></div>` + legend(o.series);
    const host = el.querySelector('.ntc-host'), svg = host.querySelector('svg'), t = tip(host), cl = svg.querySelector('.ntc-x');
    const move = (ev) => {
      const r = svg.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev;
      const sx = (pt.clientX - r.left) / r.width * W, xv = xMin + (sx - m.l) / pw * (xMax - xMin);
      let rows = '', xNear = null;
      o.series.forEach((s, i) => {
        let best = null; s.points.forEach((p) => { if (isFinite(p[1]) && (!best || Math.abs(p[0] - xv) < Math.abs(best[0] - xv))) best = p; });
        if (best) { xNear = xNear ?? best[0]; rows += `<div><i style="background:${s.color || C[i % 4]}"></i>${o.series.length > 1 ? esc(s.name) + ': ' : ''}<b>${yf(best[1])}</b></div>`; }
      });
      if (xNear == null) return;
      cl.setAttribute('x1', X(xNear)); cl.setAttribute('x2', X(xNear)); cl.setAttribute('visibility', 'visible');
      t.innerHTML = `<div class="ntc-th">${esc(o.xLabel ? o.xLabel + ' ' : '')}${xf(xNear)}</div>${rows}`; t.hidden = false;
      place(t, host, (X(xNear) / W) * r.width, (pt.clientY - r.top));
    };
    const hide = () => { t.hidden = true; cl.setAttribute('visibility', 'hidden'); };
    const hit = svg.querySelector('.ntc-hit');
    hit.addEventListener('mousemove', move); hit.addEventListener('mouseleave', hide);
    hit.addEventListener('touchstart', move, { passive: true }); hit.addEventListener('touchmove', move, { passive: true });
    if (o.onPick) hit.addEventListener('click', (ev) => { const r = svg.getBoundingClientRect(); o.onPick(xMin + ((ev.clientX - r.left) / r.width * W - m.l) / pw * (xMax - xMin)); });
  }

  /* opts: {items:[{label, value | parts:[...], color, hl, note}], parts:[names] (stacked), fmt, unit, max} */
  function bars(el, o) {
    const stacked = !!o.parts, items = o.items;
    const tot = (it) => (stacked ? it.parts.reduce((a, b) => a + b, 0) : it.value);
    const max = o.max || Math.max(...items.map(tot), 1e-9), f = o.fmt || fmt0;
    let h = '<div class="ntc-host"><div class="ntc-bars">';
    items.forEach((it, i) => {
      const segs = stacked ? it.parts.map((v, j) => v > 0 ? `<i data-k="${i}:${j}" style="width:${v / max * 100}%;background:${(o.colors || C)[j % (o.colors || C).length]}"></i>` : '').join('')
        : `<i data-k="${i}" style="width:${Math.max(0.5, it.value / max * 100)}%;background:${it.color || C[0]}"></i>`;
      h += `<div class="ntc-row${it.hl ? ' hl' : ''}"><span class="ntc-lab">${esc(it.label)}</span><span class="ntc-track">${segs}</span>${o.noTotal ? '' : `<b>${f(tot(it))}${o.unit ? ' ' + esc(o.unit) : ''}</b>`}</div>`;
    });
    h += '</div><div class="ntc-tip" hidden></div></div>' + (stacked ? legend(o.parts.map((n, j) => ({ name: n, color: (o.colors || C)[j % (o.colors || C).length] }))) : '');
    el.innerHTML = h;
    const host = el.querySelector('.ntc-host'), t = tip(host);
    host.querySelectorAll('[data-k]').forEach((s) => {
      const show = (ev) => {
        const [i, j] = s.dataset.k.split(':').map(Number), it = items[i];
        t.innerHTML = `<div class="ntc-th">${esc(it.label)}</div>` + (stacked ? `<div><i style="background:${(o.colors || C)[j % (o.colors || C).length]}"></i>${esc(o.parts[j])}: <b>${f(it.parts[j])}</b></div>` : `<div><b>${f(it.value)}${o.unit ? ' ' + esc(o.unit) : ''}</b></div>`) + (it.note ? `<div>${esc(it.note)}</div>` : '');
        t.hidden = false; const r = host.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev; place(t, host, pt.clientX - r.left, pt.clientY - r.top);
      };
      s.addEventListener('mousemove', show); s.addEventListener('touchstart', show, { passive: true });
      s.addEventListener('mouseleave', () => (t.hidden = true));
    });
  }

  /* opts: {cats:[labels], series:[{name, values:[...] }] (stacked if >1), fmt, unit, height, hlIndex, onPick(i), yLabel} */
  function cols(el, o) {
    reg.set(el, [cols, o]);
    const W = width(el), H = o.height || Math.round(Math.min(240, Math.max(190, W * 0.42))), m = { l: 48, r: 10, t: 14, b: 34 };
    const n = o.cats.length, tot = o.cats.map((_, i) => o.series.reduce((a, s) => a + (s.values[i] || 0), 0));
    const yt = ticks(0, Math.max(...tot, 1e-9)), yMax = yt[yt.length - 1], f = o.fmt || fmt0;
    m.l = Math.max(...yt.map((v) => String(f(v)).length)) * 6.6 + (o.yLabel ? 24 : 10);
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const Y = (v) => m.t + ph - v / yMax * ph, bw = Math.min(46, pw / n * 0.7), step = pw / n;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${esc(o.yLabel || '')}">`;
    yt.forEach((v) => (g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${INK2}">${f(v)}</text>`));
    if (o.yLabel) g += `<text x="12" y="${m.t + ph / 2}" text-anchor="middle" font-size="12" fill="${INK2}" transform="rotate(-90 12 ${m.t + ph / 2})">${esc(o.yLabel)}</text>`;
    o.cats.forEach((c, i) => {
      const x = m.l + step * i + (step - bw) / 2; let acc = 0;
      if (i === o.hlIndex) g += `<rect x="${m.l + step * i + 2}" y="${m.t}" width="${step - 4}" height="${ph + 22}" rx="6" fill="#e3f5f6"/>`;
      o.series.forEach((s, j) => {
        const v = s.values[i] || 0; if (v <= 0) return;
        const y1 = Y(acc + v), y0 = Y(acc); acc += v;
        g += `<rect data-k="${i}:${j}" x="${x}" y="${y1}" width="${bw}" height="${Math.max(1, y0 - y1 - (j < o.series.length - 1 ? 1 : 0))}" rx="${j === o.series.length - 1 || o.series.length === 1 ? 3 : 0}" fill="${s.colors ? s.colors[i] : s.color || C[j % 4]}"/>`;
      });
      const every = Math.ceil(n / Math.max(1, Math.floor(pw / 34)));
      if (i % every === 0 || i === o.hlIndex) g += `<text x="${x + bw / 2}" y="${m.t + ph + 16}" text-anchor="middle" font-size="11" fill="${INK2}"${i === o.hlIndex ? ' font-weight="700"' : ''}>${esc(c)}</text>`;
      g += `<rect class="ntc-col" data-i="${i}" x="${m.l + step * i}" y="${m.t}" width="${step}" height="${ph + 22}" fill="transparent"${o.onPick ? ' style="cursor:pointer"' : ''}/>`;
    });
    g += `<line x1="${m.l}" x2="${m.l + pw}" y1="${m.t + ph}" y2="${m.t + ph}" stroke="#c5d1df"/></svg>`;
    el.innerHTML = `<div class="ntc-host">${g}<div class="ntc-tip" hidden></div></div>` + (o.series.length > 1 ? legend(o.series) : '');
    const host = el.querySelector('.ntc-host'), t = tip(host);
    host.querySelectorAll('.ntc-col').forEach((r) => {
      const i = +r.dataset.i;
      const show = (ev) => {
        t.innerHTML = `<div class="ntc-th">${esc(o.cats[i])}</div>` + o.series.map((s, j) => `<div>${o.series.length > 1 ? `<i style="background:${s.color || C[j % 4]}"></i>${esc(s.name)}: ` : ''}<b>${f(s.values[i] || 0)}${o.unit ? ' ' + esc(o.unit) : ''}</b></div>`).join('');
        t.hidden = false; const b = host.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev; place(t, host, pt.clientX - b.left, pt.clientY - b.top);
      };
      r.addEventListener('mousemove', show); r.addEventListener('touchstart', show, { passive: true }); r.addEventListener('mouseleave', () => (t.hidden = true));
      if (o.onPick) r.addEventListener('click', () => o.onPick(i));
    });
  }
  return { C, line, bars, cols, ticks, fmt: fmt0 };
})();
