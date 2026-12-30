// Pirate ship with a keyboard switch hidden in its belly. Units mm, z up, the bow (with the face) looks to -y.
// It prints as two pieces: the ship (body) with a 14 mm switch socket, and the mast, which is a real MX keycap.
// Everything is solid modelling with manifold-3d, so each result is a closed mesh by construction;
// check.mjs re-checks that from the exported file and measures wall thickness.
import { GLYPHS } from './glyphs.js';

export const SAILS = ['skull', 'heart', 'star', 'double'];
export const BOWS = ['octopus', 'cannon', 'chest', 'parrot'];
export const STERNS = ['flag', 'hat', 'palm', 'wheel'];
// Slot of each printed colour. 'white' and 'dark' are the eyes and the foam.
export const SLOTS = ['sea', 'white', 'hull', 'trim', 'sail', 'mark', 'item', 'dark'];

// Clearances: 1 tight, 2 normal, 3 loose. POST is added to the cross slot, SOCKET is the square hole for the switch
// (nominal 14.0; printed holes come out small, so normal is 14.2).
export const POST = [0.1, 0.2, 0.3], SOCKET = [14.0, 14.2, 14.4];
const POST_R = 2.85, SLOT_H = 4.2, CEIL = 5.0;
// MX switch: 1.5 plate, 5.0 body + 3.3 pins below the plate top, 6.6 housing + 3.6 stem above it (18.5 in all), 4.0 travel.
const PLATE = 10.4, BELOW = 9.0;
export const CAP_REST = PLATE + 6.6, TRAVEL = 4;

let W = null, arena = [];
/** Keep every intermediate solid in a list so WASM memory can be freed after each part. */
export function setup(wasm) {
  W = wasm;
  if (wasm.__tracked) return;
  wasm.__tracked = true;
  const classes = [wasm.Manifold, wasm.CrossSection], skip = ['constructor', 'delete', 'deleteLater', 'isDeleted', 'isAliasOf', 'clone'];
  const track = (r) => { if (Array.isArray(r)) r.forEach(track); else if (r && classes.some((c) => r instanceof c)) arena.push(r); };
  const wrap = (o, k) => {
    const f = o[k];
    if (typeof f !== 'function' || k.startsWith('_') || skip.includes(k)) return;
    o[k] = function (...x) { const r = f.apply(this, x); track(r); return r; };
  };
  // the methods live on the prototype of real instances, not on wasm.Manifold.prototype
  for (const one of [wasm.Manifold.cube(1), wasm.CrossSection.circle(1, 8)]) {
    const p = Object.getPrototypeOf(one); one.delete();
    for (const k of Object.getOwnPropertyNames(p)) wrap(p, k);
  }
  for (const c of classes) for (const k of ['cube', 'sphere', 'cylinder', 'union', 'hull', 'circle', 'square', 'extrude', 'revolve']) if (typeof c[k] === 'function') wrap(c, k);
}
const kill = (m) => { if (!m.isDeleted()) m.delete(); };
/** Free loose solids made outside build(), e.g. moved copies. */
export const sweep = () => { const keep = cachedSet(); for (const m of arena) if (!keep.has(m)) kill(m); arena = []; };
/** Run f, keep only the solids it returns, free the rest. */
function scoped(f) {
  const outer = arena; arena = [];
  const r = f(), keep = new Set(Array.isArray(r) ? r.map((p) => p.m || p) : [r]);
  const mine = new Set(arena); arena = outer;
  for (const m of mine) if (!keep.has(m)) kill(m);
  return r;
}

