// Stage 3: a game of incoming anti-ship missiles and the ship's layered defence, then the ship's own strike.
// Everything here is a game rule with round, made-up odds. It is not the performance of any real weapon or ship.
// The physics it does use is plain: the radar horizon (how early a sea-skimming missile can be seen), the missile's
// speed (how many seconds each layer gets), the ship's size (how many hits it takes) and its GM (how far it heels
// when a hit floods a compartment).
import { ITEMS } from './data.js';
import { classOf, kitOf } from './classes.js';

// the two kinds of threat: a subsonic sea-skimmer and a supersonic one that is harder to hit
export const THREATS = {
  sub: { v: 290, alt: 5, pk: 1, ciwsT: 2.5 },
  sup: { v: 850, alt: 10, pk: 0.7, ciwsT: 4 }
};
export const RAIDS = [4, 8, 16, 24];

// radar: how far down to the horizon it really sees, how quickly it reacts and how many targets it can guide missiles at
const RADAR = {
  navrad: { see: 0.6, react: 30, ch: 0, pk: 0 },
  radar2d: { see: 0.85, react: 15, ch: 2, pk: 0.55 },
  aesa: { see: 1, react: 6, ch: 3, pk: 0.65 },
  spy: { see: 1, react: 4, ch: 4, pk: 0.7 }
};

// standard radar horizon with the usual 4/3 earth: 4.12 (sqrt(h radar) + sqrt(h target)) km
export const horizonKm = (hR, hT) => 4.12 * (Math.sqrt(Math.max(0, hR)) + Math.sqrt(Math.max(0, hT)));

// what the ship carries that matters in this game
export function arms(d) {
  const K = classOf(d), type = K ? K.v.type : 'combatant';
  const a = { type, cells: 0, ciws: 0, ram: 0, ssm: 0, decoy: false, radar: 'navrad', aew: false, jets: 0, aa: 0, guns: 0, cal: 0, tubes: 0, armour: 1, torp: 0, lam: 0 };
  if (type === 'combatant') {
    const eq = d.eq || {};
    Object.entries(eq).forEach(([s, v]) => (Array.isArray(v) ? v : [v]).forEach((id) => {
      const it = ITEMS[id]; if (!it) return;
      if (it.kind === 'vls') a.cells += it.cells;
      if (it.kind === 'ciws') a.ciws++;
      if (it.kind === 'sam') a.ram++;
      if (it.kind === 'ssm') a.ssm += it.n;
      if (it.kind === 'decoy') a.decoy = true;
      if (it.kind === 'tt') a.torp = 6;
      if (s === 'M') a.radar = it.kind === 'spy' ? 'spy' : it.kind === 'aesa' ? 'aesa' : it.kind === 'radar' ? 'radar2d' : 'navrad';
    }));
  } else if (type === 'carrier') {
    const df = kitOf(d, 'def');
    a.ciws = df.c; a.ram = df.m; a.decoy = true; a.aew = true; a.jets = kitOf(d, 'air').n;
    a.radar = K.v.look && K.v.look.flat ? 'aesa' : 'radar2d';
  } else if (type === 'lhd') {
    const ak = kitOf(d, 'air'), n = Math.round(K.v.look.spots * 2.2);
    a.ciws = 2; a.ram = 2; a.decoy = true; a.radar = 'radar2d'; a.jets = Math.round(n * ak.j);
  } else if (type === 'bb') {
    const k = kitOf(d, 'refit');
    a.aa = k.aa; a.armour = 2.6; a.guns = 9; a.cal = K.v.look && K.v.look.style === 'heavy' ? 460 : 406;
    a.radar = 'radar2d';
    if (k.mis) { a.ciws = 4; a.decoy = true; a.ssm = 16; a.lam = 32; }
  } else if (type === 'sub') {
    a.tubes = 6; a.torp = 6; a.cells = (kitOf(d, 'vls') || {}).n || 0;
  }
  return a;
}

// shoot at a group of `n` targets with `shots` engagements, each killing with chance `pk`; a miss can be shot at again
function layer(n, shots, pk) {
  let s = n, k = 0, left = Math.max(0, shots);
  while (left > 1e-6 && s > 1e-6 && pk > 0) { const e = Math.min(s, left); k += e * pk; s -= e * pk; left -= e; }
  return k;
}


