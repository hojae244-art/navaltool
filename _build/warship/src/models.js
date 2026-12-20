// Ship assembly: superstructure, equipment models, markings. Everything is built from simple geometry.
// Three.js axes: X = forward, Y = up, Z = starboard.
import * as THREE from 'three';
import { ITEMS } from './data.js';
import { hullMesh } from './hull.js';

import { mesh, cyl, gun, rws, ciws, sam, vls, ssm, searchRadar, eoir, rhib, tubes, decoy, container, helicopter, drone, integratedMast, towerMast, poleMast, dome, whip, tower } from './kit.js';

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
  // bridge windows: dark band on the sloped front, wrapped round the sides
  {
    const zt = brTop, bx = small ? xb : xb - 1.2, slope = small ? 1.2 : 1.4, hb = small ? h1 : lvlH * 1.05, wwin = (small ? wh * 0.9 : wh * 0.8) * 0.98, bandH = small ? 0.75 : 0.9;
    const m = mesh(new THREE.PlaneGeometry(wwin * 2, bandH), M.glass); m.castShadow = false;
    m.position.set(bx - slope * 0.42 + 0.03, zt - (small ? 0.62 : 0.72), 0);
    m.rotation.y = Math.PI / 2; m.rotateX(-Math.atan2(slope, hb));
    ship.add(m);
    const sideL = Math.min(small ? dhLen * 0.35 : brL * 0.45, 7), lean = small ? 0.1 : (wh * 0.92 - wh * 0.8) / hb;
    for (const s of [1, -1]) {
      const sw = mesh(new THREE.PlaneGeometry(sideL, bandH * 0.85), M.glass); sw.castShadow = false;
      const ys = zt - (small ? 0.62 : 0.72), xs = bx - slope * 0.42 - sideL / 2 - 0.25;
      const half = small ? wh * 0.9 + (wh - wh * 0.9) * 0.3 : wh * 0.8 + (wh * 0.92 - wh * 0.8) * (0.72 / hb);
      sw.position.set(xs, ys, s * (half + 0.03)); sw.rotation.y = s > 0 ? 0 : Math.PI; sw.rotateX(-Math.atan(lean));
      ship.add(sw);
    }
  }
  // mast: one of three generic families, sized to the ship
  const mItem = d.eq.M || 'navrad';
  const mastBase = brTop;
  let mastTop = mastBase, mastX = small ? xb - dhLen * 0.45 : brX0 + brL * 0.35;
  if (mItem === 'aesa') {
    const mh = THREE.MathUtils.clamp(L * 0.12, small ? 5 : 8, 20), hz = Math.min(wh * 0.82, mh * 0.27, 5.2), hl = Math.min(brL * 0.48, mh * 0.27, 5.2);
    mastX = Math.min(brX0 + hl + 0.3, xb - 1.6 - hl);
    const m = integratedMast(M, anim, { x0: mastX - hl, x1: mastX + hl, hz, mh, L }); m.position.y = mastBase - 0.05; ship.add(m);
    mastTop = mastBase + m.userData.top;
  } else if (mItem === 'radar2d' && !small) {
    const mh = THREE.MathUtils.clamp(L * 0.075, 4, 10), hz = Math.min(wh * 0.55, mh * 0.26, 2.8), hl = Math.min(brL * 0.4, mh * 0.3, 3);
    const m = towerMast(M, anim, { x0: mastX - hl, x1: mastX + hl, hz, mh, L }); m.position.y = mastBase - 0.05; ship.add(m);
    mastTop = mastBase + m.userData.top;
  } else {
    const radar = mItem === 'radar2d', mh = radar ? THREE.MathUtils.clamp(L * 0.085, 2.2, 5) : THREE.MathUtils.clamp(L * 0.07, 1.4, 6);
    const m = poleMast(M, anim, { x: mastX, mh, L, radar }); m.position.y = mastBase - 0.05; ship.add(m);
    mastTop = mastBase + m.userData.top;
  }
  // bridge-roof fittings: satcom domes and whip aerials
  if (!small) {
    const rd = THREE.MathUtils.clamp(L * 0.006, 0.4, 0.8), yR = brTop;
    for (const s of [1, -1]) { const dm = dome(M, rd); dm.position.set(brX0 + 0.9, yR, s * wh * 0.55); ship.add(dm); ship.add(whip(M, THREE.MathUtils.clamp(L * 0.05, 3, 7), brX0 + 0.3, yR, s * wh * 0.72)); }
  }
  // funnel (not on small craft): faceted casing with dark exhaust grilles
  if (!small) {
    const fl = Math.min(dhLen * 0.22, 9), fw = wh * 0.45, fh = Math.min(5, 1.5 + L * 0.025), fx0 = xa + dhLen * 0.12, y0 = zBase + h1 - 0.1;
    ship.add(mesh(tower([{ y: y0, x0: fx0, x1: fx0 + fl, hz: fw, c: fw * 0.25 }, { y: y0 + fh, x0: fx0 + fl * 0.12, x1: fx0 + fl * 0.78, hz: fw * 0.74, c: fw * 0.2 }]), M.sup));
    for (const k of [0.32, 0.6]) ship.add(mesh(new THREE.BoxGeometry(fl * 0.22, 0.1, fw * 1.1), M.black, fx0 + fl * k, y0 + fh + 0.03, 0));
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
  // breakwater ahead of the fore gun on larger ships: a low V pointing forward
  if (!small && L >= 60 && d.eq.A && d.eq.A !== 'none' && ITEMS[d.eq.A].kind !== 'vls') {
    const it = ITEMS[d.eq.A], xw = xA + (off.A || 0) + Math.max(it.len * 0.45, 2.5) + 1.2;
    if (xw < L * 0.9) {
      const ang = 1.0, hw = Math.min(deckW(xw) * 0.85, 6), len = hw / Math.sin(ang), bh = THREE.MathUtils.clamp(L * 0.008, 0.7, 1.3), yw = deckZ(xw) + bh / 2 - 0.05;
      for (const s of [1, -1]) { const w = mesh(new THREE.BoxGeometry(len, bh, 0.14).translate(-len / 2, 0, 0), M.sup, xw, yw, 0); w.rotation.y = s * ang; ship.add(w); }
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
  if (sd.includes('rhib')) {
    // boats sit half inside a dark boat bay in the deckhouse side, under a pair of davit arms
    const Lb = small ? THREE.MathUtils.clamp(L * 0.12, 3.8, 5.5) : THREE.MathUtils.clamp(L * 0.055, 6, 9.5), bb = Lb * 0.18;
    const xr = xa + dhLen * (small ? 0.3 : 0.35), yb = zBase + (small ? 0.35 : lvlH * 0.5);
    const z0d = zBase - 0.3, z1d = zBase + h1, lean = (wh - wh * 0.9) / (z1d - z0d), wallAt = (y) => wh - (wh - wh * 0.9) * (y - z0d) / (z1d - z0d);
    const oh = Math.min(h1 - (yb - zBase) - 0.25, Lb * 0.22 + 0.9);
    for (const s of [-1, 1]) {
      const wz = wallAt(yb + oh / 2);
      const b = rhib(M, Lb); b.position.set(xr, yb + Lb * 0.12, s * (wz + bb * 0.45)); ship.add(b);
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
    containerDark: std({ color: '#566152', roughness: 0.75 }),
    boat: std({ color: '#7d858b', roughness: 0.6 }),
    heli: std({ color: '#6f777e', roughness: 0.55 }),
    cells: new THREE.MeshStandardMaterial({ map: cells, roughness: 0.7 })
  };
}
