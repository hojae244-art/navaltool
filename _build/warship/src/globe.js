// Ship Globe: a low-poly 3D world with simulated traffic on real trade routes, and your own ship on a voyage.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DETAIL, LAND_BITS, PORTS, ROUTES } from './globe-data.js';

const ko = document.documentElement.lang === 'ko';
const $ = (id) => document.getElementById(id);
const loc = ko ? 'ko-KR' : 'en-US';
const f = (x, d = 0) => x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d });
const host = $('glView');

const TYPES = {
  container: { en: 'Container ship', ko: '컨테이너선', e: '📦', hull: 0x1d4e89, len: 1, w: 0.15 },
  cruise: { en: 'Cruise ship', ko: '크루즈선', e: '🛳️', hull: 0xffffff, len: 0.9, w: 0.14 },
  tanker: { en: 'Oil tanker', ko: '유조선', e: '🛢️', hull: 0x9f1d1d, len: 0.85, w: 0.17 },
  bulk: { en: 'Bulk carrier', ko: '벌크선', e: '🚢', hull: 0x7c4a12, len: 0.8, w: 0.16 },
  lng: { en: 'LNG carrier', ko: 'LNG 운반선', e: '🔵', hull: 0x2b4c7e, len: 0.85, w: 0.15 },
  carrier: { en: 'Aircraft carrier', ko: '항공모함', e: '✈️', hull: 0x6b7280, len: 0.85, w: 0.2 },
  frigate: { en: 'Frigate', ko: '호위함', e: '⚓', hull: 0x7b8794, len: 0.5, w: 0.11 },
  tug: { en: 'Tugboat', ko: '예인선', e: '🛟', hull: 0xea580c, len: 0.3, w: 0.14 }
};
const T = ko ? {
  sim: '시뮬레이션: 실제 실시간 위치가 아니라 주요 항로 위의 평소 교통을 흉내 낸 배들이에요.', day: '항해', of: '/', days: '일', nm: '해리',
  dist: '항해 거리', sea: '바다 위', at: '속력', arrive: '도착!', follow: '따라가기', free: '자유 시점', play: '▶ 출항', pause: '❚❚ 정지', again: '↺ 다시',
  myship: '내 배', from: '출발', to: '도착', saved: '사진 저장됨 ✓', copied: '링크 복사됨 ✓', nogl: '이 브라우저는 3D(WebGL)를 지원하지 않아요.'
} : {
  sim: 'Simulation: these ships are not live positions. They imitate typical traffic on major trade routes.', day: 'Day', of: 'of', days: 'days', nm: 'nm',
  dist: 'Distance', sea: 'At sea', at: 'Speed', arrive: 'Arrived!', follow: 'Follow', free: 'Free view', play: '▶ Set sail', pause: '❚❚ Pause', again: '↺ Again',
  myship: 'My ship', from: 'From', to: 'To', saved: 'Picture saved ✓', copied: 'Link copied ✓', nogl: '3D needs WebGL, which this browser does not offer.'
};
const pname = (k) => (PORTS[k] ? PORTS[k][ko ? 1 : 0] : k);

// ---------- maths ----------
const rad = (d) => (d * Math.PI) / 180;
function v3(lon, lat, r = 1) { const la = rad(lat), lo = rad(lon); return new THREE.Vector3(r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), -r * Math.cos(la) * Math.sin(lo)); }
function hash3(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }
function noise(p) { // smooth-ish value noise from layered sines, good enough for low-poly hills
  return (Math.sin(p.x * 7.3 + p.y * 2.1) * Math.cos(p.z * 6.1 - p.x * 1.7) + 0.6 * Math.sin(p.y * 13.7 + p.z * 4.3) * Math.cos(p.x * 11.3) + 0.35 * Math.sin(p.z * 23.1 + p.x * 17.9 + p.y * 5.3)) / 1.95;
}

