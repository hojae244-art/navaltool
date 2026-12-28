// Sailing check: what the ship does at sea with its current equipment and size.
// - top speed with a given engine (the installed power of a reference design, so that added weight shows as lost speed)
// - heel in a hard turn and in a beam wind, read off the righting-arm (GZ) curve
// - roll period
// The formulas are the usual first-estimate ones from naval architecture textbooks; they suit displacement monohulls.
import { speedAtPower, rollPeriod, stability } from './perf.js';

const g = 9.81, RHO_AIR = 1.225;
// Beaufort scale mean wind speed (m/s) for force 0..12 (WMO)
export const BEAUFORT = [0, 0.9, 2.4, 4.4, 6.7, 9.3, 12.3, 15.5, 18.9, 22.6, 26.4, 30.5, 34];

// Equilibrium heel (degrees) where the righting arm GZ(φ) meets a heeling arm a0·cos φ. null = no equilibrium (capsize).
export function heelFor(gz, a0) {
  if (!(a0 > 0)) return 0;
  const rad = Math.PI / 180;
  for (let i = 0; i < gz.length - 1; i++) {
    const p = gz[i], q = gz[i + 1], fp = p.gz - a0 * Math.cos(p.deg * rad), fq = q.gz - a0 * Math.cos(q.deg * rad);
    if (fp <= 0 && fq > 0) return p.deg + ((q.deg - p.deg) * -fp) / (fq - fp);
    if (i === 0 && fp > 0) return 0;
  }
  return null;
}

// o: { Pref (kW) engine to judge speed with, vTurn (kn) speed entering the turn, bf (Beaufort force), top (m) highest point }
export function sailing(d, r, o = {}) {
  const st = o.st || stability(d, r), gz = st.gz, T = r.h.T, Lwl = r.h.Lwl, disp = r.disp;
  const Pref = o.Pref || r.Pinst;
  const vTop = speedAtPower(d, r, Pref);
  // turn: tactical diameter about 4.5 ship lengths with a full rudder, speed drops to about 80% in the turn
  const TD = 4.5 * Lwl, R = TD / 2, vT = (o.vTurn || Math.min(vTop, d.vmax)) * 0.5144 * 0.8;
  const armTurn = ((vT * vT) / (g * R)) * Math.max(0, r.KG - T / 2);
  const heelTurn = heelFor(gz, armTurn);
  // beam wind: hull side above the water plus the superstructure and mast (about 30% of the box up to the top)
  const bf = o.bf ?? 8, Vw = BEAUFORT[Math.max(0, Math.min(12, bf))];
  const top = Math.max(d.D + 2, o.top || d.D + 8);
  const A1 = Lwl * Math.max(0.5, d.D - T), z1 = (d.D + T) / 2;
  const A2 = 0.3 * d.L * (top - d.D), z2 = d.D + (top - d.D) * 0.4;
  const A = A1 + A2, zA = (A1 * z1 + A2 * z2) / A;
  const q = 0.5 * RHO_AIR * Vw * Vw * 1.2; // Pa, drag coefficient 1.2 for a ship's side
  const armWind = (q * A * (zA - T / 2)) / (disp * 1000 * g);
  const heelWind = heelFor(gz, armWind);
  const gzMax = gz.reduce((m, p) => (p.gz > m.gz ? p : m), gz[0]);
  return { top, vTop, Pref, TD, vTurnKn: vT / 0.5144, armTurn, heelTurn, bf, Vw, A, zA, armWind, heelWind, roll: rollPeriod(r, d.hull === 'mono' ? d.B : r.h.Bwl), GM: r.GM, KG: r.KG, gzMax, gz };
}

// The few weight groups that changed most between two results, largest first: [{ k, dw }]
export function weightChanges(r0, r1) {
  const G = (r) => ({ struct: r.W.struct, outfit: r.W.outfit, mach: r.W.mach, elec: r.W.elec, equip: r.W.equip, special: r.W.special || 0, accom: r.W.accom, fuel: r.dwt.fuel, other: r.dw - r.dwt.fuel });
  const a = G(r0), b = G(r1);
  return Object.keys(a).map((k) => ({ k, dw: b[k] - a[k] })).filter((x) => Math.abs(x.dw) >= Math.max(2, 0.0004 * r1.disp)).sort((x, y) => Math.abs(y.dw) - Math.abs(x.dw)).slice(0, 3);
}
