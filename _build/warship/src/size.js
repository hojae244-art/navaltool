// "Find a size": search length, beam and depth for the smallest ship that meets the requirements
// (top speed, range, the weapons already chosen) and passes every check, for three hull proportions.
import { compute } from './calc.js';
import { gzCurve, imoCheck } from './stab.js';

// proportions per hull family: L/B and B/D, taken from typical concept-stage ranges
const SHAPES = {
  mono: [{ id: 'slender', LB: 8.6, BD: 1.6, LBs: 4.6, BDs: 1.9 }, { id: 'balanced', LB: 7.4, BD: 1.62, LBs: 3.9, BDs: 1.9 }, { id: 'stable', LB: 6.2, BD: 1.7, LBs: 3.4, BDs: 2 }],
  cat: [{ id: 'slender', LB: 3.9, BD: 2.6, LBs: 3.9, BDs: 2.6 }, { id: 'balanced', LB: 3.3, BD: 2.7, LBs: 3.3, BDs: 2.7 }, { id: 'stable', LB: 2.8, BD: 2.8, LBs: 2.8, BDs: 2.8 }],
  tri: [{ id: 'slender', LB: 4.6, BD: 3.2, LBs: 4.6, BDs: 3.2 }, { id: 'balanced', LB: 4.0, BD: 3.3, LBs: 4.0, BDs: 3.3 }, { id: 'stable', LB: 3.4, BD: 3.4, LBs: 3.4, BDs: 3.4 }]
};
const minLen = (d) => (d.eq.AF === 'heli' ? 90 : d.eq.AF === 'helideck' ? 70 : d.eq.AF === 'uav' ? 38 : 12);
const round1 = (x) => Math.round(x * 10) / 10;

function trial(base, shape, L) {
  // small monohulls are much beamier than frigates: blend towards small-craft proportions below 70 m
  const k = base.hull === 'mono' ? Math.min(1, Math.max(0, (L - 18) / 52)) : 1;
  const LB = shape.LBs + (shape.LB - shape.LBs) * k, BD = shape.BDs + (shape.BD - shape.BDs) * k;
  const B = round1(Math.min(40, Math.max(3, L / LB)));
  const D = round1(Math.min(20, Math.max(1.5, B / BD)));
  return Object.assign(JSON.parse(JSON.stringify(base)), { L: Math.round(L), B, D });
}
const passes = (r) => r.checks.every((c) => c.ok);

// Runs in small slices so the page stays responsive. onProgress(0..1); resolves to up to three designs.
export function findSizes(base, onProgress) {
  const shapes = SHAPES[base.hull] || SHAPES.mono;
  // _minT: an optional floor on displacement (t), e.g. the tonnage of real ships with the same mission
  const minT = base._minT || 0, ok = (r) => passes(r) && r.disp >= minT;
  const jobs = shapes.map((s) => ({ s, L: Math.max(minLen(base), base.hull === 'mono' ? 12 : 14), done: false, hit: null }));
  const Lmax = 220;
  return new Promise((resolve) => {
    function step() {
      const t0 = performance.now();
      while (performance.now() - t0 < 30) {
        const j = jobs.find((q) => !q.done);
        if (!j) break;
        const d = trial(base, j.s, j.L); d._fast = true;
        const r = compute(d);
        if (ok(r)) {
          // confirm with the full model and the large-angle stability check
          delete d._fast;
          const rf = compute(d), imo = imoCheck(gzCurve(rf.parts, rf.h.T, rf.KG + 0.1, 5, 60), rf.GM, d.hull !== 'mono');
          if (ok(rf) && imo.pass) { j.hit = { d, r: rf, shape: j.s.id }; j.done = true; continue; }
        }
        j.L = j.L < 40 ? j.L + 1 : j.L * 1.03;
        if (j.L > Lmax) j.done = true;
      }
      const prog = jobs.reduce((s, q) => s + (q.done ? 1 : Math.min(0.95, (q.L - 12) / (Lmax - 12))), 0) / jobs.length;
      if (onProgress) onProgress(prog);
      if (jobs.every((q) => q.done)) resolve(jobs.map((q) => q.hit).filter(Boolean));
      else setTimeout(step, 0);
    }
    step();
  });
}
