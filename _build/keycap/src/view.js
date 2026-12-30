// three.js preview of the coloured parts.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function createView(host, onTap) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight(0xfff4e2, 2.1); sun.position.set(-30, 80, 45); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 55, bottom: -40, near: 5, far: 180 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.radius = 5;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(120, 48), new THREE.ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const ship = new THREE.Group(), body = new THREE.Group(), mast = new THREE.Group(), sw = new THREE.Group(); ship.add(body, mast, sw); ship.rotation.x = -Math.PI / 2; scene.add(ship); // z up → y up
  const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 60; ctl.maxDistance = 220; ctl.maxPolarAngle = Math.PI * 0.62; ctl.target.set(0, 21.5, 0);
  const mats = {};
  const mat = (slot, color) => { const m = mats[slot] ||= new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 }); m.color.set(color); return m; };
  const VIEWS = { front: [-0.55, 0.32], bow: [-0.4, 0.5], sail: [-0.35, 0.22], stern: [2.55, 0.5], side: [-1.57, 0.14] };
  let rest = 17, travel = 4, down = 0;
  let goal = null, pop = 0;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dist = () => (cam.aspect < 1 ? 126 / Math.max(0.72, cam.aspect) : 126);
  function look(name, now) {
    const [a, e] = VIEWS[name], d = dist(), p = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(ctl.target);
    
    if (now || still) { cam.position.copy(p); goal = null; } else goal = p;
    kick();
  }
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); kick(); }
  // draw only while something moves, to spare phone batteries
  let left = 0, on = false;
  function frame() {
    if (goal) { const s = new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), g = new THREE.Spherical().setFromVector3(goal.clone().sub(ctl.target)); let dt = g.theta - s.theta; dt = Math.atan2(Math.sin(dt), Math.cos(dt)); s.theta += dt * 0.14; s.phi += (g.phi - s.phi) * 0.14; s.radius += (g.radius - s.radius) * 0.14; cam.position.setFromSpherical(s).add(ctl.target); if (Math.abs(dt) + Math.abs(g.phi - s.phi) < 0.004) goal = null; left = 20; }
    if (pop > 0) { pop = Math.max(0, pop - 0.06); const k = Math.sin(pop * Math.PI * 2) * pop * 0.07; ship.scale.set(1 + k, 1 + k, 1 - k); left = Math.max(left, 4); }
    if (down > 0) { down = Math.max(0, down - 0.055); mast.position.z = rest - travel * Math.min(1, Math.sin(Math.PI * Math.min(1, down)) * 1.35); left = Math.max(left, 4); }
    ctl.update(); renderer.render(scene, cam);
    if (--left > 0) requestAnimationFrame(frame); else on = false;
  }
  function kick() { left = 40; if (!on) { on = true; requestAnimationFrame(frame); } }
  ctl.addEventListener('start', () => { goal = null; }); ctl.addEventListener('change', () => { left = Math.max(left, 20); kick2(); });
  function kick2() { if (!on) { on = true; requestAnimationFrame(frame); } }
  new ResizeObserver(resize).observe(host); resize(); look('front', true);
  const add = (group, parts, colors) => { for (const p of parts) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p.mesh.v, 3)); g.setIndex(new THREE.BufferAttribute(p.mesh.t, 1));
    const o = new THREE.Mesh(toCreasedNormals(g, 0.6), mat(p.slot, colors[p.slot])); g.dispose(); o.castShadow = o.receiveShadow = true; group.add(o);
  } };
  const clear = (group) => { for (const o of [...group.children]) { o.geometry.dispose(); group.remove(o); } };
  // a tap (not a drag) on the picture presses the mast
  let from = null; const el = renderer.domElement, ray = new THREE.Raycaster();
  el.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY, performance.now()]; });
  el.addEventListener('pointerup', (e) => {
    if (!from || Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 8 || performance.now() - from[2] > 500) return;
    const b = el.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    if (onTap && ray.intersectObject(ship, true).length) onTap();
  });
  /** Square picture of whatever is in the scene, from its own camera. */
  function shoot(px, camera, dir, center, radius) {
    const w = renderer.domElement.width, h = renderer.domElement.height, r = renderer.getPixelRatio();
    renderer.setPixelRatio(1); renderer.setSize(px, px, false);
    const d = radius / Math.sin(camera.fov * Math.PI / 360); camera.position.copy(center).addScaledVector(dir.normalize(), d); camera.lookAt(center); camera.updateProjectionMatrix();
    renderer.render(scene, camera); const url = renderer.domElement.toDataURL('image/webp', 0.85);
    renderer.setPixelRatio(r); renderer.setSize(w / r, h / r, false); renderer.render(scene, cam); return url;
  }
  const small = new THREE.PerspectiveCamera(24, 1, 1, 900);
  return {
    look,
    setSwitch(mesh, z, t) { rest = z; travel = t; clear(sw); add(sw, [{ slot: 'sw', mesh }], { sw: '#59606e' }); },
    /** meshes: {body, mast}: [{slot, mesh:{v,t}}] */
    show(meshes, colors, bounce) {
      clear(body); clear(mast); add(body, meshes.body, colors); add(mast, meshes.mast, colors); mast.position.z = rest;
      if (bounce && !still) pop = 1; kick();
    },
    paint(colors) { for (const k in mats) if (colors[k]) mats[k].color.set(colors[k]); kick(); },
    press() { down = 1; kick(); },
    thumb(parts, colors, kind) {
      const g = new THREE.Group(); add(g, parts, colors); ship.visible = ground.visible = false; g.rotation.x = -Math.PI / 2; scene.add(g);
      const s = new THREE.Box3().setFromObject(g).getBoundingSphere(new THREE.Sphere());
      const url = shoot(150, small, kind === 'stern' ? new THREE.Vector3(-0.55, 0.45, -1) : new THREE.Vector3(-0.45, 0.35, 1), s.center, s.radius * 0.9);
      scene.remove(g); clear(g); ship.visible = ground.visible = true; return url;
    },
    photo(px) { return shoot(px, small, new THREE.Vector3(-0.6, 0.42, 1), new THREE.Vector3(0, 21, 0), 29); },
  };
}
