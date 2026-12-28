// Ship assembly: superstructure, equipment models, markings. Everything is built from simple geometry.
// Three.js axes: X = forward, Y = up, Z = starboard.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ITEMS } from './data.js';
import { hullMesh } from './hull.js';
import { classOf } from './classes.js';
import { carrier, lhd, battleship, submarine } from './bigships.js';

import { funnel, mesh, cyl, gun, rws, ciws, sam, vls, ssm, searchRadar, eoir, rhib, tubes, decoy, container, helicopter, drone, integratedMast, towerMast, poleMast, dome, whip, tower } from './kit.js';

// box whose 8 corners are remapped to a sloped prism (flat shaded)
function prism(o) {
  const { x0, x1, yb, yt = yb, z0, z1, fx = 0, ax = 0, ybf = yb, ytf = yt } = o;
  const g = new THREE.BoxGeometry(1, 1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
    const top = vy > 0, front = vx > 0;
    const x = front ? (top ? x1 - fx : x1) : top ? x0 + ax : x0;
    const half = front ? (top ? ytf : ybf) : top ? yt : yb;
    p.setXYZ(i, x, top ? z1 : z0, Math.sign(vz) * half);
  }
  g.computeVertexNormals();
  return g;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- markings ----------
function hullNumberTex(txt) {
  return canvasTex(512, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = '900 200px "Arial Black", Impact, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 14; c.strokeStyle = 'rgba(10,12,14,.9)'; c.strokeText(txt, w / 2, h / 2 + 6);
    c.fillStyle = '#f2f2ee'; c.fillText(txt, w / 2, h / 2 + 6);
  });
}
function nameTex(txt) {
  return canvasTex(1024, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.font = '700 84px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#ecebe6'; c.fillText(txt.toUpperCase(), w / 2, h / 2 + 4);
  });
}
function flightDeckTex(len, wid) {
  return canvasTex(1024, Math.round(1024 * wid / len), (c, w, h) => {
    c.fillStyle = '#3b4046'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`; c.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
    c.strokeStyle = '#f1f1ec'; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28);
    c.beginPath(); c.moveTo(14, h / 2); c.lineTo(w - 14, h / 2); c.setLineDash([40, 30]); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#f2c230'; c.lineWidth = 10; c.beginPath(); c.arc(w * 0.52, h / 2, Math.min(h * 0.36, w * 0.3), 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#f1f1ec'; c.lineWidth = 8; c.beginPath(); c.moveTo(w * 0.52 - 30, h / 2 - 40); c.lineTo(w * 0.52 - 30, h / 2 + 40); c.moveTo(w * 0.52 + 30, h / 2 - 40); c.lineTo(w * 0.52 + 30, h / 2 + 40); c.moveTo(w * 0.52 - 30, h / 2); c.lineTo(w * 0.52 + 30, h / 2); c.stroke();
  });
}

// ---------- assembly ----------
export function buildShip(d, r, M) {
  // large and special types have their own builders (bigships.js)
  const K = classOf(d);
  if (K && K.v.type !== 'combatant') {
    const H = { hullMesh, hullNumberTex, canvasTex }, look = K.v.look || {};
    if (K.v.type === 'sub') return submarine(d, r, M, look);
    if (K.v.type === 'carrier') return carrier(d, r, M, H, look);
    if (K.v.type === 'lhd') return lhd(d, r, M, H, look);
    if (K.v.type === 'bb') return battleship(d, r, M, H, look);
  }
  const LK = (K && K.v.look) || {};
  const ship = new THREE.Group(), anim = [];
  const parts = r.parts, T = r.h.T, L = d.L, D = d.D, mono = d.hull === 'mono', small = L < 50;
  ship.add(hullMesh(parts, T, { hull: M.paint.hull }, { hull: M.hull, deck: M.deck }));
  // deck height and half width along the ship
  const main = parts[0];
  const crossW = (x) => { const u = x / L; if (d.hull === 'cat') return u < 0.72 ? d.B / 2 : (d.B / 2) * (1 - 0.55 * Math.pow((u - 0.72) / 0.28, 1.4)); return u < 0.5 ? d.B / 2 * 0.98 : u < 0.72 ? THREE.MathUtils.lerp(d.B / 2 * 0.98, main.hb(x, D * 0.999), (u - 0.5) / 0.22) : main.hb(x, main.deckH(u) - 1e-3); };
  const deckZ = (x) => (mono ? main.deckH(Math.min(1, Math.max(0, x / L))) : Math.max(D, d.hull === 'tri' ? main.deckH(x / L) : 0));
  const deckW = (x) => (mono ? main.hb(x, main.deckH(x / L) - 1e-3) : crossW(x));
  if (!mono) {
    // cross deck structure joining the hulls
    const shape = new THREE.Shape(), n = 40, xs = [];
    for (let i = 0; i <= n; i++) xs.push((i / n) * L * (d.hull === 'cat' ? 0.97 : 0.86));
    shape.moveTo(0, -crossW(0)); xs.forEach((x) => shape.lineTo(x, -crossW(x))); [...xs].reverse().forEach((x) => shape.lineTo(x, crossW(x)));
    const wet = d.hull === 'cat' ? D * 0.62 : D * 0.66;
    const geo = new THREE.ExtrudeGeometry(shape, { depth: D - wet, bevelEnabled: false });
    geo.rotateX(Math.PI / 2); geo.translate(0, D, 0);
    ship.add(mesh(geo, M.sup));
  }
  // guard rails along both deck edges: top and middle rail with a stanchion every 1.5 m (thin lines read well at any zoom)
  if (L >= 14 && !d.crewless) {
    const rp = [], rh = small ? 0.75 : 1.0, xEnd = mono ? main.stemX(D * 0.98) - 0.6 : L * (d.hull === 'cat' ? 0.95 : 0.84), xBeg = 0.25;
    const n = Math.max(12, Math.round((xEnd - xBeg) / 1.5));
    for (const s of [1, -1]) {
      let prev = null;
      for (let i = 0; i <= n; i++) {
        const x = xBeg + ((xEnd - xBeg) * i) / n, y0 = deckZ(x), z = s * Math.max(0.2, deckW(x) - 0.12);
        const cur = [x, y0, z];
        rp.push(x, y0, z, x, y0 + rh, z);
        if (prev) for (const k of [rh, rh * 0.5]) rp.push(prev[0], prev[1] + k, prev[2], x, y0 + k, z);
        prev = cur;
      }
      // across the transom
      if (s === 1) { const y0 = deckZ(xBeg), z = Math.max(0.2, deckW(xBeg) - 0.12); for (const k of [rh, rh * 0.5]) rp.push(xBeg, y0 + k, z, xBeg, y0 + k, -z); }
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3));
    const rails = new THREE.LineSegments(rg, M.rail); ship.add(rails);
  }
  const at = (obj, x, y = 0, dz = 0) => { obj.position.set(x, deckZ(x) + dz, y); ship.add(obj); return obj; };
  // movable deck items: the user can drag them along the deck; off[slot] is the shift in metres from the standard spot
  const off = d.off || {}, placed = [];
  const tag = (o, slot) => { o.traverse((m) => { m.userData.slot = slot; }); return o; };
  const reg = (slot, objs, base) => { objs.forEach((o) => tag(o, slot)); placed.push({ slot, objs, base }); };

  // zones (metres from the transom)
  const af = d.eq.AF || 'none';
  const aftLen = af === 'heli' ? Math.min(26, L * 0.2) : af === 'helideck' ? Math.min(20, L * 0.2) : af === 'uav' ? Math.min(13, L * 0.16) : af === 'bay' ? 15 : Math.max(5, L * 0.1);
  const hangLen = af === 'heli' ? Math.min(15, L * 0.11) : af === 'uav' ? Math.min(8, L * 0.08) : 0;
  const x0 = L * 0.01, fdEnd = x0 + aftLen, hangEnd = fdEnd + hangLen;
  const xb = small ? L * 0.6 : L * 0.64;
  const midKeys = LK.split ? ['M1'] : ['M1', 'M2'];
  const midItems = ['M1', 'M2'].map((k) => ITEMS[midKeys.includes(k) ? d.eq[k] || 'none' : 'none']);
  let midLen = Math.max(midItems[0].len + midItems[1].len + 4, L * 0.1);
  let xa = hangEnd + midLen;
  if (xb - xa < L * 0.16) { xa = xb - L * 0.16; midLen = Math.max(2, xa - hangEnd); }
  if (small) xa = Math.min(xa, L * 0.38);
  if (LK.house) xa = Math.min(xa, xb - L * LK.house);
  const dhLen = xb - xa;
  const wAt = (x) => Math.max(0.6, deckW(x) - (small ? 0.35 : 0.6));
  const zA = deckZ(xa), zB = deckZ(xb);
  // size class sets the number of decks and their height: 0 small craft cabin, 1 patrol boat, 2 corvette, 3 frigate, 4 destroyer
  const cls = L < 30 ? 0 : L < 50 ? 1 : L < 100 ? 2 : L < 145 ? 3 : 4;
  const levels = LK.levels || [1, 1, 2, 2, 3][cls];
  const lvlH = cls <= 1 ? 2.2 : cls === 2 ? 2.5 : 2.7;
  const h1 = levels * lvlH;
  const wh = Math.min(wAt(xa), wAt(xb)) * (mono ? 1 : 0.55);
  const zBase = Math.min(zA, zB), zFoot = zBase - 0.3;
  // forward superstructure: one block whose sides and front lean inward about 10 to 15 degrees
  const lean = (wh * 0.1) / (h1 + 0.3), whAt = (y) => wh - lean * (y - zFoot);
  // Aegis-style ships cut the four corners at 45 degrees for the radar faces
  const spy = d.eq.M === 'spy' && cls > 0;
  const rake = cls === 0 ? 1.2 : h1 * 0.27, cor = spy ? Math.min(wh * 0.42, 3.8) : Math.min(wh * 0.14, 1.2), roof = zBase + h1, roofW = whAt(roof);
  ship.add(mesh(tower([{ y: zFoot, x0: xa, x1: xb, hz: whAt(zFoot), c: cor }, { y: roof, x0: xa + 0.3, x1: xb - rake, hz: roofW, c: cor * 0.9 }]), M.sup));
  // bridge: a full-width wing block at the front under a visor, a narrower house behind it; small craft steer from the block itself
  const brH = lvlH * 1.05, brFront = cls === 0 ? xb : xb - rake - 0.5;
  const brL = cls === 0 ? dhLen * 0.75 : THREE.MathUtils.clamp(dhLen * (cls === 1 ? 0.45 : 0.3), 4, Math.min(10, brFront - xa - 1)), brX0 = brFront - brL;
  const brTop = roof + (cls === 0 ? 0 : brH), brY0 = roof - 0.05, brRake = cls === 0 ? rake : brH * 0.28;
  const wingW = roofW * 0.99, wingL = THREE.MathUtils.clamp(brL * 0.4, 2.2, 3.6);
  if (cls > 0) {
    ship.add(mesh(tower([{ y: brY0, x0: brFront - wingL, x1: brFront, hz: wingW, c: 0.3 }, { y: brTop, x0: brFront - wingL + 0.1, x1: brFront - brRake, hz: wingW * 0.95, c: 0.25 }]), M.sup));
    ship.add(mesh(tower([{ y: brY0, x0: brX0, x1: brFront - wingL + 0.3, hz: roofW * 0.72, c: 0.4 }, { y: brTop, x0: brX0 + 0.25, x1: brFront - wingL + 0.3, hz: roofW * 0.66, c: 0.35 }]), M.sup));
    // visor over the windows and the bridge roof
    ship.add(mesh(tower([{ y: brTop - 0.02, x0: brFront - wingL, x1: brFront - brRake + 0.45, hz: wingW * 0.97, c: 0.3 }, { y: brTop + 0.14, x0: brFront - wingL, x1: brFront - brRake + 0.45, hz: wingW * 0.97, c: 0.3 }]), M.sup));
  }
  // bridge windows: a tall band of glass with mullions on the front, wrapped round the wings
  {
    const yb0 = cls === 0 ? zFoot : brY0, hb = brTop - yb0, bandH = cls === 0 ? 0.8 : cls === 1 ? 0.95 : 1.2, yw = brTop - 0.22 - bandH / 2;
    const f = (yw - yb0) / hb, xw = brFront - brRake * f, sl = cls === 0 ? lean : (wingW * 0.05) / hb;
    const half = (cls === 0 ? whAt(yw) - cor * 0.5 : wingW - wingW * 0.05 * f) - 0.25, tilt = Math.atan2(brRake, hb);
    const m = mesh(new THREE.PlaneGeometry(half * 2, bandH), M.win, xw + 0.03, yw, 0); m.castShadow = false;
    m.rotation.y = Math.PI / 2; m.rotateX(-tilt); ship.add(m);
    const mul = [], nM = Math.max(3, Math.round((half * 2) / 1.15));
    for (let i = 1; i < nM; i++) mul.push(new THREE.BoxGeometry(0.06, bandH, 0.09).rotateZ(tilt).translate(xw + 0.06, yw, -half + (2 * half * i) / nM));
    const sideL = cls === 0 ? Math.min(dhLen * 0.35, 4) : wingL - 0.5;
    for (const s of [1, -1]) {
      const hs = cls === 0 ? whAt(yw) : wingW - wingW * 0.05 * f, xs = xw - brRake * 0.2 - sideL / 2 - 0.2;
      const sw = mesh(new THREE.PlaneGeometry(sideL, bandH), M.win, xs, yw, s * (hs + 0.03)); sw.castShadow = false;
      sw.rotation.y = s > 0 ? 0 : Math.PI; sw.rotateX(-Math.atan(sl)); ship.add(sw);
      for (let i = 1; i < Math.max(2, Math.round(sideL / 1.15)); i++) mul.push(new THREE.BoxGeometry(0.09, bandH, 0.06).translate(xs - sideL / 2 + (sideL * i) / Math.max(2, Math.round(sideL / 1.15)), yw, s * (hs + 0.05)));
    }
    ship.add(mesh(mergeGeometries(mul), M.sup));
  }
  // watertight doors on the block sides
  if (cls > 0) {
    const dg = [];
    for (const k of [0.22, 0.55]) for (let t = 0; t < Math.min(levels, 2); t++) {
      const x = xa + dhLen * k + t * 2.2, y = zBase + t * lvlH + 0.95;
      for (const s of [1, -1]) { const p = new THREE.PlaneGeometry(0.75, 1.75); p.rotateX(-s * Math.atan(lean)); if (s < 0) p.rotateY(Math.PI); p.translate(x, y, s * (whAt(y) + 0.02)); dg.push(p); }
    }
    const m = mesh(mergeGeometries(dg), M.door); m.castShadow = false; ship.add(m);
  }
  // mast: one of three generic families, sized to the ship. Big masts stand on the block roof right behind the bridge.
  const mItem = d.eq.M || 'navrad';
  let mastTop = brTop, mastX = cls === 0 ? xb - dhLen * 0.45 : brX0 + brL * 0.35, mastAft = brX0, mastHz = 0;
  if (mItem === 'aesa' && cls > 0) {
    const hl = THREE.MathUtils.clamp(dhLen * 0.17, 2, cls >= 4 ? 5.8 : 5), hz = Math.min(roofW * 0.86, cls >= 4 ? 6 : 5.2);
    const mh = THREE.MathUtils.clamp(L * (cls >= 4 ? 0.1 : 0.09), small ? 4.5 : 6, 17) + brH;
    mastX = brX0 + 0.4 - hl; mastAft = mastX - hl; mastHz = hz;
    const m = integratedMast(M, anim, { x0: mastX - hl, x1: mastX + hl, hz, mh, L }); m.position.y = roof - 0.05; ship.add(m);
    mastTop = roof + m.userData.top;
  } else if (mItem === 'spy' && cls > 0) {
    // Aegis-style: four octagonal radar faces on the deckhouse corners (two looking forward, two aft), a raked tripod mast
    const yf = zBase + h1 * 0.55, t = (yf - zFoot) / (roof - zFoot), c = cor * (1 - 0.1 * t), hz = whAt(yf), rf = Math.min(c * 0.6, 2.1);
    const xF = xb - rake * t, xA = xa + 0.3 * t, n = new THREE.Vector3();
    // Burke-like: the after faces sit one deck higher, on a raised block at the back of the deckhouse
    const up = LK.aftUp ? lvlH : 0;
    if (up) { const x0 = xa + 0.3, x1 = xa + Math.min(dhLen * 0.32, 9); ship.add(mesh(tower([{ y: roof - 0.1, x0, x1, hz: roofW * 0.98, c: cor * 0.85 }, { y: roof + up, x0: x0 + 0.3, x1, hz: roofW * 0.94, c: cor * 0.8 }]), M.sup)); }
    for (const [xc, ax] of [[xF - c / 2, 1], [xA + c / 2, -1]]) for (const s of [1, -1]) {
      const p = new THREE.Vector3(xc, yf + (ax < 0 ? up : 0), s * (hz - c / 2 - (ax < 0 && up ? lean * up : 0)));
      n.set(ax, ax > 0 ? (rake / (roof - zFoot)) * 0.7 + 0.05 : 0.05, s).normalize();
      const f = mesh((() => { const g = cyl(rf, rf, 0.3, 8); g.rotateY(Math.PI / 8); g.rotateX(Math.PI / 2); return g; })(), M.panel);
      f.position.copy(p).addScaledVector(n, 0.12); f.lookAt(p.clone().addScaledVector(n, 10)); ship.add(f);
      const rim = mesh((() => { const g = cyl(rf * 1.08, rf * 1.08, 0.18, 8); g.rotateY(Math.PI / 8); g.rotateX(Math.PI / 2); return g; })(), M.sup);
      rim.position.copy(p).addScaledVector(n, 0.02); rim.lookAt(p.clone().addScaledVector(n, 10)); ship.add(rim);
    }
    const mh = THREE.MathUtils.clamp(L * 0.105, 10, 18), mx = brX0 - 0.5, top = new THREE.Vector3(mx - mh * 0.22, roof + mh, 0);
    const leg = (a, b, r) => { const v = b.clone().sub(a), m = mesh(cyl(r * 0.7, r, v.length(), 8), M.sup); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); ship.add(m); };
    leg(new THREE.Vector3(mx + 1.2, roof, 0), top, 0.45);
    for (const s of [1, -1]) leg(new THREE.Vector3(mx - 3.4, roof, s * Math.min(roofW * 0.6, 2.6)), top, 0.4);
    for (const k of [0.55, 0.82]) { const x = mx + 1.2 - (mx + 1.2 - top.x) * k; ship.add(mesh(new THREE.BoxGeometry(0.3, 0.25, k > 0.6 ? 6 : 8), M.sup, x, roof + mh * k, 0)); ship.add(whip(M, 3.5, x, roof + mh * k, k > 0.6 ? 2.8 : 3.8), whip(M, 3.5, x, roof + mh * k, k > 0.6 ? -2.8 : -3.8)); }
    const nr = searchRadar(M, anim, 1.8); nr.position.set(mx + 1.2 - (mx + 1.2 - top.x) * 0.55 + 1, roof + mh * 0.55 + 0.15, 0); ship.add(nr);
    ship.add(mesh(cyl(0.14, 0.2, 4.5, 6), M.sup, top.x, top.y + 2.2, 0));
    const dm = dome(M, 0.55); dm.position.set(top.x, top.y + 0.1, 0); ship.add(dm);
    mastX = mx; mastAft = mx - 3.6; mastHz = 0; mastTop = top.y + 4.5;
  } else if (mItem === 'radar2d' && !small) {
    const hl = Math.min(dhLen * 0.12, 3.2), hz = Math.min(roofW * 0.55, 3), mh = THREE.MathUtils.clamp(L * 0.075, 4, 10) + brH;
    mastX = brX0 + 0.4 - hl; mastAft = mastX - hl; mastHz = hz;
    const m = towerMast(M, anim, { x0: mastX - hl, x1: mastX + hl, hz, mh, L }); m.position.y = roof - 0.05; ship.add(m);
    mastTop = roof + m.userData.top;
  } else {
    const radar = mItem === 'radar2d', mh = radar ? THREE.MathUtils.clamp(L * 0.085, 2.2, 5) : THREE.MathUtils.clamp(L * 0.07, 1.4, 6);
    const m = poleMast(M, anim, { x: mastX, mh, L, radar }); m.position.y = brTop - 0.05; ship.add(m);
    mastTop = brTop + m.userData.top;
  }
  // satcom domes and whips beside the mast, or on the bridge roof
  if (!small) {
    const rd = THREE.MathUtils.clamp(L * 0.006, 0.4, 0.8), byMast = mastHz > 0 && roofW - mastHz > rd * 2.2;
    for (const s of [1, -1]) {
      const dm = dome(M, rd); dm.position.set(byMast ? mastX : brX0 + 0.9, byMast ? roof : brTop, s * (byMast ? (mastHz + roofW) / 2 : roofW * 0.5)); ship.add(dm);
      ship.add(whip(M, THREE.MathUtils.clamp(L * 0.05, 3, 7), brX0 + 0.4, brTop, s * roofW * 0.55));
    }
  }
  // hangar: sloped sides and chamfered corners, roller door with panel lines, raised platform for the roof weapon
  let hangTop = 0;
  if (hangLen > 0 && LK.split) {
    // two hangars outboard with the aft launcher between them (Arleigh Burke Flight IIA layout)
    const zh = deckZ(fdEnd), hh = 6, wa = wAt(fdEnd) * 0.94, hw = wa * 0.3;
    for (const s of [1, -1]) {
      const zc = s * (wa - hw);
      const g = tower([{ y: zh - 0.25, x0: fdEnd, x1: hangEnd + 0.5, hz: hw, c: 0.4 }, { y: zh + hh, x0: fdEnd + 0.25, x1: hangEnd + 0.2, hz: hw * 0.9, c: 0.35 }]); g.translate(0, 0, zc); ship.add(mesh(g, M.sup));
      const door = mesh(new THREE.PlaneGeometry(hw * 1.5, hh * 0.8), M.door, fdEnd + 0.06, zh + hh * 0.4 - 0.05, zc); door.rotation.y = -Math.PI / 2; door.castShadow = false; ship.add(door);
    }
    hangTop = zh + hh;
    if (d.eq.M2 && d.eq.M2 !== 'none') { const xv = fdEnd + hangLen * 0.5, o = equip(d.eq.M2, M, anim, wa - 2 * hw); if (o) { o.position.set(xv, zh, 0); ship.add(o); } }
    if (d.eq.H && d.eq.H !== 'none') { const o = equip(d.eq.H, M, anim, 3); if (o) { o.position.set(fdEnd + hangLen * 0.6, hangTop, (wa - hw)); ship.add(o); } }
  } else if (hangLen > 0) {
    const heliH = af === 'heli', zh = deckZ(fdEnd), hh = heliH ? 6 : 3.8;
    const hw = Math.min(wAt(fdEnd) * (mono ? 0.94 : 0.62), heliH ? 7.4 : 4.6), hc = Math.min(hw * 0.14, 1.1);
    ship.add(mesh(tower([{ y: zh - 0.25, x0: fdEnd, x1: hangEnd + 0.5, hz: hw, c: hc }, { y: zh + hh, x0: fdEnd + 0.25, x1: hangEnd + 0.2, hz: hw * 0.9, c: hc * 0.8 }]), M.sup));
    const dw = hw * 1.45, dh = hh * 0.8;
    const door = mesh(new THREE.PlaneGeometry(dw, dh), M.door, fdEnd + 0.06, zh + dh / 2 - 0.05, 0); door.rotation.y = -Math.PI / 2; door.rotateX(-0.04); door.castShadow = false; ship.add(door);
    const ln = []; for (let i = 1; i < 7; i++) ln.push(new THREE.BoxGeometry(0.04, 0.05, dw * 0.98).translate(fdEnd + 0.03, zh + (dh * i) / 7 - 0.05, 0));
    ln.push(new THREE.BoxGeometry(0.12, 0.25, dw + 0.4).translate(fdEnd + 0.02, zh + dh + 0.08, 0));
    ship.add(mesh(mergeGeometries(ln), M.sup));
    hangTop = zh + hh;
    if (d.eq.H && d.eq.H !== 'none') {
      const xh = fdEnd + hangLen * 0.55, o = equip(d.eq.H, M, anim, wAt(hangEnd));
      ship.add(mesh(tower([{ y: hangTop - 0.05, x0: xh - 2.2, x1: xh + 2.2, hz: 2.1, c: 0.6 }, { y: hangTop + 0.55, x0: xh - 2, x1: xh + 2, hz: 1.9, c: 0.5 }]), M.sup));
      if (o) { o.position.set(xh, hangTop + 0.55, 0); ship.add(o); }
    }
  }
  // midships deckhouse joining the hangar to the forward superstructure (one deck high); midship weapons sit on its roof
  const bayMid = ['M1', 'M2'].some((k) => d.eq[k] === 'bay');
  const midHouse = hangLen > 0 && !bayMid && xa - hangEnd > 3;
  const midTop = midHouse ? Math.max(deckZ(hangEnd), deckZ(xa)) + lvlH * (LK.house ? 2 : 1) : 0, wMid = midHouse ? Math.min(wh, wAt(hangEnd) * (mono ? 0.94 : 0.62)) : 0;
  if (midHouse) {
    const yb = Math.min(deckZ(hangEnd), deckZ(xa)) - 0.3, lm = (wMid * 0.1) / (h1 + 0.3);
    ship.add(mesh(tower([{ y: yb, x0: hangEnd + 0.3, x1: xa + 0.3, hz: wMid, c: 0.3 }, { y: midTop, x0: hangEnd + 0.3, x1: xa + 0.3, hz: wMid - lm * (midTop - yb), c: 0.3 }]), M.sup));
    ship.add(mesh(new THREE.BoxGeometry(xa - hangEnd, 0.04, (wMid - lm * (midTop - yb)) * 1.9).translate((xa + hangEnd) / 2 + 0.3, midTop + 0.01, 0), M.deckDark));
  }
  const midDz = (x) => (midHouse && x > hangEnd - 1 && x < xa + 1 ? midTop - deckZ(x) : 0);
  // funnel(s) behind the mast: one large gas-turbine casing, two on destroyers (side by side, or spaced apart with the
  // after one on the midships house when the class look says so)
  if (!small) {
    const fx1 = mastAft - 0.8, n = cls >= 4 ? 2 : 1, fw = roofW * (cls >= 4 ? 0.4 : 0.46), fh = THREE.MathUtils.clamp(L * 0.04, 2.5, 7);
    let fl = THREE.MathUtils.clamp(dhLen * (n === 2 ? 0.16 : 0.24), 3, 10);
    const gap = LK.funnelGap ? LK.funnelGap * L : 1.2;
    const room = fx1 - (xa + 1);
    if (!LK.funnelGap && n * fl + (n - 1) * 1.2 > room) fl = Math.max(2.4, (room - (n - 1) * 1.2) / n);
    if (LK.funnelGap) fl = Math.min(fl, 7);
    for (let i = 0; i < n; i++) {
      const fc = fx1 - fl / 2 - i * (fl + gap), onHouse = fc - fl / 2 > xa - 0.5, y0 = onHouse ? roof - 0.05 : midHouse && fc > hangEnd ? midTop - 0.05 : deckZ(fc);
      const f = funnel(M, fl, onHouse ? fw : Math.min(fw, wMid * 0.75 || fw), fh * (i ? 0.92 : 1) + (onHouse ? 0 : roof - y0) * 0.55); f.position.set(fc, y0, 0); ship.add(f);
    }
  }

  // flight deck / aft deck item
  if (af === 'heli' || af === 'helideck' || af === 'uav') {
    const fw = wAt(x0 + aftLen / 2) * 2 * 0.98;
    const m = mesh(new THREE.PlaneGeometry(aftLen, fw), new THREE.MeshStandardMaterial({ map: flightDeckTex(aftLen, fw), roughness: 0.85, metalness: 0.05 }));
    m.rotation.x = -Math.PI / 2; m.position.set(x0 + aftLen / 2, deckZ(x0 + aftLen / 2) + 0.04, 0); m.castShadow = false; ship.add(m);
    if (af !== 'uav') at(helicopter(M), x0 + aftLen * 0.5);
    else at(drone(M), x0 + aftLen * 0.5);
  } else if (af !== 'none') {
    const xs = x0 + aftLen * 0.55, x = xs + (off.AF || 0), o = equip(af, M, anim, wAt(x), true); if (o) { at(o, x); reg('AF', [o], xs); }
  }
  // fore deck items
  const xA = xb + (L - xb) * (small ? 0.42 : 0.4), xB = xb + Math.max(2.5, (L - xb) * 0.11);
  if (d.eq.A && d.eq.A !== 'none') { const x = xA + (off.A || 0), o = equip(d.eq.A, M, anim, wAt(x)); if (o) { at(o, x); reg('A', [o], xA); } }
  if (d.eq.B && d.eq.B !== 'none') {
    const x = xB + (off.B || 0), o = equip(d.eq.B, M, anim, wAt(x)); const it = ITEMS[d.eq.B];
    if (o) {
      if (it.kind !== 'vls') { const pl = Math.max(2.5, it.len * 0.7), plin = mesh(prism({ x0: x - pl / 2, x1: x + pl / 2, yb: Math.min(wAt(x), 2.6), z0: deckZ(x) - 0.2, z1: deckZ(x) + 1.6, fx: 0.5 }), M.sup); ship.add(plin); at(o, x, 0, 1.6); reg('B', [o, plin], xB); }
      else { at(o, x + it.len * 0.25); reg('B', [o], xB); }
    }
  }
  // breakwater ahead of the fore gun on larger ships: a low V pointing forward
  if (!small && L >= 60 && d.eq.A && d.eq.A !== 'none' && ITEMS[d.eq.A].kind !== 'vls') {
    const it = ITEMS[d.eq.A], xw = xA + (off.A || 0) + Math.max(it.len * 0.45, 2.5) + 1.2;
    if (xw < L * 0.9) {
      const ang = 1.0, hw = Math.min(deckW(xw) * 0.85, 6), len = hw / Math.sin(ang), bh = THREE.MathUtils.clamp(L * 0.008, 0.7, 1.3), yw = deckZ(xw) + bh / 2 - 0.05;
      for (const s of [1, -1]) { const w = mesh(new THREE.BoxGeometry(len, bh, 0.14).translate(-len / 2, 0, 0), M.sup, xw, yw, 0); w.rotation.y = s * ang; ship.add(w); }
    }
  }
  if (d.eq.BR && d.eq.BR !== 'none') { const o = equip(d.eq.BR, M, anim, wh); if (o) { o.position.set(brFront - (cls === 0 ? 1.2 : 1.9), brTop, 0); ship.add(o); } }
  // midships
  let mx = xa - 1;
  midKeys.forEach((k) => {
    const id = d.eq[k]; if (!id || id === 'none') return;
    const it = ITEMS[id], len = Math.max(it.len, 3);
    const xs = mx - len / 2, xc = xs + (off[k] || 0); mx -= len + 1.5;
    if (id === 'bay') { const a = at(container(M), xc, -1.4), b = at(container(M), xc, 1.4); reg(k, [a, b], xs); return; }
    const o = equip(id, M, anim, wAt(xc)); if (o) { at(o, xc, 0, midDz(xc)); reg(k, [o], xs); }
  });
  // ship sides
  const sd = Array.isArray(d.eq.SD) ? d.eq.SD : [];
  if (sd.includes('rhib')) {
    // boats sit half inside a dark boat bay in the deckhouse side, under a pair of davit arms
    const Lb = small ? THREE.MathUtils.clamp(L * 0.12, 3.8, 5.5) : THREE.MathUtils.clamp(L * 0.055, 6, 9.5), bb = Lb * 0.18;
    const xr = xa + dhLen * (small ? 0.3 : 0.35), yb = zBase + (small ? 0.35 : lvlH * 0.5);
    const z0d = zBase - 0.3, z1d = zBase + h1, lean = (wh - wh * 0.9) / (z1d - z0d), wallAt = (y) => wh - (wh - wh * 0.9) * (y - z0d) / (z1d - z0d);
    const oh = Math.min(h1 - (yb - zBase) - 0.25, Lb * 0.22 + 0.9);
    for (const s of [-1, 1]) {
      const wz = wallAt(yb + oh / 2);
      const b = rhib(M, Lb); b.position.set(xr, yb + Lb * 0.12, s * (wz + bb * 0.45)); ship.add(b);
      b.userData.fx = { kind: 'boat', side: s, len: Lb, out: bb * 2.4 };
      const op = mesh(new THREE.PlaneGeometry(Lb * 1.18, oh), M.door, xr, yb + oh / 2 - 0.2, s * (wz + 0.03)); op.castShadow = false;
      op.rotation.y = s > 0 ? 0 : Math.PI; op.rotateX(-Math.atan(lean)); ship.add(op);
      const ya = yb + oh - 0.1;
      for (const k of [-0.3, 0.3]) {
        ship.add(mesh(new THREE.BoxGeometry(0.22, 0.22, bb * 2.1), M.sup, xr + k * Lb, ya, s * (wallAt(ya) + bb * 0.9)));
        ship.add(mesh(cyl(0.025, 0.025, ya - yb - Lb * 0.15, 4), M.metal, xr + k * Lb, (ya + yb + Lb * 0.15) / 2, s * (wz + bb * 0.45)));
      }
      if (small) break;
    }
  }
  if (sd.includes('tt3')) for (const s of [-1, 1]) { const t = tubes(M), xt = xa - 2.2; t.position.set(xt, deckZ(xt) + midDz(xt), s * ((midHouse ? wMid * 0.9 : wAt(xa)) - 1.2)); t.rotation.y = s * 0.5; ship.add(t); }
  if (sd.includes('decoy')) for (const s of [-1, 1]) { const t = decoy(M); t.position.set(cls === 0 ? xa + 0.8 : brX0 - 0.9, zBase + h1, s * (whAt(zBase + h1) - 0.7)); ship.add(t); }
  // sonar
  const sn = d.eq.SN || 'none';
  if (sn === 'sonarH' || sn === 'sonarHT') { const s = mesh(new THREE.SphereGeometry(1, 20, 12), M.hull, L * 0.83, -0.35, 0); s.scale.set(Math.min(6, L * 0.05), Math.min(1.6, L * 0.011), Math.min(1.6, L * 0.011)); ship.add(s); }
  if (sn === 'sonarT' || sn === 'sonarHT') { const reel = mesh(prism({ x0: 0.4, x1: 4.6, yb: 1.2, yt: 1.0, z0: deckZ(2.5) - 0.1, z1: deckZ(2.5) + 1.6, fx: 0.4 }), M.sup); if (af === 'none' || af === 'bay') ship.add(reel); }
  // markings: hull number on both bows, name on the transom
  if (d.num) {
    const tex = hullNumberTex(String(d.num).slice(0, 4)), xn = L * (small ? 0.78 : 0.82);
    const zTop = deckZ(xn), fb = zTop - T, nh = Math.max(0.5, Math.min(fb * 0.62, small ? 1.2 : 4.5)), zc = T + fb * 0.55;
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const wet = d.hull === 'cat' ? D * 0.62 : D * 0.66;
    // conformal decal: every vertex of the label grid is projected onto the hull side
    for (const s of [1, -1]) {
      const pt = d.hull === 'cat' ? parts.reduce((m, q) => (s * q.y0 > s * m.y0 ? q : m)) : main;
      const sideY = (x, z) => {
        let y = pt.y0 * s + pt.hb(x - pt.x0, z - pt.z0);
        if (!mono && z > wet && x < L * (d.hull === 'cat' ? 0.97 : 0.86)) y = Math.max(y, crossW(x));
        return y;
      };
      if (sideY(xn, zc) <= 0.1) continue;
      const g = new THREE.PlaneGeometry(nh * 2, nh, 16, 6), pa = g.attributes.position;
      for (let i = 0; i < pa.count; i++) {
        const u = pa.getX(i), v = pa.getY(i), x = xn + u * s, z = zc + v;
        pa.setXYZ(i, x, z, s * (sideY(x, z) + 0.06));
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.renderOrder = 2; ship.add(m);
    }
  }
  if (d.name && mono) {
    const tex = nameTex(d.name.slice(0, 24)), w = Math.min(main.hb(0.05, D * 0.95) * 1.6, 14), hgt = w / 8;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    p.position.set(-0.03, Math.min(D * 0.86, T + (D - T) * 0.6), 0); p.rotation.y = -Math.PI / 2; ship.add(p);
  }
  // layout check: deck items must not overlap each other, the deckhouse, the hangar or the flight deck, or hang off the bow
  const zones = [{ id: 'house', a: xa, b: xb }];
  if (hangLen > 0) zones.push({ id: 'hangar', a: fdEnd, b: hangEnd });
  if (af === 'heli' || af === 'helideck' || af === 'uav') zones.push({ id: 'flight', a: x0, b: fdEnd });
  const box = new THREE.Box3(), items = placed.map((q) => {
    box.makeEmpty(); q.objs.forEach((o) => box.expandByObject(o));
    return { slot: q.slot, base: q.base, a: box.min.x, b: box.max.x, z: box.min.y, w: Math.max(Math.abs(box.min.z), Math.abs(box.max.z)), objs: q.objs, bad: [] };
  });
  items.forEach((it, i) => {
    zones.forEach((z) => { if (!(it.slot === 'AF' && z.id === 'flight') && it.a < z.b - 0.3 && it.b > z.a + 0.3) it.bad.push(z.id); });
    items.forEach((o, j) => { if (j !== i && it.a < o.b - 0.2 && it.b > o.a + 0.2) it.bad.push('item:' + o.slot); });
    const xm = (it.a + it.b) / 2;
    if (it.b > main.stemX(deckZ(Math.min(L, it.b))) - 0.3 || it.w > deckW(Math.min(L * 0.999, it.b)) + 0.4 || it.a < 0.2) it.bad.push('edge');
    void xm;
  });
  const conflicts = items.filter((it) => it.bad.length);
  conflicts.forEach((it) => {
    const g = new THREE.Box3(); it.objs.forEach((o) => g.expandByObject(o));
    const sz = g.getSize(new THREE.Vector3()), c = g.getCenter(new THREE.Vector3());
    const m = new THREE.Mesh(new THREE.BoxGeometry(sz.x + 0.4, sz.y + 0.4, sz.z + 0.4), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.32, depthWrite: false }));
    m.position.copy(c); m.userData.slot = it.slot; m.userData.warn = true; ship.add(m);
  });
  // things the viewer can animate: helicopter or drone, guns, launchers, boats
  const fx = [];
  ship.traverse((o) => { if (o.userData && o.userData.fx) fx.push(Object.assign({ o, home: o.position.clone(), rot: o.rotation.y }, o.userData.fx)); });
  ship.userData = { fx, anim, mastTop, xa, xb, length: L, items: items.map(({ objs, ...rest }) => rest), conflicts: conflicts.map((it) => ({ slot: it.slot, bad: it.bad })), deckZ };
  return ship;
}

function equip(id, M, anim, w, aft) {
  const it = ITEMS[id]; if (!it) return null;
  switch (it.kind) {
    case 'gun': return gun(M, it.cal, aft);
    case 'rws': return rws(M, !it.small, aft);
    case 'ciws': return ciws(M);
    case 'sam': return sam(M);
    case 'vls': return vls(M, it.cells, w * 1.4);
    case 'ssm': return ssm(M, it.n);
    case 'eoir': return eoir(M);
    case 'radar': return searchRadar(M, anim, 2.4);
    case 'bay': { const g = new THREE.Group(); const a = container(M); a.position.z = -1.4; const b = container(M); b.position.z = 1.4; g.add(a, b); return g; }
    default: return null;
  }
}

export function makeMaterials(paintKey, PAINTS, envMap) {
  const paint = PAINTS[paintKey] || PAINTS.haze;
  const noise = canvasTex(256, 256, (c, w, h) => {
    const img = c.createImageData(w, h);
    for (let i = 0; i < img.data.length; i += 4) { const v = 200 + Math.random() * 55; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    c.putImageData(img, 0, 0);
  });
  noise.colorSpace = THREE.NoColorSpace; noise.wrapS = noise.wrapT = THREE.RepeatWrapping; noise.repeat.set(6, 6);
  const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.62, metalness: 0.18, roughnessMap: noise, envMapIntensity: 0.7 }, o));
  const cells = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#4b5258'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b1e21'; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(30 + j * 49, 40 + i * 58, 18, 0, 7); c.fill(); } });
  return {
    paint,
    hull: std({ vertexColors: true, color: '#ffffff' }),
    deck: std({ color: new THREE.Color(paint.deck).multiplyScalar(0.78), roughness: 0.9, metalness: 0.02, side: THREE.DoubleSide }),
    deckDark: std({ color: '#3a3f44', roughness: 0.8 }),
    hatch: std({ color: '#5d656c', roughness: 0.7 }),
    sup: std({ color: new THREE.Color(paint.hull).offsetHSL(0, -0.02, 0.03) }),
    metal: std({ color: '#3f454a', roughness: 0.45, metalness: 0.6 }),
    dark: std({ color: '#121417', roughness: 0.3, metalness: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: '#0b1219', roughness: 0.08, metalness: 0.9, envMapIntensity: 1.2 }),
    win: new THREE.MeshStandardMaterial({ color: '#22313f', roughness: 0.12, metalness: 0.55, envMapIntensity: 1.5 }),
    panel: std({ color: '#2b3036', roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide }),
    white: std({ color: '#e9ebe8', roughness: 0.5, metalness: 0.05 }),
    rail: new THREE.LineBasicMaterial({ color: '#c3c9ce', transparent: true, opacity: 0.85 }),
    black: std({ color: '#1a1c1e', roughness: 0.7, metalness: 0.1 }),
    door: std({ color: '#4c5359', roughness: 0.7 }),
    canister: std({ color: '#7b8389', roughness: 0.55 }),
    container: std({ color: '#6b7768', roughness: 0.7 }),
    containerDark: std({ color: '#566152', roughness: 0.75 }),
    boat: std({ color: '#7d858b', roughness: 0.6 }),
    heli: std({ color: '#6f777e', roughness: 0.55 }),
    cells: new THREE.MeshStandardMaterial({ map: cells, roughness: 0.7 }),
    // large and special types
    jet: std({ color: '#8b939a', roughness: 0.5 }),
    teak: std({ color: '#6e6149', roughness: 0.88, metalness: 0.0, side: THREE.DoubleSide }),
    subBody: std({ vertexColors: true, color: '#ffffff', roughness: 0.75, metalness: 0.05 }),
    subHull: std({ color: '#1c1f22', roughness: 0.75, metalness: 0.05 }),
    subFin: std({ color: '#1c1f22', roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide }),
    bronze: std({ color: '#9c7a45', roughness: 0.35, metalness: 0.8 })
  };
}
