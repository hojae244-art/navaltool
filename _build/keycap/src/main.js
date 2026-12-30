/*! Solid modelling: manifold-3d 4.0.0, Copyright The Manifold Authors, Apache License 2.0, https://github.com/elalish/manifold */
// /ship-keycap/ page: pick parts, colours and a letter, press the mast, download STL / 3MF.
import Module from 'manifold-3d/manifold.js';
import wasmBinary from 'manifold-3d/manifold.wasm';
import * as S from './ship.js';
import { LETTERS } from './glyphs.js';
import { meshOf, stl, threeMF, inspect } from './files.js';
import { createView } from './view.js';

const ko = document.documentElement.lang === 'ko', $ = (id) => document.getElementById(id);
const T = ko ? {
  sail: { skull: '해골 돛', heart: '하트 돛', star: '별 돛', double: '줄무늬 돛' },
  bow: { octopus: '문어', cannon: '대포', chest: '보물상자', parrot: '앵무새' },
  stern: { flag: '깃발', hat: '선장 모자', palm: '야자수', wheel: '조타륜' },
  slots: { hull: '배', trim: '난간·돛대', sail: '돛', mark: '돛 그림·글자', item: '장식', sea: '바다' },
  pal: ['산호 해적', '민트 바다', '딸기 우유', '유령선', '레몬', '포도', '숲속', '모래 해변'],
  none: '없음', own: '직접 고르기', making: '만드는 중…', nColors: (n) => `색 ${n}가지를 써요`, clicks: (n) => (n ? `딸깍 ${n}번` : '돛대 누르기'),
  ok: (q) => `✓ 파일 검사 통과: 구멍 없음, 조각 ${q.n}개, 전체 ${q.size} mm`, bad: '파일 검사에서 문제가 나와 내려받기를 멈췄어요. 다른 조합을 골라 주세요.',
  saved: '담았어요', full: '12개까지 담을 수 있어요. 하나를 지우고 다시 담아 주세요.', copied: '링크를 복사했어요', copyFail: '주소창의 링크를 복사해 주세요', del: '지우기', open: '불러오기', title: '딸깍 해적선', emptyTray: '마음에 드는 배를 담아 두고 비교해 보세요.', fail: '3D를 시작하지 못했어요. 다른 브라우저로 열어 주세요.',
} : {
  sail: { skull: 'Skull sail', heart: 'Heart sail', star: 'Star sail', double: 'Striped sail' },
  bow: { octopus: 'Octopus', cannon: 'Cannon', chest: 'Treasure', parrot: 'Parrot' },
  stern: { flag: 'Flag', hat: 'Captain hat', palm: 'Palm tree', wheel: 'Ship wheel' },
  slots: { hull: 'Ship', trim: 'Rail and mast', sail: 'Sail', mark: 'Sail picture', item: 'Extras', sea: 'Sea' },
  pal: ['Coral pirate', 'Mint sea', 'Strawberry', 'Ghost ship', 'Lemon', 'Grape', 'Forest', 'Sandy beach'],
  none: 'None', own: 'Pick your own', making: 'Building…', nColors: (n) => `Uses ${n} colours`, clicks: (n) => (n ? `${n} click${n > 1 ? 's' : ''}` : 'Press the mast'),
  ok: (q) => `✓ File check passed: no holes, ${q.n} pieces, ${q.size} mm overall`, bad: 'The file check found a problem, so the download was stopped. Please pick another combination.',
  saved: 'Kept', full: 'You can keep 12. Remove one first.', copied: 'Link copied', copyFail: 'Please copy the link from the address bar', del: 'Remove', open: 'Open', title: 'Clicky pirate ship', emptyTray: 'Keep ships you like here and compare them.', fail: 'Could not start 3D. Please try another browser.',
};
const OPTS = { sail: S.SAILS, bow: S.BOWS, stern: S.STERNS }, CSLOTS = ['hull', 'trim', 'sail', 'mark', 'item', 'sea'];
const FIXED = { white: '#ffffff', dark: '#20263c' }; // eyes, foam, windows
// hull, trim, sail, mark, item, sea. The first four need only four or five filaments with the eyes.
const PALS = [
  ['#e8593c', '#ffc94d', '#20263c', '#ffffff', '#58c08a', '#3fa9e0'],
  ['#4cc3ae', '#ffffff', '#20263c', '#ffffff', '#ff8a7a', '#4cc3ae'],
  ['#ff9eb5', '#ffffff', '#ffffff', '#e2476b', '#e2476b', '#bfe6fa'],
  ['#5b6378', '#20263c', '#ffffff', '#20263c', '#a6e34d', '#20263c'],
  ['#ffd447', '#ff8f3f', '#ffffff', '#ff8f3f', '#3fa9e0', '#3fa9e0'],
  ['#8d6be0', '#ffd447', '#ffffff', '#8d6be0', '#ff8fc0', '#5ec8ea'],
  ['#5a9e57', '#a8703f', '#fff3d6', '#5a9e57', '#e8593c', '#4cc3ae'],
  ['#b97a48', '#fff3d6', '#e8593c', '#fff3d6', '#5a9e57', '#5ec8ea'],
];
const SWATCH = ['#ffffff', '#fff3d6', '#ffd447', '#ffc94d', '#ff8f3f', '#e8593c', '#e2476b', '#ff9eb5', '#ff8fc0', '#8d6be0', '#3f5fd0', '#3fa9e0', '#bfe6fa', '#4cc3ae', '#58c08a', '#5a9e57', '#a6e34d', '#b97a48', '#8a93a3', '#5b6378', '#20263c'];

