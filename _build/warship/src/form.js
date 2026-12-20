// Form-parameter hull: a fair hull generated from main dimensions and form coefficients.
//
// The underwater body is defined by three smooth curves along the waterline length (u = 0 at the transom, 1 at the stem):
//   a(u)  sectional-area curve, as a fraction of the midship area (gives Cp and LCB),
//   w(u)  design waterline half-breadth, as a fraction of the half beam (gives Cwp),
//   t(u)  local depth below the design waterline, as a fraction of the draught (keel and forefoot profile).
// At every station the section is the member of a one-parameter family that has exactly the area a(u)·Am inside the
// breadth w and depth t, with a vertical tangent at the waterline so the topsides join smoothly. The topsides then flare
// out to the deck edge. Every curve is smooth, so the hull is fair by construction.
//
// A user edit is a smooth local bump on a(u) or w(u) at one of the handle stations. After every edit the base curves are
// solved again so that Cp, LCB and Cwp stay at their targets: the rest of the hull moves to make room for the edit.
//
// Axes as in hull.js: x forward from the transom (0) to the bow (L), y to starboard, z up from the baseline.

export const ST = [0.1, 0.22, 0.36, 0.5, 0.64, 0.78, 0.9]; // handle stations (fraction of the waterline length)
const NB = ST.length;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const SIG_MIN = 0.42, SIG_MAX = 0.96;

// limits of the form parameters (also used by the URL decoder)
export const FLIM = {
  Cp: [0.52, 0.74], Cm: [0.62, 0.94], lcb: [-6, 2], cwp: [0, 0.86], wT: [0.3, 0.98], tT: [0, 0.6],
  iE: [0, 30], rake: [0, 2.5], sheer: [0, 0.5], flare: [0, 0.6], fore: [0.04, 0.3], bump: [-0.7, 1.5]
};

// Starting coefficients for a hull family and length. They depend only on the family and size, not on the speed, so moving
// the speed slider never reshapes the hull by itself (the "fit to speed" button does that on request).
export function defaultForm(kind, L) {
  let f = { Cp: 0.62, Cm: 0.8, lcb: -2, cwp: 0, iE: 0, wT: 0.72, tT: 0.22, rake: 0.9, sheer: 0.16, flare: 0.22, fore: 0.12 };
  if (L < 50) f = { ...f, Cp: 0.66, Cm: 0.76, lcb: -4, wT: 0.84, tT: 0.42, rake: 0.7, sheer: 0.12, flare: 0.15, fore: 0.16 };
  if (kind === 'cat') f = { ...f, Cp: 0.64, Cm: 0.74, lcb: -3, wT: 0.7, tT: 0.36 };
  if (kind === 'tri') f = { ...f, Cp: 0.6, Cm: 0.76, lcb: -2.5, wT: 0.62, tT: 0.28, rake: 0.4 };
  f.sac = new Array(NB).fill(0); f.wl = new Array(NB).fill(0); f.lock = true;
  return f;
}

// Coefficients that usually give low resistance at a Froude number (rounded trends from published design guidance,
// e.g. Saunders' optimum prismatic coefficient and the aft shift of LCB with speed). A starting point, not an optimum.
export function speedFit(Fn) {
  const tab = [[0.18, 0.54], [0.25, 0.56], [0.3, 0.59], [0.35, 0.615], [0.4, 0.635], [0.45, 0.645], [0.5, 0.65], [0.8, 0.65]];
  let Cp = tab[tab.length - 1][1];
  for (let i = 1; i < tab.length; i++) if (Fn <= tab[i][0]) { const [x0, y0] = tab[i - 1], [x1, y1] = tab[i]; Cp = y0 + ((y1 - y0) * clamp((Fn - x0) / (x1 - x0), 0, 1)); break; }
  const lcb = clamp(-(Fn - 0.2) * 12, -5, 0.5);
  return { Cp: Math.round(Cp * 1000) / 1000, lcb: Math.round(lcb * 10) / 10 };
}