/* ---------- small helpers ---------- */
const M = () => W.Manifold, C = () => W.CrossSection;
const rad = (d) => d * Math.PI / 180;
const ball = (x, y, z, r, sx = 1, sy = 1, sz = 1, n = 28) => M().sphere(r, n).scale([sx, sy, sz]).translate([x, y, z]);
const cyl = (x, y, z, h, r0, r1 = r0, n = 32) => M().cylinder(h, r0, r1, n).translate([x, y, z]);
const all = (list) => M().union(list);
/** Rounded box: hull of 8 small spheres. */
function rbox(x0, x1, y0, y1, z0, z1, r) {
  const b = [];
  for (const x of [x0 + r, x1 - r]) for (const y of [y0 + r, y1 - r]) for (const z of [z0 + r, z1 - r]) b.push(M().sphere(r, 16).translate([x, y, z]));
  return M().hull(b);
}
/** Round-ended thick line through 2D points. */
function stroke(pts, w) {
  const dots = pts.map((p) => C().circle(w / 2, 16).translate(p)), seg = [];
  for (let i = 1; i < dots.length; i++) seg.push(C().hull([dots[i - 1], dots[i]]));
  return C().union(seg);
}
/** 2D shape in (x,z) → solid from y0 to y1. */
const plateXZ = (cs, y0, y1) => cs.extrude(y1 - y0).rotate([90, 0, 0]).translate([0, y1, 0]);
/** Closed solid from horizontal rings of equal length. */
function loft(rings) {
  const n = rings[0].length, v = [], t = [];
  for (const r of rings) for (const p of r) v.push(p[0], p[1], p[2]);
  const mid = (r) => { const c = [0, 0, 0]; for (const p of r) for (let k = 0; k < 3; k++) c[k] += p[k] / n; v.push(...c); return v.length / 3 - 1; };
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n;
    t.push(a, b, d, a, d, c);
  }
  const lo = mid(rings[0]), hi = mid(rings[rings.length - 1]), o = (rings.length - 1) * n;
  for (let i = 0; i < n; i++) { t.push(lo, (i + 1) % n, i); t.push(hi, o + i, o + (i + 1) % n); }
  const m = new W.Manifold(new W.Mesh({ numProp: 3, vertProperties: new Float32Array(v), triVerts: new Uint32Array(t) }));
  arena.push(m); return m;
}
const pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;

/* ---------- keycap base: a square of sea ---------- */
function rsq(h, r, z, n = 160) { // rounded square ring, half width h
  const out = [];
  for (let i = 0; i < n; i++) {
    const q = 2 * Math.PI * i / n, c = Math.cos(q), s = Math.sin(q), e = 2 / (2 + 9 * (1 - r));
    const x = h * pw(c, e), y = h * pw(s, e);
    out.push([x, y, typeof z === 'function' ? z(q) : z]);
  }
  return out;
}
export const post = (fit) => { // stem post with the MX cross slot, open at z = 0
  const s = POST[fit - 1], bars = [[4.03 + s, 1.25 + s / 3], [1.15 + s / 3, 4.23 + s]];
  const slot = all(bars.flatMap(([w, d]) => [
    M().cube([w, d, SLOT_H + 1], true).translate([0, 0, (SLOT_H - 1) / 2]),
    // lead-in: undoes the squashed first layer and guides the switch in
    M().hull([M().cube([w + 0.5, d + 0.5, 0.02], true).translate([0, 0, -0.01]), M().cube([w, d, 0.02], true).translate([0, 0, 0.35])]),
  ]));
  return [cyl(0, 0, 0, CEIL + 0.6, POST_R, POST_R, 48), slot];
};

