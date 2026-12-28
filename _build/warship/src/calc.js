// Concept-stage weight, power, fuel and stability estimate.
import { ITEMS, PROP } from './data.js';
import { buildParts, hydroTable, solveTab } from './hull.js';
import { formCoefs, holtrop } from './resist.js';
import { defaultForm } from './form.js';

const RHO = 1025, NU = 1.19e-6, G = 9.81;

// Resistance: ITTC-57 friction with form factor + an empirical wave term in Froude number, scaled by slenderness.
export function resistance(h, Vkn, kind) {
  const V = Vkn * 0.5144, L = Math.max(h.Lwl, 1);
  const Fn = V / Math.sqrt(G * L), Re = V * L / NU;
  const Cf = 0.075 / Math.pow(Math.log10(Re) - 2, 2);
  const k = kind === 'cat' ? 0.25 : kind === 'tri' ? 0.2 : 0.15;
  const nh = kind === 'cat' ? 2 : 1;
  const volMain = kind === 'tri' ? h.V * 0.85 : h.V / nh;
  const slend = Math.cbrt(volMain) / L;
  let Cw = Fn < 0.5 ? 4.2e-3 * Math.pow(Fn / 0.5, 3) : 4.2e-3 * Math.pow(0.5 / Fn, 2);
  const sf = Math.pow(slend / 0.125, 2), sfx = Fn <= 0.5 ? sf : 1 + (sf - 1) * Math.max(0, (1 - Fn) / 0.5);
  Cw *= sfx * (kind === 'mono' || Fn > 0.7 ? 1 : 1.1);
  const Cs = Fn > 0.9 && kind === 'mono' ? 5e-4 : 0; // spray / appendages at high speed
  const Ct = Cf * (1 + k) + 4e-4 + Cw + Cs;
  const R = 0.5 * RHO * h.S * V * V * Ct;
  return { Fn, Cf, Cw, Ct, R, PE: R * V / 1000 }; // PE in kW
}

// Monohulls: Holtrop–Mennen up to Fn 0.55 (it responds to the drawn lines: Cp, LCB, entrance angle, transom),
// blended into the empirical model by Fn 0.7, where Holtrop is no longer valid. Multihulls: empirical model.
export function resistanceAt(parts, h, Vkn, kind) {
  const e = resistance(h, Vkn, kind);
  if (kind !== 'mono') return Object.assign(e, { method: 'emp' });
  const V = Vkn * 0.5144, H = holtrop(V, formCoefs(parts, h)), PH = (H.R * V) / 1000;
  const t = Math.min(1, Math.max(0, (e.Fn - 0.55) / 0.15));
  return Object.assign(e, { PE: PH * (1 - t) + e.PE * t, R: H.R * (1 - t) + e.R * t, method: t === 0 ? 'holtrop' : t === 1 ? 'emp' : 'blend' });
}

// Form parameters of a design: the family defaults with the user's changes on top (null for older saved designs).
export function fullForm(d) {
  if (d.hv !== 2) return null;
  const f = defaultForm(d.hull, d.L), u = d.form || {};
  for (const k in u) f[k] = Array.isArray(u[k]) ? u[k].slice() : u[k];
  return f;
}

// The generated hull is laid out on a design waterline. It is set to the waterline the ship actually floats at, found
// from the weights: a quick pass for a first guess, then full passes (secant steps on the draught) until the design and
// floating waterlines agree within 0.1%, so the coefficients asked for are the ones the loaded ship has.
export function compute(d) {
  const F = fullForm(d);
  if (!F) return computeWith(d, buildParts(d.hull, d.L, d.B, d.D, d.lines));
  const run = (Td, fast) => computeWith(fast ? Object.assign({}, d, { _fast: true }) : d, buildParts(d.hull, d.L, d.B, d.D, null, { F, Td }));
  let Td = d._Td || d.D * (d.hull === 'mono' ? 0.45 : 0.55);
  if (d._fast) {
    // while dragging or searching sizes: one quick pass from the last known draught is enough
    if (!d._Td) Td = run(Td, true).h.T;
    const r = run(Td, true); r.Td = Td; r.form = r.parts[0].form; r.F = F; return r;
  }
  if (!d._Td) Td = run(Td, true).h.T;
  let r = run(Td, false), prev = null;
  for (let it = 0; it < 5 && Math.abs(r.h.T - Td) > 0.001 * Td; it++) {
    // g(Td) = T(Td) − Td; secant once two points are known, otherwise a plain substitution
    const g = r.h.T - Td;
    let next = r.h.T;
    if (prev && Math.abs(g - prev.g) > 1e-9) next = Td - (g * (Td - prev.Td)) / (g - prev.g);
    prev = { Td, g };
    Td = Math.min(d.D * 0.95, Math.max(d.D * 0.05, next));
    r = run(Td, false);
  }
  r.Td = Td; r.form = r.parts[0].form; r.F = F;
  return r;
}