// With Cwp on automatic the waterline fullness follows the sectional-area curve (k = K_AUTO) and Cwp is whatever results.
const K_AUTO = 1;
// automatic entrance half-angle (degrees): Holtrop's regression for iE, from the same form coefficients
export function iEAuto(L, B, T, Cp, Cm, Cwp, lcb) {
  const vol = Cp * Cm * L * B * T, LR = L * (1 - Cp + (0.06 * Cp * lcb) / (4 * Cp - 1));
  const e = Math.exp(-Math.pow(L / B, 0.80856) * Math.pow(1 - Cwp, 0.30484) * Math.pow(Math.max(0.01, 1 - Cp - 0.0225 * lcb), 0.6367) * Math.pow(LR / B, 0.34574) * Math.pow((100 * vol) / (L * L * L), 0.16302));
  return clamp(1 + 89 * e, 4, 30);
}
// parallel middle body (fraction of Lwl) needed for full hulls
const pmbOf = (Cp) => clamp((Cp - 0.62) * 2.2, 0, 0.26);

const cosFam = (s, p) => (s <= 0 ? 1 : s >= 1 ? 0 : Math.pow(Math.cos((Math.PI / 2) * s), 2 * p));

// The edit field: a smooth relative change made of one wide bell per handle. Bells never ripple, so an edit stays where it
// was made and fades out smoothly on both sides. Zero at the transom (its size is set by its own parameters).
const BELL = 0.14;
function editField(hs) {
  if (!hs || !hs.some((v) => v)) return null;
  return (u) => {
    let s = 0;
    for (let i = 0; i < NB; i++) if (hs[i]) { const d = (u - ST[i]) / BELL; s += hs[i] * Math.exp(-d * d); }
    return s * (1 - Math.exp(-((u / 0.07) ** 2)));
  };
}
// smooth minimum of x and 1 (rounded corner of width 2δ)
const DEL = 0.03;
const smin1 = (x) => (x <= 1 - DEL ? x : x >= 1 + DEL ? 1 : x - ((x - (1 - DEL)) ** 2) / (4 * DEL));
// σ kept inside its range with rounded corners (C1), so the clamp never shows as a crease in the hull
const sclip = (x, lo, hi) => { const d = 0.03; if (x > hi - d) x = x >= hi + d ? hi : x - ((x - (hi - d)) ** 2) / (4 * d); if (x < lo + d) x = x <= lo - d ? lo : x + ((lo + d - x) ** 2) / (4 * d); return x; };

// ---- section family ----
// One parameter σ = area / (breadth × depth), ζ = 0 at the keel and 1 at the waterline:
//   σ ≥ 2/3      y = 1 − (1 − ζ)^q, q = σ/(1 − σ)       round bilge, vertical at the waterline
//   1/2 ≤ σ < 2/3  y = λ(2ζ − ζ²) + (1 − λ)ζ             from a soft U to a straight V
//   σ < 1/2      y = ζ^r, r = 1/σ − 1                    hollow V near the forefoot
// The members join continuously, and the slope at the waterline (secSlope) is passed to the topsides so the frame line
// runs through the waterline without a corner.
const SB0 = 0.5, SB1 = 0.8; // σ range where the round-bilge and V members are blended (keeps the hull C1 along its length)
const sstep = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const shA = (z, sg) => 1 - Math.pow(1 - z, sg / (1 - sg));
const shV = (z, sg) => { if (sg >= 0.5) { const l = (sg - 0.5) * 6; return l * z * (2 - z) + (1 - l) * z; } return Math.pow(z, 1 / sg - 1); };
const slV = (sg) => (sg >= 0.5 ? 1 - (sg - 0.5) * 6 : 1 / sg - 1);
export function secShape(z, sg) {
  if (z <= 0) return 0; if (z >= 1) return 1;
  if (sg >= SB1) return shA(z, sg);
  if (sg <= SB0) return shV(z, sg);
  const bw = sstep((sg - SB0) / (SB1 - SB0));
  return bw * shA(z, sg) + (1 - bw) * shV(z, sg);
}
// slope of the frame at the waterline (in units of breadth per depth); zero for the round-bilge member
export function secSlope(sg) {
  if (sg >= SB1) return 0;
  const v = slV(sg);
  if (sg <= SB0) return v;
  return (1 - sstep((sg - SB0) / (SB1 - SB0))) * v;
}