/* ---------- boat ---------- */
const DECK = 16.2, CASTLE = 19.6, BOW_Y = -15.4, STERN_Y = 14.9, WELL = 9.35;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
/** Plan outline of the boat at height z, grown by `off`. Round bow in front, square-ish stern. */
function ring(z, off, n = 96) {
  const t = clamp01((z - 1) / 17), k = 1 - (1 - t) ** 1.7;
  const w = 10.2 + 2.6 * k + off, lb = 17.6 + 5.6 * k + off, ls = 17 + 3.4 * k + off, out = [];
  for (let i = 0; i < n; i++) {
    const q = 2 * Math.PI * i / n, c = Math.cos(q), s = Math.sin(q);
    out.push(s < 0 ? [w * pw(c, 0.72), lb * pw(s, 0.95), z] : [w * pw(c, 0.6), ls * pw(s, 0.62), z]);
  }
  return out;
}
function solidHull(off, z0 = 0, z1 = 26) { const r = []; for (let i = 0; i <= 20; i++) r.push(ring(z0 + (z1 - z0) * i / 20, off)); return loft(r); }
/** Everything under the smile-shaped rail line, raised by dz. */
function underSheer(dz) {
  const p = [[-30, -1]]; for (let i = 0; i <= 40; i++) { const y = -27 + 52 * i / 40; p.push([y, 17.6 + dz + 3.6 * Math.min(1.3, Math.abs((y + 0.5) / 21)) ** 2]); }
  p.push([28, -1]);
  return poly(p).extrude(40).rotate([90, 0, 0]).rotate([0, 0, 90]).translate([-20, 0, 0]);
}
const slab = (y0, y1, z0, z1) => M().cube([60, y1 - y0, z1 - z0]).translate([-30, y0, z0]);
/** A 2D (x,z) drawing pressed onto the bow: sits 0.8 deep, stands `out` proud. */
function onBow(cs, out) { return plateXZ(cs, -34, -8).intersect(solidHull(out).subtract(solidHull(-0.8))); }
const dot = (x, z, r, sx = 1, sz = 1) => C().circle(r, 32).scale([sx, sz]).translate([x, z]);
const arc = (x, z, r, a, w) => stroke([-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map((k) => [x + r * Math.sin(rad(a * k)), z - r * Math.cos(rad(a * k))]), w);

/** Room for the switch: square hole through a 1.5 mm plate, clip notches under it, space for the pins. */
export const socket = (fit) => {
  const h = SOCKET[fit - 1], box = (w, z0, z1) => M().cube([w, w, z1 - z0]).translate([-w / 2, -w / 2, z0]);
  const notch = M().hull([box(h + 1.2, PLATE - 3.4, PLATE - 1.5), box(h, PLATE - 4.2, PLATE - 1.5)]);
  return all([box(h, PLATE - BELOW, PLATE + 1), notch, M().hull([box(h, PLATE - 0.5, PLATE), box(h + 1, PLATE, PLATE + 0.2)])]);
};
function boat() {
  const hull0 = solidHull(0), inner = solidHull(-1.7, 0, 27);
  // the mast piece sinks into this well when pressed
  const well = loft([rsq(WELL, 0.25, PLATE), rsq(WELL, 0.25, 30)]);
  const foreY = -WELL - 1.3, aftY = WELL + 1.3;
  const fore = inner.intersect(slab(-30, foreY, DECK, 30));
  const body = hull0.intersect(underSheer(0)).subtract(fore).subtract(well);
  const deck = solidHull(-1.4).intersect(slab(-30, foreY, DECK - 1, DECK));
  const band = solidHull(0.7).intersect(underSheer(0.9)).subtract(underSheer(-1.1)).subtract(fore).subtract(well);
  const castle = solidHull(-0.5).intersect(slab(aftY, 30, DECK - 3, CASTLE));
  // planks: two shallow grooves round the hull, deep enough to see and shallow enough to stay strong
  const groove = (z) => solidHull(0.6).subtract(solidHull(-0.45)).intersect(slab(-11, 30, z, z + 0.7));
  const planks = body.subtract(groove(8.2)).subtract(groove(12.2)).trimByPlane([0, 0, 1], PLATE - BELOW); // the floor is one colour
  const eyesW = C().union([dot(-4.4, 11.9, 2.95, 1, 1.1), dot(4.4, 11.9, 2.95, 1, 1.1)]);
  const pup = C().union([dot(-3.95, 11.6, 1.95, 1, 1.12), dot(3.95, 11.6, 1.95, 1, 1.12)]);
  const glint = C().union([dot(-4.6, 12.6, 0.72), dot(3.3, 12.6, 0.72)]);
  const cheeks = C().union([dot(-6.5, 7.5, 1.45, 1, 0.8), dot(6.5, 7.5, 1.45, 1, 0.8)]);
  const ports = all([-1, 1].flatMap((s) => [-4.5, 3, 10.5].map((y) => cyl(0, 0, 0, 30, 1.55).rotate([0, 90, 0]).translate([s > 0 ? 0 : -30, y, 10.6])))).intersect(solidHull(0.45).subtract(solidHull(-0.7)));
  // water: a thin puddle with round puffs of foam
  const sea = loft([ring(0, 2.6), ring(0.4, 2.9), ring(1.7, 2.9), ring(2.3, 2.3)].map((r, i) => r.map(([x, y]) => [x, y, [0, 0.4, 1.7, 2.3][i]])));
  const R = ring(2, 0.5, 34), puffs = R.map(([x, y], i) => ball(x, y, 2.3, i % 2 ? 1.55 : 2.0, 1, 1, 0.95, 24));
  const foam = all(puffs).intersect(slab(-40, 40, 1.2, 9));
  return [
    { slot: 'sea', m: sea }, { slot: 'white', m: foam }, { slot: 'hull', m: planks }, { slot: 'trim', m: all([deck, castle, band]) },
    { slot: 'trim', m: ports }, { slot: 'trim', m: onBow(cheeks, 0.5) }, { slot: 'white', m: onBow(eyesW, 0.6) },
    { slot: 'dark', m: all([onBow(pup, 1.1), onBow(arc(0, 8.6, 2.1, 62, 1.2), 0.6)]) }, { slot: 'white', m: onBow(glint, 1.5) },
  ];
}

/* ---------- mast piece: a deckhouse with the sail on top, hollow like any keycap ---------- */
function house() {
  const H = 8.5, walls = loft([rsq(H - 0.25, 0.4, 0), rsq(H, 0.4, 0.3), rsq(H - 0.1, 0.4, 6)]);
  const roof = loft([rsq(H - 0.3, 0.4, 5), rsq(H + 0.35, 0.42, 5.75), rsq(H + 0.35, 0.42, 6.5), rsq(H - 0.5, 0.45, 7.6), rsq(H - 2, 0.5, 8.1)]);
  const win = (x) => C().square([2.7, 2.6], true).offset(0.35, 'Round', 2, 16).translate([x, 3.4]);
  const face = plateXZ(C().union([win(-4), win(4)]), -9.2, -7.9);
  const windows = all([0, 90, 180, 270].map((a) => face.rotate([0, 0, a]))).intersect(loft([rsq(H + 0.3, 0.4, 0), rsq(H + 0.2, 0.4, 6)]));
  return [{ slot: 'hull', m: walls }, { slot: 'white', m: windows }, { slot: 'trim', m: roof }];
}
const cavity = () => loft([rsq(7.6, 0.2, -1), rsq(7.5, 0.2, 0), rsq(7.5, 0.2, CEIL - 1.5), rsq(6, 0.35, CEIL)]);

/* ---------- sails ---------- */
const SY = 0.1, ST = 2.4; // front face of the sail, thickness
/** Bend a plate forward in the middle, like a full sail. Stays vertical, so it needs no supports. */
const billow = (m) => m.refineToLength(0.9).warp((v) => { v[1] += 0.045 * v[0] * v[0] - 1.0; });
const smooth = (cs, r) => cs.offset(-r, 'Round', 2, 24).offset(2 * r, 'Round', 2, 24).offset(-r, 'Round', 2, 24);
const poly = (p) => { // either winding
  let area = 0; p.forEach((q, i) => { const n = p[(i + 1) % p.length]; area += q[0] * n[1] - n[0] * q[1]; });
  const c = new (C())([area < 0 ? [...p].reverse() : p]); arena.push(c); return c;
};
function starShape(R, r, n = 5) { const p = []; for (let i = 0; i < 2 * n; i++) { const q = Math.PI / 2 + Math.PI * i / n, s = i % 2 ? r : R; p.push([s * Math.cos(q), s * Math.sin(q)]); } return poly(p); }
function skullShape() {
  const eye = (s) => C().circle(0.85, 20).scale([1, 1.1]).translate([s * 1.12, 0.35]);
  const head = C().union([C().circle(2.6, 40).scale([1.05, 0.95]).translate([0, 0.5]), smooth(C().square([2.9, 2.2], true).translate([0, -1.9]), 0.4)]);
  return head.subtract(C().union([eye(-1), eye(1)]));
}
function letterShape(ch) {
  const cs = C().union(GLYPHS[ch].map((s) => stroke(s, 1.25))), b = cs.bounds();
  return cs.translate([-(b.min[0] + b.max[0]) / 2, -(b.min[1] + b.max[1]) / 2]);
}
function sail(kind, letter) {
  let shape, mark, cz, top;
  if (kind === 'heart') {
    const p = []; for (let i = 0; i < 64; i++) { const q = 2 * Math.PI * i / 64; p.push([0.405 * 16 * Math.sin(q) ** 3, 0.405 * (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q))]); }
    shape = smooth(poly(p.reverse()), 0.5).translate([0, 18.6]); cz = 19.2; top = 21;
    mark = null;
  } else if (kind === 'star') {
    shape = C().hull([C().circle(5.9, 48).translate([0, 18.6]), C().square([2.4, 0.2], true).translate([0, 11.4])]); cz = 18.7; top = 24;
    mark = smooth(starShape(4.3, 2.3), 0.3).translate([0, cz - 0.1]);
  } else if (kind === 'double') {
    const tier = (z0, w, h) => smooth(poly([[-1.6, z0], [1.6, z0], [w, z0 + (w - 1.6) * 1.05], [w * 0.93, z0 + h], [-w * 0.93, z0 + h], [-w, z0 + (w - 1.6) * 1.05]]), 0.6);
    shape = C().union([tier(11.6, 6, 10.2), tier(20.3, 3.9, 5.2)]); cz = 18; top = 26;
    const bars = [16.1, 18.3, 20.5].map((z) => C().square([20, 1.1], true).translate([0, z])), up = C().square([20, 1.1], true).translate([0, 24]);
    mark = C().union(letter ? [up] : [...bars, up]).intersect(shape.offset(-0.7, 'Round', 2, 16));
  } else {
    shape = smooth(poly([[-1.6, 11.4], [1.6, 11.4], [6, 15.8], [5.5, 24], [-5.5, 24], [-6, 15.8]]), 0.8); cz = 18.9; top = 25;
    mark = C().union([
      skullShape().translate([0, 19.8]),
      stroke([[-3.5, 14.95], [3.5, 17]], 1.05), stroke([[3.5, 14.95], [-3.5, 17]], 1.05),
    ]).subtract(skullShape().hull().offset(0.55, 'Round', 2, 16).translate([0, 19.8]).subtract(skullShape().hull().translate([0, 19.8])))
      .intersect(shape.offset(-0.5, 'Round', 2, 16));
  }
  const marks = []; if (mark && (!letter || kind === 'double')) marks.push(mark);
  if (letter) marks.push(letterShape(letter).translate([0, cz]));
  const back = SY + ST - 1.0;
  const mast = all([cyl(0, back + 0.35, 9.9, top - 8.7, 1.45, 1.25), ball(0, back + 0.35, top + 1.2, 1.55, 1, 1, 0.9)]);
  const out = [{ slot: 'trim', m: mast }, { slot: 'sail', m: billow(plateXZ(shape, SY, SY + ST)) }];
  if (marks.length) out.push({ slot: 'mark', m: billow(plateXZ(C().union(marks), SY - 0.6, SY + 0.6)) });
  // drawn for a 12 mm sail; grown to match the deckhouse, foot of the mast sunk into the roof
  return out.map((p) => ({ ...p, m: p.m.translate([0, -1.2, -10.3]).scale(1.32).translate([0, 0, 8.1]) }));
}

