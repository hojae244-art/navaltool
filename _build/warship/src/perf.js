// Basic performance of a design: speed–power curve, speed for a given power, roll period, large-angle stability.
import { compute, resistanceAt } from './calc.js';
import { PROP } from './data.js';
import { formCoefs } from './resist.js';
import { gzCurve, imoCheck } from './stab.js';

// Brake power (kW) the tool installs for a speed: effective power / propulsive efficiency, plus the 15% margin.
const brake = (r, d, v) => (resistanceAt(r.parts, r.h, v, d.hull).PE / PROP[d.prop].eta) * 1.15;

export function speedCurve(d, r, vTop) {
  const out = [];
  for (let v = 4; v <= vTop + 1e-9; v += Math.max(0.5, vTop / 40)) out.push({ v, P: brake(r, d, v) });
  return out;
}

// Highest speed (kn) whose required power fits within P (kW).
export function speedAtPower(d, r, P) {
  let lo = 2, hi = 70;
  if (brake(r, d, hi) <= P) return hi;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (brake(r, d, m) <= P) lo = m; else hi = m; }
  return lo;
}

// Natural roll period, IMO 2008 IS Code 2.3.4: T = 2·C·B / √GM, C = 0.373 + 0.023·B/d − 0.043·Lwl/100.
export function rollPeriod(r, B) {
  if (!(r.GM > 0)) return NaN;
  const C = 0.373 + 0.023 * (B / r.h.T) - 0.043 * (r.h.Lwl / 100);
  return (2 * C * B) / Math.sqrt(r.GM);
}

export function stability(d, r) {
  const gz = gzCurve(r.parts, r.h.T, r.KG + 0.1);
  return { gz, imo: imoCheck(gz, r.GM, d.hull !== 'mono') };
}

// Everything the performance card shows for one design.
export function performance(d, r) {
  const st = stability(d, r);
  return { r, st, coefs: formCoefs(r.parts, r.h), roll: rollPeriod(r, d.hull === 'mono' ? d.B : r.h.Bwl) };
}

// The same design with the standard lines, for comparison with a drawn hull.
export function standardTwin(d) {
  const s = JSON.parse(JSON.stringify(d)); delete s.lines; delete s.form; delete s._Td;
  return compute(s);
}