function computeWith(d, parts) {
  const P = PROP[d.prop];
  const Beff = d.hull === 'cat' ? 0.72 * d.B : d.hull === 'tri' ? 0.45 * d.B : d.B;
  const LBD = d.L * Beff * d.D;
  const steel = d.L >= 55 && d.hull === 'mono'; // small craft and multihulls: aluminium
  // kStruct: structural density relative to a frigate (classes.js sets it for volume ships such as amphibious ships)
  const Cs = (steel ? 0.075 : 0.05) * (d.kStruct || 1);
  const machK = 0.4 + 0.6 * Math.min(1, d.L / 80); // small craft use light high-speed engines
  // equipment list
  const eq = [];
  for (const k in d.eq) {
    const v = d.eq[k];
    (Array.isArray(v) ? v : [v]).forEach((id) => { if (id && id !== 'none' && ITEMS[id]) eq.push({ slot: k, id, ...ITEMS[id] }); });
  }
  // ship-type extras (armour, turrets, air wing, aviation fuel…), see classes.js: { w, z (m above keel), kw, crew, dw (deadweight) }
  const ex = d.extra || [];
  const exL = ex.filter((e) => !e.dw), exD = ex.filter((e) => e.dw);
  const eqW = eq.reduce((s, e) => s + e.w, 0), exW = exL.reduce((s, e) => s + e.w, 0), eqKW = eq.reduce((s, e) => s + e.kw, 0) + ex.reduce((s, e) => s + (e.kw || 0), 0), eqCrew = eq.reduce((s, e) => s + e.crew, 0) + ex.reduce((s, e) => s + (e.crew || 0), 0);
  const exDW = exD.reduce((s, e) => s + e.w, 0);
  const tab = d._fast ? hydroTable(parts, d.D * 1.25, 18, 28, 14) : hydroTable(parts, d.D * 1.25);
  let disp = Math.max(5, 0.42 * LBD * 1.025 * 0.5), h = null, r = null;
  for (let it = 0; it < 9; it++) {
    h = solveTab(tab, disp);
    const rMax = resistanceAt(parts, h, d.vmax, d.hull), rCr = resistanceAt(parts, h, d.vcr, d.hull);
    const Pinst = (rMax.PE / P.eta) * 1.15; // 15% margin
    const Pcr = (rCr.PE / P.eta) * 1.15;
    const crewBase = d.crewless ? 0 : Math.round(6 + 0.018 * disp);
    const crew = d.crewless ? 0 : crewBase + eqCrew;
    const hotel = 40 + 0.22 * disp + crew * 2.5;
    const elecPeak = (hotel + eqKW) * 1.2;
    const genEach = Math.max(20, Math.ceil(elecPeak / 2 / 10) * 10); // two gensets each covering half, plus one spare
    const nGen = d.L < 30 ? 2 : 3;
    const hours = d.range / d.vcr;
    const fuel = ((Pcr + 0.6 * (hotel + eqKW * 0.5)) * P.sfc * hours / 1e6) * 1.1;
    const W = {
      struct: Cs * LBD,
      outfit: (steel ? 0.042 : 0.032) * LBD * (d.kStruct || 1),
      mach: P.tPerMW * machK * Pinst / 1000 + 1,
      elec: 0.045 * genEach * nGen + 1,
      equip: eqW,
      special: exW,
      accom: crew * 1.3
    };
    W.margin = 0.08 * (W.struct + W.outfit + W.mach + W.elec + W.equip + W.special + W.accom);
    const light = W.struct + W.outfit + W.mach + W.elec + W.equip + W.special + W.accom + W.margin;
    const dwt = { fuel, crew: crew * 0.3 + crew * 0.03 * Math.min(45, hours / 24), water: crew * 0.15 * 10, misc: 0.01 * light + exDW };
    const dw = dwt.fuel + dwt.crew + dwt.water + dwt.misc;
    const nd = light + dw;
    r = { W, dwt, light, dw, disp: nd, Pinst, Pcr, rMax, rCr, crew, hotel, elecPeak, genEach, nGen, fuel, hours };
    if (Math.abs(nd - disp) < 0.2) { disp = nd; break; }
    disp = 0.5 * disp + 0.5 * nd;
  }
  h = solveTab(tab, r.disp);
  r.h = h; r.parts = parts; r.eq = eq; r.extra = ex;
  // vertical centre of gravity
  const D = d.D, supH = d.L < 50 ? 2.6 : d.L < 100 ? 5.4 : 8;
  const items = [
    [r.W.struct, 0.6 * D + 0.08 * supH], [r.W.outfit, 0.62 * D], [r.W.mach, 0.33 * D], [r.W.elec, 0.45 * D],
    [r.W.accom, 0.8 * D], [r.W.margin, 0.62 * D], [r.dwt.fuel, 0.22 * D], [r.dwt.crew + r.dwt.water + r.dwt.misc, 0.5 * D]
  ];
  ex.forEach((e) => items.push([e.w, e.z]));
  eq.forEach((e) => {
    let z = D + e.h;
    if (e.slot === 'M') z = D + supH + Math.min(18, 0.07 * d.L) * 0.8 + e.h;
    if (e.slot === 'BR' || e.slot === 'H') z = D + supH * 0.8 + e.h;
    if (e.kind === 'sonar') z = 0.1 * D;
    items.push([e.w, z]);
  });
  const wsum = items.reduce((s, [w]) => s + w, 0);
  r.KG = items.reduce((s, [w, z]) => s + w * z, 0) / wsum + 0.25; // + design margin
  r.GM = h.KB + h.BM - r.KG - 0.1; // free surface allowance
  r.Cb = h.V / Math.max(1e-6, h.Lwl * h.Bwl * h.T);
  r.freeboard = D - h.T;
  r.Fn = r.rMax.Fn;
  r.kwPerT = r.Pinst / r.disp;
  r.endurance = r.hours / 24;
  r.checks = checks(d, r);
  return r;
}