// ---------- renderer ----------
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { host.classList.add('nogl'); throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.prepend(renderer.domElement); renderer.domElement.className = 'gl-canvas';
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
camera.position.copy(v3(127, 25, 3.2));
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enablePan = false; controls.minDistance = 1.25; controls.maxDistance = 5; controls.rotateSpeed = 0.5; controls.zoomSpeed = 0.8;
scene.add(new THREE.HemisphereLight(0xeaf7ff, 0x7a9a6a, 2.3));
const sun = new THREE.DirectionalLight(0xfff4e0, 2.0); sun.position.set(3, 4, 5); scene.add(sun);

// ---------- globe ----------
const geo = new THREE.IcosahedronGeometry(1, DETAIL);
const pos = geo.attributes.position, nV = pos.count, nF = nV / 3;
const bits = Uint8Array.from(atob(LAND_BITS), (c) => c.charCodeAt(0));
const isLandF = (fi) => (bits[fi >> 3] >> (fi & 7)) & 1;
const key = (i) => `${Math.round(pos.getX(i) * 1e5)},${Math.round(pos.getY(i) * 1e5)},${Math.round(pos.getZ(i) * 1e5)}`;
const vid = new Int32Array(nV), keys = new Map(); let nU = 0;
for (let i = 0; i < nV; i++) { const k = key(i); let u = keys.get(k); if (u === undefined) { u = nU++; keys.set(k, u); } vid[i] = u; }
const landCnt = new Uint8Array(nU), allCnt = new Uint8Array(nU);
for (let fi = 0; fi < nF; fi++) for (let j = 0; j < 3; j++) { const u = vid[fi * 3 + j]; allCnt[u]++; if (isLandF(fi)) landCnt[u]++; }
const height = new Float32Array(nU), tmp = new THREE.Vector3();
for (let i = 0; i < nV; i++) {
  const u = vid[i]; if (height[u]) continue;
  tmp.fromBufferAttribute(pos, i).normalize();
  if (landCnt[u] === 0) height[u] = 1;
  else if (landCnt[u] < allCnt[u]) height[u] = 1.004;
  else { const n = Math.max(0, noise(tmp)); height[u] = 1.008 + n * n * 0.03 + hash3(tmp.x, tmp.y, tmp.z) * 0.003; }
}
const col = new Float32Array(nV * 3), C = new THREE.Color();
const PAL = { deep: [0x3fa9ec, 0x4ab2f0, 0x369fe4], shallow: [0x7ad8f2, 0x8ee0f5, 0x6bd0ef], sand: [0xf3d9a4, 0xeccb8c], grass: [0x8fd46a, 0x7ccb5a, 0x9ddb74, 0x74c254], forest: [0x58a84a, 0x63b352], rock: [0xa3a8ae, 0x8f959c], snow: [0xf4f8fb, 0xe6eef4], desert: [0xe8c47e, 0xddb46c] };
const pick = (arr, s) => arr[Math.floor(s * arr.length) % arr.length];
const treeFaces = [];
for (let fi = 0; fi < nF; fi++) {
  let hMax = 0, mixed = false, shore = false;
  const m = new THREE.Vector3();
  for (let j = 0; j < 3; j++) { const i = fi * 3 + j, u = vid[i]; tmp.fromBufferAttribute(pos, i).normalize(); m.add(tmp); const h = height[u]; tmp.multiplyScalar(h); pos.setXYZ(i, tmp.x, tmp.y, tmp.z); hMax = Math.max(hMax, h); if (landCnt[u] && landCnt[u] < allCnt[u]) mixed = true; if (landCnt[u]) shore = true; }
  m.normalize();
  const lat = (Math.asin(m.y) * 180) / Math.PI, lon = (Math.atan2(-m.z, m.x) * 180) / Math.PI, s = hash3(m.x * 3, m.y * 3, m.z * 3);
  let hex;
  if (!isLandF(fi)) hex = shore ? pick(PAL.shallow, s) : pick(PAL.deep, s);
  else if (Math.abs(lat) > 64 || lat < -58) hex = pick(PAL.snow, s);
  else if (hMax > 1.028) hex = Math.abs(lat) > 30 && hMax > 1.033 ? pick(PAL.snow, s) : pick(PAL.rock, s);
  else if (mixed) hex = pick(PAL.sand, s);
  else if ((lat > 14 && lat < 33 && lon > -16 && lon < 60) || (lat > -31 && lat < -19 && lon > 118 && lon < 142) || (lat > 36 && lat < 48 && lon > 55 && lon < 110)) hex = pick(PAL.desert, s);
  else { hex = Math.abs(lat) < 12 ? pick(PAL.forest, s) : pick(PAL.grass, s); if (s > 0.35) treeFaces.push(fi); }
  C.setHex(hex); C.convertSRGBToLinear();
  for (let j = 0; j < 3; j++) { col[(fi * 3 + j) * 3] = C.r; col[(fi * 3 + j) * 3 + 1] = C.g; col[(fi * 3 + j) * 3 + 2] = C.b; }
}
geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
geo.computeVertexNormals();
const globe = new THREE.Group(); scene.add(globe);
globe.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85, metalness: 0 })));
// glow
globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.09, 48, 32), new THREE.MeshBasicMaterial({ color: 0x9fe3ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false })));