/* ---------- bow slot: sits on the deck behind the face ---------- */
/** Slot parts are drawn round the origin at a small size, then grown and put in place. */
const seat = (parts, k, y, z) => parts.map((p) => ({ slot: p.slot, m: p.m.trimByPlane([0, 0, 1], -0.4).scale(k).translate([0, y, z]) }));
const bow = (kind) => seat(bowParts(kind), 1.6, BOW_Y, DECK), stern = (kind) => seat(sternParts(kind), 1.5, STERN_Y, CASTLE);
function bowParts(kind) {
  const y = 0, z = 0;
  if (kind === 'cannon') {
    const tube = all([cyl(0, 0, -2.2, 5.2, 1.75, 1.55), ball(0, 0, -2.2, 1.85), cyl(0, 0, 2.3, 1.3, 1.95, 1.95)]).subtract(cyl(0, 0, 1.6, 4, 1.05, 1.05)).rotate([42, 0, 0]).translate([0, y + 0.2, z + 3.1]);
    const cart = rbox(-1.6, 1.6, y - 1.4, y + 2.6, z - 0.4, z + 2.6, 0.5);
    const wheels = all([-1, 1].map((s) => cyl(0, 0, -0.65, 1.3, 1.5).rotate([0, 90, 0]).translate([s * 2.1, y + 0.9, z + 1.2])));
    return [{ slot: 'trim', m: cart }, { slot: 'item', m: tube }, { slot: 'trim', m: wheels }];
  }
  if (kind === 'chest') {
    const box = rbox(-2.9, 2.9, y - 1.5, y + 2, z - 0.4, z + 3.6, 0.45);
    const lid = cyl(0, 0, -2.9, 5.8, 1.75, 1.75, 40).rotate([0, 90, 0]).translate([0, y + 0.25, z + 3.4]);
    const strap = (x) => all([rbox(x - 0.55, x + 0.55, y - 1.85, y + 2.3, z - 0.4, z + 3.6, 0.3), cyl(0, 0, -0.55, 1.1, 2.08, 2.08, 40).rotate([0, 90, 0]).translate([x, y + 0.23, z + 3.4])]);
    const lock = rbox(-0.75, 0.75, y - 2.25, y - 1, z + 2.5, z + 4.3, 0.35);
    return [{ slot: 'item', m: all([box, lid]) }, { slot: 'trim', m: all([strap(-1.9), strap(1.9), lock]) }];
  }
  if (kind === 'parrot') {
    const c = z + 3.1;
    const body = all([ball(0, y + 0.3, c - 0.9, 2.1, 1, 1, 1.2), ball(0, y, c + 1.5, 1.95), cyl(0, y + 0.3, z - 0.4, 2, 1.7, 1.9),
      ball(0, y + 0.5, c + 3.3, 0.8, 0.8, 1.1, 1.2), ball(0, y + 1.2, c + 2.9, 0.75, 0.8, 1, 1.1)]);
    const wings = all([-1, 1].map((s) => ball(0, 0, 0, 1.6, 0.55, 0.95, 1.3).rotate([0, s * -12, 0]).translate([s * 2.05, y + 0.5, c - 0.6])));
    const beak = M().hull([ball(0, y - 1.7, c + 1.5, 0.8), ball(0, y - 2.45, c + 0.95, 0.5), ball(0, y - 1.3, c + 0.4, 0.55)]);
    const eyes = all([-1, 1].map((s) => ball(s * 1.1, y - 1.5, c + 2.0, 0.62)));
    return [{ slot: 'item', m: body }, { slot: 'trim', m: all([wings, beak]) }, { slot: 'dark', m: eyes }];
  }
  // octopus
  const c = z + 3.7;
  const legs = [];
  for (let i = 0; i < 8; i++) { const q = rad(22.5 + 45 * i), k = 2.25; legs.push(M().hull([ball(Math.cos(q) * 1.2, y + 0.2 + Math.sin(q) * 1.1, z + 1.7, 0.95), ball(Math.cos(q) * k, y + 0.2 + Math.sin(q) * k * 0.85, z + 0.45, 0.85)])); }
  const head = all([ball(0, y + 0.2, c, 2.55, 1.08, 0.95, 1.02, 36), cyl(0, y + 0.2, z - 0.4, 3, 1.9, 2), ...legs]);
  const eyes = all([-1, 1].map((s) => ball(s * 1.05, y - 1.95, c + 0.25, 0.66, 1, 1, 1.15)));
  const mouth = plateXZ(stroke([-50, 0, 50].map((d) => [0.6 * Math.sin(rad(d)), c - 0.5 - 0.5 * Math.cos(rad(d))]), 0.8), y - 2.7, y - 1.2);
  return [{ slot: 'item', m: head }, { slot: 'dark', m: all([eyes, mouth]) }];
}

