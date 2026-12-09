// Warship Builder: UI, state and wiring.
import { ITEMS, SLOTS, PROP, HULLS, PAINTS, PRESETS } from './data.js';
import { compute } from './calc.js';
import { buildShip, makeMaterials } from './models.js';
import { createScene } from './scene.js';

const ko = document.documentElement.lang === 'ko';
const L = (o) => (ko ? o.ko : o.en);
const $ = (id) => document.getElementById(id);
const loc = ko ? 'ko-KR' : 'en-US';
const f = (x, d = 0) => (isFinite(x) ? x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
const T = ko ? {
  disp: '만재 배수량', light: '경하 중량', draught: '흘수', power: '설치 출력', crew: '승조원', gm: '메타센터 높이 GM', fuel: '연료', endur: '항속 일수',
  fn: '프루드 수', cb: '방형계수', lwl: '수선 길이', cruise: '순항 출력', elec: '발전기', unmanned: '무인',
  checks: '점검 7개', wb: '중량 구성', groups: { struct: '선체 구조', outfit: '의장·보기', mach: '추진 기관', elec: '전기', equip: '무장·센서', accom: '거주', margin: '여유', fuel: '연료', other: '기타 재화' },
  ck: {
    sink: [(r) => `흘수 ${f(r.h.T, 2)} m, 갑판까지 여유가 충분합니다.`, (r) => `과적: 흘수 ${f(r.h.T, 2)} m가 갑판에 너무 가깝습니다. 선체를 키우거나 장비를 줄이세요.`],
    freeboard: [(r, c) => `건현 ${f(r.freeboard, 2)} m (최소 ${f(c.val, 2)} m)`, (r, c) => `건현 ${f(r.freeboard, 2)} m가 최소 ${f(c.val, 2)} m보다 낮습니다. 깊이(D)를 늘리세요.`],
    gm: [(r, c) => c.warn ? `GM ${f(r.GM, 2)} m: 너무 커서 횡동요가 빠르고 거칠 수 있습니다.` : `GM ${f(r.GM, 2)} m (최소 ${f(c.val, 2)} m)`, (r, c) => `GM ${f(r.GM, 2)} m가 최소 ${f(c.val, 2)} m보다 작습니다. 폭을 늘리거나 높은 곳의 장비를 줄이세요.`],
    power: [(r, c) => c.warn ? `출력 밀도 ${f(r.kwPerT, 1)} kW/t: 높음, 큰 기관실이 필요합니다.` : `출력 밀도 ${f(r.kwPerT, 1)} kW/t`, (r) => `출력 밀도 ${f(r.kwPerT, 1)} kW/t: 비현실적으로 높습니다. 최고 속력을 낮추세요.`],
    speed: [(r, c) => c.warn ? `프루드 수 ${f(r.Fn, 2)}: 저항 혹(hump) 구간이라 출력이 급증합니다.` : `프루드 수 ${f(r.Fn, 2)}`, (r) => `프루드 수 ${f(r.Fn, 2)}: 이 길이의 배수량형 단동선에는 너무 빠릅니다. 다동선이나 활주형이 필요합니다.`],
    aviation: [(r, c) => c.val && c.val !== 'none' ? '항공 시설 크기가 선체에 맞습니다.' : '항공 시설 없음', (r, c) => c.val === 'heli' ? '헬기 갑판과 격납고는 길이 90 m, 폭 12.5 m 이상이 필요합니다.' : c.val === 'helideck' ? '헬기 갑판은 길이 70 m 이상이 필요합니다.' : '무인기 갑판은 길이 38 m 이상이 필요합니다.'],
    fuel: [(r, c) => `연료가 배수량의 ${f(c.val * 100, 1)}%${c.warn ? ' (많은 편)' : ''}`, (r, c) => `연료가 배수량의 ${f(c.val * 100, 1)}%: 너무 많습니다. 항속 거리나 순항 속력을 줄이세요.`]
  },
  note: '개념 설계 수준의 추정입니다. 실제 함정 설계나 특정 함정의 성능이 아닙니다.', photoOn: '사진 모드 끄기', photoOff: '사진 모드', saved: 'PNG 저장됨',
  slotsTitle: '무장·센서', sideHint: '여러 개 선택', short: { sink: '과적', freeboard: '건현 부족', gm: '복원성(GM) 부족', power: '출력 과다', speed: '속력 과다', aviation: '헬기 갑판 공간 부족', fuel: '연료 과다' }, k: { disp: '배수량', T: '흘수', P: '출력', allOk: '점검 7개 모두 통과. 결과 탭에서 자세히 보기' }
} : {
  disp: 'Full-load displacement', light: 'Lightship', draught: 'Draught', power: 'Installed power', crew: 'Crew', gm: 'Metacentric height GM', fuel: 'Fuel', endur: 'Endurance',
  fn: 'Froude number', cb: 'Block coefficient', lwl: 'Waterline length', cruise: 'Cruise power', elec: 'Generators', unmanned: 'Unmanned',
  checks: '7 checks', wb: 'Weight breakdown', groups: { struct: 'Hull structure', outfit: 'Outfit & systems', mach: 'Propulsion', elec: 'Electrical', equip: 'Weapons & sensors', accom: 'Accommodation', margin: 'Margin', fuel: 'Fuel', other: 'Other deadweight' },
  ck: {
    sink: [(r) => `Draught ${f(r.h.T, 2)} m leaves a safe margin to the deck.`, (r) => `Overloaded: draught ${f(r.h.T, 2)} m is too close to the deck. Make the hull bigger or remove equipment.`],
    freeboard: [(r, c) => `Freeboard ${f(r.freeboard, 2)} m (min. ${f(c.val, 2)} m)`, (r, c) => `Freeboard ${f(r.freeboard, 2)} m is below ${f(c.val, 2)} m. Increase the depth D.`],
    gm: [(r, c) => c.warn ? `GM ${f(r.GM, 2)} m: very stiff, rolling will be quick and violent.` : `GM ${f(r.GM, 2)} m (min. ${f(c.val, 2)} m)`, (r, c) => `GM ${f(r.GM, 2)} m is below ${f(c.val, 2)} m. Widen the hull or move weight lower.`],
    power: [(r, c) => c.warn ? `Power density ${f(r.kwPerT, 1)} kW/t: high, needs a big machinery space.` : `Power density ${f(r.kwPerT, 1)} kW/t`, (r) => `Power density ${f(r.kwPerT, 1)} kW/t is unrealistic. Lower the top speed.`],
    speed: [(r, c) => c.warn ? `Froude number ${f(r.Fn, 2)}: hump region, power climbs steeply.` : `Froude number ${f(r.Fn, 2)}`, (r) => `Froude number ${f(r.Fn, 2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],
    aviation: [(r, c) => c.val && c.val !== 'none' ? 'Aviation facilities fit the hull.' : 'No aviation facilities', (r, c) => c.val === 'heli' ? 'A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.' : c.val === 'helideck' ? 'A helicopter deck needs at least 70 m length.' : 'A UAV deck needs at least 38 m length.'],
    fuel: [(r, c) => `Fuel is ${f(c.val * 100, 1)}% of displacement${c.warn ? ' (on the heavy side)' : ''}`, (r, c) => `Fuel is ${f(c.val * 100, 1)}% of displacement, too much. Reduce range or cruise speed.`]
  },
  note: 'Concept-stage estimate. Not the design or performance of any real ship.', photoOn: 'Exit photo mode', photoOff: 'Photo mode', saved: 'PNG saved',
  slotsTitle: 'Weapons & sensors', sideHint: 'pick any', short: { sink: 'overloaded', freeboard: 'low freeboard', gm: 'low stability (GM)', power: 'too much power', speed: 'too fast', aviation: 'no room for aviation', fuel: 'too much fuel' }, k: { disp: 'displacement', T: 'draught', P: 'power', allOk: 'All 7 checks pass. See Results for details' }
};

// ---------- state ----------
const FIELDS = ['hull', 'L', 'B', 'D', 'vmax', 'vcr', 'range', 'prop', 'paint', 'name', 'num'];
let d = JSON.parse(JSON.stringify(PRESETS.frigate));
d.name = ko ? '한바다' : 'Sea Guardian'; d.num = '151';
function readHash() {
  if (location.hash.length < 3) return false;
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.has('p') && PRESETS[p.get('p')]) d = JSON.parse(JSON.stringify(PRESETS[p.get('p')]));
  FIELDS.forEach((k) => { if (p.has(k)) d[k] = ['hull', 'prop', 'paint', 'name', 'num'].includes(k) ? p.get(k) : +p.get(k); });
  d.crewless = p.get('u') === '1';
  if (!p.has('name')) d.name = ko ? '한바다' : 'Sea Guardian';
  if (!p.has('num')) d.num = '151';
  d.eq = {};
  SLOTS.forEach((s) => { if (p.has(s.id)) d.eq[s.id] = s.multi ? p.get(s.id).split('.').filter(Boolean) : p.get(s.id); });
  return true;
}
function writeHash() {
  const p = new URLSearchParams();
  FIELDS.forEach((k) => p.set(k, d[k] ?? ''));
  if (d.crewless) p.set('u', '1');
  SLOTS.forEach((s) => { const v = d.eq[s.id]; if (v && (!Array.isArray(v) || v.length)) p.set(s.id, Array.isArray(v) ? v.join('.') : v); });
  history.replaceState(null, '', '#' + p.toString());
}

// ---------- form ----------
function fillSelect(el, obj) { el.innerHTML = Object.entries(obj).map(([k, v]) => `<option value="${k}">${L(v)}</option>`).join(''); }
fillSelect($('hull'), HULLS); fillSelect($('prop'), PROP); fillSelect($('paint'), PAINTS);
$('presets').innerHTML = Object.entries(PRESETS).map(([k, v]) => `<button type="button" data-p="${k}">${L(v)}</button>`).join('');
$('slots').innerHTML = SLOTS.map((s) => s.multi
  ? `<div class="wb-slot"><label>${L(s)} <span class="hint">· ${T.sideHint}</span></label><div class="wb-checks">${s.opts.filter((o) => o !== 'none').map((o) => `<label class="ck"><input type="checkbox" data-slot="${s.id}" value="${o}"> ${L(ITEMS[o])}</label>`).join('')}</div></div>`
  : `<div class="wb-slot"><label for="s_${s.id}">${L(s)}</label><select id="s_${s.id}" data-slot="${s.id}">${s.opts.map((o) => `<option value="${o}">${L(ITEMS[o])}</option>`).join('')}</select></div>`).join('');

const RANGES = { L: [12, 220, 1], B: [3, 40, 0.1], D: [1.5, 20, 0.1], vmax: [10, 50, 1], vcr: [6, 30, 1], range: [200, 10000, 100] };
function toForm() {
  FIELDS.forEach((k) => { const el = $(k); if (el) el.value = d[k] ?? ''; const o = $(k + 'Out'); if (o) o.textContent = f(+d[k], RANGES[k] && RANGES[k][2] < 1 ? 1 : 0); });
  $('crewless').checked = !!d.crewless;
  SLOTS.forEach((s) => {
    if (s.multi) document.querySelectorAll(`[data-slot="${s.id}"]`).forEach((c) => { c.checked = (d.eq[s.id] || []).includes(c.value); });
    else { const el = $('s_' + s.id); el.value = d.eq[s.id] || s.opts[0]; }
  });
  const hangar = $('s_H').closest('.wb-slot'); hangar.hidden = !['heli', 'uav'].includes(d.eq.AF);
}
function fromForm() {
  FIELDS.forEach((k) => { const el = $(k); if (!el) return; d[k] = ['hull', 'prop', 'paint', 'name', 'num'].includes(k) ? el.value : +el.value; const o = $(k + 'Out'); if (o) o.textContent = f(+d[k], RANGES[k] && RANGES[k][2] < 1 ? 1 : 0); });
  if (d.vcr > d.vmax) { d.vcr = d.vmax; $('vcr').value = d.vcr; }
  d.crewless = $('crewless').checked;
  d.eq = {};
  SLOTS.forEach((s) => {
    if (s.multi) d.eq[s.id] = [...document.querySelectorAll(`[data-slot="${s.id}"]:checked`)].map((c) => c.value);
    else d.eq[s.id] = $('s_' + s.id).value;
  });
  $('s_H').closest('.wb-slot').hidden = !['heli', 'uav'].includes(d.eq.AF);
}

// ---------- results ----------
const COLS = { struct: '#1d4e89', outfit: '#5b8fc7', mach: '#0e9aa7', elec: '#7cc6cc', equip: '#c2410c', accom: '#f4b942', margin: '#94a3b8', fuel: '#334155', other: '#cbd5e1' };
function showResults(r) {
  const st = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  let h = '<div class="grid kpis">' + st(f(r.disp) + ' t', T.disp, true) + st(f(r.h.T, 2) + ' m', T.draught) + st(f(r.Pinst / 1000, 1) + ' MW', T.power) +
    st(d.crewless ? T.unmanned : f(r.crew), T.crew) + st(f(r.GM, 2) + ' m', T.gm) + st(f(r.fuel) + ' t', T.fuel) + '</div>';
  h += `<p class="hint" style="margin-top:8px">${T.light} ${f(r.light)} t · ${T.cb} ${f(r.Cb, 3)} · ${T.lwl} ${f(r.h.Lwl, 1)} m · ${T.fn} ${f(r.Fn, 2)} · ${T.cruise} ${f(r.Pcr / 1000, 2)} MW · ${T.elec} ${r.nGen} × ${f(r.genEach)} kW · ${T.endur} ${f(r.endurance, 1)}</p>`;
  const fails = r.checks.filter((c) => !c.ok).length;
  h += `<h3>${T.checks} ${fails ? `<span class="wb-bad">✕ ${fails}</span>` : '<span class="wb-ok">✓</span>'}</h3><ul class="wb-checklist">`;
  r.checks.forEach((c) => { const fn = T.ck[c.id][c.ok ? 0 : 1]; h += `<li class="${c.ok ? (c.warn ? 'warn' : 'ok') : 'bad'}">${fn(r, c)}</li>`; });
  h += '</ul>';
  const G = { struct: r.W.struct, outfit: r.W.outfit, mach: r.W.mach, elec: r.W.elec, equip: r.W.equip, accom: r.W.accom, margin: r.W.margin, fuel: r.dwt.fuel, other: r.dw - r.dwt.fuel };
  const tot = Object.values(G).reduce((a, b) => a + b, 0);
  h += `<h3>${T.wb}</h3><div class="wb-bar">` + Object.entries(G).map(([k, v]) => `<span style="width:${(v / tot) * 100}%;background:${COLS[k]}" title="${T.groups[k]}: ${f(v)} t"></span>`).join('') + '</div>';
  h += '<div class="wb-legend">' + Object.entries(G).map(([k, v]) => `<span><i style="background:${COLS[k]}"></i>${T.groups[k]} <b>${f(v)} t</b></span>`).join('') + '</div>';
  h += `<p class="hint">${T.note}</p>`;
  $('out').innerHTML = h;
  // Always-visible summary above the tabs: key numbers and the first problem to fix.
  const bad = r.checks.find((c) => !c.ok);
  const kp = (v, l) => `<span><b>${v}</b>${l}</span>`;
  $('kpi').innerHTML = '<div class="wb-kpis">' + kp(f(r.disp) + ' t', T.k.disp) + kp(f(r.h.T, 2) + ' m', T.k.T) + kp(f(r.Pinst / 1000, 1) + ' MW', T.k.P) + kp(f(r.GM, 2) + ' m', 'GM') + '</div>' +
    (bad ? `<div class="wb-fix bad">✕ ${T.ck[bad.id][1](r, bad)}</div>` : `<div class="wb-fix ok">✓ ${T.k.allOk}</div>`);
  const okN = r.checks.filter((c) => c.ok).length;
  $('badge').innerHTML = `<b>${escapeHtml(d.name || '')}${d.num ? ' · ' + escapeHtml(d.num) : ''}</b><span>${f(r.disp)} t · ${f(d.L)} m · ${f(d.vmax)} kn · <em class="${okN === 7 ? 'ok' : 'bad'}">${okN === 7 ? '✓' : '✕'} ${okN}/7</em></span>` + (bad ? `<i class="wb-bfix">✕ ${T.short[bad.id]}</i>` : '');
}
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

// ---------- 3D ----------
const host = $('view');
let S3 = null, mats = null, matsKey = '';
try { S3 = createScene(host, host.dataset.root || '../'); } catch (e) { host.classList.add('nogl'); }

let firstView = true;
function rebuild() {
  const r = compute(d);
  showResults(r);
  writeHash();
  if (!S3) return;
  if (matsKey !== d.paint) { mats = makeMaterials(d.paint, PAINTS); matsKey = d.paint; }
  const ship = buildShip(d, r, mats);
  S3.setShip(ship, { L: d.L, B: d.B, D: d.D, T: r.h.T });
  if (firstView) { S3.view('hero'); firstView = false; }
}
let tm;
const schedule = () => { clearTimeout(tm); tm = setTimeout(rebuild, 120); };

$('form').addEventListener('input', () => { fromForm(); schedule(); });
$('form').addEventListener('change', () => { fromForm(); schedule(); });
$('presets').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-p]'); if (!b) return;
  const keep = { name: d.name, num: d.num };
  d = JSON.parse(JSON.stringify(PRESETS[b.dataset.p])); Object.assign(d, keep);
  document.querySelectorAll('#presets button').forEach((x) => x.classList.toggle('on', x === b));
  toForm(); firstView = true; rebuild();
});

// tabs: keep every control one tap away, right under the 3D view
function openTab(n) {
  document.querySelectorAll('.wb-tabs [data-tab]').forEach((b) => { const on = b.dataset.tab === String(n); b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  document.querySelectorAll('.wb-pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === String(n)));
  const panel = document.querySelector('.wb-panel');
  if (panel && panel.scrollHeight > panel.clientHeight) panel.scrollTop = 0;
  // Phone: if the tab bar is pinned under the view, bring the start of the new tab right under it.
  const bar = document.querySelector('.wb-tabs'), pane = document.querySelector('.wb-pane.on');
  if (bar && pane && getComputedStyle(bar).position === 'sticky' && window.innerWidth <= 900) {
    const gap = pane.getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
    if (gap < 0 || pane.getBoundingClientRect().top > window.innerHeight) window.scrollBy(0, gap - 8);
  }
}
document.querySelector('.wb-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) openTab(b.dataset.tab); });
$('kpi').addEventListener('click', () => openTab(5));
$('badge').addEventListener('click', () => openTab(5));
$('kpi').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTab(5); } });

// toolbar
const tb = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => S3 && S3.view(b.dataset.view)));
tb('photo', () => {
  const on = host.classList.toggle('photo');
  $('photo').textContent = on ? T.photoOn : T.photoOff;
  if (S3) S3.autoRotate(on);
});
tb('png', () => {
  if (!S3) return;
  const url = S3.snapshot(2), a = document.createElement('a');
  a.href = url; a.download = (d.name || 'warship').replace(/[^\w\-가-힣]+/g, '_') + '.png'; a.click();
  if (window.ntTrack) window.ntTrack('export_png');
});
tb('opts', () => host.classList.toggle('opts'));
tb('full', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) host.requestFullscreen(); });
const sunEl = $('sun'), seaEl = $('sea'), spdEl = $('spd'), qEl = $('quality');
let sunT;
if (sunEl) sunEl.addEventListener('input', () => { clearTimeout(sunT); sunT = setTimeout(() => S3 && S3.setSun(+sunEl.value), 60); });
if (seaEl) seaEl.addEventListener('input', () => S3 && S3.setSea(+seaEl.value));
if (spdEl) spdEl.addEventListener('input', () => S3 && S3.setSpeed(+spdEl.value));
if (qEl) qEl.addEventListener('change', () => S3 && S3.setQuality(qEl.value));
const shareBtn = $('share');
if (shareBtn) shareBtn.addEventListener('click', () => { const t = shareBtn.textContent; navigator.clipboard && navigator.clipboard.writeText(location.href); shareBtn.textContent = ko ? '링크 복사됨 ✓' : 'Link copied ✓'; setTimeout(() => (shareBtn.textContent = t), 1800); });

if (window.matchMedia('(max-width:700px)').matches && S3) { S3.setQuality('low'); if (qEl) qEl.value = 'low'; }
readHash();
toForm();
rebuild();