const st = { sail: 'skull', bow: 'octopus', stern: 'flag', letter: '', colors: [...PALS[0]], post: 2, socket: 2 };
const made = {};
let view = null, model = null, meshes = null, busy = 0, clicks = 0, slotOpen = 'hull', thumbs = {}, tray = [];

const colors = () => Object.assign({}, FIXED, Object.fromEntries(CSLOTS.map((k, i) => [k, st.colors[i]])));
const track = (n, p) => { try { if (window.ntTrack) window.ntTrack(n, p); } catch (e) { /* no analytics */ } };

/* ---------- link ---------- */
const enc = () => '#' + new URLSearchParams({ s: st.sail, b: st.bow, t: st.stern, l: st.letter, c: st.colors.map((c) => c.slice(1)).join('-'), p: st.post, k: st.socket });
function dec(hash) {
  const q = new URLSearchParams(hash.slice(1)), pick = (v, list, d) => (list.includes(v) ? v : d);
  st.sail = pick(q.get('s'), S.SAILS, st.sail); st.bow = pick(q.get('b'), S.BOWS, st.bow); st.stern = pick(q.get('t'), S.STERNS, st.stern);
  if (q.has('l')) st.letter = pick(q.get('l'), LETTERS, '');
  const c = (q.get('c') || '').split('-'); if (c.length === 6 && c.every((x) => /^[0-9a-f]{6}$/i.test(x))) st.colors = c.map((x) => '#' + x.toLowerCase());
  st.post = pick(+q.get('p'), [1, 2, 3], 2); st.socket = pick(+q.get('k'), [1, 2, 3], 2);
}
const keepLink = () => { try { history.replaceState(null, '', enc()); } catch (e) { /* embedded preview */ } };

/* ---------- model ---------- */
const later = () => new Promise((r) => setTimeout(r, 20));
async function rebuild(bounce) {
  const me = ++busy; $('kcBusy').hidden = false; await later(); if (me !== busy) return;
  // only the half that changed is built again
  const want = { body: [st.bow, st.stern, st.socket].join(), mast: [st.sail, st.letter, st.post].join() }, make = { body: S.buildBody, mast: S.buildMast };
  model = model || {}; meshes = meshes || {};
  for (const k of ['body', 'mast']) if (made[k] !== want[k]) {
    const next = make[k](st, { post: st.post, socket: st.socket }); if (model[k]) S.freeHalf(model[k]);
    model[k] = next; made[k] = want[k]; meshes[k] = next.parts.map((p) => ({ slot: p.slot, mesh: meshOf(p.m) }));
  }
  view.show(meshes, colors(), bounce); $('kcBusy').hidden = true;
}
/** Files are checked again here, on the exact triangles the person downloads. */
function sheet(which) {
  if (which === 'test') return { list: S.testPieces().map((m) => { const mesh = meshOf(m); m.delete(); return { mesh }; }) };
  const list = [];
  for (const k of which === 'mast' ? ['mast'] : ['body', 'mast']) {
    const dx = k === 'mast' && which !== 'mast' ? 28 : 0, move = (mesh) => { for (let i = 0; i < mesh.v.length; i += 3) mesh.v[i] += dx; return mesh; };
    list.push({ name: k === 'mast' ? 'mast keycap' : 'ship', mesh: move(meshOf(model[k].whole)), parts: model[k].parts.map((p) => ({ name: p.slot, color: colors()[p.slot], mesh: move(meshOf(p.m)) })) });
  }
  return { list };
}
function join(list) {
  let nv = 0, nt = 0; for (const { mesh } of list) { nv += mesh.v.length; nt += mesh.t.length; }
  const v = new Float32Array(nv), t = new Uint32Array(nt); let a = 0, b = 0;
  for (const { mesh } of list) { v.set(mesh.v, a); for (let i = 0; i < mesh.t.length; i++) t[b + i] = mesh.t[i] + a / 3; a += mesh.v.length; b += mesh.t.length; }
  return { v, t };
}
async function download(which, type) {
  if (!model || !model.mast) return;
  const out = $('kcCheck'); out.hidden = false; out.className = 'kc-check'; out.textContent = T.making; await later();
  const { list } = sheet(which), res = list.map((o) => inspect(o.mesh)), parts = list.flatMap((o) => o.parts || []).map((p) => inspect(p.mesh));
  if (res.some((q) => q.bad || q.pieces !== 1) || parts.some((q) => q.bad)) { out.classList.add('bad'); out.textContent = T.bad; track('kc_check_fail'); return; }
  const all = join(list), q = inspect(all);
  const data = type === '3mf' ? threeMF(list, 'Pirate ship') : stl(all);
  const name = which === 'test' ? 'keycap-fit-test.stl' : `pirate-ship-${which === 'mast' ? 'mast-' : ''}${st.sail}-${st.bow}-${st.stern}.${type}`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: type === '3mf' ? 'model/3mf' : 'model/stl' })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  out.classList.add('ok'); out.textContent = T.ok({ n: list.length, size: q.size.map((x) => x.toFixed(0)).join(' × ') }); track('kc_download', { what: which, type });
}