/* ---------- stern slot: sits on the castle ---------- */
function sternParts(kind) {
  const y = 0, z = 0;
  if (kind === 'hat') {
    // three-cornered hat: thick brim folded up to three tips, round crown, coloured edge and a badge
    const tip = (q, r) => [r * Math.cos(rad(q)), r * 0.85 * Math.sin(rad(q))], tri = [90, 210, 330];
    const brim = M().hull([cyl(0, 0, -0.4, 0.8, 2.3), ...tri.map((q) => ball(...tip(q, 3.7), 2.1, 0.8))]);
    const edge = M().hull(tri.map((q) => ball(...tip(q, 3.75), 2.35, 0.85)));
    const crown = M().hull([cyl(0, 0, 1, 1.4, 2.25), ball(0, 0, 4.6, 1.8, 1.1, 1, 0.9)]);
    const badge = all([1, -1].map((k) => plateXZ(dot(0, 4.3, 1.05), k > 0 ? 0.8 : -2.45, k > 0 ? 2.45 : -0.8)));
    return [{ slot: 'item', m: brim }, { slot: 'mark', m: edge }, { slot: 'item', m: crown }, { slot: 'mark', m: badge }];
  }
  if (kind === 'palm') {
    const trunk = M().hull([cyl(0, y, z - 0.4, 0.4, 1.7), cyl(0, y + 0.3, z + 5, 0.4, 1.15)]);
    const isle = ball(0, y, z - 0.2, 2.8, 1.1, 0.95, 0.42);
    const leaf = []; for (let i = 0; i < 6; i++) { const q = rad(60 * i + 30), d = [Math.cos(q), Math.sin(q) * 0.82]; leaf.push(M().hull([ball(0, y + 0.3, z + 6.6, 1.15), ball(d[0] * 2.2, y + 0.3 + d[1] * 2.2, z + 6.9, 1), ball(d[0] * 3.7, y + 0.3 + d[1] * 3.7, z + 5.9, 0.6), ball(0, y + 0.3, z + 4.4, 0.9), ball(d[0] * 2, y + 0.3 + d[1] * 2, z + 5.3, 0.6)])); }
    const nuts = all([-1, 1].map((s) => ball(s * 1.0, y - 0.9, z + 4.4, 0.85)));
    return [{ slot: 'mark', m: isle }, { slot: 'trim', m: trunk }, { slot: 'item', m: all(leaf) }, { slot: 'trim', m: nuts }];
  }
  if (kind === 'wheel') {
    const c = z + 4.1, parts = [];
    const disc = (r0, r1, w) => plateXZ(C().circle(r1, 40).subtract(C().circle(r0, 32)).translate([0, c]), y - w, y + w);
    for (let i = 0; i < 4; i++) { const q = rad(45 * i + 22.5); parts.push(plateXZ(stroke([[-3.9 * Math.cos(q), c - 3.9 * Math.sin(q)], [3.9 * Math.cos(q), c + 3.9 * Math.sin(q)]], 1.15), y - 0.7, y + 0.7)); }
    const wheel = all([disc(1.75, 3.1, 0.95), ...parts]);
    const hub = plateXZ(dot(0, c, 1.15), y - 1.4, y + 1.4), foot = rbox(-1.7, 1.7, y - 1.3, y + 1.3, z - 0.4, z + 1.7, 0.4);
    return [{ slot: 'item', m: wheel }, { slot: 'trim', m: all([hub, foot]) }];
  }
  // pennant: its lower edge climbs at 45 degrees, so it prints without supports
  const px = -2.6, pole = all([cyl(px, y, z - 0.4, 9.8, 1.2, 1.05), ball(px, y, z + 9.6, 1.35)]);
  const wave = (m) => m.refineToLength(0.8).warp((v) => { v[1] += 0.4 * Math.sin(v[0] * 1.0); }).rotate([0, 0, 8]).translate([px, y, 0]);
  const flag = wave(plateXZ(smooth(poly([[0, z + 1.6], [0, z + 8.4], [7.6, z + 8.4], [7.2, z + 7.6]]), 0.45), -0.9, 0.9));
  const badge = wave(plateXZ(dot(2.9, z + 6.5, 1.25), 0.4, 1.4));
  return [{ slot: 'trim', m: pole }, { slot: 'item', m: flag }, { slot: 'mark', m: badge }];
}