// trees
(function trees() {
  const cone = new THREE.ConeGeometry(0.0038, 0.011, 5); cone.translate(0, 0.0055, 0);
  const ball = new THREE.IcosahedronGeometry(0.0042, 0); ball.translate(0, 0.0045, 0);
  const n = Math.min(2600, treeFaces.length);
  const pines = new THREE.InstancedMesh(cone, new THREE.MeshStandardMaterial({ color: 0x2f7d32, flatShading: true }), n);
  const rounds = new THREE.InstancedMesh(ball, new THREE.MeshStandardMaterial({ color: 0x5fb548, flatShading: true }), n);
  const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), M = new THREE.Matrix4(), S = new THREE.Vector3();
  let a = 0, b = 0;
  for (let k = 0; k < n; k++) {
    const fi = treeFaces[Math.floor(hash3(k, 1.7, 3.1) * treeFaces.length)];
    const p = new THREE.Vector3(); for (let j = 0; j < 3; j++) p.add(tmp.fromBufferAttribute(pos, fi * 3 + j)); p.divideScalar(3);
    const nrm = p.clone().normalize(); q.setFromUnitVectors(up, nrm); const sc = 0.7 + hash3(k, 2, 9) * 0.7; S.set(sc, sc, sc);
    M.compose(p, q, S);
    const lat = (Math.asin(nrm.y) * 180) / Math.PI;
    if (Math.abs(lat) > 40 || hash3(k, 5, 5) > 0.5) pines.setMatrixAt(a++, M); else rounds.setMatrixAt(b++, M);
  }
  pines.count = a; rounds.count = b; globe.add(pines, rounds);
})();
// clouds
const clouds = new THREE.Group(); globe.add(clouds);
(function () {
  const g = new THREE.IcosahedronGeometry(0.02, 0), m = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, transparent: true, opacity: 0.92 });
  for (let k = 0; k < 46; k++) {
    const c = new THREE.Group(), lon = hash3(k, 1, 2) * 360 - 180, lat = (hash3(k, 3, 4) - 0.5) * 130;
    for (let j = 0; j < 4; j++) { const b = new THREE.Mesh(g, m); b.position.set((j - 1.5) * 0.022, hash3(k, j, 7) * 0.008, (hash3(j, k, 1) - 0.5) * 0.02); b.scale.setScalar(0.7 + hash3(k, j, 3) * 0.7); c.add(b); }
    c.position.copy(v3(lon, lat, 1.075)); c.lookAt(0, 0, 0); clouds.add(c);
  }
})();