/* ---------- click sound ---------- */
let ac = null, mute = false;
function clack(down) {
  if (mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const n = ac.sampleRate * 0.03, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.12));
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = down ? 2300 : 3400; f.Q.value = 1.2; g.gain.value = down ? 0.9 : 0.5;
    s.connect(f); f.connect(g); g.connect(ac.destination); s.start();
  } catch (e) { /* sound is optional */ }
}
function press() { if (!view || !model || !model.mast) return; view.press(); clack(true); setTimeout(() => clack(false), 130); clicks++; $('kcCount').textContent = T.clicks(clicks); if (navigator.vibrate) navigator.vibrate(12); }

/* ---------- panel ---------- */
const btn = (html, on, f, cls = '', label = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls + (on ? ' on' : ''); b.innerHTML = html; b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (label) { b.title = label; b.setAttribute('aria-label', label); } b.onclick = f; return b; };
function drawOpts() {
  for (const k of ['sail', 'bow', 'stern']) $('kc_' + k).replaceChildren(...OPTS[k].map((o) => btn(`<span class="kc-th">${thumbs[o] ? `<img src="${thumbs[o]}" alt="">` : ''}</span><b>${T[k][o]}</b>`, st[k] === o, () => { st[k] = o; changed(true); view.look(k); }, 'kc-opt')));
  const L = (c) => btn(c || T.none, st.letter === c, () => { st.letter = c; changed(true); view.look('sail'); }, 'kc-l' + (c ? '' : ' kc-none'));
  const isKo = (c) => c >= 'ㄱ', isNum = (c) => c < 'A';
  const groups = [LETTERS.filter(isKo), LETTERS.filter((c) => !isKo(c) && !isNum(c)), LETTERS.filter(isNum)]; if (!ko) groups.push(groups.shift());
  $('kc_letter').replaceChildren(L(''), ...groups.map((g) => { const d = document.createElement('div'); d.className = 'kc-ls'; d.append(...g.map(L)); return d; }));
}
function drawColors() {
  const same = (p) => p.every((c, i) => c === st.colors[i]);
  $('kcPals').replaceChildren(...PALS.map((p, i) => btn(`<i style="background:linear-gradient(90deg,${[0, 1, 2, 4, 5].map((j, n) => `${p[j]} ${n * 20}% ${n * 20 + 20}%`).join(',')})"></i>${T.pal[i]}`, same(p), () => { st.colors = [...p]; recolor(); }, 'kc-pal')));
  $('kcSlots').replaceChildren(...CSLOTS.map((k, i) => btn(`<i style="background:${st.colors[i]}"></i>${T.slots[k]}`, slotOpen === k, () => { slotOpen = k; drawColors(); }, 'kc-slot')));
  const i = CSLOTS.indexOf(slotOpen), own = document.createElement('label'); own.className = 'kc-own'; own.innerHTML = `<input type="color" value="${st.colors[i]}" data-nostate>${T.own}`;
  own.firstChild.oninput = (e) => { st.colors[i] = e.target.value; view.paint(colors()); }; own.firstChild.onchange = () => recolor();
  $('kcSwatch').replaceChildren(...SWATCH.map((c) => btn('', st.colors[i] === c, () => { st.colors[i] = c; recolor(); }, 'kc-sw', c)), own);
  [...$('kcSwatch').querySelectorAll('.kc-sw')].forEach((b, j) => { b.style.background = SWATCH[j]; });
  $('kcNcol').textContent = T.nColors(new Set(Object.values(colors())).size);
}
function drawFit() { for (const k of ['post', 'socket']) $('kc_' + k).querySelectorAll('button').forEach((b) => { const on = +b.dataset.v === st[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
function recolor() { view.paint(colors()); drawColors(); keepLink(); clearTimeout(recolor.t); recolor.t = setTimeout(makeThumbs, 250); }
function changed(bounce) { drawOpts(); drawFit(); keepLink(); $('kcCheck').hidden = true; return rebuild(bounce); }

let thumbRun = 0;
async function makeThumbs() {
  const me = ++thumbRun;
  for (const k of ['sail', 'bow', 'stern']) for (const o of OPTS[k]) {
    await later(); if (me !== thumbRun) return;
    thumbs[o] = view.thumb(S.piece(k, o).map((p) => ({ slot: p.slot, mesh: meshOf(p.m) })), colors(), k);
    const im = $('kc_' + k).children[OPTS[k].indexOf(o)].querySelector('.kc-th'); im.innerHTML = `<img src="${thumbs[o]}" alt="">`;
  }
}

/* ---------- tray ---------- */
const TK = 'nt_kc_tray';
function drawTray() {
  $('kcTray').replaceChildren(...(tray.length ? tray.map((x, i) => {
    const d = document.createElement('div'); d.className = 'kc-kept';
    d.append(btn(`<img src="${x.img}" alt="">`, false, () => { dec(x.h); recolor(); changed(true); view.look('front'); }, '', T.open + ' ' + (i + 1)), btn('✕', false, () => { tray.splice(i, 1); saveTray(); }, 'kc-x', T.del)); return d;
  }) : [Object.assign(document.createElement('p'), { className: 'hint', textContent: T.emptyTray })]));
}
function saveTray() { try { localStorage.setItem(TK, JSON.stringify(tray)); } catch (e) { /* private mode */ } drawTray(); }
function toast(s) { const t = $('kcToast'); t.textContent = s; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2200); }

const any = (a, not) => { const l = a.filter((x) => x !== not); return l[Math.floor(Math.random() * l.length)]; };
function surprise() {
  for (const k in OPTS) st[k] = any(OPTS[k], st[k]);
  const now = PALS.findIndex((p) => p.every((c, i) => c === st.colors[i])); st.colors = [...any(PALS, PALS[now])];
  recolor(); changed(true); view.look('front'); track('kc_random');
}

async function start() {
  try { if (location.hash.length > 3) dec(location.hash); } catch (e) { /* broken link: defaults */ }
  try { tray = JSON.parse(localStorage.getItem(TK) || '[]').filter((x) => x && typeof x.h === 'string' && /^data:image\//.test(x.img)).slice(0, 12); } catch (e) { tray = []; }
  drawOpts(); drawColors(); drawFit(); drawTray(); $('kcCount').textContent = T.clicks(0);
  try {
    const w = await Module({ wasmBinary, locateFile: (f) => f }); w.setup(); S.setup(w);
    view = createView($('kcView'), press); view.setSwitch(meshOf(S.switchSolid()), S.CAP_REST, S.TRAVEL);
    await rebuild(true); $('kcRoot').classList.add('ready'); makeThumbs();
  } catch (e) { console.error(e); $('kcBusy').hidden = false; $('kcBusy').textContent = T.fail; return; }
  document.querySelectorAll('[data-kcview]').forEach((b) => { b.onclick = () => view.look(b.dataset.kcview); });
  document.querySelectorAll('[data-dl]').forEach((b) => { b.onclick = async () => { const [a, t] = b.dataset.dl.split('.'); b.disabled = true; try { await download(a, t); } finally { b.disabled = false; } }; });
  for (const k of ['post', 'socket']) $('kc_' + k).querySelectorAll('button').forEach((b) => { b.onclick = () => { st[k] = +b.dataset.v; changed(false); }; });
  $('kcRandom').onclick = surprise; $('kcPress').onclick = press;
  $('kcMute').onclick = () => { mute = !mute; $('kcMute').textContent = mute ? '🔇' : '🔊'; $('kcMute').setAttribute('aria-pressed', mute); };
  $('kcKeep').onclick = () => { if (tray.length >= 12) return toast(T.full); tray.unshift({ h: enc(), img: view.photo(220) }); saveTray(); toast(T.saved); };
  $('kcLink').onclick = async () => { keepLink(); try { await navigator.clipboard.writeText(location.href.split('#')[0] + enc()); toast(T.copied); } catch (e) { toast(T.copyFail); } };
  window.addEventListener('hashchange', () => { dec(location.hash); drawColors(); view.paint(colors()); changed(true); });
}
const tabs = document.querySelectorAll('[data-kctab]');
tabs.forEach((b) => { b.onclick = () => { tabs.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); }); document.querySelectorAll('[data-kcpane]').forEach((p) => { p.hidden = p.dataset.kcpane !== b.dataset.kctab; }); if (view && ['sail', 'bow', 'stern'].includes(b.dataset.kctab)) view.look(b.dataset.kctab); else if (view) view.look('front'); }; });
start();