/* ---------- assembly ---------- */
const cache = new Map();
const cached = (key, f) => {
  if (!cache.has(key)) cache.set(key, scoped(f));
  const v = cache.get(key); cache.delete(key); cache.set(key, v); // most recent last
  if (cache.size > 32) { const [old, list] = cache.entries().next().value; cache.delete(old); list.forEach((p) => kill(p.m || p)); }
  return v;
};
const cachedSet = () => new Set([...cache.values()].flat().map((p) => p.m || p));

/**
 * design {sail, bow, stern, letter}, fit {post: 1-3, socket: 1-3}
 * → {body: {parts, whole}, mast: {parts, whole}}; parts are [{slot, m}] and never overlap. Free with free().
 * The mast is modelled at z = 0 (as printed); on the ship it sits at CAP_REST.
 */
export function build(d, fit = { post: 2, socket: 2 }) { return { body: buildBody(d, fit), mast: buildMast(d, fit) }; }
export function buildBody(d, fit) {
  const [sock] = cached('sock' + fit.socket, () => [socket(fit.socket)]);
  return merge([...cached('boat', boat), ...cached('bow' + d.bow, () => bow(d.bow)), ...cached('stern' + d.stern, () => stern(d.stern))], () => sock);
}
export function buildMast(d, fit) {
  const [cav, pst, slot] = cached('post' + fit.post, () => [cavity(), ...post(fit.post)]);
  return merge([...cached('house', house), ...cached('sail' + d.sail + (d.letter || ''), () => sail(d.sail, d.letter))], () => cav.subtract(pst).add(slot), pst, slot);
}
function merge(raw, holes, pst, slot) {
  const outer = arena; arena = [];
  const hollow = holes(), bySlot = {};
  let above = null; // whatever was added later wins the shared space
  for (let i = raw.length - 1; i >= 0; i--) {
    let m = raw[i].m; if (i === 0 && pst) m = m.add(pst).add(cyl(0, 0, 4, 2, 4)); m = m.subtract(hollow);
    (bySlot[raw[i].slot] ||= []).push(above ? m.subtract(above) : m);
    above = above ? above.add(m) : m;
  }
  const parts = SLOTS.filter((k) => bySlot[k]).map((k) => ({ slot: k, m: all(bySlot[k]).simplify(0.004) })).filter((p) => !p.m.isEmpty());
  const whole = above.simplify(0.004);
  const keep = new Set([whole, ...parts.map((p) => p.m)]), mine = new Set(arena); arena = outer;
  for (const m of mine) if (!keep.has(m)) kill(m);
  return { parts, whole };
}
export const freeHalf = (h) => { h.whole.delete(); h.parts.forEach((p) => p.m.delete()); };
export const free = (r) => { freeHalf(r.body); freeHalf(r.mast); };

