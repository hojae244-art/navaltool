// Renderer, sky, ocean, light, camera and animation loop.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { createFX } from './fx.js';

export function createScene(host, root) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.5;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.prepend(renderer.domElement);
  renderer.domElement.className = 'wb-canvas';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.3, 30000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.maxPolarAngle = Math.PI * 0.492; controls.autoRotateSpeed = 0.6;

  // sky + environment lighting
  const sky = new Sky(); sky.scale.setScalar(20000);
  const su = sky.material.uniforms;
  su.turbidity.value = 3; su.rayleigh.value = 1.2; su.mieCoefficient.value = 0.004; su.mieDirectionalG.value = 0.82;
  if (su.cloudCoverage) { su.cloudCoverage.value = 0.14; su.cloudDensity.value = 0.3; }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  let envRT = null;

  // ocean
  const normals = new THREE.TextureLoader().load(root + 'assets/img/waternormals.jpg', (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
  normals.wrapS = normals.wrapT = THREE.RepeatWrapping;
  let water = null, waterRes = 0;
  function makeWater(res) {
    if (water) { scene.remove(water); water.geometry.dispose(); water.material.dispose(); }
    water = new Water(new THREE.PlaneGeometry(24000, 24000), {
      textureWidth: res, textureHeight: res, waterNormals: normals, sunDirection: new THREE.Vector3(), sunColor: 0xffffff,
      waterColor: 0x0e5a86, distortionScale: 3.2, fog: false, alpha: 1
    });
    // tone the mirror down: open sea reflects the sky softly, it is not a pond
    water.material.fragmentShader = water.material.fragmentShader.replace('reflectionSample + specularLight, reflectance', 'reflectionSample * 0.6 + specularLight, reflectance * 0.8');
    water.rotation.x = -Math.PI / 2; water.material.uniforms.size.value = 4;
    scene.add(water); waterRes = res;
  }
  makeWater(512);

  const sunLight = new THREE.DirectionalLight(0xffffff, 3);
  sunLight.castShadow = true; sunLight.shadow.mapSize.set(2048, 2048); sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight, sunLight.target);
  const hemi = new THREE.HemisphereLight(0xdde9f4, 0x55697a, 1.1); scene.add(hemi);
  // soft fill from the side away from the sun so shaded faces keep their grey instead of going black
  const fill = new THREE.DirectionalLight(0xd6e4f2, 0.9); scene.add(fill, fill.target);

  // course: turns the ship and its wake together; holder: rolls, pitches and heels the ship
  const course = new THREE.Group(); scene.add(course);
  const holder = new THREE.Group(); course.add(holder);
  const fx = createFX(scene);
  let ship = null, L = 100, T = 4, D = 10;

  // foam: stern wake and bow wave, drawn on canvas
  function foamTex(kind) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 2600; i++) {
      const u = Math.random(), spread = kind === 'wake' ? 0.08 + u * 0.92 : 0.25 + u * 0.75;
      const v = 0.5 + (Math.random() - 0.5) * spread * (kind === 'wake' ? 1 : 0.9);
      const a = (kind === 'wake' ? (1 - u) * 0.5 : (1 - u) * 0.6) * Math.random();
      g.fillStyle = `rgba(255,255,255,${a})`;
      if (kind === 'bow' && u < 0.04) continue;
      g.beginPath(); g.ellipse(u * 512, v * 256, 3 + Math.random() * 10, 1 + Math.random() * 3, 0, 0, 7); g.fill();
    }
    // fade every edge to black (= nothing, the foam is drawn additively) so the foam has no visible rectangle
    const fx = g.createLinearGradient(0, 0, 512, 0), fy = g.createLinearGradient(0, 0, 0, 256);
    for (const [gr, a, b] of [[fx, 0.12, 0.88], [fy, 0.25, 0.75]]) { gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(a, 'rgba(0,0,0,0)'); gr.addColorStop(b, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); }
    g.fillStyle = fy; g.fillRect(0, 0, 512, 256);
    if (kind === 'bow') { g.fillStyle = fx; g.fillRect(0, 0, 512, 256); }
    else { const fe = g.createLinearGradient(0, 0, 512, 0); fe.addColorStop(0, 'rgba(0,0,0,0.6)'); fe.addColorStop(0.04, 'rgba(0,0,0,0)'); fe.addColorStop(0.75, 'rgba(0,0,0,0)'); fe.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = fe; g.fillRect(0, 0, 512, 256); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const wakeMat = new THREE.MeshBasicMaterial({ map: foamTex('wake'), transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending, toneMapped: false });
  const bowMat = new THREE.MeshBasicMaterial({ map: foamTex('bow'), transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending, toneMapped: false });
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wakeMat); wake.rotation.x = -Math.PI / 2; wake.position.y = 0.06; course.add(wake);
  const bowL = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bowMat), bowR = bowL.clone();
  [bowL, bowR].forEach((m) => { m.rotation.x = -Math.PI / 2; m.position.y = 0.07; course.add(m); });

  const S = { elev: 38, azim: 42, sea: 2, speed: 0.5, quality: 'high', running: true };
  const sunV = new THREE.Vector3();
  function updateSun() {
    const phi = THREE.MathUtils.degToRad(90 - S.elev), th = THREE.MathUtils.degToRad(S.azim);
    sunV.setFromSphericalCoords(1, phi, th);
    su.sunPosition.value.copy(sunV);
    water.material.uniforms.sunDirection.value.copy(sunV).normalize();
    const warm = THREE.MathUtils.clamp(S.elev / 25, 0, 1);
    sunLight.color.setRGB(1, 0.72 + 0.28 * warm, 0.5 + 0.5 * warm);
    sunLight.intensity = 0.6 + 2.6 * THREE.MathUtils.clamp(S.elev / 20, 0, 1);
    hemi.intensity = 0.55 + 0.6 * THREE.MathUtils.clamp(S.elev / 30, 0, 1);
    fill.intensity = 0.35 + 0.55 * THREE.MathUtils.clamp(S.elev / 30, 0, 1);
    renderer.toneMappingExposure = 0.5 + 0.12 * THREE.MathUtils.clamp(S.elev / 30, 0, 1);
    sky.removeFromParent(); envScene.add(sky);
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene); scene.environment = envRT.texture;
    envScene.remove(sky); scene.add(sky);
    placeLight();
  }
  function placeLight() {
    const r = Math.max(60, L * 1.2);
    sunLight.position.copy(sunV).multiplyScalar(r * 2).add(new THREE.Vector3(0, 0, 0));
    sunLight.target.position.set(0, D * 0.5, 0);
    fill.position.set(-sunV.x * r, r * 0.6, -sunV.z * r); fill.target.position.set(0, D * 0.5, 0);
    const cam = sunLight.shadow.camera, e = L * 0.62 + 8;
    cam.left = -e; cam.right = e; cam.top = e; cam.bottom = -e; cam.near = 1; cam.far = r * 4; cam.updateProjectionMatrix();
  }
  function setSea(v) {
    S.sea = v;
    water.material.uniforms.distortionScale.value = 1.2 + v * 1.1;
    water.material.uniforms.size.value = 5 - v * 0.5;
  }
  function setSpeed(v) { S.speed = v; }

  function setShip(obj, dims) {
    if (ship) { holder.remove(ship); dispose(ship); }
    ship = obj; L = dims.L; T = dims.T; D = dims.D;
    ship.position.set(-L / 2, -T, 0);
    holder.add(ship);
    fx.setShip(ship, dims);
    const b = (dims.B || L / 7) / 2;
    wake.scale.set(L * 2.6, b * 7, 1); wake.position.x = -L / 2 - L * 1.25;
    bowL.scale.set(L * 0.26, b * 1.1, 1); bowR.scale.copy(bowL.scale);
    bowL.position.set(L * 0.3, 0.07, b * 0.95); bowR.position.set(L * 0.3, 0.07, -b * 0.95);
    bowL.rotation.z = 0.12; bowR.rotation.z = -0.12;
    controls.minDistance = Math.max(6, L * 0.35); controls.maxDistance = Math.max(80, L * 7);
    placeLight();
  }
  function dispose(o) { o.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material && m.material.map && m.material.map.isCanvasTexture) m.material.map.dispose(); }); }

  const VIEWS = {
    hero: [0.95, 0.5, 0.8], side: [0.02, 0.12, 1.25], bow: [1.25, 0.18, 0.35], stern: [-1.1, 0.3, 0.65], top: [0.01, 1.35, 0.02], low: [0.85, 0.035, 0.7]
  };
  function view(name) {
    // on a tall phone screen look down the ship from the bow quarter so its length runs up the screen
    const tall = camera.aspect < 0.85 && (name === 'hero' || !name);
    const v = tall ? [0.82, 0.78, 0.4] : VIEWS[name] || VIEWS.hero, k = Math.max(14, L * 0.78) * Math.max(1, (tall ? 0.95 : 1.5) / Math.max(0.3, camera.aspect));
    camera.position.set(v[0] * k, Math.max(1.2, v[1] * k), v[2] * k);
    controls.target.set(L * 0.02, D * 0.35 + (name === 'top' ? 0 : L * 0.02), 0);
    controls.update();
  }

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);

  function setQuality(q) {
    S.quality = q;
    renderer.setPixelRatio(q === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : 1);
    renderer.shadowMap.enabled = q === 'high'; sunLight.castShadow = q === 'high';
    scene.traverse((m) => { if (m.material) m.material.needsUpdate = true; });
    if ((q === 'high' ? 512 : 256) !== waterRes) { makeWater(q === 'high' ? 512 : 256); setSea(S.sea); updateSun(); }
    resize();
  }

  // sailing: steady heel (rad, + to starboard) and turn rate (rad/s, + to port)
  const SL = { heel: 0, turn: 0, cur: 0 };
  // motion
  const timer = new THREE.Timer(); let t = 0, visible = true;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(host);
  function frame() {
    requestAnimationFrame(frame);
    timer.update();
    if (!visible || document.hidden) return;
    step(Math.min(0.05, timer.getDelta()));
    controls.update();
    renderer.render(scene, camera);
  }
  function step(dt) {
    t += dt;
    water.material.uniforms.time.value += dt * (0.35 + S.sea * 0.12);
    const k = S.sea / 5, sizeF = Math.min(1, 40 / Math.max(10, L));
    SL.cur += (SL.heel - SL.cur) * Math.min(1, dt * 0.9);
    course.rotation.y += SL.turn * dt;
    holder.rotation.x = Math.sin(t * 0.55) * 0.05 * k * (0.4 + sizeF) + Math.sin(t * 0.21) * 0.01 * k + SL.cur;
    holder.rotation.z = Math.sin(t * 0.43 + 1) * 0.02 * k * (0.3 + sizeF);
    holder.position.y = Math.sin(t * 0.5) * 0.25 * k * (0.5 + sizeF);
    const sp = S.speed;
    wakeMat.opacity = Math.min(0.7, sp * 1.0); bowMat.opacity = Math.min(0.5, sp * 0.75);
    wakeMat.map.offset.x = Math.sin(t * 0.7) * 0.004 * sp; bowMat.map.offset.y = Math.sin(t * 2.1) * 0.01 * sp;
    if (ship) ship.userData.anim.forEach((a) => { a.o.rotation.y += dt * a.s; });
    holder.updateMatrixWorld(true);
    fx.update(dt);
  }

  function snapshot(scale = 2) {
    const pr = renderer.getPixelRatio(), w = host.clientWidth, h = host.clientHeight;
    renderer.setPixelRatio(Math.min(4, pr * scale));
    renderer.setSize(w, h, false);
    renderer.render(scene, camera);
    const url = renderer.domElement.toDataURL('image/png');
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false); renderer.render(scene, camera);
    return url;
  }

  updateSun(); setSea(S.sea); resize(); frame();
  return {
    renderer, scene, camera, controls, setShip, view, snapshot, setQuality, setSea, setSpeed, tick: step,
    sail(o = {}) { SL.heel = o.heel || 0; SL.turn = o.turn || 0; if (o.reset) { course.rotation.y = 0; SL.cur = 0; } },
    get sailing() { return SL; },
    play: (n) => fx.play(n), fxAvail: () => fx.avail(), get fx() { return fx; },
    // a raid seen from high and wide so the whole defence fits on screen
    raid(fates, o = {}) {
      SL.heel = 0; SL.turn = 0; course.rotation.y = 0; SL.cur = 0;
      const R0 = Math.max(700, L * 3.2); controls.maxDistance = Math.max(controls.maxDistance, R0 * 2.2);
      camera.position.set(-R0 * 0.32, R0 * 0.16, -R0 * 0.34); controls.target.set(R0 * 0.3, R0 * 0.02, R0 * 0.3); controls.update();
      fx.raid(fates, Object.assign({ R0 }, o));
    },
    salvo(n) { SL.heel = 0; SL.turn = 0; course.rotation.y = 0; SL.cur = 0; view('hero'); fx.salvo(n); },
    setSun(elev, azim) { S.elev = elev; if (azim != null) S.azim = azim; updateSun(); },
    autoRotate(on) { controls.autoRotate = on; },
    get state() { return S; }
  };
}