function checks(d, r) {
  const out = [];
  const add = (id, ok, val, warn) => out.push({ id, ok, val, warn: !!warn });
  const fbMin = Math.max(0.5, 0.012 * d.L + 0.4);
  add('sink', !r.h.sunk && r.h.T < d.D * 0.8, r.h.T);
  add('freeboard', r.freeboard >= fbMin, fbMin);
  const gmMin = Math.max(0.35, 0.045 * (d.hull === 'mono' ? d.B : d.B * 0.3));
  add('gm', r.GM >= gmMin, gmMin, d.hull === 'mono' && r.GM > 0.16 * d.B);
  add('power', r.kwPerT < 45, r.kwPerT, r.kwPerT > 30);
  const fnWarn = d.hull === 'mono' && d.L > 60 && r.Fn > 0.6;
  add('speed', !fnWarn, r.Fn, r.Fn > 0.45 && r.Fn < 0.6 && d.L > 60);
  const af = d.eq.AF;
  const avOk = af === 'heli' ? d.L >= 90 && d.B >= 12.5 : af === 'helideck' ? d.L >= 70 : af === 'uav' ? d.L >= 38 : true;
  add('aviation', avOk, af);
  add('fuel', r.fuel / r.disp < 0.25, r.fuel / r.disp, r.fuel / r.disp > 0.18);
  // open deck space: every deck-mounted item plus 2 m access around it must fit in about 62% of the length
  // (the rest is bow, deckhouse and stern). Mast, bridge-roof, hangar-roof, side and sonar items use no deck length.
  const need = r.eq.filter((e) => ['A', 'B', 'M1', 'M2', 'AF'].includes(e.slot)).reduce((s, e) => s + e.len + 2, 0);
  const avail = 0.62 * d.L * (d.hull === 'mono' ? 1 : 1.1);
  add('space', need <= avail, { need, avail }, need > 0.9 * avail);
  return out;
}