// defend against a raid: returns each layer with what it stopped and why
export function defend(d, r, o) {
  const A = arms(d), Th = THREATS[o.threat] || THREATS.sub, Rd = RADAR[A.radar] || RADAR.navrad;
  const hR = Math.max(4, o.hR || d.D);
  const RhKm = horizonKm(hR, Th.alt), detKm = RhKm * Rd.see;
  const L = [];
  let n = o.n;
  const push = (id, killed, info) => { killed = Math.min(n, Math.max(0, killed)); L.push(Object.assign({ id, in: n, killed }, info)); n -= killed; };
  // combat air patrol: fighters meet the aircraft that carry the missiles before they launch (only when the enemy is far)
  if (A.jets > 0 && o.range === 'far') {
    const f = Math.min(0.6, A.jets / 140);
    push('cap', o.n * f, { jets: A.jets, f });
  }
  const tReact = A.aew ? Math.min(Rd.react, 3) : Rd.react;
  // long-range missiles from the vertical launchers, between the radar horizon and 8 km
  const lrSam = A.type === 'sub' ? 0 : Math.floor(A.cells * 0.7);
  if (lrSam > 0 && Rd.ch > 0) {
    const win = Math.max(0, ((detKm - 8) * 1000) / Th.v - tReact), eng = Math.min((Rd.ch * win) / 12, lrSam / 2);
    const pk = 1 - Math.pow(1 - Rd.pk * Th.pk, 2);
    push('lr', layer(n, eng, pk), { win, eng, pk, sam: lrSam, detKm, hR });
  } else L.push({ id: 'lr', in: n, killed: 0, none: true, why: A.cells ? 'radar' : 'cells', detKm, hR });
  // short-range launchers, from 9 km to 1.5 km, one missile every 3 seconds each, 21 in a launcher
  if (A.ram > 0) {
    const win = Math.max(0, Math.min(9, detKm) - 1.5) * 1000 / Th.v - (n === o.n && !lrSam ? tReact : 0), eng = Math.min(A.ram * Math.max(0, win) / 3, A.ram * 21);
    push('sr', layer(n, eng, 0.75 * Th.pk), { win, eng, pk: 0.75 * Th.pk, mounts: A.ram });
  } else L.push({ id: 'sr', in: n, killed: 0, none: true });
  // close-in guns in the last 1.5 km: one mount covers one side, so two or more are needed all round
  if (A.ciws > 0) {
    const per = Math.max(1, Math.floor(1500 / Th.v / Th.ciwsT * 2) / 2), eff = A.ciws >= 2 ? A.ciws * 0.75 : 0.5;
    push('ciws', layer(n, per * eff, 0.55 * Th.pk), { per, eff, pk: 0.55 * Th.pk, mounts: A.ciws });
  } else L.push({ id: 'ciws', in: n, killed: 0, none: true });
  // old anti-aircraft guns: made for aircraft, poor against a missile
  if (A.aa > 0) { const p = Math.min(0.35, A.aa / 2800) * Th.pk; push('aa', n * p, { p, aa: A.aa }); }
  // decoys: harder to hide a big ship behind a cloud of chaff
  const disp = r.disp || r.sub || 1000;
  if (A.decoy) { const p = 0.3 * Math.min(1, Math.pow(4000 / disp, 0.25)); push('decoy', n * p, { p }); } else L.push({ id: 'decoy', in: n, killed: 0, none: true });
  const hits = n;
  // how many hits put it out of the fight: grows with the square root of size, much more with armour
  const hOut = Math.max(1, 0.5 * Math.sqrt(disp / 1000)) * A.armour;
  // a hit floods about one compartment off the centre line (a game value that grows with the ship), armour keeps some of it out
  const GM = r.GM || 1, flood = 60 * Math.sqrt(disp / 1000) * (A.armour > 1 ? 0.6 : 1);
  const heel = hits > 0.05 ? (Math.atan((flood * hits * (d.B / 6)) / (disp * Math.max(0.05, GM))) * 180) / Math.PI : 0;
  const state = hits < 0.05 ? 0 : hits < hOut * 0.34 ? 1 : hits < hOut ? 2 : 3;
  return { A, layers: L, raid: o.n, hits, hOut, heel, flood, state, detKm, RhKm, hR, threat: o.threat, v: Th.v, t: (detKm * 1000) / Th.v };
}

// the made-up enemy: two frigates, each with a 2D search radar, room for four missile engagements in the time it has, and one close-in gun
export const ENEMY = { ships: 2, eng: 4, pk: 0.5, ciws: 1, hOut: 1.5, decoy: 0.25 };