// ---- the form ----
// o: { L, b, D, Td, F } with F the form parameters (defaultForm + edits). Returns the resolved form: curves, solver result.
export function solveForm(o) {
  const F = o.F, L = o.L, D = o.D, Td = clamp(o.Td, 0.05 * D, 0.95 * D);
  const sheer = F.sheer, rake = F.rake, Dbow = D * (1 + sheer);
  const xs = Math.max(0.6 * L, L - rake * (Dbow - Td)); // stem at the design waterline
  const Lwl = xs, Cm = F.Cm, pmb = pmbOf(F.Cp), ua = 0.5 - pmb / 2, uf = 0.5 + pmb / 2;
  const pmbw = Math.min(0.5, pmb + 0.1), uaw = 0.5 - pmbw / 2, ufw = 0.5 + pmbw / 2;
  const wT = F.wT, tT = F.tT, aT = clamp(tT * wT, 0, 0.9);
  const sac = F.sac || [], wlb = F.wl || [];
  // forefoot: quadratic Bezier from the end of the flat keel to the stem at the waterline, tangent to the raked stem above
  const uc = 1 - (rake * Td) / Lwl;
  const uff = Math.min(1 - F.fore, uc - 0.02);
  const qa_ = uff - 2 * uc + 1, qb_ = 2 * (uc - uff);
  const tF = (u) => {
    if (u <= uff) return 1;
    if (u >= 1) return 0;
    let tau;
    if (Math.abs(qa_) < 1e-9) tau = (u - uff) / qb_;
    else tau = (-qb_ + Math.sqrt(Math.max(0, qb_ * qb_ - 4 * qa_ * (uff - u)))) / (2 * qa_);
    return 1 - tau * tau;
  };
  let dA = null, dW = null; // edit fields in use (user edits plus, with the lock on, the compensation)
  // with edits the curves can rise above 1; they are then scaled back so the largest section and the beam stay exact
  const aBase = (u, pf, pa) => (u >= ua && u <= uf ? 1 : u > uf ? cosFam((u - uf) / (1 - uf), pf) : aT + (1 - aT) * cosFam((ua - u) / ua, pa));
  // forward waterline: a blend that ends at the stem with the chosen entrance half-angle iE
  const iEdeg = F.iE > 0 ? F.iE : iEAuto(Lwl, o.b, Td, F.Cp, Cm, F.cwp > 0 ? F.cwp : 0.74, F.lcb);
  const beta = clamp((Math.tan((iEdeg * Math.PI) / 180) * (1 - ufw) * Lwl) / ((o.b / 2) * (Math.PI / 2)), 0, 1);
  const wBase = (u, qf, qa) => {
    if (u >= uaw && u <= ufw) return 1;
    if (u > ufw) { const s = (u - ufw) / (1 - ufw); return (1 - beta) * cosFam(s, Math.max(0.5, qf)) + beta * cosFam(s, 0.5); }
    return wT + (1 - wT) * cosFam((uaw - u) / uaw, qa);
  };

  function station(u, S) {
    const w = Math.max(0, (wBase(u, S.qf, S.qa) * (dW ? 1 + dW(u) : 1)) / (S.nW || 1));
    const a = Math.max(0, (aBase(u, S.pf, S.pa) * (dA ? 1 + dA(u) : 1)) / (S.nA || 1));
    if (w < 1e-5 || a < 1e-6) return { a: 0, w, t: u > 0.5 ? tF(u) : 0, sg: 0.5 };
    let t;
    if (u <= 0.5) t = smin1(a / w);
    else t = tF(u);
    if (t < 1e-5) return { a: 0, w, t, sg: 0.5 };
    const sg = sclip((a * Cm) / (w * t), SIG_MIN, SIG_MAX);
    return { a: (sg * w * t) / Cm, w, t, sg };
  }
  const NI = 160;
  function integ(S) {
    let A = 0, M = 0, W = 0;
    for (let i = 0; i <= NI; i++) {
      const u = i / NI, c = i === 0 || i === NI ? 1 : i % 2 ? 4 : 2, s = station(u, S);
      A += c * s.a; M += c * s.a * u; W += c * s.w;
    }
    A /= 3 * NI; M /= 3 * NI; W /= 3 * NI;
    return { Cp: A, lcb: (M / Math.max(1e-9, A) - 0.5) * 100, Cwp: W };
  }
  const tgt = { Cp: F.Cp, lcb: F.lcb, Cwp: F.cwp > 0 ? F.cwp : null };
  // solve: pf, pa (SAC) for Cp and LCB; k (DWL fullness relative to the SAC) for Cwp
  const norm = (T) => {
    T.nA = 1; T.nW = 1;
    if (!dA && !dW) return T;
    let mA = 0, mW = 0;
    for (let i = 0; i <= 120; i++) { const u = i / 120; if (dA) mA = Math.max(mA, aBase(u, T.pf, T.pa) * (1 + dA(u))); if (dW) mW = Math.max(mW, wBase(u, T.qf, T.qa) * (1 + dW(u))); }
    T.nA = Math.max(1, mA); T.nW = Math.max(1, mW); return T;
  };
  const solveFor = (st) => {
    let S = { pf: st ? st.pf : 1, pa: st ? st.pa : 1, k: st ? st.k : 0.6 };
    S.qf = S.k * S.pf; S.qa = S.k * S.pa;
    const ev = (pf, pa, k) => { const T = norm({ pf, pa, k, qf: k * pf, qa: k * pa }); return Object.assign(T, integ(T)); };
    const solveK = () => {
      if (tgt.Cwp == null) { S.k = K_AUTO; return; }
      let lo = Math.log(0.05), hi = Math.log(4);
      for (let it = 0; it < 28; it++) { const m = (lo + hi) / 2; if (ev(S.pf, S.pa, Math.exp(m)).Cwp > tgt.Cwp) lo = m; else hi = m; }
      S.k = Math.exp((lo + hi) / 2);
    };
    for (let outer = 0; outer < 5; outer++) {
      solveK();
      // pf, pa by damped Newton on (Cp, LCB) in log space
      let x = [Math.log(S.pf), Math.log(S.pa)];
      for (let it = 0; it < 12; it++) {
        const f0 = ev(Math.exp(x[0]), Math.exp(x[1]), S.k), e = [f0.Cp - tgt.Cp, (f0.lcb - tgt.lcb) / 100];
        if (Math.abs(e[0]) < 2e-5 && Math.abs(e[1]) < 2e-5) break;
        const h = 1e-3, f1 = ev(Math.exp(x[0] + h), Math.exp(x[1]), S.k), f2 = ev(Math.exp(x[0]), Math.exp(x[1] + h), S.k);
        const J = [[(f1.Cp - f0.Cp) / h, (f2.Cp - f0.Cp) / h], [(f1.lcb - f0.lcb) / 100 / h, (f2.lcb - f0.lcb) / 100 / h]];
        const det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
        if (Math.abs(det) < 1e-12) break;
        let d0 = (J[1][1] * e[0] - J[0][1] * e[1]) / det, d1 = (-J[1][0] * e[0] + J[0][0] * e[1]) / det;
        const st = Math.max(Math.abs(d0), Math.abs(d1)); if (st > 0.6) { d0 *= 0.6 / st; d1 *= 0.6 / st; }
        x = [clamp(x[0] - d0, Math.log(0.25), Math.log(6)), clamp(x[1] - d1, Math.log(0.25), Math.log(6))];
      }
      S.pf = Math.exp(x[0]); S.pa = Math.exp(x[1]);
    }
    solveK();
    S.qf = S.k * S.pf; S.qa = S.k * S.pa;
    return norm(S);
  };
  // 1. the automatic hull: base curves solved for the targets with no edits
  let S = solveFor();
  const hasA = sac.some((v) => v), hasW = wlb.some((v) => v);
  let compA = null, compW = null;
  if (hasA || hasW) {
    if (F.lock === false) {
      // unlocked: the edits go on top of the automatic hull, and the coefficients move with them
      dA = hasA ? editField(sac) : null; dW = hasW ? editField(wlb) : null;
      S = norm(S);
    } else {
      // locked: keep the base curves and the user's edits, and restore the targets with two broad, smooth modes that
      // leave the midship section, the transom and the stem alone (a narrower correction would leave a hollow next to
      // the edit): m1 = sin²(2πu) adds or removes volume in both halves (Cp), m2 = sin(2πu)·|sin(2πu)| moves it aft or
      // forward (LCB). The dot itself is then re-placed under the finger by the editor.
      const field = (user, c) => {
        const fu = user.some((v) => v) ? editField(user) : null;
        return (u) => { const s2 = Math.sin(2 * Math.PI * u); return (fu ? fu(u) : 0) + c[0] * s2 * s2 + (c[1] || 0) * s2 * Math.abs(s2); };
      };
      const newton = (n, apply, errs) => {
        const c = new Array(n).fill(0);
        for (let it = 0; it < 10; it++) {
          apply(c); const e = errs();
          if (e.every((q) => Math.abs(q) < 1e-6)) break;
          const J = e.map(() => new Array(n).fill(0)), hs = 0.01;
          for (let j = 0; j < n; j++) { const c2 = c.slice(); c2[j] += hs; apply(c2); errs().forEach((q, r) => { J[r][j] = (q - e[r]) / hs; }); }
          let dc;
          if (n === 1) dc = [e[0] / (J[0][0] || 1e-12)];
          else { const det = J[0][0] * J[1][1] - J[0][1] * J[1][0] || 1e-12; dc = [(J[1][1] * e[0] - J[0][1] * e[1]) / det, (-J[1][0] * e[0] + J[0][0] * e[1]) / det]; }
          for (let j = 0; j < n; j++) c[j] = clamp(c[j] - dc[j], -0.8, 0.8);
        }
        apply(c); return c;
      };
      const userA = hasA ? sac : new Array(NB).fill(0);
      if (hasW) {
        if (tgt.Cwp != null) compW = newton(1, (c) => { dW = field(wlb, c); S = norm(S); }, () => [integ(S).Cwp - tgt.Cwp]);
        else { dW = editField(wlb); S = norm(S); }
      }
      // a waterline edit can shift Cp and LCB a little too (through the section limits), so this runs for both
      dA = hasA ? editField(sac) : null;
      compA = newton(2, (c) => { dA = field(userA, c); S = norm(S); }, () => { const g = integ(S); return [g.Cp - tgt.Cp, (g.lcb - tgt.lcb) / 100]; });
      // clean up what is left with a last small pass on the base curves
      const g = integ(S);
      if (Math.abs(g.Cp - tgt.Cp) > 2e-5 || Math.abs(g.lcb - tgt.lcb) > 2e-3 || (tgt.Cwp != null && Math.abs(g.Cwp - tgt.Cwp) > 2e-5)) S = solveFor(S);
    }
  }
  const got = integ(S);
  return { iE: iEdeg, beta, L, D, Td, xs, Lwl, Cm, rake, sheer, Dbow, uff, uc, aT, wT, tT, S, got, tgt, compA, compW, station: (u) => station(u, S), tF, flare: F.flare };
}