// ---------- ships ----------
function shipModel(type, scale) {
  const t = TYPES[type], L = 0.03 * t.len * scale, W = L * t.w * 1.6, H = W * 0.55, g = new THREE.Group();
  const sh = new THREE.Shape(); sh.moveTo(-L / 2, -W / 2); sh.lineTo(L * 0.25, -W / 2); sh.quadraticCurveTo(L * 0.45, -W / 2, L / 2, 0); sh.quadraticCurveTo(L * 0.45, W / 2, L * 0.25, W / 2); sh.lineTo(-L / 2, W / 2); sh.closePath();
  const hullG = new THREE.ExtrudeGeometry(sh, { depth: H, bevelEnabled: false }); hullG.rotateX(-Math.PI / 2);
  const mat = (c) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.7 });
  g.add(new THREE.Mesh(hullG, mat(t.hull)));
  const box = (x, y, z, w, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); g.add(m); return m; };
  const top = H;
  if (type === 'container') { const cs = [0xe63946, 0xf4a261, 0x2a9d8f, 0xe9c46a, 0x457b9d]; for (let i = 0; i < 6; i++) box(-L * 0.25 + i * L * 0.11, top + H * 0.45, 0, L * 0.1, H * 0.9, W * 0.85, cs[i % cs.length]); box(-L * 0.42, top + H * 0.9, 0, L * 0.08, H * 1.8, W * 0.8, 0xffffff); }
  else if (type === 'cruise') { box(-L * 0.05, top + H * 0.6, 0, L * 0.75, H * 1.2, W * 0.85, 0xffffff); box(-L * 0.08, top + H * 1.5, 0, L * 0.6, H * 0.6, W * 0.75, 0xf8fafc); box(-L * 0.25, top + H * 2.1, 0, L * 0.08, H * 0.8, W * 0.3, 0x0ea5e9); }
  else if (type === 'tanker' || type === 'bulk') { box(-L * 0.4, top + H * 0.8, 0, L * 0.12, H * 1.6, W * 0.85, 0xffffff); if (type === 'bulk') for (let i = 0; i < 5; i++) box(-L * 0.2 + i * L * 0.12, top + H * 0.12, 0, L * 0.09, H * 0.24, W * 0.7, 0x9a6b2f); else box(L * 0.05, top + H * 0.08, 0, L * 0.7, H * 0.16, W * 0.12, 0x6b7280); }
  else if (type === 'lng') { box(-L * 0.42, top + H * 0.8, 0, L * 0.1, H * 1.6, W * 0.8, 0xffffff); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(W * 0.42, 8, 6), mat(0xf1f5f9)); s.position.set(-L * 0.22 + i * L * 0.16, top + W * 0.1, 0); g.add(s); } }
  else if (type === 'carrier') { box(0, top + H * 0.15, -W * 0.08, L * 1.02, H * 0.3, W * 1.35, 0x8b939c); box(L * 0.05, top + H * 0.9, W * 0.45, L * 0.12, H * 1.3, W * 0.18, 0x6b7280); }
  else if (type === 'frigate') { box(-L * 0.05, top + H * 0.7, 0, L * 0.35, H * 1.4, W * 0.7, 0x9aa5b1); box(-L * 0.05, top + H * 1.9, 0, L * 0.06, H * 1.2, W * 0.2, 0x9aa5b1); box(L * 0.3, top + H * 0.3, 0, L * 0.06, H * 0.5, W * 0.3, 0x8a94a0); }
  else { box(-L * 0.05, top + H * 0.7, 0, L * 0.35, H * 1.4, W * 0.7, 0xffffff); }
  return g;
}
function routeGeom(r) {
  const P = r.pts.map(([lo, la]) => v3(lo, la, 1.003)), cum = [0];
  for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
  return { P, cum, len: cum[cum.length - 1] };
}
ROUTES.forEach((r) => { r.g = routeGeom(r); });
const UP = new THREE.Vector3(), FWD = new THREE.Vector3(), RT = new THREE.Vector3(), MB = new THREE.Matrix4();
function placeOn(obj, g, s, dir, lift = 0) { // s in [0,1]
  const d = Math.max(0, Math.min(1, s)) * g.len; let i = 1; while (i < g.cum.length - 1 && g.cum[i] < d) i++;
  const t = (d - g.cum[i - 1]) / Math.max(1e-9, g.cum[i] - g.cum[i - 1]);
  obj.position.lerpVectors(g.P[i - 1], g.P[i], t).normalize().multiplyScalar(1.003 + lift);
  UP.copy(obj.position).normalize(); FWD.subVectors(g.P[i], g.P[i - 1]).multiplyScalar(dir);
  FWD.sub(UP.clone().multiplyScalar(FWD.dot(UP))).normalize(); RT.crossVectors(UP, FWD).normalize();
  MB.makeBasis(FWD, UP, RT.negate()); obj.quaternion.setFromRotationMatrix(MB);
}
// route lines (faint) for context
const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
ROUTES.forEach((r) => globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(r.g.P.map((p) => p.clone().multiplyScalar(1.0005))), lineMat)));
// traffic
const traffic = [], W8 = [['container', 40], ['tanker', 20], ['bulk', 20], ['cruise', 7], ['lng', 8], ['tug', 5]];
const wsum = W8.reduce((a, b) => a + b[1], 0);
for (let k = 0; k < 80; k++) {
  let x = hash3(k, 9, 2) * wsum, type = 'container'; for (const [t, w] of W8) { if ((x -= w) < 0) { type = t; break; } }
  const r = ROUTES[Math.floor(hash3(k, 4, 8) * ROUTES.length)], m = shipModel(type, 0.8);
  const o = { m, r, s: hash3(k, 6, 1), dir: hash3(k, 2, 2) > 0.5 ? 1 : -1, v: (0.006 + hash3(k, 7, 3) * 0.006) * (1 / Math.max(0.3, r.g.len)), type };
  m.userData.o = o; globe.add(m); traffic.push(o);
}
// my ship
let my = null, myRoute = ROUTES[0], myType = 'container', myName = ko ? '한바다' : 'Sea Breeze', kn = 16, prog = 0, playing = false, follow = true;
const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 40), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }));
ring.rotation.x = -Math.PI / 2;
const myLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffd166 })); globe.add(myLine);
const label = document.createElement('div'); label.className = 'gl-label'; host.appendChild(label);
const ends = [document.createElement('div'), document.createElement('div')]; ends.forEach((e) => { e.className = 'gl-port'; host.appendChild(e); });
function buildMy() {
  if (my) globe.remove(my);
  my = shipModel(myType, 1.9); my.add(ring); globe.add(my);
  myLine.geometry.dispose(); myLine.geometry = new THREE.BufferGeometry().setFromPoints(myRoute.g.P.map((p) => p.clone().multiplyScalar(1.0012)));
  placeOn(my, myRoute.g, prog, 1, 0.0005);
  label.innerHTML = `<b>${TYPES[myType].e} ${esc(myName)}</b><span id="glLabSub"></span>`;
  ends[0].textContent = pname(myRoute.a); ends[1].textContent = pname(myRoute.b);
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- UI ----------
const typeBox = $('glTypes');
typeBox.innerHTML = Object.entries(TYPES).map(([k, t]) => `<button type="button" data-t="${k}">${t.e} ${ko ? t.ko : t.en}</button>`).join('');
const sel = $('glRoute');
sel.innerHTML = ROUTES.map((r, i) => `<option value="${i}">${pname(r.a)} → ${pname(r.b)} (${f(r.nm)} ${T.nm})</option>`).join('');
function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.get('t') && TYPES[p.get('t')]) myType = p.get('t');
  const r = ROUTES.findIndex((x) => `${x.a}-${x.b}` === p.get('r')); if (r >= 0) myRoute = ROUTES[r];
  if (p.get('n')) myName = p.get('n').slice(0, 24);
  if (+p.get('k')) kn = Math.max(8, Math.min(30, +p.get('k')));
}
function writeHash() { const p = new URLSearchParams({ t: myType, r: `${myRoute.a}-${myRoute.b}`, n: myName, k: kn }); history.replaceState(null, '', '#' + p.toString()); }
function syncUI() {
  typeBox.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.t === myType));
  sel.value = ROUTES.indexOf(myRoute); $('glName').value = myName; $('glKn').value = kn; $('glKnOut').textContent = kn;
  stats();
}
function stats() {
  const days = myRoute.nm / (kn * 24), d = Math.min(days, prog * days);
  $('glStats').innerHTML = `<div class="stat hl"><b>${f(myRoute.nm)} ${T.nm}</b><span>${T.dist}</span></div><div class="stat"><b>${f(days, 1)} ${T.days}</b><span>${T.sea} · ${kn} kn</span></div>`;
  $('glProg').style.width = (prog * 100).toFixed(1) + '%';
  $('glDay').textContent = prog >= 1 ? T.arrive : `${T.day} ${f(Math.floor(d) + 1)} ${T.of} ${f(Math.ceil(days))}`;
  const sub = $('glLabSub'); if (sub) sub.textContent = prog >= 1 ? T.arrive : `${pname(myRoute.a)} → ${pname(myRoute.b)} · ${Math.round(prog * 100)}%`;
}
typeBox.addEventListener('click', (e) => { const b = e.target.closest('button[data-t]'); if (!b) return; myType = b.dataset.t; buildMy(); syncUI(); writeHash(); track('globe_type', { ship: myType }); });
sel.addEventListener('change', () => { myRoute = ROUTES[+sel.value]; prog = 0; buildMy(); syncUI(); writeHash(); setPlaying(true); follow = true; syncFollow(); track('globe_route'); });
$('glName').addEventListener('input', (e) => { myName = e.target.value.slice(0, 24) || (ko ? '한바다' : 'Sea Breeze'); label.querySelector('b').textContent = `${TYPES[myType].e} ${myName}`; writeHash(); });
$('glKn').addEventListener('input', (e) => { kn = +e.target.value; $('glKnOut').textContent = kn; stats(); writeHash(); });
const playBtn = $('glPlay');
function setPlaying(v) { playing = v; if (prog >= 1 && v) prog = 0; playBtn.textContent = playing ? T.pause : prog >= 1 ? T.again : T.play; }
playBtn.addEventListener('click', () => { setPlaying(!playing); if (playing) track('globe_play'); });
const followBtn = $('glFollow');
function syncFollow() { followBtn.textContent = follow ? T.free : T.follow; followBtn.classList.toggle('on', follow); }
followBtn.addEventListener('click', () => { follow = !follow; syncFollow(); });
controls.addEventListener('start', () => { if (follow) { follow = false; syncFollow(); } });
$('glPng').addEventListener('click', () => { renderer.render(scene, camera); const a = document.createElement('a'); a.href = renderer.domElement.toDataURL('image/png'); a.download = 'my-ship-voyage.png'; a.click(); track('export_png'); });
$('glShare').addEventListener('click', () => { writeHash(); const url = location.href; if (navigator.share) navigator.share({ title: document.title, url }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => { const b = $('glShare'), o = b.textContent; b.textContent = T.copied; setTimeout(() => (b.textContent = o), 1800); }); track('share_link'); });
$('glFull').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) host.requestFullscreen(); });
$('glSim').textContent = T.sim;
function track(n, x) { if (window.ntTrack) window.ntTrack(n, x); }

