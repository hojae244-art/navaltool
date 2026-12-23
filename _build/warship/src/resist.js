// Holtrop–Mennen resistance for displacement monohulls (Holtrop & Mennen 1982, Holtrop 1984, public papers),
// plus the hull-form coefficients it needs, measured from the generated hull.
import { hydro } from './hull.js';

const RHO = 1025, NU = 1.19e-6, G = 9.81;
const cfITTC = (Rn) => 0.075 / Math.pow(Math.log10(Rn) - 2, 2);

// Section area of a part below draught T at local x.
function secArea(p, x, T, nz = 24) {
  const Tl = T - p.z0; if (Tl <= 0) return 0;
  let a = 0; const dz = Tl / nz;
  for (let j = 0; j < nz; j++) a += 2 * p.hb(x, (j + 0.5) * dz) * dz;
  return a;
}

// Form coefficients of the main hull at the loaded draught. h = hydrostatics from hull.js.
export function formCoefs(parts, h) {
  // generated trimaran: the coefficients are those of the main hull alone (the outriggers are not part of its form)
  if (parts.length > 1 && parts[0].y0 === 0 && parts[0].form) return formCoefs([parts[0]], hydro([parts[0]], h.T));
  const p = parts[0], n = parts[0].y0 !== 0 ? parts.length : 1; // catamaran: both demihulls are identical
  let Am = 0;
  for (let i = 1; i < 40; i++) Am = Math.max(Am, secArea(p, (p.L * i) / 40, h.T));
  const AT = secArea(p, 0.001, h.T);
  const vol = h.V / n, L = h.Lwl, B = parts.length > 1 && n === 1 ? Math.min(h.Bwl, p.b) : h.Bwl / n;
  const Cm = Am / Math.max(1e-6, B * h.T), Cp = vol / Math.max(1e-6, Am * L), Cb = vol / Math.max(1e-6, L * B * h.T);
  const Cwp = Math.min(0.95, (h.Awp / n) / Math.max(1e-6, L * B));
  // LCB as % of Lwl from amidships, positive forward (Holtrop's sign)
  const xa = p.lwlAt ? p.x0 + p.lwlAt(h.T - p.z0)[0] : p.x0 + Math.max(0, (p.L - L) * 0.02), lcb = ((h.LCB - (xa + L / 2)) / L) * 100;
  return { L, B, T: h.T, vol, Am, AT, Cm, Cp, Cb, Cwp, lcb, S: h.S / n };
}

// Total calm-water resistance (N) at V (m/s). g = formCoefs().
export function holtrop(V, g) {
  const { L, B, T, vol, Cm, Cwp, lcb, S } = g;
  const Cp = Math.min(0.85, Math.max(0.5, g.Cp));
  const Fn = V / Math.sqrt(G * L), Cb = vol / (L * B * T);
  const LR = L * (1 - Cp + (0.06 * Cp * lcb) / (4 * Cp - 1));
  const k1 = 0.93 + 0.487118 * Math.pow(B / L, 1.06806) * Math.pow(T / L, 0.46106) * Math.pow(L / LR, 0.121563) * Math.pow((L * L * L) / vol, 0.36486) * Math.pow(1 - Cp, -0.604247);
  const RF = 0.5 * RHO * V * V * S * cfITTC((V * L) / NU);
  const iE = 1 + 89 * Math.exp(-Math.pow(L / B, 0.80856) * Math.pow(1 - Cwp, 0.30484) * Math.pow(Math.max(0.01, 1 - Cp - 0.0225 * lcb), 0.6367) * Math.pow(LR / B, 0.34574) * Math.pow((100 * vol) / (L * L * L), 0.16302));
  const BL = B / L;
  const c7 = BL < 0.11 ? 0.229577 * Math.pow(BL, 0.33333) : BL < 0.25 ? BL : 0.5 - (0.0625 * L) / B;
  const c1 = 2223105 * Math.pow(c7, 3.78613) * Math.pow(T / B, 1.07961) * Math.pow(Math.max(1, 90 - iE), -1.37565);
  const AT = g.AT || 0, c2 = 1, c5 = 1 - (0.8 * AT) / (B * T * Cm);
  const c16 = Cp < 0.8 ? 8.07981 * Cp - 13.8673 * Cp * Cp + 6.984388 * Cp * Cp * Cp : 1.73014 - 0.7067 * Cp;
  const m1 = (0.0140407 * L) / T - (1.75254 * Math.cbrt(vol)) / L - 4.79323 * BL - c16;
  const L3 = (L * L * L) / vol;
  const c15 = L3 < 512 ? -1.69385 : L3 > 1726.91 ? 0 : -1.69385 + (L / Math.cbrt(vol) - 8) / 2.36;
  const lam = L / B < 12 ? 1.446 * Cp - (0.03 * L) / B : 1.446 * Cp - 0.36;
  const m4 = (f) => c15 * 0.4 * Math.exp(-0.034 * Math.pow(f, -3.29));
  const c17 = 6919.3 * Math.pow(Cm, -1.3346) * Math.pow(vol / (L * L * L), 2.00977) * Math.pow(Math.max(0.1, L / B - 2), 1.40692);
  const m3 = -7.2035 * Math.pow(BL, 0.326869) * Math.pow(T / B, 0.605375);
  const W = vol * RHO * G;
  const rwA = (f) => c1 * c2 * c5 * W * Math.exp(m1 * Math.pow(f, -0.9) + m4(f) * Math.cos(lam / (f * f)));
  const rwB = (f) => c17 * c2 * c5 * W * Math.exp(m3 * Math.pow(f, -0.9) + m4(f) * Math.cos(lam / (f * f)));
  let RW;
  if (Fn < 0.4) RW = rwA(Fn); else if (Fn > 0.55) RW = rwB(Fn); else RW = rwA(0.4) + ((10 * Fn - 4) * (rwB(0.55) - rwA(0.4))) / 1.5;
  let RTR = 0;
  if (AT > 0) { const FnT = V / Math.sqrt((2 * G * AT) / (B + B * Cwp)); RTR = 0.5 * RHO * V * V * AT * (FnT < 5 ? 0.2 * (1 - 0.2 * FnT) : 0); }
  const c4 = Math.min(T / L, 0.04);
  const CA = 0.006 * Math.pow(L + 100, -0.16) - 0.00205 + 0.003 * Math.sqrt(L / 7.5) * Math.pow(Cb, 4) * c2 * (0.04 - c4);
  const RA = 0.5 * RHO * V * V * S * CA;
  const RAPP = 0.04 * RF; // shafts, rudders, stabilisers: about 4% of friction for a twin-screw warship
  return { Fn, k1, iE, RF, RW, RTR, RA, R: RF * k1 + RW + RTR + RA + RAPP };
}