// A hull part built from the form. o: { L, b, D, x0, y0, z0, Td, F }. Same interface as makePart in hull.js.
export function makeFormPart(o) {
  const p = Object.assign({ x0: 0, y0: 0, z0: 0 }, o);
  const R = solveForm({ L: p.L, b: p.b, D: p.D, Td: p.Td, F: p.F });
  const L = p.L, D = p.D, b2 = p.b / 2, Td = R.Td, xs = R.xs, rake = R.rake;
  const gam = clamp(1 - 1.2 * R.flare, 0.25, 1);
  const NX = 321, dx = L / (NX - 1);
  const ZK = new Float64Array(NX), BW = new Float64Array(NX), SG = new Float64Array(NX), BD = new Float64Array(NX), ZD = new Float64Array(NX);
  const wAt = (u) => R.station(u).w;
  const smax = (a, b, e) => (a + b + Math.sqrt((a - b) * (a - b) + e * e)) / 2;
  for (let i = 0; i < NX; i++) {
    const x = i * dx;
    if (x <= xs) {
      const s = R.station(x / xs);
      BW[i] = b2 * s.w; ZK[i] = Td * (1 - s.t); SG[i] = s.sg;
    } else {
      BW[i] = 0; ZK[i] = rake > 1e-6 ? Td + (x - xs) / rake : 1e9; SG[i] = 0.5;
    }
    const ud = x / L;
    const deck = b2 * Math.pow(Math.max(0, wAt(Math.min(1, ud * 1.0))), gam);
    // deck edge never inside the waterline; the rounding fades out towards the full beam so the beam stays exactly B
    const ee = 0.02 * b2 * Math.min(1, 5 * (1 - Math.max(deck, BW[i]) / b2)) + 1e-9;
    BD[i] = Math.min(b2, smax(deck, BW[i], ee));
    ZD[i] = D * (1 + R.sheer * Math.pow(Math.max(0, (ud - 0.5) / 0.5), 2));
  }
  const look = (A, x) => { const f = clamp(x / dx, 0, NX - 1), i = Math.min(NX - 2, Math.floor(f)), t = f - i; return A[i] + (A[i + 1] - A[i]) * t; };
  const deckH = (u) => D * (1 + R.sheer * Math.pow(Math.max(0, (u - 0.5) / 0.5), 2));
  const stemX = (z) => {
    if (z >= Td) return Math.min(L, xs + rake * (z - Td));
    const tau = Math.sqrt(Math.max(0, z / Td));
    return xs * ((1 - tau) * (1 - tau) * R.uff + 2 * tau * (1 - tau) * R.uc + tau * tau);
  };
  function hb(x, z) {
    if (x < 0 || x > L) return 0;
    const zk = look(ZK, x);
    if (z < zk) return 0;
    const zd = look(ZD, x);
    if (z > zd + 1e-9) return 0;
    if (x > xs && x > stemX(z) + 1e-9) return 0;
    const bw = look(BW, x);
    if (z <= Td) {
      if (bw <= 0) return 0;
      const dep = Td - zk; if (dep <= 1e-9) return bw;
      return bw * secShape((z - zk) / dep, look(SG, x));
    }
    const z0 = Math.max(Td, zk), bd = look(BD, x), H = zd - z0;
    if (H <= 1e-9) return bw;
    // quadratic from the waterline (same slope as the frame below it) out to the deck edge, never turning inwards
    const dep = Td - zk, h = z - z0;
    let sl = bw > 0 && dep > 1e-9 ? (bw * secSlope(look(SG, x))) / dep : 0;
    // flare: (bd − bw)·e², plus a term that carries the frame's waterline slope a short way up and then fades out
    const cap = (1.2 * Math.max(0, bd - bw)) / H, ep = 0.15 * cap + 1e-6;
    sl = (sl + cap - Math.sqrt((sl - cap) * (sl - cap) + ep * ep)) / 2; // smooth minimum: no crease where the cap starts
    const e = h / H, f = 1 - e;
    return bw + (bd - bw) * e * e + sl * H * e * f * f * f * f;
  }
  const keel = (u) => Math.min(look(ZK, u * L), deckH(u));
  // entrance half-angle of the design waterline (chord over the last 5% of Lwl), degrees
  const iE = (Math.atan((b2 * wAt(0.98)) / (0.02 * xs)) * 180) / Math.PI;
  const info = { iEset: R.iE, beta: R.beta, Td, Lwl: xs, xs, target: R.tgt, got: R.got, Cm: R.Cm, iE, aT: R.aT, solver: R.S, uff: R.uff };
  // waterline extent at a draught (exact, for the coefficients)
  const lwlAt = (T) => { let xa = 0; if (T < look(ZK, 0)) { let lo = 0, hi = xs * 0.5; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (look(ZK, m) > T) lo = m; else hi = m; } xa = hi; } return [xa, stemX(T)]; };
  return Object.assign(p, { hb, deckH, keel, stemX, lwlAt, form: info, curves: { station: R.station, xs } });
}