// tap a traffic ship to see what it is
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), tip = document.createElement('div'); tip.className = 'gl-tip'; host.appendChild(tip);
renderer.domElement.addEventListener('click', (e) => {
  const r = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera); ray.params.Line = { threshold: 0 };
  const hits = ray.intersectObjects(traffic.map((o) => o.m), true);
  if (!hits.length) { tip.style.display = 'none'; return; }
  let o = hits[0].object; while (o && !o.userData.o) o = o.parent; if (!o) return;
  const d = o.userData.o, a = d.dir > 0 ? d.r.a : d.r.b, b = d.dir > 0 ? d.r.b : d.r.a, t = TYPES[d.type];
  tip.innerHTML = `<b>${t.e} ${ko ? t.ko : t.en}</b><span>${pname(a)} → ${pname(b)}</span><i>${ko ? '시뮬레이션' : 'simulated'}</i>`;
  tip.style.display = 'block'; tip.style.left = e.clientX - r.left + 'px'; tip.style.top = e.clientY - r.top + 'px';
});

// ---------- loop ----------
function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(host); resize();
const timer = new THREE.Timer(); const sv = new THREE.Vector3(), camDir = new THREE.Vector3();
let visible = true; new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(host);
function project(el, p) {
  sv.copy(p).applyMatrix4(globe.matrixWorld); camDir.copy(camera.position).normalize();
  const front = sv.clone().normalize().dot(camDir) > 0.15; sv.project(camera);
  el.style.display = front ? 'block' : 'none';
  el.style.transform = `translate(-50%,-100%) translate(${((sv.x + 1) / 2) * host.clientWidth}px,${((1 - sv.y) / 2) * host.clientHeight - 14}px)`;
}
let lastStats = 0;
renderer.setAnimationLoop((ts) => {
  if (!visible) return;
  timer.update(ts); const dt = Math.min(0.05, timer.getDelta());
  traffic.forEach((o) => { o.s += o.v * dt * o.dir; if (o.s > 1) o.s -= 1; if (o.s < 0) o.s += 1; placeOn(o.m, o.r.g, o.s, o.dir); });
  if (playing) { prog = Math.min(1, prog + (dt / 45) * (kn / 16) * Math.min(1.6, Math.max(0.6, 10000 / myRoute.nm))); if (prog >= 1) setPlaying(false); }
  if (my) placeOn(my, myRoute.g, prog, 1, 0.0005);
  ring.material.opacity = 0.6 + 0.35 * Math.sin(ts / 300);
  clouds.rotation.y += dt * 0.004;
  if (follow && my) { const dist = camera.position.length(); const target = my.position.clone().normalize().multiplyScalar(Math.min(dist, 2.1)); camera.position.lerp(target, 0.04); }
  controls.update(); renderer.render(scene, camera);
  if (my) { project(label, my.position.clone().multiplyScalar(1.02)); project(ends[0], myRoute.g.P[0]); project(ends[1], myRoute.g.P[myRoute.g.P.length - 1]); }
  if (ts - lastStats > 400) { lastStats = ts; stats(); }
});

readHash(); buildMy(); syncUI(); syncFollow(); setPlaying(true);
camera.position.copy(my.position.clone().normalize().multiplyScalar(2.6));
