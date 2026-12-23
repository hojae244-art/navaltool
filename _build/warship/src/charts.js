// Small SVG charts for the results tab: speed–power and righting-arm (GZ) curves.
const W = 360, H = 200, M = { l: 40, r: 10, t: 12, b: 28 };
const nice = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))), k = v / p; return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 5 ? 5 : 10) * p; };
const pathOf = (pts, X, Y) => pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('');
function axes(xmax, ymax, xs, ys, xl, yl, fmtY) {
  const X = (x) => M.l + (x / xmax) * (W - M.l - M.r), Y = (y) => H - M.b - (y / ymax) * (H - M.t - M.b);
  let g = '';
  for (let x = 0; x <= xmax + 1e-9; x += xs) g += `<line x1="${X(x)}" x2="${X(x)}" y1="${M.t}" y2="${H - M.b}" class="c-grid"/><text x="${X(x)}" y="${H - M.b + 13}" class="c-ax" text-anchor="middle">${Math.round(x)}</text>`;
  for (let y = 0; y <= ymax + 1e-9; y += ys) g += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(y)}" y2="${Y(y)}" class="c-grid"/><text x="${M.l - 5}" y="${Y(y) + 3}" class="c-ax" text-anchor="end">${fmtY(y)}</text>`;
  g += `<text x="${W - M.r}" y="${H - 2}" class="c-lab" text-anchor="end">${xl}</text><text x="${M.l - 34}" y="${M.t - 2}" class="c-lab">${yl}</text>`;
  return { X, Y, g };
}

// curves: [{ pts: [{v, P(kW)}], cls }]; marks: { inst (kW), vcr, vmax }
export function svgSpeedPower(curves, marks, lab) {
  const vmax = Math.max(...curves.map((c) => c.pts[c.pts.length - 1].v));
  const pmax = Math.max(marks.inst, ...curves.map((c) => Math.max(...c.pts.map((q) => q.P)))) / 1000 * 1.08;
  const ys = nice(pmax / 5), ymax = Math.ceil(pmax / ys) * ys, xs = vmax > 30 ? 10 : 5;
  const { X, Y, g } = axes(vmax, ymax, xs, ys, lab.x, lab.y, (y) => (ys < 1 ? y.toFixed(1) : Math.round(y)));
  let s = `<svg viewBox="0 0 ${W} ${H}" class="wb-chart" role="img" aria-label="${lab.title}">${g}`;
  s += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(marks.inst / 1000)}" y2="${Y(marks.inst / 1000)}" class="c-inst"/><text x="${W - M.r - 2}" y="${Y(marks.inst / 1000) - 4}" class="c-ax c-inst-t" text-anchor="end">${lab.inst}</text>`;
  [marks.vcr, marks.vmax].forEach((v) => { if (v <= vmax) s += `<line x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${H - M.b}" class="c-mark"/>`; });
  curves.forEach((c) => { s += `<path d="${pathOf(c.pts.map((q) => [q.v, q.P / 1000]), X, Y)}" class="${c.cls}"/>`; });
  s += `<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>`;
  return { svg: s, X, Y };
}

export function svgGZ(gz, GM, imo, lab) {
  const xmax = gz[gz.length - 1].deg, gmax = Math.max(0.1, ...gz.map((q) => q.gz), Math.min(GM, 3)) * 1.12;
  const ys = nice(gmax / 4), ymax = Math.ceil(gmax / ys) * ys;
  const ymin = Math.min(0, ...gz.map((q) => q.gz));
  const { X, Y, g } = axes(xmax, ymax, 10, ys, lab.x, lab.y, (y) => y.toFixed(ys < 0.1 ? 2 : ys < 1 ? 1 : 0));
  let s = `<svg viewBox="0 0 ${W} ${H}" class="wb-chart" role="img" aria-label="${lab.title}">${g}`;
  const area = gz.filter((q) => q.deg <= 40);
  s += `<path d="${pathOf([[0, 0], ...area.map((q) => [q.deg, Math.max(0, q.gz)]), [40, 0]], X, Y)}Z" class="c-area"/>`;
  [30, 40].forEach((a) => { s += `<line x1="${X(a)}" x2="${X(a)}" y1="${M.t}" y2="${H - M.b}" class="c-mark"/>`; });
  // GM tangent: GZ = GM at 57.3°
  const xt = Math.min(xmax, 57.3 * Math.min(1, ymax / Math.max(1e-6, GM)));
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(xt)}" y2="${Y((GM * xt) / 57.3)}" class="c-gm"/>`;
  s += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(0.2)}" y2="${Y(0.2)}" class="c-min"/>`;
  s += `<path d="${pathOf(gz.map((q) => [q.deg, Math.max(ymin, q.gz)]), X, Y)}" class="c-you"/>`;
  s += `<circle cx="${X(imo.maxDeg)}" cy="${Y(imo.maxGz)}" r="4" class="c-pk"/></svg>`;
  return s;
}
