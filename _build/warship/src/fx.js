// Short scripted scenes on the 3D ship: helicopter take-off and landing, gun firing, missile launch, boat launch.
// Each action moves the real deck models built in models.js (kit.js tags them with userData.fx).
import * as THREE from 'three';

const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const seg = (t, a, b) => ease((t - a) / (b - a));

function spriteTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  if (kind === 'flash') { r.addColorStop(0, 'rgba(255,255,235,1)'); r.addColorStop(0.25, 'rgba(255,214,120,.95)'); r.addColorStop(0.6, 'rgba(255,120,30,.35)'); r.addColorStop(1, 'rgba(255,80,0,0)'); }
  else { r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.45, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  if (kind === 'smoke') for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`; g.beginPath(); g.arc(30 + Math.random() * 68, 30 + Math.random() * 68, 6 + Math.random() * 14, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createFX(scene) {
  const texSmoke = spriteTex('smoke'), texFlash = spriteTex('flash');
  const parts = [], pool = [];
  function spawn(o) {
    let sp = pool.pop();
    const flash = o.kind === 'flash';
    if (!sp) sp = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false }));
    const m = sp.material;
    m.map = flash ? texFlash : texSmoke; m.blending = flash ? THREE.AdditiveBlending : THREE.NormalBlending;
    m.color.set(o.color || (flash ? 0xffffff : 0xdfe3e6)); m.opacity = o.alpha == null ? 0.8 : o.alpha; m.toneMapped = !flash; m.needsUpdate = true;
    m.rotation = Math.random() * 6.3;
    sp.position.copy(o.p); sp.scale.setScalar(o.s || 1); sp.renderOrder = flash ? 5 : 4;
    scene.add(sp);
    parts.push({ sp, v: (o.v || new THREE.Vector3()).clone(), age: 0, life: o.life || 2, s0: o.s || 1, grow: o.grow == null ? 2 : o.grow, a0: m.opacity, drag: o.drag == null ? 0.6 : o.drag, rise: o.rise || 0 });
  }
  function updParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i]; q.age += dt;
      const k = q.age / q.life;
      if (k >= 1) { scene.remove(q.sp); pool.push(q.sp); parts.splice(i, 1); continue; }
      q.v.multiplyScalar(Math.max(0, 1 - q.drag * dt)); q.v.y += q.rise * dt;
      q.sp.position.addScaledVector(q.v, dt);
      q.sp.scale.setScalar(q.s0 * (1 + q.grow * k));
      q.sp.material.opacity = q.a0 * (1 - k) * (k < 0.08 ? k / 0.08 : 1);
    }
  }

  let ship = null, dims = null, items = [], acts = [], air = false, boatOut = false;
  const v = new THREE.Vector3(), w = new THREE.Vector3();

  function reset() {
    acts = []; air = false; boatOut = false;
    items.forEach((it) => {
      it.o.position.copy(it.home); it.o.rotation.set(0, it.rot, 0);
      if (it.kind === 'gun') { it.pv.rotation.z = 0.06; it.pv.position.x = it.px; }
    });
    parts.forEach((q) => { scene.remove(q.sp); pool.push(q.sp); }); parts.length = 0;
    missiles.forEach((m) => scene.remove(m)); missiles.length = 0;
  }
  function setShip(s, d) { reset(); ship = s; dims = d; items = (s && s.userData.fx) || []; }
  const find = (k) => items.filter((it) => it.kind === k);

  // ---- helicopter or drone ----
  function heli(up) {
    const it = find('heli')[0]; if (!it) return;
    const from = it.o.position.clone(), B = dims.B || dims.L / 7, hop = it.alt;
    const out = new THREE.Vector3(it.home.x + dims.L * 0.1, it.home.y + hop, B / 2 + Math.max(9, dims.L * 0.07));
    let t = 0;
    air = up;
    acts = acts.filter((a) => a.tag !== 'heli');
    acts.push({ tag: 'heli', it, step(dt) {
      t += dt;
      const spin = up ? Math.min(1, t / 2.2) : 1 - seg(t, 9, 12);
      it.rotor.rotation.y += dt * 22 * spin; if (it.tail) it.tail.rotation.z += dt * 60 * spin;
      if (up) {
        const lift = seg(t, 2.5, 5), go = seg(t, 5, 11);
        const p = it.home.clone(); p.y += 6 * lift;
        p.lerp(out, go); p.y = it.home.y + 6 * lift + (out.y - it.home.y - 6) * go;
        p.y += Math.sin(t * 1.3) * 0.25 * go;
        it.o.position.copy(p);
        it.o.rotation.z = -0.12 * Math.sin(Math.PI * go); it.o.rotation.x = 0.1 * Math.sin(Math.PI * go);
        if (t > 2 && t < 5.5 && Math.random() < dt * 22) { it.o.getWorldPosition(v); v.y = 0.4; spawn({ p: v.add(w.set((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10)), v: w.set((Math.random() - 0.5) * 6, 0.6, (Math.random() - 0.5) * 6), s: 3, life: 1.6, alpha: 0.25, grow: 1.5 }); }
        return false; // keeps hovering until landing
      }
      const back = seg(t, 0, 6), down = seg(t, 6, 9);
      const above = it.home.clone(); above.y += 6;
      const p = from.clone().lerp(above, back); p.y = from.y + (above.y - from.y) * back - 6 * down;
      it.o.position.copy(p);
      it.o.rotation.z = 0.1 * Math.sin(Math.PI * back); it.o.rotation.x = -0.08 * Math.sin(Math.PI * back);
      return t > 12.5;
    } });
  }

  // ---- gun: train to starboard, three rounds, train back ----
  function gun() {
    const g = find('gun').sort((a, b) => b.cal - a.cal)[0]; if (!g) return;
    acts = acts.filter((a) => a.tag !== 'gun');
    g.o.rotation.y = g.rot; g.pv.rotation.z = 0.06;
    const train = g.rot === 0 ? -0.5 : 0.5, k = THREE.MathUtils.clamp(g.cal / 76, 0.4, 2), shots = [1.6, 2.5, 3.4]; let t = 0, fired = 0;
    acts.push({ tag: 'gun', step(dt) {
      t += dt;
      const aim = seg(t, 0, 1.4) * (1 - seg(t, 4.6, 6));
      g.o.rotation.y = g.rot + train * aim; g.pv.rotation.z = 0.06 + 0.16 * aim;
      let rec = 0;
      shots.forEach((s, i) => { const d = t - s; if (d >= 0 && d < 0.45) rec = Math.max(rec, d < 0.05 ? d / 0.05 : 1 - (d - 0.05) / 0.4); if (d >= 0 && fired <= i) { fired = i + 1; fire(); } });
      g.pv.position.x = g.px - rec * 0.3 * k;
      return t > 6.2;
    } });
    function fire() {
      g.pv.updateWorldMatrix(true, false);
      const mz = g.pv.localToWorld(new THREE.Vector3(g.muzzle + 0.2, 0, 0)), dir = g.pv.localToWorld(new THREE.Vector3(g.muzzle + 1.2, 0, 0)).sub(mz).normalize();
      spawn({ kind: 'flash', p: mz.clone().addScaledVector(dir, 1.5 * k), s: 7 * k, life: 0.18, grow: 0.5, alpha: 1 });
      spawn({ kind: 'flash', p: mz.clone().addScaledVector(dir, 4.5 * k), s: 5 * k, life: 0.12, grow: 0.3, alpha: 1 });
      spawn({ kind: 'flash', p: mz.clone(), s: 3 * k, life: 0.1, grow: 0.2, alpha: 0.9 });
      for (let i = 0; i < 14; i++) spawn({ p: mz.clone().addScaledVector(dir, (1 + i * 0.55) * k), v: dir.clone().multiplyScalar((8 - i * 0.6) * k).add(w.set((Math.random() - 0.5) * 2, Math.random() * 1.5, (Math.random() - 0.5) * 2)), s: (1.4 + i * 0.25) * k, life: 2.6 + Math.random(), alpha: 0.55, grow: 2.4, drag: 1.1, rise: 0.4, color: 0xd4d6d6 });
    }
  }

  // ---- vertical launch: hatch flash, deck smoke, missile climbs, pitches over and flies off ----
  const missiles = [];
  let cellN = 0;
  function missileMesh(len) {
    const g = new THREE.Group(), r = len * 0.045;
    const white = new THREE.MeshStandardMaterial({ color: 0xe8eae8, roughness: 0.5 }), dark = new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: 0.6 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len * 0.82, 10), white); body.position.y = len * 0.41; g.add(body);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(r, len * 0.18, 10), dark); nose.position.y = len * 0.91; g.add(nose);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(r * 2.6, len * 0.1, 0.04), white); f.position.y = len * 0.06; f.rotation.y = i * Math.PI / 2; f.position.x = Math.cos(i * Math.PI / 2) * r; f.position.z = -Math.sin(i * Math.PI / 2) * r; g.add(f); }
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFlash, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false })); fl.scale.set(r * 9, r * 16, 1); fl.position.y = -r * 5; g.add(fl);
    g.userData.flame = fl;
    return g;
  }
  function launch() {
    const L0 = find('vls')[0];
    const fwd = ship.localToWorld(new THREE.Vector3(1, 0, 0)).sub(ship.localToWorld(new THREE.Vector3(0, 0, 0))).normalize();
    if (L0) {
      const c = L0.cells[(cellN++ * 5) % L0.cells.length];
      L0.o.updateWorldMatrix(true, false);
      const base = L0.o.localToWorld(new THREE.Vector3(c[0], L0.top, c[1]));
      return fly(base, new THREE.Vector3(0, 1, 0), w.copy(fwd).setY(0.35).normalize().clone(), true);
    }
    const S0 = find('ssm')[0]; if (!S0) return;
    const r = S0.racks[cellN++ % S0.racks.length];
    r.rack.updateWorldMatrix(true, false);
    const base = r.rack.localToWorld(new THREE.Vector3(r.x, r.y, r.z)), dir = r.rack.localToWorld(new THREE.Vector3(r.x, r.y, r.z + 1)).sub(base).normalize();
    fly(base, dir, dir.clone().setY(0.06).normalize(), false);
  }
  // one missile: starts along dir0, turns toward dir1, leaves a smoke trail
  function fly(base, dir0, dir1, vertical) {
    const len = vertical ? 5.6 : 5, m = missileMesh(len);
    m.position.copy(base).addScaledVector(dir0, vertical ? -len * 0.6 : -len * 0.5); scene.add(m); missiles.push(m);
    for (let i = 0; i < 4; i++) spawn({ kind: 'flash', p: base.clone().addScaledVector(dir0, 0.6 + i * 0.4), s: 4 - i * 0.6, life: 0.35, grow: 0.8, alpha: 1 });
    for (let i = 0; i < (vertical ? 22 : 14); i++) { const a = Math.random() * 6.3, sp = 3 + Math.random() * 7; spawn({ p: base.clone().addScaledVector(dir0, vertical ? 0.5 : -1), v: w.set(Math.cos(a) * sp, 1 + Math.random() * 5, Math.sin(a) * sp).addScaledVector(dir0, vertical ? 0 : -6), s: 2.4 + Math.random() * 1.6, life: 3 + Math.random() * 2, alpha: 0.7, grow: 2.6, drag: 0.9, rise: 0.5, color: 0xe2e4e3 }); }
    let t = 0, vel = vertical ? 0 : 25, trail = 0;
    const p = m.position, dir = dir0.clone(), up = new THREE.Vector3(0, 1, 0), t0 = vertical ? 1.1 : 0.5;
    acts.push({ tag: 'msl' + cellN, step(dt) {
      t += dt;
      if (m.parent) {
        vel = Math.min(320, vel + dt * (t < 1.3 ? 30 : 140));
        if (t > t0) dir.copy(dir0).lerp(dir1, Math.min(1, (t - t0) / 1.8)).normalize();
        p.addScaledVector(dir, vel * dt);
        m.quaternion.setFromUnitVectors(up, dir);
        m.userData.flame.scale.y = len * 0.045 * (14 + Math.random() * 6);
        trail += dt;
        while (trail > 0.022) { trail -= 0.022; spawn({ p: p.clone().addScaledVector(dir, -len * 0.1), v: w.set((Math.random() - 0.5) * 1.5, Math.random(), (Math.random() - 0.5) * 1.5), s: 1.6 + Math.min(2, t * 0.6), life: 3.5 + Math.random() * 1.5, alpha: 0.6, grow: 3, drag: 0.4, rise: 0.25, color: 0xeceeee }); }
        if (p.length() > 2600 || t > 9) { scene.remove(m); missiles.splice(missiles.indexOf(m), 1); }
      }
      return !m.parent && t > 9;
    } });
  }

  // ---- boat: swing out, lower to the water, run out to the side ----
  function boat() {
    const bs = find('boat'); if (!bs.length) return;
    const b = bs.find((x) => x.side > 0) || bs[0];
    if (boatOut) return;
    boatOut = true;
    const T = dims.T, s = b.side, start = b.home.clone(); let t = 0, foam = 0;
    const swung = start.clone(); swung.z += s * b.out;
    acts.push({ tag: 'boat', step(dt) {
      t += dt;
      const p = b.o.position;
      if (t < 6) {
        p.copy(start).lerp(swung, seg(t, 0, 1.5));
        p.y = start.y + (T + 0.15 - start.y) * seg(t, 1.6, 5.5);
        b.o.rotation.x = 0.04 * Math.sin(t * 3) * seg(t, 1.6, 2.2) * (1 - seg(t, 5, 5.5));
        return false;
      }
      const u = t - 6, run = Math.min(1, u / 14), dist = 6 * u + 2.2 * u * u;
      const ang = s * Math.min(0.9, u * 0.12);
      p.x = swung.x + Math.cos(ang) * dist * 0.9; p.z = swung.z + s * Math.sin(Math.abs(ang)) * dist * 0.8; p.y = T + 0.15 + Math.sin(t * 2.2) * 0.08;
      b.o.rotation.y = b.rot - ang * 0.9; b.o.rotation.z = 0.08 * Math.min(1, u / 2);
      foam += dt;
      while (foam > 0.06) { foam -= 0.06; b.o.getWorldPosition(v); spawn({ p: v.setY(0.25), v: w.set((Math.random() - 0.5) * 1.4, 0.2, (Math.random() - 0.5) * 1.4), s: 1.2 * b.len / 7, life: 2.4, alpha: 0.5, grow: 2.2, drag: 0.5, color: 0xffffff }); }
      return run >= 1;
    } });
  }

  // ---- a missile raid: each incoming missile meets the fate the game worked out (shot down by one layer, fooled, or a hit) ----
  // the raid is squeezed in space and time so the whole thing fits on screen in about twelve seconds
  function threatMesh(k) {
    const g = missileMesh(4.5 * k); g.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set(0x3a3f44); } });
    return g;
  }
  function boom(p, big, k = 1) {
    for (let i = 0; i < (big ? 6 : 3); i++) spawn({ kind: 'flash', p: p.clone().add(w.set((Math.random() - 0.5) * 3 * k, Math.random() * 2 * k, (Math.random() - 0.5) * 3 * k)), s: ((big ? 14 : 7) - i) * k, life: 0.5, grow: 1.4, alpha: 1 });
    for (let i = 0; i < (big ? 16 : 7); i++) { const a = Math.random() * 6.3, sp = (4 + Math.random() * (big ? 10 : 6)) * k; spawn({ p: p.clone(), v: w.set(Math.cos(a) * sp, (2 + Math.random() * 5) * k, Math.sin(a) * sp), s: (big ? 6 : 3.5) * k, life: big ? 6 : 3, alpha: 0.7, grow: 3, drag: 0.7, rise: 0.8 * k, color: big ? 0x55585b : 0x9ea3a7 }); }
  }
  function raid(fates, o) {
    if (!ship) return;
    reset();
    ship.updateWorldMatrix(true, false);
    const L = dims.L, c = ship.localToWorld(new THREE.Vector3(L / 2, dims.D, 0)), R0 = o.R0, dur = o.sup ? 4 : 7, K = R0 / 220;
    const vlsBase = () => { const V = find('vls')[0]; if (V) { V.o.updateWorldMatrix(true, false); return V.o.localToWorld(new THREE.Vector3(V.cells[0][0], V.top, V.cells[0][1])); } return c.clone().setY(c.y + 4); };
    const near = (q, dir) => { const S0 = c.clone(); return S0.addScaledVector(dir, q); };
    const base0 = 0.5 + Math.random() * 0.6;
    // where along the run each fate ends, as a fraction of the start distance
    const at = { lr: () => 0.5 + Math.random() * 0.25, sr: () => 0.22 + Math.random() * 0.1, ciws: () => 0.06 + Math.random() * 0.03, aa: () => 0.12 + Math.random() * 0.05, decoy: () => 0.16, hit: () => 0 };
    let nCap = 0;
    fates.forEach((fate, i) => {
      const th = base0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.09, dir = new THREE.Vector3(Math.cos(th), 0, Math.sin(th));
      const start = i * 0.28;
      if (fate === 'cap') {
        // fighters meet the launch aircraft far out: a flash high on the horizon, and that missile never comes
        const p = near(R0 * 1.05, dir).setY((90 + Math.random() * 40) * K), t0 = start + 0.3 + nCap++ * 0.15;
        let t = 0, done = false;
        acts.push({ tag: 'cap', step(dt) { t += dt; if (!done && t > t0) { done = true; boom(p, false, K * 1.5); } return done; } });
        return;
      }
      const m = threatMesh(K); m.visible = false; scene.add(m); missiles.push(m);
      const f = at[fate] ? at[fate]() : 0, side = new THREE.Vector3(-dir.z, 0, dir.x);
      const end = fate === 'hit' ? c.clone().addScaledVector(dir, dims.B * 0.3).setY(dims.D * 0.6 + 2) : near(R0 * f, dir).setY(6 * K);
      const p0 = near(R0, dir).setY(7 * K), tEnd = start + dur * (1 - f);
      let t = 0, shot = false, gone = false, trail = 0;
      // interceptor for the missile layers, launched so it meets the threat at the end point
      const tf = fate === 'lr' ? 2.6 : 1.4;
      const tracers = fate === 'ciws' || fate === 'aa';
      acts.push({ tag: 'raid', step(dt) {
        t += dt;
        if (t < start) return false;
        const k = Math.min(1, (t - start) / (tEnd - start));
        if (!gone) {
          m.visible = true;
          if (fate === 'decoy' && k > 0.85) { const q = (k - 0.85) / 0.15; m.position.copy(p0).lerp(end, k).addScaledVector(side, q * R0 * 0.06); m.position.y = (6 - q * 7) * K; }
          else m.position.copy(p0).lerp(end, k);
          m.quaternion.setFromUnitVectors(v.set(0, 1, 0), w.copy(end).sub(p0).normalize());
          trail += dt; while (trail > 0.05) { trail -= 0.05; spawn({ p: m.position.clone(), s: 1.4 * K, life: 1.6, alpha: 0.45, grow: 2.4, drag: 0.3, color: 0xe6e8e8 }); }
        }
        if ((fate === 'lr' || fate === 'sr') && !shot && t > tEnd - tf) {
          shot = true; const from = vlsBase(), mi = missileMesh(3.2 * Math.max(1, K * 0.7)); scene.add(mi); missiles.push(mi);
          let u = 0;
          for (let j = 0; j < 4; j++) spawn({ kind: 'flash', p: from.clone(), s: 4 - j * 0.6, life: 0.35, grow: 0.8, alpha: 1 });
          acts.push({ tag: 'int', step(dd) {
            u += dd; const q = Math.min(1, u / tf), arc = Math.sin(q * Math.PI) * (fate === 'lr' ? R0 * 0.08 : 15);
            mi.position.copy(from).lerp(end, q); mi.position.y += arc;
            mi.quaternion.setFromUnitVectors(v.set(0, 1, 0), w.copy(end).sub(from).normalize().setY(Math.cos(q * Math.PI) * 0.6).normalize());
            spawn({ p: mi.position.clone(), s: 1.2 * Math.max(1, K * 0.8), life: 1.8, alpha: 0.5, grow: 2.4, drag: 0.3, color: 0xf0f0f0 });
            if (q >= 1) { scene.remove(mi); missiles.splice(missiles.indexOf(mi), 1); return true; }
            return false;
          } });
        }
        if (tracers && t > tEnd - 1 && !gone) {
          // a stream of gun fire walking onto the missile
          const from = c.clone().addScaledVector(dir, dims.B * 0.4).setY(dims.D + 2);
          for (let j = 0; j < 2; j++) { const q = Math.random(); spawn({ kind: 'flash', p: from.clone().lerp(m.position, q), s: (fate === 'aa' ? 2.2 : 1.2) * Math.max(1, K * 0.6), life: 0.12, grow: 0.2, alpha: 0.9, color: 0xffd27a }); }
        }
        if (k >= 1 && !gone) {
          gone = true; scene.remove(m); missiles.splice(missiles.indexOf(m), 1);
          if (fate === 'decoy') { for (let j = 0; j < 8; j++) spawn({ p: m.position.clone().setY(0.5), v: w.set((Math.random() - 0.5) * 4 * K, (6 + Math.random() * 6) * K, (Math.random() - 0.5) * 4 * K), s: 3 * K, life: 2.5, alpha: 0.8, grow: 1.5, drag: 0.6, rise: -4, color: 0xffffff }); }
          else if (fate === 'hit') {
            boom(m.position, true, Math.max(1, K * 0.5));
            // a fire that keeps smoking for a while
            const p = m.position.clone(); let u = 0, sm = 0;
            acts.push({ tag: 'fire', step(dd) { u += dd; sm += dd; while (sm > 0.12) { sm -= 0.12; spawn({ p: p.clone(), v: w.set((Math.random() - 0.5), 3 + Math.random() * 2, (Math.random() - 0.5)), s: 4, life: 5, alpha: 0.55, grow: 3, drag: 0.2, rise: 0.6, color: 0x3d4043 }); if (Math.random() < 0.3) spawn({ kind: 'flash', p: p.clone(), s: 3, life: 0.3, grow: 0.5, alpha: 0.9 }); } return u > 9; } });
          } else boom(m.position, false, K);
        }
        return gone && t > tEnd + 0.5;
      } });
    });
  }
  // the ship's own salvo: missiles leave the launchers one after another and fly off toward the enemy
  function salvo(n) {
    if (!ship) return;
    const k = Math.min(n, 12);
    for (let i = 0; i < k; i++) acts.push({ tag: 'sal', t: 0, step(dt) { this.t += dt; if (this.t > i * 0.45) { launch(); return true; } return false; } });
  }

  function update(dt) {
    for (let i = acts.length - 1; i >= 0; i--) if (acts[i].step(dt)) acts.splice(i, 1);
    // keep the rotor turning while the helicopter is in the air even after its script has finished
    updParts(dt);
  }
  function play(name) {
    if (!ship) return;
    if (name === 'heli') heli(!air);
    else if (name === 'gun') gun();
    else if (name === 'vls') launch();
    else if (name === 'boat') boat();
    else if (name === 'reset') reset();
  }
  function avail() {
    const k = new Set(items.map((it) => it.kind));
    const h = find('heli')[0];
    return { heli: k.has('heli'), drone: !!(h && h.alt < 14), gun: k.has('gun'), vls: k.has('vls') || k.has('ssm'), boat: k.has('boat') };
  }
  return { setShip, update, play, reset, avail, raid, salvo, get air() { return air; }, get boatOut() { return boatOut; }, get busy() { return acts.length > 0; } };
}