// strike back: what the ship can send at the enemy and how much gets through
export function strike(d, r, o) {
  const A = arms(d), out = { A, kind: null, salvo: 0, layers: [], hits: 0, kills: 0 };
  if (A.type === 'sub') {
    // salvos of six torpedoes from the tubes while torpedoes last; after each salvo the enemy may find the boat,
    // which ends the attack. Stowage grows with the hull (one torpedo for every 300 t submerged, a game value), being
    // found grows with speed, size and a missile launch. Torpedoes cannot be shot down; decoys and misses stop them.
    const subm = r.sub || 3750, kn = o.subV || 8, stow = Math.max(6, Math.floor(subm / 300));
    const pSpeed = kn <= 5 ? 0.06 : kn <= 8 ? 0.12 : 0.25, /* game values */ pSize = Math.sqrt(subm / 3750), useCells = A.cells > 0 && o.useCells !== false;
    const salvos = [];
    let left = stow, alive = 1, found = 0, torp = 0;
    for (let i = 0; left > 0 && i < 4; i++) {
      const n = Math.min(A.tubes, left), p = Math.min(0.9, pSpeed * pSize + (i === 0 && useCells ? 0.2 : 0));
      salvos.push({ n, alive, p }); torp += n * alive; left -= n; found += alive * p; alive *= 1 - p;
    }
    out.kind = 'torp'; out.stow = stow; out.salvos = salvos; out.torp = torp; out.found = found; out.kn = kn; out.subm = subm; out.pSize = pSize;
    const dec = torp * 0.35, miss = (torp - dec) * 0.75;
    out.layers = [{ id: 'edecoy', in: torp, killed: dec }, { id: 'miss', in: torp - dec, killed: miss }];
    let mh = 0;
    if (useCells) {
      // missiles from the launcher cells, taken in this game as anti-ship missiles, go through the enemy's defence
      let n = A.cells; const ml = [];
      const lr = layer(n, ENEMY.eng * ENEMY.ships, ENEMY.pk); ml.push({ id: 'elr', in: n, killed: lr }); n -= lr;
      const cw = layer(n, ENEMY.ciws * ENEMY.ships * 0.75, 0.55); ml.push({ id: 'eciws', in: n, killed: cw }); n -= cw;
      const dc = n * ENEMY.decoy; ml.push({ id: 'edecoy', in: n, killed: dc }); n -= dc;
      out.mLayers = ml; mh = n; out.cells = A.cells;
    } else out.cells = 0;
    out.cellsHeld = A.cells > 0 && !useCells;
    out.tHits = torp - dec - miss; out.mHits = mh; out.hits = out.tHits + mh; out.salvo = torp + (useCells ? A.cells : 0);
    out.kills = Math.min(ENEMY.ships, out.hits / ENEMY.hOut);
    return out;
  } else if (A.type === 'bb' && !A.ssm) {
    if (o.range === 'far') { out.kind = 'outranged'; out.gunKm = A.cal > 420 ? 42 : 38; return out; }
    // guns at 25 km for three minutes: two rounds a gun a minute, 3% of shells hit; shells cannot be shot down
    out.kind = 'guns'; out.salvo = A.guns * 2 * 3; out.hits = out.salvo * 0.03 * (A.cal > 420 ? 1.15 : 1);
  } else {
    let salvo = A.ssm;
    if (A.jets > 0 && o.range === 'far') { out.air = Math.round(A.jets * 0.25); salvo += out.air * 2; }
    out.salvo = salvo; out.kind = salvo ? 'missiles' : 'none';
    if (!salvo) return out;
    let n = salvo;
    const lr = layer(n, ENEMY.eng * ENEMY.ships, ENEMY.pk); out.layers.push({ id: 'elr', in: n, killed: lr }); n -= lr;
    const cw = layer(n, ENEMY.ciws * ENEMY.ships * 0.75, 0.55); out.layers.push({ id: 'eciws', in: n, killed: cw }); n -= cw;
    const dc = n * ENEMY.decoy; out.layers.push({ id: 'edecoy', in: n, killed: dc }); n -= dc;
    out.hits = n;
  }
  out.kills = Math.min(ENEMY.ships, out.hits / ENEMY.hOut);
  return out;
}

// one played-out raid for the 3D view: the fate of each missile, whole numbers that add up to the raid (largest remainder)
export function plan(res) {
  const rows = res.layers.filter((l) => l.killed > 0).map((l) => ({ id: l.id, x: l.killed })).concat([{ id: 'hit', x: res.hits }]);
  rows.forEach((q) => { q.k = Math.floor(q.x + 1e-9); q.f = q.x - q.k; });
  let left = res.raid - rows.reduce((s, q) => s + q.k, 0);
  rows.slice().sort((a, b) => b.f - a.f).forEach((q) => { if (left > 0) { q.k++; left--; } });
  const fates = [];
  rows.forEach((q) => { for (let i = 0; i < q.k; i++) fates.push(q.id); });
  return fates;
}
