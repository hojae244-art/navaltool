// Ship assembly: superstructure, equipment models, markings. Everything is built from simple geometry.
// Three.js axes: X = forward, Y = up, Z = starboard.
import * as THREE from 'three';
import { ITEMS } from './data.js';
import { hullMesh } from './hull.js';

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
const cyl = (r1, r2, h, n = 16) => new THREE.CylinderGeometry(r1, r2, h, n);
function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- equipment ----------
function gun(M, cal, aft) {
  const g = new THREE.Group(), s = cal / 127;
  const l = 3.2 + 3.6 * s, w = 2 + 1.9 * s, h = 1.3 + 1.3 * s;
  g.add(mesh(cyl(w * 0.42, w * 0.48, 0.5, 20), M.sup, 0, 0.25, 0));
  g.add(mesh(prism({ x0: -l / 2, x1: l / 2, yb: w / 2, yt: w * 0.34, z0: 0.45, z1: 0.45 + h, fx: l * 0.38, ax: l * 0.08 }), M.sup));
  const bl = cal * 0.062 * (cal < 100 ? 0.95 : 1), br = Math.max(0.06, cal / 1000 * 0.9);
  const barrel = mesh(cyl(br, br * 1.25, bl, 12), M.metal);
  barrel.rotation.z = -Math.PI / 2; barrel.position.set(l * 0.15 + bl / 2, 0.45 + h * 0.42, 0);
  const pivot = new THREE.Group(); pivot.add(barrel); pivot.rotation.z = 0.12; pivot.position.set(0, 0, 0); g.add(pivot);
  if (aft) g.rotation.y = Math.PI;
  return g;
}
function rws(M, big, aft) {
  const g = new THREE.Group(), k = big ? 1 : 0.6;
  g.add(mesh(cyl(0.35 * k, 0.45 * k, 0.4 * k), M.sup, 0, 0.2 * k, 0));
  g.add(mesh(prism({ x0: -0.6 * k, x1: 0.6 * k, yb: 0.45 * k, yt: 0.35 * k, z0: 0.4 * k, z1: 1 * k, fx: 0.2 * k }), M.sup));
  const b = mesh(cyl(0.05 * k, 0.06 * k, 2 * k, 8), M.metal, 1.4 * k, 0.75 * k, 0); b.rotation.z = -Math.PI / 2 + 0.05; g.add(b);
  g.add(mesh(new THREE.SphereGeometry(0.16 * k, 12, 8), M.dark, 0.1 * k, 1.1 * k, 0.32 * k));
  if (aft) g.rotation.y = Math.PI;
  return g;
}
function ciws(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.9, 1.0, 1.1, 20), M.sup, 0, 0.55, 0));
  const dome = mesh(new THREE.CapsuleGeometry(0.62, 0.9, 6, 16), M.white, -0.1, 1.95, 0); g.add(dome);
  const b = mesh(cyl(0.16, 0.18, 1.8, 10), M.metal, 1.05, 1.35, 0); b.rotation.z = -Math.PI / 2 - 0.15; g.add(b);
  return g;
}
function sam(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.7, 0.85, 0.9, 16), M.sup, 0, 0.45, 0));
  const box = new THREE.Group();
  box.add(mesh(new THREE.BoxGeometry(1.9, 1.15, 1.3), M.sup));
  const face = mesh(new THREE.PlaneGeometry(1.1, 1.0), M.cells, 0.951, 0, 0); face.rotation.y = Math.PI / 2; box.add(face);
  box.position.set(0, 1.55, 0); box.rotation.z = 0.35; g.add(box);
  return g;
}
function vls(M, cells) {
  const g = new THREE.Group(), c = 0.78;
  const rows = cells <= 16 ? 4 : 8, cols = Math.ceil(cells / rows);
  const L = rows * c + 0.4, W = cols * c + 0.4;
  g.add(mesh(new THREE.BoxGeometry(L, 0.16, W), M.deckDark, 0, 0.06, 0));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const m = mesh(new THREE.BoxGeometry(c * 0.86, 0.05, c * 0.86), M.hatch, -L / 2 + 0.2 + c * (i + 0.5), 0.16, -W / 2 + 0.2 + c * (j + 0.5)); m.castShadow = false; g.add(m);
  }
  return g;
}
function ssm(M, n, w) {
  const g = new THREE.Group(), per = n / 2;
  for (const side of [-1, 1]) {
    const rack = new THREE.Group();
    rack.add(mesh(new THREE.BoxGeometry(2.4, 0.9, 0.6), M.sup, 0, 0.45, 0));
    for (let i = 0; i < per; i++) {
      const row = i % 2, lvl = Math.floor(i / 2);
      const t = mesh(cyl(0.34, 0.34, 5.2, 14), M.canister, 0, 1.2 + lvl * 0.72, (row - 0.5) * 0.74);
      t.rotation.z = -Math.PI / 2; rack.add(t);
    }
    rack.rotation.z = 0.32;
    const yaw = new THREE.Group(); yaw.add(rack); yaw.rotation.y = side * 0.7; yaw.position.set(0, 0, side * Math.min(w * 0.45, 2.2));
    g.add(yaw);
  }
  return g;
}
function radar2d(M, anim) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.22, 0.3, 0.7, 12), M.sup, 0, 0.35, 0));
  const ant = new THREE.Group();
  const a = mesh(new THREE.BoxGeometry(0.45, 1.0, 4.2), M.white); a.rotation.z = 0.25; ant.add(a);
  ant.position.y = 1.1; g.add(ant); anim.push({ o: ant, s: 1.6 });
  return g;
}
function navRadar(M, anim) {
  const g = new THREE.Group();
  const ant = mesh(new THREE.BoxGeometry(0.25, 0.25, 2.2), M.white, 0, 0.3, 0); g.add(ant);
  anim.push({ o: ant, s: 2.6 });
  return g;
}
function eoir(M) {
  const g = new THREE.Group();
  g.add(mesh(cyl(0.15, 0.2, 0.5, 10), M.sup, 0, 0.25, 0));
  g.add(mesh(new THREE.SphereGeometry(0.34, 16, 12), M.white, 0, 0.75, 0));
  g.add(mesh(new THREE.CircleGeometry(0.16, 12), M.dark, 0.345, 0.78, 0).rotateY(Math.PI / 2));
  return g;
}
function rhib(M) {
  const g = new THREE.Group();
  const tube = mesh(new THREE.CapsuleGeometry(0.32, 6, 4, 10), M.black); tube.rotation.z = Math.PI / 2;
  const t1 = tube.clone(); t1.position.z = 0.8; const t2 = tube.clone(); t2.position.z = -0.8;
  g.add(t1, t2, mesh(new THREE.BoxGeometry(6.4, 0.5, 1.5), M.sup, 0, -0.1, 0), mesh(new THREE.BoxGeometry(1.1, 0.7, 0.9), M.dark, 0.3, 0.45, 0));
  return g;
}
function tubes(M) {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) { const t = mesh(cyl(0.3, 0.3, 3.2, 12), M.canister, 0, 0.55 + (i % 2) * 0.5, (i - 1) * 0.55); t.rotation.z = Math.PI / 2; g.add(t); }
  g.add(mesh(cyl(0.3, 0.4, 0.5, 10), M.sup, 0, 0.25, 0));
  return g;
}
function decoy(M) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(0.8, 0.4, 0.8), M.sup, 0, 0.2, 0));
  for (let i = 0; i < 6; i++) { const t = mesh(cyl(0.07, 0.07, 0.9, 8), M.metal, -0.25 + (i % 3) * 0.25, 0.75, i < 3 ? -0.15 : 0.15); t.rotation.x = i < 3 ? -0.5 : 0.5; g.add(t); }
  return g;
}
function container(M) {
  return mesh(new THREE.BoxGeometry(6.06, 2.59, 2.44), M.container, 0, 1.3, 0);
}
function helicopter(M) {
  const g = new THREE.Group();
  const body = mesh(new THREE.CapsuleGeometry(1.1, 4.5, 6, 14), M.heli); body.rotation.z = Math.PI / 2; body.position.set(0.6, 1.6, 0); body.scale.set(1, 1, 0.85); g.add(body);
  const boom = mesh(cyl(0.22, 0.45, 6.5, 10), M.heli, -4.6, 2.1, 0); boom.rotation.z = Math.PI / 2 - 0.06; g.add(boom);
  g.add(mesh(new THREE.BoxGeometry(1.1, 1.6, 0.15), M.heli, -7.7, 2.8, 0));
  g.add(mesh(new THREE.BoxGeometry(1.8, 0.9, 1.5), M.dark, 2.6, 1.9, 0));
  g.add(mesh(cyl(0.18, 0.18, 0.6), M.metal, 0.6, 3.0, 0));
  for (let i = 0; i < 4; i++) { const b = mesh(new THREE.BoxGeometry(7.2, 0.06, 0.35), M.black, 0, 3.3, 0); b.rotation.y = i * Math.PI / 2 + 0.4; b.geometry.translate(3.6, 0, 0); g.add(b); }
  for (const z of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.5, 0.5, 0.25), M.black, 1.5, 0.3, z * 1.1), mesh(new THREE.BoxGeometry(0.5, 0.5, 0.25), M.black, -1.5, 0.3, z * 1.1));
  return g;
}
function drone(M) {
  const g = new THREE.Group();
  const body = mesh(new THREE.CapsuleGeometry(0.35, 1.6, 4, 10), M.heli); body.rotation.z = Math.PI / 2; body.position.y = 0.7; g.add(body);
  for (let i = 0; i < 2; i++) { const r = mesh(new THREE.BoxGeometry(3.4, 0.04, 0.16), M.black, 0, 1.25, 0); r.rotation.y = i * Math.PI / 2 + 0.3; g.add(r); }
  g.add(mesh(cyl(0.06, 0.06, 0.6), M.metal, 0, 1.0, 0));
  return g;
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
  const midItems = ['M1', 'M2'].map((k) => ITEMS[d.eq[k] || 'none']);
  let midLen = Math.max(midItems[0].len + midItems[1].len + 4, L * 0.1);
  let xa = hangEnd + midLen;
  if (xb - xa < L * 0.16) { xa = xb - L * 0.16; midLen = Math.max(2, xa - hangEnd); }
  if (small) xa = Math.min(xa, L * 0.38);
  const dhLen = xb - xa;
  const wAt = (x) => Math.max(0.6, deckW(x) - (small ? 0.35 : 0.6));
  const zA = deckZ(xa), zB = deckZ(xb);
  const levels = small ? 1 : L < 100 ? 2 : 2;
  const lvlH = small ? 2.2 : 2.7;
  const h1 = levels * lvlH;
  const wh = Math.min(wAt(xa), wAt(xb)) * (mono ? 1 : 0.55);
  // deckhouse
  const zBase = Math.min(zA, zB);
  ship.add(mesh(prism({ x0: xa, x1: xb, yb: wh, yt: wh * 0.9, z0: zBase - 0.3, z1: zBase + h1, fx: small ? 1.2 : 1.6, ax: 0.6 }), M.sup));
  // bridge level
  const brL = Math.max(small ? dhLen * 0.75 : dhLen * 0.42, 4), brX0 = xb - brL - (small ? 0.4 : 1.2);
  const brTop = zBase + h1 + (small ? 0 : lvlH * 1.05);
  if (!small) ship.add(mesh(prism({ x0: brX0, x1: xb - 1.2, yb: wh * 0.92, yt: wh * 0.8, z0: zBase + h1 - 0.05, z1: brTop, fx: 1.4, ax: 0.4 }), M.sup));
  // bridge windows: dark band on the sloped front
  {
    const zt = brTop, bx = small ? xb : xb - 1.2, slope = small ? 1.2 : 1.4, wwin = (small ? wh * 0.9 : wh * 0.8) * 0.98;
    const g = new THREE.PlaneGeometry(wwin * 2, (small ? 0.75 : 0.9));
    const m = mesh(g, M.glass); m.castShadow = false;
    m.position.set(bx - slope * 0.42 + 0.03, zt - (small ? 0.62 : 0.72), 0);
    m.rotation.y = Math.PI / 2; m.rotateX(-Math.atan2(slope, small ? h1 : lvlH * 1.05));
    ship.add(m);
  }
  // mast
  const mItem = d.eq.M || 'navrad';
  const mastX = small ? xb - dhLen * 0.45 : brX0 + brL * 0.35;
  const mastBase = brTop;
  let mastTop = mastBase;
  if (mItem === 'aesa') {
    const mh = Math.min(16, Math.max(7, L * 0.085)), mw = Math.min(wh * 0.85, 4.5), ml = Math.min(brL * 0.9, 9);
    ship.add(mesh(prism({ x0: mastX - ml / 2, x1: mastX + ml / 2, yb: mw, yt: mw * 0.45, z0: mastBase - 0.1, z1: mastBase + mh, fx: ml * 0.28, ax: ml * 0.28 }), M.sup));
    // four panels
    const pz = mastBase + mh * 0.55, ph = mh * 0.32, pw = mw * 0.95;
    const pf = mesh(new THREE.PlaneGeometry(pw * 1.2, ph), M.panel); pf.position.set(mastX + ml / 2 - ml * 0.28 * 0.55 + 0.02, pz, 0); pf.rotation.y = Math.PI / 2; pf.rotateX(-0.27); ship.add(pf);
    const pa = pf.clone(); pa.position.x = mastX - ml / 2 + ml * 0.28 * 0.55 - 0.02; pa.rotation.set(0, -Math.PI / 2, 0); pa.rotateX(-0.27); ship.add(pa);
    for (const s of [1, -1]) { const ps = mesh(new THREE.PlaneGeometry(ml * 0.55, ph), M.panel); ps.position.set(mastX, pz, s * (mw * 0.72 + 0.03)); ps.rotation.y = s > 0 ? 0 : Math.PI; ps.rotateX(-0.32); ship.add(ps); }
    mastTop = mastBase + mh;
    const top = mesh(cyl(0.25, 0.4, 3.5, 10), M.sup, mastX, mastTop + 1.75, 0); ship.add(top);
    const nr = navRadar(M, anim); nr.position.set(mastX, mastTop + 1.2, 0); ship.add(nr);
    mastTop += 3.5;
  } else if (mItem === 'radar2d') {
    const mh = Math.min(10, Math.max(3, L * 0.06)), mw = Math.min(wh * 0.5, 2.2);
    ship.add(mesh(prism({ x0: mastX - mw, x1: mastX + mw, yb: mw, yt: mw * 0.35, z0: mastBase - 0.1, z1: mastBase + mh, fx: mw * 0.6, ax: mw * 0.6 }), M.sup));
    const rd = radar2d(M, anim); rd.position.set(mastX, mastBase + mh, 0); ship.add(rd);
    const nr = navRadar(M, anim); nr.position.set(mastX + mw * 0.9, mastBase + mh * 0.62, 0); ship.add(nr);
    mastTop = mastBase + mh + 1.5;
  } else {
    const mh = Math.max(1.6, Math.min(6, L * 0.05));
    ship.add(mesh(cyl(0.08 + L * 0.002, 0.14 + L * 0.003, mh, 8), M.sup, mastX, mastBase + mh / 2, 0));
    const nr = navRadar(M, anim); nr.position.set(mastX, mastBase + mh, 0); ship.add(nr);
    mastTop = mastBase + mh;
  }
  // funnel (not on small craft)
  if (!small) {
    const fl = Math.min(dhLen * 0.22, 9), fw = wh * 0.45, fh = Math.min(5, 1.5 + L * 0.025), fx0 = xa + dhLen * 0.12;
    ship.add(mesh(prism({ x0: fx0, x1: fx0 + fl, yb: fw, yt: fw * 0.75, z0: zBase + h1 - 0.1, z1: zBase + h1 + fh, fx: fl * 0.25, ax: fl * 0.1 }), M.sup));
    ship.add(mesh(new THREE.BoxGeometry(fl * 0.55, 0.12, fw * 1.2), M.black, fx0 + fl * 0.42, zBase + h1 + fh + 0.02, 0));
  }
  // hangar
  if (hangLen > 0) {
    const hw = Math.min(wAt(fdEnd) * 0.85, af === 'heli' ? 7 : 4.5), hh = af === 'heli' ? 6 : 3.8, zh = deckZ(fdEnd);
    ship.add(mesh(prism({ x0: fdEnd, x1: hangEnd + 0.5, yb: hw, yt: hw * 0.88, z0: zh - 0.2, z1: zh + hh, ax: 0.3 }), M.sup));
    const door = mesh(new THREE.PlaneGeometry(hw * 1.3, hh * 0.82), M.door, fdEnd - 0.01, zh + hh * 0.41, 0); door.rotation.y = -Math.PI / 2; door.castShadow = false; ship.add(door);
    const it = ITEMS[d.eq.H || 'none'];
    if (d.eq.H && d.eq.H !== 'none') { const o = equip(d.eq.H, M, anim, wAt(hangEnd)); if (o) { o.position.set(fdEnd + hangLen * 0.55, zh + hh, 0); ship.add(o); } }
    void it;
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
  if (d.eq.BR && d.eq.BR !== 'none') { const o = equip(d.eq.BR, M, anim, wh); if (o) { o.position.set(small ? xb - 1.2 : xb - 2.6, brTop, 0); ship.add(o); } }
  // midships
  let mx = xa - 1;
  ['M1', 'M2'].forEach((k) => {
    const id = d.eq[k]; if (!id || id === 'none') return;
    const it = ITEMS[id], len = Math.max(it.len, 3);
    const xs = mx - len / 2, xc = xs + (off[k] || 0); mx -= len + 1.5;
    if (id === 'bay') { const a = at(container(M), xc, -1.4), b = at(container(M), xc, 1.4); reg(k, [a, b], xs); return; }
    const o = equip(id, M, anim, wAt(xc)); if (o) { at(o, xc); reg(k, [o], xs); }
  });
  // ship sides
  const sd = Array.isArray(d.eq.SD) ? d.eq.SD : [];
  if (sd.includes('rhib')) for (const s of [-1, 1]) { const b = rhib(M); const xr = xa + dhLen * (small ? 0.3 : 0.35); b.position.set(xr, zBase + (small ? 0.4 : lvlH * 0.65), s * (wh + 0.9)); ship.add(b); if (small) break; }
  if (sd.includes('tt3')) for (const s of [-1, 1]) { const t = tubes(M); t.position.set(xa - 1.5, deckZ(xa - 1.5), s * (wAt(xa) - 1.2)); t.rotation.y = s * 0.5; ship.add(t); }
  if (sd.includes('decoy')) for (const s of [-1, 1]) { const t = decoy(M); t.position.set(small ? xa + 0.8 : brX0 + 1, small ? zBase + h1 : zBase + h1, s * (wh - 0.6)); ship.add(t); }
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
    return { slot: q.slot, base: q.base, a: box.min.x, b: box.max.x, w: Math.max(Math.abs(box.min.z), Math.abs(box.max.z)), objs: q.objs, bad: [] };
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
  ship.userData = { anim, mastTop, xa, xb, length: L, items: items.map(({ objs, ...rest }) => rest), conflicts: conflicts.map((it) => ({ slot: it.slot, bad: it.bad })), deckZ };
  return ship;
}

function equip(id, M, anim, w, aft) {
  const it = ITEMS[id]; if (!it) return null;
  switch (it.kind) {
    case 'gun': return gun(M, it.cal, aft);
    case 'rws': return rws(M, !it.small, aft);
    case 'ciws': return ciws(M);
    case 'sam': return sam(M);
    case 'vls': return vls(M, it.cells);
    case 'ssm': return ssm(M, it.n, w);
    case 'eoir': return eoir(M);
    case 'radar': return radar2d(M, anim);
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
    deck: std({ color: paint.deck, roughness: 0.85, metalness: 0.05, side: THREE.DoubleSide }),
    deckDark: std({ color: '#3a3f44', roughness: 0.8 }),
    hatch: std({ color: '#5d656c', roughness: 0.7 }),
    sup: std({ color: new THREE.Color(paint.hull).offsetHSL(0, -0.02, 0.03) }),
    metal: std({ color: '#3f454a', roughness: 0.45, metalness: 0.6 }),
    dark: std({ color: '#121417', roughness: 0.3, metalness: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: '#0b1219', roughness: 0.08, metalness: 0.9, envMapIntensity: 1.2 }),
    panel: std({ color: '#2b3036', roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide }),
    white: std({ color: '#e9ebe8', roughness: 0.5, metalness: 0.05 }),
    black: std({ color: '#1a1c1e', roughness: 0.7, metalness: 0.1 }),
    door: std({ color: '#4c5359', roughness: 0.7 }),
    canister: std({ color: '#7b8389', roughness: 0.55 }),
    container: std({ color: '#6b7768', roughness: 0.7 }),
    heli: std({ color: '#6f777e', roughness: 0.55 }),
    cells: new THREE.MeshStandardMaterial({ map: cells, roughness: 0.7 })
  };
}
