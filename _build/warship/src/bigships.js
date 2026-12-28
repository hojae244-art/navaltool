// 3D builders for the large and special types: aircraft carrier, amphibious assault ship, battleship, submarine.
// Each one draws a look-alike of a well-known class from its published photos and drawings (layout, proportions,
// the shapes people recognise), using simple shapes. Not a copy of any real drawing.
// Three.js axes: X = forward from the transom, Y = up from the keel, Z = starboard.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mesh, cyl, tower, sweep, searchRadar, ciws, sam, helicopter, dome, whip, director, box, place, merged } from './kit.js';
import { subProfile, SUB_K, kitOf, subPayload } from './classes.js';

const clamp = THREE.MathUtils.clamp;

// ---------- shared ----------
// flat shape (points [x, z]) as a deck plate: top face with UVs over its bounding box, thickness t below y
function deckPlate(pts, y, t, matTop, matSide) {
  const g = new THREE.Group();
  const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  const top = new THREE.ShapeGeometry(sh, 2); top.rotateX(-Math.PI / 2);
  const p = top.attributes.position, uv = [];
  const xs = pts.map((q) => q[0]), zs = pts.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  for (let i = 0; i < p.count; i++) uv.push((p.getX(i) - x0) / (x1 - x0), 1 - (p.getZ(i) - z0) / (z1 - z0));
  top.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); top.translate(0, y, 0);
  const tm = mesh(top, matTop); tm.castShadow = false; g.add(tm);
  const ex = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: 2 });
  ex.rotateX(-Math.PI / 2); ex.translate(0, y - t - 0.02, 0);
  g.add(mesh(ex, matSide));
  return { g, box: { x0, x1, z0, z1 } };
}
// highest point of the hull's own deck (sheer rises at the bow): the flight deck sits on top of it
function topDeck(main) { let m = 0; for (let i = 0; i <= 40; i++) m = Math.max(m, main.deckH(i / 40)); return m; }
// sloped skirt from a deck outline down to the hull side: the sponsons and galleries under an overhanging deck
function skirt(pts, y0, y1, half, x0, x1, mat) {
  const top = pts.map(([x, z]) => new THREE.Vector3(x, y0, z));
  const bot = pts.map(([x, z]) => new THREE.Vector3(clamp(x, x0, x1), y1, clamp(z, -half, half)));
  return mesh(sweep([top, bot], false), mat);
}
// half-width of a deck outline at x on one side (s = 1 starboard, -1 port)
function deckEdge(pts, x, s) {
  let m = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length];
    if ((x - x0) * (x - x1) > 0 || x0 === x1) continue;
    const z = z0 + ((x - x0) / (x1 - x0)) * (z1 - z0);
    m = Math.max(m, s * z);
  }
  return m;
}
// self-defence sponson: a platform just below the deck edge, braced down to the hull side so it never floats
function sponsonMount(ship, M, main, pts, x, s, yTop, w, yLow, halfLow, kind) {
  const zc = deckEdge(pts, x, s) + w / 2 - 1.5;
  const cx = Math.min(x, main.stemX(yLow) - 1.5), zb = Math.max(1, Math.min(halfLow, main.hb(cx, yLow) - 0.2));
  ship.add(mesh(new THREE.BoxGeometry(w, 1, w), M.sup, x, yTop - 0.5, s * zc));
  const V = (a, y, z) => new THREE.Vector3(a, y, s * z);
  const top = [V(x - w / 2, yTop - 1, zc - w / 2), V(x + w / 2, yTop - 1, zc - w / 2), V(x + w / 2, yTop - 1, zc + w / 2), V(x - w / 2, yTop - 1, zc + w / 2)];
  const bot = [V(cx - w * 0.35, yLow, zb - 0.3), V(cx + w * 0.35, yLow, zb - 0.3), V(cx + w * 0.35, yLow, zb + 0.2), V(cx - w * 0.35, yLow, zb + 0.2)];
  ship.add(mesh(sweep([top, bot]), M.sup));
  const wpn = kind === 'c' ? ciws(M) : sam(M); wpn.position.set(x, yTop, s * zc); ship.add(wpn);
}
// canvas texture drawn in deck coordinates: P(x, z) gives the pixel
function deckTex(box, px, draw, H) {
  const W = px, Hh = Math.round((px * (box.z1 - box.z0)) / (box.x1 - box.x0));
  const c = (typeof document !== 'undefined' ? document : null).createElement('canvas'); c.width = W; c.height = Hh;
  const ctx = c.getContext('2d'), k = W / (box.x1 - box.x0);
  const P = (x, z) => [(x - box.x0) * k, (z - box.z0) * k];
  draw(ctx, P, k, W, Hh);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  void H;
  return t;
}
function line(c, P, pts, w, col, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); c.setLineDash([]);
}
function grit(c, W, H, n = 9000) { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(255,255,255,${Math.random() * 0.035})`; c.fillRect(Math.random() * W, Math.random() * H, 3, 3); } }
// a carrier jet with its wings folded or spread (swept wing, twin fins); about 17 m long
let JET = null;
function jet(M, spread = false) {
  const key = spread ? 's' : 'f';
  JET = JET || {};
  if (!JET[key]) {
    const R = [], V = (x, cy, hw, hh) => { const n = 8, r = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; r.push(new THREE.Vector3(x, cy + Math.sin(a) * hh, Math.cos(a) * hw)); } return r; };
    [[8.6, 1.9, 0.04, 0.04], [7.4, 1.95, 0.35, 0.35], [5, 2.05, 0.7, 0.62], [1, 2.0, 1.15, 0.6], [-4.5, 1.95, 1.1, 0.55], [-7.8, 1.9, 0.55, 0.45]].forEach((s) => R.push(V(...s)));
    const body = sweep(R);
    const wing = new THREE.BufferGeometry(), half = spread ? 6.2 : 3.8, wp = [];
    for (const s of [1, -1]) wp.push(2.2, 2.0, 0, -3.6, 2.0, s * half, -4.6, 2.0, s * half, 2.2, 2.0, 0, -4.6, 2.0, s * half, -4.8, 2.0, 0);
    wing.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); wing.computeVertexNormals();
    const fin = []; for (const s of [1, -1]) fin.push(place(new THREE.BoxGeometry(2.6, 2.6, 0.08), -6.2, 3.2, s * 0.9, s * 0.35, 0, -0.2));
    const tp = []; for (const s of [1, -1]) tp.push(place(new THREE.BoxGeometry(2.2, 0.06, 2.2), -7.4, 2.0, s * 1.6, 0, 0, 0));
    const lg = [place(new THREE.BoxGeometry(0.15, 1.5, 0.15), 6, 1.1, 0), place(new THREE.BoxGeometry(0.2, 1.6, 0.2), -1.5, 1.1, 1.2), place(new THREE.BoxGeometry(0.2, 1.6, 0.2), -1.5, 1.1, -1.2)];
    // merge with positions only (the parts carry different attribute sets), then rebuild normals
    const mp = (list) => { const g = mergeGeometries(list.map((q) => { const n = q.index ? q.toNonIndexed() : q.clone(); const o = new THREE.BufferGeometry(); o.setAttribute('position', n.attributes.position); return o; })); g.computeVertexNormals(); return g; };
    JET[key] = { body, wing: mp([wing, ...tp]), fin: mp(fin), gear: mp(lg) };
  }
  const g = new THREE.Group(), J = JET[key];
  g.add(mesh(J.body, M.jet), mesh(J.wing, M.jet), mesh(J.fin, M.jet), mesh(J.gear, M.dark));
  const cp = mesh(new THREE.SphereGeometry(0.55, 10, 6), M.glass, 4.8, 2.5, 0); cp.scale.set(2.2, 0.8, 0.9); g.add(cp);
  return g;
}
// early-warning aircraft with a rotodome
function awacs(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.9, 1.0, 17, 10).rotateZ(Math.PI / 2), M.jet, 0, 2.2, 0));
  g.add(mesh(new THREE.BoxGeometry(3, 0.25, 12.6), M.jet, 0.8, 2.7, 0)); // folded wings lie along the body
  g.add(mesh(cyl(3.6, 3.6, 0.6, 24), M.white, -1, 4.6, 0));
  g.add(mesh(new THREE.BoxGeometry(0.4, 1.6, 0.4), M.jet, -1, 3.6, 0));
  for (const z of [-2.6, -0.9, 0.9, 2.6]) g.add(mesh(new THREE.BoxGeometry(1.6, 2.4, 0.1), M.jet, -8, 3, z));
  return g;
}
// short take-off jump jet (Harrier-like proportions), smaller and with a shoulder wing
function vstol(M) { const j = jet(M, true); j.scale.setScalar(0.82); return j; }
// tilt-rotor transport, parked with its rotors folded
function tiltrotor(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(1.0, 1.2, 15, 10).rotateZ(Math.PI / 2), M.heli, 0, 2.2, 0));
  g.add(mesh(new THREE.BoxGeometry(2.4, 0.3, 9), M.heli, 0.5, 3.4, 0));
  g.add(mesh(new THREE.BoxGeometry(2.6, 2.6, 0.12), M.heli, -7, 3.4, 0));
  for (const z of [-4.5, 4.5]) g.add(mesh(cyl(0.6, 0.6, 3, 8).rotateZ(Math.PI / 2), M.heli, 0.8, 3.4, z));
  return g;
}
// octagonal fixed radar face, normal along +Z before rotation
function arrayFace(M, r) { const g = cyl(r, r, 0.3, 8); g.rotateY(Math.PI / 8); g.rotateX(Math.PI / 2); return mesh(g, M.panel); }

// ---------- aircraft carrier ----------
// Lattice-mast carrier: island about 57% of the length back from the bow on the starboard edge, three elevators to starboard and
// one to port, angled deck at 9 degrees, two bow catapults and two in the waist. Flat-panel carrier: smaller island further aft, three elevators.
export function carrier(d, r, M, H, look) {
  const ship = new THREE.Group(), anim = [], fx = [];
  const L = d.L, F = look.deck, main = r.parts[0];
  ship.add(H.hullMesh(r.parts, r.h.T, { hull: M.paint.hull }, { hull: M.hull, deck: M.deck }));
  const yd = topDeck(main) + 0.4;
  const zs = Math.max(d.B / 2 + 2, F * 0.33), zp = -(F - zs); // starboard edge and the port edge of the angled deck
  const ang = (9 * Math.PI) / 180, xa0 = L * 0.02, xa1 = L * 0.62; // angled landing area from the round-down to its forward end
  const pts = [
    [-L * 0.012, zs * 0.86], [-L * 0.012, -zs * 0.7], [L * 0.1, zp * 0.62], [L * 0.38, zp], [L * 0.5, zp * 0.97], [L * 0.6, zp * 0.55], [L * 0.75, -zs * 0.86],
    [L * 0.95, -zs * 0.62], [L * 1.035, -zs * 0.28], [L * 1.045, zs * 0.08], [L * 1.03, zs * 0.46], [L * 0.88, zs * 0.92], [L * 0.7, zs], [L * 0.3, zs], [L * 0.05, zs * 0.95]
  ];
  // elevators: rectangles cut into the deck edge
  const elev = look.elev.map(([s, u]) => ({ s, x: L * u, l: 21, w: 16 }));
  const plate = deckPlate(pts, yd, 3.2, null, M.sup);
  const b = plate.box;
  const tex = deckTex(b, 2048, (c, P, k, W, Hh) => {
    c.fillStyle = '#41464c'; c.fillRect(0, 0, W, Hh); grit(c, W, Hh, 14000);
    // landing area: edge lines and the centre line along the angle
    const ax = (x) => [x, zs * 0.1 - (x - xa0) * Math.tan(ang) - F * 0.12];
    const lw = 26, Lc = (x, o) => { const [xx, zz] = ax(x); return [xx - o * Math.sin(ang), zz - o * Math.cos(ang)]; };
    line(c, P, [Lc(xa0, 0), Lc(xa1, 0)], 0.5 * k, '#f2f2ee', [6 * k, 4 * k]);
    for (const o of [-lw / 2, lw / 2]) line(c, P, [Lc(xa0, o), Lc(xa1, o)], 0.45 * k, '#f2f2ee');
    line(c, P, [Lc(xa0, -lw / 2 - 2), Lc(xa0, lw / 2 + 2)], 0.6 * k, '#f2f2ee');
    // arresting wires across the landing area
    for (let i = 0; i < 3; i++) line(c, P, [Lc(L * 0.11 + i * 13, -lw / 2), Lc(L * 0.11 + i * 13, lw / 2)], 0.25 * k, '#bfc3c7');
    // catapult tracks: two at the bow, two in the waist on the angled deck
    for (const z of [zs * 0.36, -zs * 0.24]) line(c, P, [[L * 0.74, z], [L * 1.0, z * 0.86]], 0.55 * k, '#202326');
    for (const o of [-6, 8]) line(c, P, [Lc(L * 0.36, o), Lc(L * 0.6, o)], 0.55 * k, '#202326');
    // foul lines (red and white dashes) and the yellow taxi line along the starboard side
    line(c, P, [Lc(xa0, -lw / 2 - 3), Lc(xa1, -lw / 2 - 3)], 0.35 * k, '#c9302c', [3 * k, 3 * k]);
    line(c, P, [[L * 0.06, zs * 0.62], [L * 0.94, zs * 0.62]], 0.3 * k, '#e3b52b');
    // elevator outlines
    elev.forEach((e) => { const z0 = e.s === 's' ? zs - e.w : e.s === 'p' ? zp * 0.92 : -e.w / 2; const [a, bb] = P(e.x - e.l / 2, z0); c.strokeStyle = '#d7d9db'; c.lineWidth = 0.3 * k; c.strokeRect(a, bb, e.l * k, e.w * k); });
    // hull number at the bow
    if (d.num) { c.save(); const [a, bb] = P(L * 0.965, zs * 0.05); c.translate(a, bb); c.rotate(Math.PI / 2); c.font = `900 ${Math.round(11 * k)}px Arial, sans-serif`; c.fillStyle = '#f2f2ee'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(d.num).slice(0, 3), 0, 0); c.restore(); }
  });
  plate.g.children[0].material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.04 });
  ship.add(plate.g);
  // gallery and hangar sides: a slab under the flight deck that tapers into the hull (sponsons)
  ship.add(skirt(pts, yd - 3.2, yd - 11, d.B / 2 - 0.5, L * 0.03, main.stemX(yd - 11) - 2, M.sup));
  // hangar openings on the sides
  // elevator platforms (lowered one shows the hangar)
  // elevators are flush with the deck (outlined in the deck markings); the doors in the hull side under them
  elev.forEach((e) => { if (e.s === 'c') return; const s = e.s === 's' ? 1 : -1, z = s * (d.B / 2 + 0.6); const o = mesh(new THREE.PlaneGeometry(e.l * 0.9, 7), M.door, e.x, yd - 7.5, z); o.rotation.y = s > 0 ? 0 : Math.PI; o.castShadow = false; ship.add(o); });
  // island: three tiers, bridge windows, mast and radars
  const xi = L * (1 - look.island), il = L * look.islandL, iw = look.flat ? 8.5 : 10, zi = zs - iw / 2 - 1.5, ih = look.flat ? 22 : 26;
  const T1 = tower([{ y: yd, x0: xi - il / 2, x1: xi + il / 2, hz: iw / 2, c: 0.8 }, { y: yd + ih * 0.55, x0: xi - il / 2, x1: xi + il / 2 - 1, hz: iw / 2, c: 0.8 }]);
  const isl = new THREE.Group(); isl.position.z = zi; ship.add(isl);
  isl.add(mesh(T1, M.sup));
  isl.add(mesh(tower([{ y: yd + ih * 0.55, x0: xi - il * 0.42, x1: xi + il * 0.35, hz: iw / 2 * 0.9, c: 0.6 }, { y: yd + ih * 0.85, x0: xi - il * 0.4, x1: xi + il * 0.3, hz: iw / 2 * 0.86, c: 0.6 }]), M.sup));
  isl.add(mesh(tower([{ y: yd + ih * 0.85, x0: xi - il * 0.15, x1: xi + il * 0.38, hz: iw / 2 * 1.02, c: 0.5 }, { y: yd + ih, x0: xi - il * 0.12, x1: xi + il * 0.34, hz: iw / 2 * 0.98, c: 0.5 }]), M.sup));
  // window bands (bridge and flight control)
  for (const [y0, x0, x1] of [[yd + ih * 0.93, xi - il * 0.12, xi + il * 0.36], [yd + ih * 0.72, xi - il * 0.4, xi + il * 0.33]]) {
    for (const s of [1, -1]) { const w = mesh(new THREE.PlaneGeometry(x1 - x0, 1.3), M.win, (x0 + x1) / 2, y0, s * (iw / 2 * 0.98 + 0.05)); w.rotation.y = s > 0 ? 0 : Math.PI; w.castShadow = false; isl.add(w); }
    const fw = mesh(new THREE.PlaneGeometry(iw * 0.9, 1.3), M.win, x1 + 0.1, y0, 0); fw.rotation.y = Math.PI / 2; fw.castShadow = false; isl.add(fw);
  }
  // island hull number
  if (d.num) for (const s of [1, -1]) { const n = mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshStandardMaterial({ map: H.hullNumberTex(String(d.num).slice(0, 3)), transparent: true, depthWrite: false }), xi - il * 0.15, yd + ih * 0.33, s * (iw / 2 + 0.08)); n.rotation.y = s > 0 ? 0 : Math.PI; n.castShadow = false; isl.add(n); }
  // flat radar faces or a rotating radar on a lattice mast
  const mx = xi + il * 0.05;
  let mh;
  if (look.flat) {
    // a raised block over the bridge carrying four large hexagonal-looking panels (two forward, two aft), short pole on top
    isl.add(mesh(tower([{ y: yd + ih, x0: xi - il * 0.3, x1: xi + il * 0.34, hz: iw / 2 * 0.95, c: 0.6 }, { y: yd + ih + 6.5, x0: xi - il * 0.26, x1: xi + il * 0.28, hz: iw / 2 * 0.85, c: 0.6 }]), M.sup));
    const yp = yd + ih + 3.4, hx = il * 0.31, hz = iw / 2 * 0.9;
    for (const [ax, s] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const fc = arrayFace(M, 2.6), p = new THREE.Vector3(xi + ax * hx - (ax < 0 ? il * 0.02 : 0), yp, s * hz * 0.55), n = new THREE.Vector3(ax, 0.2, s).normalize(); fc.position.copy(p).addScaledVector(n, 0.3); fc.lookAt(p.clone().addScaledVector(n, 10)); isl.add(fc); }
    mh = 6.5 + 7;
    isl.add(mesh(cyl(0.3, 0.45, 7, 8), M.metal, mx, yd + ih + 6.5 + 3.5, 0));
    isl.add(mesh(new THREE.BoxGeometry(0.3, 0.25, 6), M.metal, mx, yd + ih + 6.5 + 4.5, 0));
  } else {
    mh = 17;
    isl.add(mesh(tower([{ y: yd + ih, x0: mx - 1.6, x1: mx + 1.6, hz: 1.4, c: 0.4 }, { y: yd + ih + mh, x0: mx - 0.35, x1: mx + 0.35, hz: 0.3, c: 0.1 }]), M.metal));
    for (const k of [0.45, 0.75]) isl.add(mesh(new THREE.BoxGeometry(0.3, 0.25, 9 - k * 4), M.metal, mx, yd + ih + mh * k, 0));
    const sr = searchRadar(M, anim, 5.6); sr.position.set(mx, yd + ih + mh, 0); isl.add(sr);
    const sr2 = searchRadar(M, anim, 4.4); sr2.position.set(xi - il * 0.38, yd + ih * 0.85, 0); isl.add(sr2);
    for (const [dx, dy, r] of [[0.3, 0.86, 1.2], [-0.1, 0.92, 0.9], [0.15, 1.0, 0.8]]) { const dm = dome(M, r); dm.position.set(xi + il * dx, yd + ih * dy, -iw * 0.3); isl.add(dm); }
  }
  const dm = dome(M, 1.1); dm.position.set(xi - il * 0.3, yd + ih * 0.85, iw * 0.25); isl.add(dm);
  isl.add(whip(M, 6, mx, yd + ih + mh * 0.75, 3.5), whip(M, 6, mx, yd + ih + mh * 0.75, -3.5));
  // air wing: jets parked bow-starboard and aft of the island, two on the bow catapults, an AEW aircraft and helicopters
  // parked jets: about one on deck for every four of the air wing (the rest are below in the hangar)
  const park = [], nDeck = Math.round(kitOf(d, 'air').n / 3.8);
  for (let i = 0; i < 9; i++) park.push([L * (0.93 - i * 0.05), zs - 9, -2.3]);
  for (let i = 0; i < 8; i++) park.push([L * (0.45 - i * 0.045), zs - 9, -2.3]);
  for (let i = 0; i < 6; i++) park.push([L * (0.9 - i * 0.05), -zs * 0.5, 2.4]);
  park.slice(0, nDeck).forEach(([x, z, ry]) => { if (Math.abs(x - xi) < il * 0.7 && z > 0) return; const j = jet(M); j.position.set(x, yd, z); j.rotation.y = ry; ship.add(j); });
  for (const z of [zs * 0.36, -zs * 0.24]) { const j = jet(M, true); j.position.set(L * 0.8, yd, z); ship.add(j); }
  const aw = awacs(M); aw.position.set(L * 0.66, yd, zs - 10); aw.rotation.y = -2.2; ship.add(aw);
  const he = helicopter(M); he.position.set(L * 0.18, yd, zs - 9); he.rotation.y = -1.6; ship.add(he);
  const he2 = helicopter(M); he2.position.set(L * 0.12, yd, zs - 9); he2.rotation.y = -1.6; he2.userData.fx = null; ship.add(he2);
  // self-defence: close-in guns and short-range missiles on sponsons at the corners
  const dfn = kitOf(d, 'def').c > 2 ? [[0.6, 1, 'c'], [0.62, -1, 's'], [0.25, 1, 's'], [0.3, -1, 'c']] : [];
  for (const [u, s, kind] of [[0.9, 1, 'c'], [0.88, -1, 's'], [0.04, 1, 's'], [0.06, -1, 'c'], ...dfn]) sponsonMount(ship, M, main, pts, L * u, s, yd - 4, 7, yd - 11, d.B / 2 - 0.5, kind);
  ship.traverse((o) => { if (o.userData && o.userData.fx) fx.push(Object.assign({ o, home: o.position.clone(), rot: o.rotation.y }, o.userData.fx)); });
  ship.userData = { fx, anim, mastTop: yd + ih + mh, xa: xi - il / 2, xb: xi + il / 2, length: L, items: [], conflicts: [], deckZ: () => yd };
  return ship;
}

// ---------- amphibious assault ship ----------
// 20,000 t class: straight flight deck with five spots, long island amidships with two funnels, two centre-line elevators,
// a stern gate for the well deck. 40,000 t class: bigger, deck-edge elevators port and starboard, jump jets and tilt-rotors.
export function lhd(d, r, M, H, look) {
  const ship = new THREE.Group(), anim = [], fx = [];
  const L = d.L, F = look.deck, main = r.parts[0];
  ship.add(H.hullMesh(r.parts, r.h.T, { hull: M.paint.hull }, { hull: M.hull, deck: M.deck }));
  const yd = topDeck(main) + 0.3, zs = Math.max(d.B / 2, F * 0.52), zp = -(F - zs);
  const pts = [[-L * 0.005, zs * 0.96], [-L * 0.005, zp * 0.96], [L * 0.8, zp], [L * 0.94, zp * 0.82], [L * 1.01, zp * 0.5], [L * 1.012, zs * 0.5], [L * 0.94, zs * 0.82], [L * 0.8, zs]];
  const plate = deckPlate(pts, yd, 2.4, null, M.sup), b = plate.box;
  const elev = look.elev.map(([s, u]) => ({ s, x: L * u, l: s === 'c' ? 20 : 15, w: s === 'c' ? 14 : 13 }));
  const zc = zp * 0.42; // landing spots run along the port half
  const tex = deckTex(b, 2048, (c, P, k, W, Hh) => {
    c.fillStyle = '#464b51'; c.fillRect(0, 0, W, Hh); grit(c, W, Hh, 11000);
    line(c, P, [[L * 0.02, zc], [L * 0.98, zc]], 0.5 * k, '#f2f2ee', [5 * k, 4 * k]);
    line(c, P, [[L * 0.02, zc - 11], [L * 0.98, zc - 11]], 0.3 * k, '#f2f2ee');
    line(c, P, [[L * 0.02, zs - 4], [L * 0.98, zs - 4]], 0.3 * k, '#e3b52b');
    const n = look.spots;
    for (let i = 0; i < n; i++) {
      const x = L * (0.1 + (0.8 * (i + 0.5)) / n), [a, bb] = P(x, zc), rr = 7.5 * k;
      c.strokeStyle = '#f2f2ee'; c.lineWidth = 0.35 * k; c.beginPath(); c.arc(a, bb, rr, 0, 7); c.stroke();
      c.font = `700 ${Math.round(5 * k)}px Arial`; c.fillStyle = '#f2f2ee'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(a, bb); c.rotate(Math.PI / 2); c.fillText(String(i + 1), 0, 0); c.restore();
    }
    elev.forEach((e) => { const z0 = e.s === 'c' ? -e.w / 2 + zc * 0.2 : e.s === 's' ? zs - e.w : zp; const [a, bb] = P(e.x - e.l / 2, z0); c.strokeStyle = '#d7d9db'; c.lineWidth = 0.3 * k; c.strokeRect(a, bb, e.l * k, e.w * k); });
    if (d.num) { c.save(); const [a, bb] = P(L * 0.9, zs * 0.12); c.translate(a, bb); c.font = `900 ${Math.round(Math.min(7.5, F * 0.22) * k)}px Arial`; c.fillStyle = '#f2f2ee'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(d.num).slice(0, 4), 0, 0); c.restore(); }
  });
  plate.g.children[0].material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.04 });
  ship.add(plate.g);
  if (F > d.B + 2) ship.add(skirt(pts, yd - 2.4, yd - 8, d.B / 2 - 0.4, L * 0.02, main.stemX(yd - 8) - 1, M.sup));
  // island with funnels
  const xi = L * look.island, il = L * look.islandL, iw = 8.5, zi = zs - iw / 2 - 1, ih = L > 220 ? 19 : 16;
  const isl = new THREE.Group(); isl.position.z = zi; ship.add(isl);
  isl.add(mesh(tower([{ y: yd, x0: xi - il / 2, x1: xi + il / 2, hz: iw / 2, c: 0.8 }, { y: yd + ih * 0.5, x0: xi - il / 2 + 0.5, x1: xi + il / 2 - 1.2, hz: iw / 2 * 0.95, c: 0.7 }]), M.sup));
  isl.add(mesh(tower([{ y: yd + ih * 0.5, x0: xi + il * 0.05, x1: xi + il * 0.44, hz: iw / 2 * 0.92, c: 0.6 }, { y: yd + ih, x0: xi + il * 0.08, x1: xi + il * 0.4, hz: iw / 2 * 0.88, c: 0.6 }]), M.sup));
  for (const s of [1, -1]) { const w = mesh(new THREE.PlaneGeometry(il * 0.3, 1.2), M.win, xi + il * 0.24, yd + ih * 0.88, s * (iw / 2 * 0.88 + 0.05)); w.rotation.y = s > 0 ? 0 : Math.PI; w.castShadow = false; isl.add(w); }
  const fwi = mesh(new THREE.PlaneGeometry(iw * 0.8, 1.2), M.win, xi + il * 0.4 + 0.08, yd + ih * 0.88, 0); fwi.rotation.y = Math.PI / 2; fwi.castShadow = false; isl.add(fwi);
  for (let i = 0; i < look.funnels; i++) { const fxc = xi - il * (0.12 + i * 0.26); isl.add(mesh(tower([{ y: yd + ih * 0.5, x0: fxc - 3, x1: fxc + 3, hz: iw / 2 * 0.8, c: 0.8 }, { y: yd + ih * 0.95, x0: fxc - 3.4, x1: fxc + 1.8, hz: iw / 2 * 0.7, c: 0.7 }]), M.sup)); isl.add(mesh(new THREE.BoxGeometry(3, 0.2, iw * 0.5), M.black, fxc - 0.8, yd + ih * 0.95 + 0.05, 0)); }
  const mx = xi + il * 0.18, mh = 12;
  isl.add(mesh(tower([{ y: yd + ih, x0: mx - 1.3, x1: mx + 1.3, hz: 1.2, c: 0.3 }, { y: yd + ih + mh, x0: mx - 0.3, x1: mx + 0.3, hz: 0.25, c: 0.1 }]), M.metal));
  isl.add(mesh(new THREE.BoxGeometry(0.3, 0.25, 7), M.metal, mx, yd + ih + mh * 0.6, 0));
  const sr = searchRadar(M, anim, 4.2); sr.position.set(mx, yd + ih + mh, 0); isl.add(sr);
  const dm = dome(M, 0.9); dm.position.set(xi - il * 0.42, yd + ih * 0.5, 1.5); isl.add(dm);
  if (d.num) for (const s of [1, -1]) { const n = mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshStandardMaterial({ map: H.hullNumberTex(String(d.num).slice(0, 4)), transparent: true, depthWrite: false }), xi + il * 0.25, yd + ih * 0.3, s * (iw / 2 + 0.08)); n.rotation.y = s > 0 ? 0 : Math.PI; n.castShadow = false; isl.add(n); }
  // elevators on the deck edge
  // well-deck stern gate
  const g = mesh(new THREE.PlaneGeometry(d.B * 0.62, yd * 0.42), M.door, -0.06, r.h.T + yd * 0.21, 0); g.rotation.y = -Math.PI / 2; g.castShadow = false; ship.add(g);
  ship.add(mesh(new THREE.BoxGeometry(0.3, 0.5, d.B * 0.66), M.metal, -0.1, r.h.T + yd * 0.42 + 0.2, 0));
  // aircraft: helicopters on the spots, the bigger ship also jump jets and tilt-rotors
  const n = look.spots;
  for (let i = 0; i < n; i++) {
    const x = L * (0.1 + (0.8 * (i + 0.5)) / n);
    let a;
    const ak = kitOf(d, 'air'), f = (i + 0.5) / n;
    if (f < ak.j) a = vstol(M); else if (f < ak.j + ak.t) a = tiltrotor(M); else a = helicopter(M);
    if (i > 0 && a.userData.fx) a.userData.fx = null;
    a.position.set(x, yd, zc); a.rotation.y = Math.PI / 2 + 0.6; ship.add(a);
  }
  for (const [u, s, kind] of [[0.92, -1, 'c'], [0.9, 1, 's'], [0.03, 1, 'c'], [0.03, -1, 's']]) sponsonMount(ship, M, main, pts, L * u, s, yd - 3.1, 6, yd - 9, d.B / 2 - 0.4, kind);
  ship.traverse((o) => { if (o.userData && o.userData.fx) fx.push(Object.assign({ o, home: o.position.clone(), rot: o.rotation.y }, o.userData.fx)); });
  ship.userData = { fx, anim, mastTop: yd + ih + mh, xa: xi - il / 2, xb: xi + il / 2, length: L, items: [], conflicts: [], deckZ: () => yd };
  return ship;
}

// ---------- battleship ----------
// triple big-gun turret: armoured house with a sloped face, three long barrels, rangefinder ears on the sides
// Main guns follow public figures for 40.6 cm/50 and 46 cm/45 guns: the distance between gun axes (3.10 m and 3.50 m) sets the
// gunhouse width, and about 13 m of the 40.6 cm gun shows outside the gunhouse; the longer 46 cm gun (21.13 m against 20.73 m
// overall) is given the same share. Secondary turrets keep their scale factor.
const GUN = { 406: { axis: 3.1, out: 13 }, 460: { axis: 3.5, out: 13.3 } };
function bigTurret(M, cal, k = 1) {
  const g = new THREE.Group(), G = GUN[cal], W = G ? G.axis / 0.27 : 12.6 * k, Lh = W * 1.2, Hh = W * 0.27, bl = G ? G.out + Lh * 0.08 : (cal / 1000) * 50 * 0.95;
  g.add(mesh(cyl(W * 0.47, W * 0.47, 1.6, 28), M.sup, 0, -0.6, 0));
  g.add(mesh(tower([
    { y: 0, x0: -Lh * 0.5, x1: Lh * 0.42, hz: W / 2, c: W * 0.1 },
    { y: Hh, x0: -Lh * 0.48, x1: Lh * 0.2, hz: W / 2 * 0.93, c: W * 0.08 }
  ]), M.sup));
  for (const s of [1, -1]) g.add(mesh(cyl(0.45 * k, 0.45 * k, 2.2 * k, 10).rotateX(Math.PI / 2), M.sup, -Lh * 0.28, Hh * 0.7, s * (W / 2 + 0.8)));
  const pv = new THREE.Group(); pv.position.set(Lh * 0.34, Hh * 0.45, 0); g.add(pv);
  const br = (cal / 1000) * 1.1;
  for (const z of [-W * 0.27, 0, W * 0.27]) {
    const t = mesh(cyl(br * 0.75, br * 1.25, bl, 14), M.metal); t.rotation.z = -Math.PI / 2; t.position.set(bl / 2, 0, z); pv.add(t);
    pv.add(mesh(new THREE.BoxGeometry(1.4 * k, 1.8 * k, 1.4 * k), M.dark, 0, 0, z));
  }
  pv.rotation.z = 0.035;
  g.userData.fx = { kind: 'gun', pv, muzzle: bl, cal, base: 0, px: Lh * 0.34 };
  return g;
}
// 5-inch class twin mount (fast battleship secondaries)
function twinMount(M) {
  const g = new THREE.Group();
  g.add(mesh(tower([{ y: 0, x0: -2.4, x1: 2.2, hz: 1.7, c: 0.5 }, { y: 2.4, x0: -2.3, x1: 1.2, hz: 1.5, c: 0.5 }]), M.sup));
  for (const z of [-0.6, 0.6]) { const b = mesh(cyl(0.09, 0.13, 6.2, 8), M.metal, 4.2, 1.2, z); b.rotation.z = -Math.PI / 2; g.add(b); }
  return g;
}
function aaMount(M) { const g = new THREE.Group(); g.scale.setScalar(1.35); g.add(mesh(cyl(1.1, 1.2, 0.9, 10), M.sup, 0, 0.45, 0)); for (const z of [-0.45, -0.15, 0.15, 0.45]) { const b = mesh(cyl(0.05, 0.05, 2.8, 6), M.metal, 1.4, 1.2, z); b.rotation.z = -Math.PI / 2 + 0.4; g.add(b); } return g; }
export function battleship(d, r, M, H, look) {
  const ship = new THREE.Group(), anim = [], fx = [];
  const L = d.L, main = r.parts[0], cal = look.style === 'heavy' ? 460 : 406;
  const MT = Object.assign({}, M, { deck: M.teak });
  ship.add(H.hullMesh(r.parts, r.h.T, { hull: M.paint.hull }, { hull: M.hull, deck: M.teak }));
  const deckZ = (x) => main.deckH(clamp(x / L, 0, 1));
  const deckW = (x) => main.hb(x, main.deckH(clamp(x / L, 0, 1)) - 1e-3);
  void MT;
  // rails along the deck edge
  {
    const rp = [], n = 160, x1 = main.stemX(d.D * 0.98) - 1;
    for (const s of [1, -1]) { let p = null; for (let i = 0; i <= n; i++) { const x = 0.5 + ((x1 - 0.5) * i) / n, y = deckZ(x), z = s * Math.max(0.2, deckW(x) - 0.15); rp.push(x, y, z, x, y + 1, z); if (p) rp.push(p[0], p[1] + 1, p[2], x, y + 1, z, p[0], p[1] + 0.5, p[2], x, y + 0.5, z); p = [x, y, z]; } }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); ship.add(new THREE.LineSegments(rg, M.rail));
  }
  // main turrets: A and B forward (B superfiring), C aft facing aft
  const [ua, ub, uc] = look.turrets, tk = GUN[cal].axis / 0.27 / 12.6;
  const tA = bigTurret(M, cal, tk); tA.position.set(L * ua, deckZ(L * ua) + 1.6, 0); ship.add(tA);
  const yB = deckZ(L * ub) + 1.6 + 3.4;
  ship.add(mesh(cyl(6.6 * tk, 6.9 * tk, 4, 28), M.sup, L * ub, yB - 2.2, 0));
  const tB = bigTurret(M, cal, tk); tB.position.set(L * ub, yB, 0); ship.add(tB);
  const tC = bigTurret(M, cal, tk); tC.position.set(L * uc, deckZ(L * uc) + 1.6, 0); tC.rotation.y = Math.PI; tC.userData.fx.base = Math.PI; ship.add(tC);
  // superstructure deck between B turret and C turret
  const xs0 = L * (uc + 0.07), xs1 = L * (ub - 0.07), ys = deckZ(L * 0.45), wsd = deckW(L * 0.45) * (look.style === 'heavy' ? 0.62 : 0.55);
  ship.add(mesh(tower([{ y: ys - 0.3, x0: xs0, x1: xs1, hz: wsd, c: 2 }, { y: ys + 3, x0: xs0 + 0.5, x1: xs1 - 0.5, hz: wsd * 0.96, c: 2 }]), M.sup));
  const y1 = ys + 3;
  let topY = y1;
  if (look.style === 'fast') {
    // armoured conning tower, stepped tower foremast with the main director, tripod mast with radars
    const xc = L * 0.585;
    ship.add(mesh(tower([{ y: y1, x0: xc - 4, x1: xc + 4, hz: 4.5, c: 2.4 }, { y: y1 + 5, x0: xc - 4, x1: xc + 4, hz: 4.5, c: 2.4 }]), M.sup));
    const xt = L * 0.555, lv = [[0, 15, 9], [5, 12, 8], [10, 10, 7], [14.5, 8, 5.6], [18.5, 6, 4.4], [22, 4.4, 3.2]];
    lv.forEach(([h, l, w], i) => {
      const n = lv[i + 1]; if (!n) return;
      ship.add(mesh(tower([{ y: y1 + h, x0: xt - l / 2, x1: xt + l / 2, hz: w / 2, c: w * 0.18 }, { y: y1 + n[0], x0: xt - l / 2, x1: xt + l / 2 - 0.4, hz: w / 2 * 0.98, c: w * 0.18 }]), M.sup));
      ship.add(mesh(new THREE.BoxGeometry(l + 1.6, 0.25, w + 1.6), M.sup, xt, y1 + n[0], 0));
      if (i >= 2) { const wb = mesh(new THREE.PlaneGeometry(w * 0.9, 1.1), M.win, xt + l / 2 + 0.03, y1 + n[0] - 1.1, 0); wb.rotation.y = Math.PI / 2; wb.castShadow = false; ship.add(wb); }
    });
    const dr = director(M, 1.6); dr.position.set(xt + 1, y1 + 22, 0); ship.add(dr);
    ship.add(mesh(new THREE.BoxGeometry(1.4, 1.2, 11), M.sup, xt + 1, y1 + 23.6, 0));
    // tripod foremast behind the tower
    const fm = xt - 5, fh = 34;
    for (const [dx, dz] of [[1.5, 0], [-2, 2.4], [-2, -2.4]]) { const p = mesh(cyl(0.3, 0.45, fh - 3, 8), M.sup); p.position.set(fm + dx * 0.5, y1 + (fh - 3) / 2, dz * 0.5); p.rotation.set(dz * 0.025, 0, -dx * 0.02); ship.add(p); }
    ship.add(mesh(new THREE.BoxGeometry(0.35, 0.3, 10), M.sup, fm, y1 + fh - 6, 0));
    const sr = searchRadar(M, anim, 4.6); sr.position.set(fm, y1 + fh - 3, 0); ship.add(sr);
    topY = y1 + fh + 2;
    // two funnels, the forward one taller, with raked caps
    look.funnels.forEach((u, i) => {
      const x = L * u, h = i ? 11 : 13;
      ship.add(mesh(tower([{ y: y1, x0: x - 5, x1: x + 5, hz: 3.6, c: 2 }, { y: y1 + h, x0: x - 5.2, x1: x + 3.8, hz: 3.4, c: 1.9 }]), M.sup));
      ship.add(mesh(tower([{ y: y1 + h, x0: x - 5.4, x1: x + 3.6, hz: 3.5, c: 1.9 }, { y: y1 + h + 0.8, x0: x - 5.6, x1: x + 2.6, hz: 3.3, c: 1.8 }]), M.black));
    });
    // after superstructure and mainmast
    const xa = L * 0.36;
    ship.add(mesh(tower([{ y: y1, x0: xa - 7, x1: xa + 7, hz: wsd * 0.6, c: 1.5 }, { y: y1 + 6, x0: xa - 5, x1: xa + 6, hz: wsd * 0.5, c: 1.5 }]), M.sup));
    const da = director(M, 1.4); da.position.set(xa - 2, y1 + 6, 0); ship.add(da);
    ship.add(mesh(cyl(0.35, 0.5, 20, 8), M.sup, xa + 3, y1 + 6 + 10, 0));
    ship.add(mesh(new THREE.BoxGeometry(0.3, 0.3, 8), M.sup, xa + 3, y1 + 22, 0));
    // ten twin 5-inch mounts, five per side, on the superstructure deck
    const rk = kitOf(d, 'refit'), nm = rk && rk.mis ? 3 : 5;
    if (rk && rk.mis) {
      // armoured box launchers for cruise missiles beside the after funnel, anti-ship missile canisters, four close-in guns
      for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.BoxGeometry(6.2, 2.2, 2.6), M.sup, L * (0.335 + (i % 2) * 0.03), y1 + 1.1 + (i > 1 ? 2.3 : 0), s * (wsd - 3.2)); ship.add(b); }
      for (const s of [1, -1]) { const h = mesh(new THREE.BoxGeometry(5.2, 1.6, 2.4), M.canister, L * 0.47, y1 + 9.5, s * 3.3); h.rotation.z = 0.5; ship.add(h); }
      for (const [u, s, dy] of [[0.6, 1, 10], [0.6, -1, 10], [0.37, 1, 6], [0.37, -1, 6]]) { const c = ciws(M); c.position.set(L * u, y1 + dy, s * 4.2); ship.add(c); }
    }
    for (const s of [1, -1]) for (let i = 0; i < nm; i++) { const x = L * (0.4 + i * 0.045) + (nm < 5 ? L * 0.09 : 0), m = twinMount(M); m.scale.setScalar(1.35); m.position.set(x, i === 2 ? y1 + 3 : y1, s * (wsd - 2.2)); m.rotation.y = s * (i < 2 ? -0.9 : -1.2) * (i < 3 ? 1 : -1) * 0 + (s > 0 ? -Math.PI / 2.4 : Math.PI / 2.4); ship.add(m); }
  } else {
    // heavy battleship: smooth pagoda tower with the big rangefinder, one large funnel raked aft, triple secondary turrets fore and aft
    const xt = L * 0.545, lv = [[0, 18, 14], [6, 14, 11.5], [12, 11, 9.5], [18, 9, 8], [24, 7.4, 6.8], [29, 6, 5.6], [33, 4.6, 4.4]];
    lv.forEach(([h, l, w], i) => {
      const n = lv[i + 1]; if (!n) return;
      ship.add(mesh(tower([{ y: y1 + h, x0: xt - l / 2, x1: xt + l / 2, hz: w / 2, c: w * 0.32 }, { y: y1 + n[0], x0: xt - n[1] / 2 - 0.4, x1: xt + n[1] / 2 + 0.4, hz: n[2] / 2 + 0.3, c: w * 0.3 }]), M.sup));
      if (i % 2 === 1) ship.add(mesh(tower([{ y: y1 + n[0] - 0.2, x0: xt - l / 2 - 0.8, x1: xt + l / 2 + 0.8, hz: w / 2 + 0.8, c: w * 0.3 }, { y: y1 + n[0], x0: xt - l / 2 - 0.8, x1: xt + l / 2 + 0.8, hz: w / 2 + 0.8, c: w * 0.3 }]), M.sup));
      if (i >= 3) { const wb = mesh(new THREE.PlaneGeometry(w * 0.7, 0.9), M.win, xt + l / 2 + 0.05, y1 + h + 2.2, 0); wb.rotation.y = Math.PI / 2; wb.castShadow = false; ship.add(wb); }
    });
    const yt = y1 + 33;
    ship.add(mesh(new THREE.BoxGeometry(3, 2.4, 4), M.sup, xt, yt + 1.2, 0));
    ship.add(mesh(cyl(0.7, 0.7, 15, 10).rotateX(Math.PI / 2), M.sup, xt - 0.6, yt + 2.8, 0)); // 15 m rangefinder
    const dr = director(M, 1.6); dr.position.set(xt + 1.6, yt + 2.4, 0); ship.add(dr);
    ship.add(mesh(cyl(0.25, 0.3, 8, 6), M.sup, xt - 1.6, yt + 6, 0));
    topY = yt + 10;
    // the big raked funnel
    const xf = L * look.funnels[0];
    const S = (y, dx, l, w) => ({ y: y1 + y, x0: xf - l / 2 - dx, x1: xf + l / 2 - dx, hz: w / 2, c: w * 0.42 });
    ship.add(mesh(tower([S(0, 0, 14, 10.5), S(9, 3.2, 11.5, 8.6), S(16, 6.4, 9, 7)]), M.sup));
    ship.add(mesh(tower([S(16, 6.4, 9.2, 7.2), S(17, 6.8, 9.2, 7.2)]), M.black));
    // mainmast aft of the funnel and the after control station
    const xa = L * 0.4;
    ship.add(mesh(tower([{ y: y1, x0: xa - 5, x1: xa + 5, hz: 4, c: 1.5 }, { y: y1 + 8, x0: xa - 3.5, x1: xa + 3.5, hz: 3, c: 1.2 }]), M.sup));
    ship.add(mesh(cyl(0.4, 0.6, 22, 8), M.sup, xa - 6, y1 + 11, 0));
    ship.add(mesh(new THREE.BoxGeometry(0.3, 0.3, 10), M.sup, xa - 6, y1 + 18, 0));
    // triple secondary turrets: one ahead of the tower, one aft above the main turret
    const s1 = bigTurret(M, 155, 0.56); s1.position.set(L * 0.6, y1 + 1.2, 0); ship.add(s1); s1.userData.fx = null;
    const s2 = bigTurret(M, 155, 0.56); s2.position.set(L * 0.335, y1 + 1.2, 0); s2.rotation.y = Math.PI; ship.add(s2); s2.userData.fx = null;
    const yk = kitOf(d, 'refit');
    if (yk && yk.sec >= 4) for (const s of [1, -1]) { const w = bigTurret(M, 155, 0.5); w.position.set(L * 0.47, y1 + 0.6, s * (wsd - 4.5)); w.rotation.y = s > 0 ? -Math.PI / 2.2 : Math.PI / 2.2; w.userData.fx = null; ship.add(w); }
    // twin 12.7 cm AA mounts and the clusters of light AA along the sides
    // aircraft deck at the stern: two catapults, a crane and floatplanes
    for (const s of [1, -1]) { const cx = L * 0.06, ca = mesh(new THREE.BoxGeometry(19, 0.8, 1.1), M.metal, cx, deckZ(cx) + 1, s * deckW(cx) * 0.55); ca.rotation.y = s * 0.35; ship.add(ca); }
    ship.add(mesh(cyl(0.5, 0.7, 6, 8), M.sup, 1.5, deckZ(1.5) + 3, 0));
    { const jib = mesh(new THREE.BoxGeometry(14, 0.5, 0.5), M.sup, 1.5 + 6, deckZ(1.5) + 6.5, 0); jib.rotation.z = 0.35; ship.add(jib); }
    for (const [x, z] of [[L * 0.1, 3.5], [L * 0.1, -3.5]]) { const p = new THREE.Group(); p.add(mesh(cyl(0.6, 0.6, 9, 8).rotateZ(Math.PI / 2), M.heli, 0, 2.2, 0), mesh(new THREE.BoxGeometry(2, 0.15, 11), M.heli, 0.6, 3, 0), mesh(new THREE.BoxGeometry(6, 0.5, 0.5), M.heli, 0, 0.6, 1.6), mesh(new THREE.BoxGeometry(6, 0.5, 0.5), M.heli, 0, 0.6, -1.6)); p.position.set(x, deckZ(x), z); p.rotation.y = 0.2; ship.add(p); }
    for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const m = twinMount(M); m.scale.setScalar(1.15); m.position.set(L * (0.44 + i * 0.04), y1, s * (wsd - 2.4)); m.rotation.y = s > 0 ? -Math.PI / 2.3 : Math.PI / 2.3; ship.add(m); }
  }
  // light anti-aircraft guns along the superstructure edges
  const rk2 = kitOf(d, 'refit'), nAA = rk2 && rk2.aa > 600 ? 16 : rk2 && rk2.mis ? 4 : 8;
  for (const s of [1, -1]) for (let i = 0; i < nAA; i++) { const a = aaMount(M), row = i >= 8; a.position.set(L * (0.36 + (i % 8) * 0.03 + (row ? 0.015 : 0)), ys + 3.05 + (row ? 0 : 0), s * (wsd - 0.9 - (row ? 2.4 : 0))); a.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; ship.add(a); }
  if (rk2 && rk2.aa > 600) for (const s of [1, -1]) for (let i = 0; i < 10; i++) { const a = aaMount(M); a.position.set(L * (0.7 + i * 0.022), deckZ(L * (0.7 + i * 0.022)) + 0.1, s * (deckW(L * (0.7 + i * 0.022)) - 1.6)); ship.add(a); }
  // jack staff and stern flag staff
  ship.add(mesh(cyl(0.08, 0.1, 6, 6), M.metal, L * 0.995, deckZ(L * 0.99) + 3, 0), mesh(cyl(0.08, 0.1, 6, 6), M.metal, 1, deckZ(1) + 3, 0));
  ship.traverse((o) => { if (o.userData && o.userData.fx) fx.push(Object.assign({ o, home: o.position.clone(), rot: o.rotation.y }, o.userData.fx)); });
  ship.userData = { fx, anim, mastTop: topY, xa: xs0, xb: xs1, length: L, items: [], conflicts: [], deckZ };
  return ship;
}

// ---------- submarine ----------
// body of revolution, sail with hydroplanes, cross-shaped tail, seven-blade propeller, six launch hatches behind the sail
export function submarine(d, s, M, look) {
  const ship = new THREE.Group(), anim = [], fx = [];
  const L = d.L, Dm = SUB_K * d.B, R = subProfile(L, Dm), n = 90, pts = [];
  for (let i = 0; i <= n; i++) { const x = (i / n) * L; pts.push(new THREE.Vector2(Math.max(0.001, R(x)), x)); }
  const body = new THREE.LatheGeometry(pts, 56); body.rotateZ(-Math.PI / 2); body.translate(0, Dm / 2, 0);
  // colour: black above, a faint waterline band where it floats
  const pos = body.attributes.position, col = [], T = s.T, cB = new THREE.Color('#1c1f22'), cW = new THREE.Color('#2a2e31');
  for (let i = 0; i < pos.count; i++) { const c = pos.getY(i) < T - 0.1 ? cW : cB; col.push(c.r, c.g, c.b); }
  body.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); body.computeVertexNormals();
  ship.add(mesh(body, M.subBody));
  // flat casing on top
  const ca0 = L * 0.22, ca1 = L * 0.86;
  ship.add(mesh(tower([{ y: Dm - 0.35, x0: ca0, x1: ca1, hz: Dm * 0.16, c: 0.5 }, { y: Dm + 0.12, x0: ca0 + 5, x1: ca1 - 4, hz: Dm * 0.13, c: 0.45 }]), M.subHull));
  // sail: tall streamlined fin with a rounded front, hydroplanes on its sides, masts on top
  const xs = L * look.sail, sl = L * 0.105, sh = 5.2, sw = 1.05;
  const sail = new THREE.Group(); ship.add(sail);
  const sec = (y, k) => ({ y, x0: xs - sl / 2 * k, x1: xs + sl / 2 * k, hz: sw * (0.92 + 0.08 * k), c: sw * 0.95 });
  sail.add(mesh(tower([sec(Dm - 0.3, 1.04), sec(Dm + sh * 0.5, 1), sec(Dm + sh, 0.94)]), M.subHull));
  sail.add(mesh(tower([sec(Dm + sh, 0.94), { ...sec(Dm + sh + 0.25, 0.9), hz: sw * 0.7 }]), M.subHull));
  for (const z of [1, -1]) { const c0 = 2.4, sp = 2.8; const th = mesh(new THREE.BoxGeometry(c0, 0.22, sp), M.subHull, xs + sl * 0.18, Dm + sh * 0.6, z * (sw + sp * 0.5)); ship.add(th); }
  for (const [dx, h, r] of [[0.28, 3.2, 0.22], [0.12, 2.4, 0.3], [-0.05, 2, 0.18], [-0.2, 1.5, 0.26]]) ship.add(mesh(cyl(r * 0.8, r, h, 8), M.subHull, xs + sl * dx, Dm + sh + h / 2, 0));
  // launch hatches abaft the sail (2 rows of 3, or 5 for ten cells): about 1.2 m across, a little wider than a 0.9 m missile body
  const nv = subPayload(d).n;
  for (let i = 0; i < Math.ceil(nv / 2); i++) for (const z of [-0.8, 0.8]) { const h = mesh(cyl(0.6, 0.6, 0.08, 18), M.hatch, xs - sl * 0.62 - i * 1.9, Dm + 0.16, z); h.castShadow = false; ship.add(h); }
  // cross-shaped tail: upper, lower and two side fins with control surfaces
  const xt = L * 0.05, fl = L * 0.08, rt = R(xt + fl * 0.3);
  for (const [ry, sp] of [[0, 3.1], [Math.PI / 2, 3.6], [Math.PI, 3.6], [-Math.PI / 2, 3.6]]) {
    const g = new THREE.BufferGeometry(), y0 = rt * 0.6, y1 = rt + sp;
    const v = [0, y0, 0, fl, y0, 0, fl * 0.55, y1, 0, 0, y0, 0, fl * 0.55, y1, 0, -fl * 0.1, y1, 0];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, M.subFin); m.position.set(xt, Dm / 2, 0); m.rotation.x = ry; m.castShadow = true; ship.add(m);
  }
  // seven-blade propeller on a cone hub behind the tail (spins about the ship's axis)
  const hold = new THREE.Group(); hold.position.set(-0.3, Dm / 2, 0); hold.rotation.z = Math.PI / 2; ship.add(hold);
  const spin = new THREE.Group(); hold.add(spin);
  spin.add(mesh(cyl(0.55, 0.05, 2.2, 14), M.bronze, 0, 1.0, 0));
  for (let i = 0; i < 7; i++) { const b = mesh(new THREE.BoxGeometry(1.3, 0.1, 0.6).translate(0.85, 0, 0), M.bronze, 0, 0.3, 0); b.rotation.set(0.5, (i / 7) * Math.PI * 2, 0, 'YXZ'); spin.add(b); }
  anim.push({ o: spin, s: 1.4 });
  // hull number on the sail
  ship.traverse((o) => { if (o.userData && o.userData.fx) fx.push(Object.assign({ o, home: o.position.clone(), rot: o.rotation.y }, o.userData.fx)); });
  ship.userData = { fx, anim, mastTop: Dm + sh + 3.2, xa: xs - sl / 2, xb: xs + sl / 2, length: L, items: [], conflicts: [], deckZ: () => Dm + 0.35 };
  return ship;
}