/** One option on its own, for the picker pictures (cached, do not free). */
export const piece = (k, o) => (k === 'sail' ? cached('sail' + o, () => sail(o, '')) : k === 'bow' ? cached('bow' + o, () => bow(o)) : cached('stern' + o, () => stern(o)));

/** Outer shape of an MX switch in its socket (15.6 flange, housing tapering to the top), for the preview and the clearance check. */
export const switchSolid = () => scoped(() => [all([
  M().cube([15.6, 15.6, 1]).translate([-7.8, -7.8, PLATE]),
  M().hull([M().cube([14, 14, 0.1]).translate([-7, -7, PLATE + 1]), M().cube([11.4, 10.6, 0.1]).translate([-5.7, -5.3, PLATE + 6.5])]),
]).subtract(cyl(0, 0, PLATE + 2, 9, 3.4))])[0];

/** Test pieces, marked with 1, 2, 3 dots: [bar with the three stem slots, frame with the three switch sockets]. */
export function testPieces() {
  return scoped(() => {
    const step = 13, bar = [rbox(-step - 5, step + 5, -5, 5, CEIL - 1, CEIL + 1.6, 0.6)], cut = [];
    const dots = (x, y, z, i) => { for (let k = 0; k <= i; k++) bar.push(ball(x + (k - i / 2) * 2.4, y, z, 0.9, 1, 1, 0.8, 20)); };
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * step, [p, s] = post(i + 1);
      bar.push(p.translate([x, 0, 0]), cyl(x, 0, CEIL - 2.4, 1.6, POST_R, POST_R + 1.6)); cut.push(s.translate([x, 0, 0])); dots(x, 0, CEIL + 1.6, i);
    }
    const strip = all(bar).subtract(all(cut)).simplify(0.004); bar.length = 0;
    const w = 17.4, top = 5; bar.push(M().cube([w * 3 + 1.6, 20.5, top]).translate([-(w * 3 + 1.6) / 2, -8.8, 0])); cut.length = 0;
    for (let i = 0; i < 3; i++) { const x = (i - 1) * w; cut.push(socket(i + 1).translate([x, 0, top - PLATE])); dots(x, 9.7, top, i); }
    const frame = all(bar).subtract(all(cut)).simplify(0.004);
    return [strip, frame.translate([0, 18, 0])];
  });
}
