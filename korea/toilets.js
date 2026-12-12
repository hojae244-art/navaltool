/* Toilets near me in Seoul: korea/toilets.html (EN) and korea/toilets-ko.html (KO).
   Data: data/toilets.json, written weekly by _korea/fetch_toilets.py (Seoul Open Data Plaza OA-22586). */
(() => {
const KO = document.documentElement.lang === 'ko';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TX = KO ? {
  loading: '불러오는 중…', fail: '화장실 데이터를 아직 불러올 수 없어요.',
  status: (n, o, t, h) => `서울 화장실 ${n.toLocaleString()}곳 중 지금 열린 곳 ${o.toLocaleString()}곳 (서울 ${t}${h ? ', 공휴일' : ''})`,
  nearest: '가장 가까운 열린 화장실', within: '5분 거리(400 m) 안 열린 곳', acc: '가장 가까운 장애인 화장실', baby: '가장 가까운 기저귀 교환대',
  none: '없음', walk: m => `걸어서 ${m}분`, open24: '24시간 개방', openUntil: t => `${t}까지 열림`, closedNow: '지금 닫힘',
  opensAt: t => `${t}에 열림`, closedToday: '오늘 휴무', biz: '건물 영업시간에 개방', metroH: '지하철 운행 시간(대략 05:30~24:00)', hoursNA: '개방시간 정보 없음',
  hoursText: t => `개방시간: ${t}`, weekdays: '평일만', weekend: '주말',
  cats: {pub:'공공시설', park:'공원·하천변', office:'업무시설', shop:'상가·근린생활시설', gas:'주유소·충전소', metro:'지하철역', toilet:'공중화장실(독립)', sport:'체육시설', med:'병의원', rel:'종교시설', trans:'교통시설', edu:'교육시설', cult:'문화시설', home:'주거시설'},
  priv: '민간 건물 개방화장실', pubk: '공공 화장실',
  f: {1:'남녀공용', 2:'장애인 화장실', 4:'기저귀 교환대', 8:'남자 화장실에도 기저귀 교환대', 16:'비상벨', 32:'입구 CCTV'},
  days: ['월','화','수','목','금','토','일','공휴일'], closedDays: d => `휴무: ${d}`,
  nearMe: '내 위치에서 찾기', locating: '위치 확인 중…', noLoc: '위치를 확인할 수 없어요. 지역을 고르거나 지도를 움직여 주세요.',
  outside: '서울 밖에 계신 것 같아요. 이 지도는 서울만 담고 있어요. 지역을 골라 보세요.',
  areaHint: '또는 지역 고르기', showing: (n, from) => `${from} 기준 가까운 순 ${n}곳`, fromMe: '내 위치', tileMe: '내 위치 주변', tileCenter: '지도 가운데 주변', fromCenter: '지도 가운데',
  noneHere: '조건에 맞는 화장실이 이 근처에 없어요. 필터를 줄이거나 지도를 움직여 보세요.',
  dir: '길찾기', share: '링크 공유', copied: '복사했어요', copyAddr: '주소 복사', showLocal: '현지인에게 보여주기',
  localAsk: '이 화장실에 가고 싶어요. 어디로 가면 되나요?', localAskEn: 'I want to go to this restroom. Which way?',
  close: '닫기', approx: '', kml: '이 목록 저장 (KML: 구글 내 지도·오가닉 맵스)', call: '전화',
  phrase: '"화장실 어디예요?" 문장 카드', results: '검색 결과', noMatch: '맞는 지역이나 화장실이 없어요. 역 이름이나 동네 이름으로 찾아보세요.',
  kinds: {area:'지역', gu:'구', st:'역', t:'화장실'}, m: 'm', km: 'km', updated: d => `데이터 기준일 ${d}`
} : {
  loading: 'Loading…', fail: 'Toilet data is not available yet.',
  status: (n, o, t, h) => `${o.toLocaleString()} of ${n.toLocaleString()} Seoul toilets are open now (${t} Seoul time${h ? ', public holiday' : ''})`,
  nearest: 'Nearest open toilet', within: 'Open within a 5-min walk (400 m)', acc: 'Nearest accessible toilet', baby: 'Nearest baby changing table',
  none: 'none', walk: m => `${m} min walk`, open24: 'Open 24 hours', openUntil: t => `Open until ${t}`, closedNow: 'Closed now',
  opensAt: t => `opens ${t}`, closedToday: 'Closed today', biz: "Open during the building's business hours", metroH: 'Open while trains run (about 05:30 to midnight)', hoursNA: 'Hours not listed',
  hoursText: t => `Hours (in Korean): ${t}`, weekdays: 'weekdays only', weekend: 'weekends',
  cats: {pub:'Public building', park:'Park or riverside', office:'Office building', shop:'Shops / commercial building', gas:'Gas station', metro:'Subway station', toilet:'Standalone public toilet', sport:'Sports facility', med:'Hospital or clinic', rel:'Religious building', trans:'Transport facility', edu:'School', cult:'Cultural facility', home:'Residential building'},
  priv: 'Private building, open to the public', pubk: 'Public toilet',
  f: {1:'Unisex', 2:'Accessible toilet', 4:'Baby changing table', 8:"Baby changing also in the men's room", 16:'Emergency bell', 32:'CCTV at the entrance'},
  days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','public holidays'], closedDays: d => `Closed: ${d}`,
  nearMe: 'Find toilets near me', locating: 'Finding your location…', noLoc: 'Location not available. Pick an area or move the map.',
  outside: 'You seem to be outside Seoul, and this map covers Seoul only. Pick an area instead.',
  areaHint: 'or pick an area', showing: (n, from) => `${n} nearest to ${from}`, fromMe: 'you', tileMe: 'around you', tileCenter: 'around the map centre', fromCenter: 'the map centre',
  noneHere: 'No toilet here matches your filters. Remove a filter or move the map.',
  dir: 'Directions', share: 'Share link', copied: 'Copied', copyAddr: 'Copy address', showLocal: 'Show to a local',
  localAsk: '이 화장실에 가고 싶어요. 어디로 가면 되나요?', localAskEn: 'I want to go to this restroom. Which way?',
  close: 'Close', approx: 'English name is an approximate romanisation', kml: 'Save this list (KML for Google My Maps, Organic Maps)', call: 'Call',
  phrase: '"Where is the restroom?" phrase card', results: 'Results', noMatch: 'No area or toilet matches. Try a subway station or neighbourhood name.',
  kinds: {area:'area', gu:'district', st:'station', t:'toilet'}, m: 'm', km: 'km', updated: d => `Data as of ${d}`
};
// Popular areas for travellers: [English, Korean, aliases, lat, lng]. Centres are the area's main subway station.
const AREAS = [
  ['Myeongdong', '명동', 'myeong-dong myungdong', 37.5609, 126.9860], ['Hongdae', '홍대', 'hongik hongdae hapjeong 홍대입구 홍익대', 37.5569, 126.9237],
  ['Gangnam', '강남', 'gangnam station 강남역', 37.4982, 127.0283], ['Insadong & Anguk', '인사동·안국', 'insadong anguk ssamziegil 인사동 안국', 37.5745, 126.9855],
  ['Gyeongbokgung', '경복궁', 'gyeongbok palace gwanghwamun 광화문', 37.5759, 126.9731], ['Bukchon', '북촌', 'bukchon hanok village 북촌한옥마을', 37.5813, 126.9839],
  ['Itaewon', '이태원', 'itaewon hannam 한남', 37.5345, 126.9937], ['Dongdaemun (DDP)', '동대문(DDP)', 'ddp dongdaemun design plaza 동대문디자인플라자', 37.5656, 127.0091],
  ['Seongsu', '성수', 'seongsu seoul forest 서울숲', 37.5445, 127.0561], ['Jamsil & Lotte World', '잠실·롯데월드', 'jamsil lotte world tower 롯데월드 잠실역', 37.5139, 127.1019],
  ['Yeouido', '여의도', 'yeouido hangang park the hyundai 더현대', 37.5219, 126.9240], ['Seoul Station', '서울역', 'seoul station ktx', 37.5547, 126.9707],
  ['Namsan & N Seoul Tower', '남산·N서울타워', 'namsan n tower namsangol 남산타워 남산골', 37.5590, 126.9937], ['Sinchon & Ewha', '신촌·이대', 'sinchon ewha yonsei 이화여대 연세대', 37.5598, 126.9424],
  ['COEX & Samseong', '코엑스·삼성', 'coex samseong starfield 스타필드', 37.5089, 127.0631], ['Gwangjang Market', '광장시장', 'gwangjang market jongno 5-ga 종로5가', 37.5700, 126.9996]
];
const QUICK = [0, 1, 2, 3, 4, 7, 9, 12];
const GU = {'종로구':'Jongno-gu','중구':'Jung-gu','용산구':'Yongsan-gu','성동구':'Seongdong-gu','광진구':'Gwangjin-gu','동대문구':'Dongdaemun-gu','중랑구':'Jungnang-gu','성북구':'Seongbuk-gu','강북구':'Gangbuk-gu','도봉구':'Dobong-gu','노원구':'Nowon-gu','은평구':'Eunpyeong-gu','서대문구':'Seodaemun-gu','마포구':'Mapo-gu','양천구':'Yangcheon-gu','강서구':'Gangseo-gu','구로구':'Guro-gu','금천구':'Geumcheon-gu','영등포구':'Yeongdeungpo-gu','동작구':'Dongjak-gu','관악구':'Gwanak-gu','서초구':'Seocho-gu','강남구':'Gangnam-gu','송파구':'Songpa-gu','강동구':'Gangdong-gu'};
const BOUNDS = [[37.42, 126.76], [37.71, 127.19]];
const COL = {open: '#0aac23', check: '#fbb315', closed: '#8a929e'};

// ---------------------------------------------------------------- time and hours
const kst = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 6e4);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hm = m => { m = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
let HOL = new Set();
const dayIdx = d => (d.getDay() + 6) % 7;                    // 0 = Mon … 6 = Sun
const isHol = d => HOL.has(iso(d));
// Opening span for a given day, or null if closed that day. Spans past midnight end after 1440.
function spanFor(t, d) {
  const h = t.h, wd = dayIdx(d), hol = isHol(d);
  if (t.cd && ((t.cd >> wd) & 1 || (hol && (t.cd >> 7) & 1))) return null;
  if (h === 1) return [0, 1440];
  if (!Array.isArray(h)) return undefined;                    // unknown / building hours / text
  const weekend = wd >= 5 || hol;
  if (h.length === 3) return weekend ? null : [h[0], h[1]];
  if (h.length === 4) return weekend ? [h[2], h[3]] : [h[0], h[1]];
  return [h[0], h[1]];
}
function state(t, now) {
  const m = now.getHours() * 60 + now.getMinutes();
  const today = spanFor(t, now), yest = spanFor(t, new Date(now.getTime() - 864e5));
  if (t.h === 1 && today) return {s: 'open', label: TX.open24};
  if (yest && yest[1] > 1440 && m < yest[1] - 1440) return {s: 'open', label: TX.openUntil(hm(yest[1]))};
  if (today === undefined) {
    if (t.h === 'b' && t.c === 'metro') return m >= 330 ? {s: 'open', label: TX.metroH} : {s: 'closed', label: `${TX.closedNow} · ${TX.opensAt('05:30')}`};
    if (t.h === 'b') return {s: 'check', label: TX.biz};
    if (typeof t.h === 'string') return {s: 'check', label: TX.hoursText(t.h)};
    return {s: 'check', label: TX.hoursNA};
  }
  if (today && m >= today[0] && m < today[1]) return {s: 'open', label: today[1] >= 1440 && today[0] === 0 ? TX.open24 : TX.openUntil(hm(today[1]))};
  if (today && m < today[0]) return {s: 'closed', label: `${TX.closedNow} · ${TX.opensAt(hm(today[0]))}`};
  if (!today && t.cd) return {s: 'closed', label: TX.closedToday};
  return {s: 'closed', label: TX.closedNow};
}
function hoursLine(t) {
  const h = t.h;
  if (h === 1) return TX.open24;
  if (h === 'b') return t.c === 'metro' ? TX.metroH : TX.biz;
  if (typeof h === 'string') return TX.hoursText(h);
  if (!Array.isArray(h)) return TX.hoursNA;
  if (h.length === 3) return `${hm(h[0])}–${hm(h[1])} (${TX.weekdays})`;
  if (h.length === 4) return `${hm(h[0])}–${hm(h[1])}, ${TX.weekend} ${hm(h[2])}–${hm(h[3])}`;
  return `${hm(h[0])}–${hm(h[1])}`;
}
const closedLine = t => {
  const d = []; for (let i = 0; i < 8; i++) if ((t.cd >> i) & 1) d.push(TX.days[i]);
  const s = [d.join(', '), t.cn].filter(Boolean).join(' · ');
  return s ? TX.closedDays(s) : '';
};

// ---------------------------------------------------------------- distance
const R = 6371000, rad = x => x * Math.PI / 180;
const dist = (a, b) => { const dl = rad(b.lat - a.lat), dn = rad(b.lng - a.lng); const s = Math.sin(dl / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(s)); };
const fmtD = d => d < 1000 ? `${Math.round(d / 10) * 10} ${TX.m}` : `${(d / 1000).toFixed(1)} ${TX.km}`;
const walkMin = d => Math.max(1, Math.ceil(d * 1.25 / 80));    // street detour factor 1.25, 80 m per minute

// ---------------------------------------------------------------- smart search (EN / KO / initial consonants)
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const initials = s => [...s].map(c => { const k = c.charCodeAt(0) - 0xAC00; return k >= 0 && k < 11172 ? CHO[Math.floor(k / 588)] : c; }).join('');
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s\-_.·,'()&]/g, '');
let INDEX = [];
function buildIndex(T) {
  const items = AREAS.map(a => ({k: 'area', en: a[0], ko: a[1], keys: [a[0], a[1], ...a[2].split(' ')], lat: a[3], lng: a[4]}));
  const gus = {};
  for (const t of T) { if (!t.g) continue; const g = gus[t.g] || (gus[t.g] = {n: 0, lat: 0, lng: 0}); g.n++; g.lat += t.lat; g.lng += t.lng; }
  for (const [ko, g] of Object.entries(gus)) items.push({k: 'gu', en: GU[ko] || ko, ko, keys: [ko, GU[ko] || '', (GU[ko] || '').replace('-gu', '')], lat: g.lat / g.n, lng: g.lng / g.n});
  const st = {};
  for (const t of T) if (t.c === 'metro') { const m = t.n.match(/^(.+?역)/); if (m && !st[m[1]]) st[m[1]] = t; }
  for (const [ko, t] of Object.entries(st)) { const en = (t.e.match(/^(.+? Station)/) || [, t.e])[1]; items.push({k: 'st', en, ko, keys: [ko, en, ko.replace(/역$/, ''), en.replace(/ Station$/, '')], lat: t.lat, lng: t.lng}); }
  for (const t of T) items.push({k: 't', en: t.e, ko: t.n, keys: [t.n, t.e], lat: t.lat, lng: t.lng, t});
  for (const it of items) { it.f = it.keys.filter(Boolean).map(fold); it.ch = it.keys.filter(Boolean).map(k => initials(k.replace(/\s/g, ''))); }
  INDEX = items;
}
function search(q) {
  const fq = fold(q); if (!fq) return [];
  const isCho = /^[ㄱ-ㅎ]+$/.test(q.replace(/\s/g, ''));
  const out = [];
  for (const it of INDEX) {
    let s = 0;
    for (const f of it.f) { if (f === fq) s = Math.max(s, 100); else if (f.startsWith(fq)) s = Math.max(s, 80); else if (fq.length > 1 && f.includes(fq)) s = Math.max(s, 50); }
    if (isCho) for (const c of it.ch) { if (c.startsWith(q.replace(/\s/g, ''))) s = Math.max(s, 70); }
    if (!s && fq.length > 2) { let i = 0; for (const ch of it.f[0]) if (ch === fq[i]) i++; if (i === fq.length) s = 20; }   // loose: letters in order
    if (s) out.push({it, s: s + ({area: 8, st: 6, gu: 4, t: 0})[it.k]});
  }
  return out.sort((a, b) => b.s - a.s || a.it.en.length - b.it.en.length).slice(0, 8).map(x => x.it);
}

// ---------------------------------------------------------------- state, map, rendering
let T = [], ref = null, me = null, sel = null, upd = '';
const F = {open: true, h24: false, acc: false, baby: false, bell: false, metro: false};
const FILTERS = [['open', KO ? '지금 열림' : 'Open now'], ['h24', KO ? '24시간' : '24 hours'], ['acc', KO ? '♿ 장애인' : '♿ Accessible'],
  ['baby', KO ? '👶 기저귀대' : '👶 Baby changing'], ['bell', KO ? '🔔 비상벨' : '🔔 Emergency bell'], ['metro', KO ? '🚇 지하철역' : '🚇 Subway']];
const map = L.map('map', {zoomControl: true}).setView([37.5665, 126.9780], 15);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '© OpenStreetMap'}).addTo(map);
const layer = L.layerGroup().addTo(map), rings = L.layerGroup().addTo(map);
const pass = (t, st) => (!F.open || st.s !== 'closed') && (!F.h24 || t.h === 1) && (!F.acc || t.f & 2) && (!F.baby || t.f & 4) && (!F.bell || t.f & 16) && (!F.metro || t.c === 'metro');
const origin = () => ref || (() => { const c = map.getCenter(); return {lat: c.lat, lng: c.lng}; })();
const nameMain = t => KO ? t.n : t.e, nameSub = t => KO ? '' : t.n;
function icons(t) { return [2, 4, 16].filter(b => t.f & b).map(b => ({2: '♿', 4: '👶', 16: '🔔'})[b]).join(' '); }
function dot(st, t, on) {
  const r = on ? 22 : 16;
  return L.divIcon({className: '', iconSize: [r, r], iconAnchor: [r / 2, r / 2],
    html: `<div class="tdot ${st.s}${on ? ' on' : ''}" style="width:${r}px;height:${r}px">${t.f & 2 ? '<i>♿</i>' : ''}</div>`});
}
function render() {
  const now = kst(), o = origin(), b = map.getBounds().pad(0.15);
  const all = T.map(t => ({t, st: state(t, now)}));
  const openN = all.filter(x => x.st.s === 'open').length;
  $('st').textContent = TX.status(T.length, openN, hm(now.getHours() * 60 + now.getMinutes()), isHol(now));
  const near = all.map(x => (x.d = dist(o, x.t), x)).sort((a, c) => a.d - c.d);
  const openNear = near.filter(x => x.st.s === 'open');
  const tile = (lab, x, extra) => `<div class="tile"><small>${lab}</small><b>${x ? fmtD(x.d) : TX.none}</b><span>${x ? TX.walk(walkMin(x.d)) + (extra ? ' · ' + extra : '') : ''}</span></div>`;
  const n400 = openNear.filter(x => x.d <= 400).length;
  $('tiles').innerHTML = tile(TX.nearest, openNear[0], openNear[0] ? esc(nameMain(openNear[0].t)) : '') +
    `<div class="tile"><small>${TX.within}</small><b>${n400}</b><span>${esc(ref && me && ref === me ? TX.tileMe : ref && ref.label ? (KO ? ref.label + ' 주변' : 'around ' + ref.label) : TX.tileCenter)}</span></div>` +
    tile(F.baby ? TX.baby : TX.acc, near.find(x => x.st.s !== 'closed' && x.t.f & (F.baby ? 4 : 2)));
  const vis = near.filter(x => pass(x.t, x.st));
  layer.clearLayers();
  for (const x of vis.filter(x => b.contains([x.t.lat, x.t.lng])).slice(0, 400)) {
    const m = L.marker([x.t.lat, x.t.lng], {icon: dot(x.st, x.t, sel === x.t), title: nameMain(x.t), zIndexOffset: sel === x.t ? 1000 : (x.st.s === 'open' ? 100 : 0), keyboard: false}).addTo(layer);
    m.on('click', () => select(x.t, false));
  }
  rings.clearLayers();
  if (ref) {
    L.circle([ref.lat, ref.lng], {radius: 400, color: '#0047a0', weight: 1.5, dashArray: '4 4', fill: false, interactive: false}).addTo(rings);
    L.circle([ref.lat, ref.lng], {radius: 800, color: '#0047a0', weight: 1, dashArray: '2 6', fill: false, interactive: false}).addTo(rings);
    L.marker([ref.lat, ref.lng], {icon: L.divIcon({className: '', iconSize: [18, 18], iconAnchor: [9, 9], html: '<div class="me"></div>'}), interactive: false, keyboard: false}).addTo(rings);
    for (const [r, txt] of [[400, KO ? '5분' : '5 min'], [800, KO ? '10분' : '10 min']]) {
      const p = L.latLng(ref.lat + r / 111320, ref.lng);
      L.marker(p, {icon: L.divIcon({className: '', iconSize: [0, 0], html: `<span class="ring">${txt}</span>`}), interactive: false, keyboard: false}).addTo(rings);
    }
  }
  const lim = matchMedia('(max-width:899px)').matches && !tMore ? 8 : 30;
  const list = vis.slice(0, lim), maxD = Math.max(800, ...list.map(x => x.d));
  $('lh').textContent = list.length ? TX.showing(list.length, ref ? (me && ref === me ? TX.fromMe : (ref.label || TX.fromCenter)) : TX.fromCenter) : '';
  $('list').innerHTML = list.map(x => `<button class="row ${x.st.s}" data-i="${x.t.i}"><span class="bar" style="--w:${Math.max(4, x.d / maxD * 100).toFixed(1)}%"></span>
    <span class="r1"><b>${esc(nameMain(x.t))}</b><em>${fmtD(x.d)} · ${TX.walk(walkMin(x.d))}</em></span>
    <span class="r2"><span class="sd ${x.st.s}"></span>${esc(x.st.label)}${icons(x.t) ? ' · ' + icons(x.t) : ''}${x.t.c === 'metro' ? ' · 🚇' : ''}</span>
    ${nameSub(x.t) ? `<span class="r3" lang="ko">${esc(nameSub(x.t))}</span>` : ''}</button>`).join('') + (vis.length > lim && lim < 30 ? `<button type="button" class="more" id="tmore">${KO ? '더 보기' : 'Show more'} (${Math.min(30, vis.length) - lim})</button>` : '') || `<p class="mut">${TX.noneHere}</p>`;
  window._list = list.map(x => x.t);
  if (sel) panel(sel);
  saveHash();
}
let tMore = false;
document.addEventListener('click', e => { if (e.target.id === 'tmore') { tMore = true; render(); } });
function select(t, fly) {
  sel = t;
  if (fly) map.setView([t.lat, t.lng], Math.max(map.getZoom(), 17)); else render();
  if (fly) render();
  $('panel').hidden = false; panel(t);
  if (matchMedia('(max-width:899px)').matches) $('panel').scrollIntoView?.({behavior: 'smooth', block: 'nearest'});
}
function panel(t) {
  const st = state(t, kst()), o = origin(), d = dist(o, t);
  const feats = [1, 2, 4, 8, 16, 32].filter(b => t.f & b).map(b => `<li>${TX.f[b]}</li>`).join('');
  const gm = `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}&travelmode=walking`;
  const km = `https://map.kakao.com/link/to/${encodeURIComponent(t.n)},${t.lat},${t.lng}`;
  const nm = `https://map.naver.com/p/search/${encodeURIComponent(t.a || t.n)}`;
  $('panel').innerHTML = `<button class="x" id="px" aria-label="${TX.close}">✕</button>
   <p class="pst ${st.s}"><span class="sd ${st.s}"></span>${esc(st.label)}</p>
   <h2>${esc(nameMain(t))}</h2>${nameSub(t) ? `<p class="ko" lang="ko">${esc(t.n)}</p>` : ''}
   <p class="mut">${ref ? fmtD(d) + ' · ' + TX.walk(walkMin(d)) + ' · ' : ''}${esc(TX.cats[t.c] || '')}${t.k ? ' · ' + TX.priv : ''}</p>
   <table class="facts"><tr><th>${KO ? '개방시간' : 'Hours'}</th><td>${esc(hoursLine(t))}${closedLine(t) ? '<br>' + esc(closedLine(t)) : ''}</td></tr>
   <tr><th>${KO ? '주소' : 'Address'}</th><td lang="ko">${esc(t.a)}</td></tr>${feats ? `<tr><th>${KO ? '시설' : 'Facilities'}</th><td><ul>${feats}</ul></td></tr>` : ''}
   ${t.t ? `<tr><th>${TX.call}</th><td><a href="tel:${esc(t.t)}">${esc(t.t)}</a></td></tr>` : ''}</table>
   <div class="acts"><a class="btn pri" href="${gm}" target="_blank" rel="noopener">${TX.dir}: Google</a><a class="btn" href="${km}" target="_blank" rel="noopener">Kakao Map</a><a class="btn" href="${nm}" target="_blank" rel="noopener">Naver Map</a></div>
   <div class="acts"><button class="btn" id="plocal">🗣 ${TX.showLocal}</button><button class="btn" id="pshare">🔗 ${TX.share}</button><button class="btn" id="paddr">📋 ${TX.copyAddr}</button></div>
   ${!KO && t.e !== t.n ? `<p class="mut sm">${TX.approx}.</p>` : ''}`;
  $('px').onclick = () => { sel = null; $('panel').hidden = true; render(); };
  $('plocal').onclick = () => bigCard(t);
  $('pshare').onclick = e => share(e.currentTarget, t);
  $('paddr').onclick = e => copy(t.a || t.n, e.currentTarget);
}
function bigCard(t) {
  $('bk').textContent = `${TX.localAsk}\n\n${t.n}\n${t.a}`;
  $('be').textContent = TX.localAskEn;
  $('big').classList.add('on'); $('bclose').focus();
}
function copy(text, btn) {
  const done = () => { const o = btn.textContent; btn.textContent = '✓ ' + TX.copied; setTimeout(() => btn.textContent = o, 1500); };
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(done, () => { prompt('', text); });
}
function share(btn, t) {
  const url = location.href.split('#')[0] + `#t=${t.i}`;
  if (navigator.share) navigator.share({title: nameMain(t), text: `${nameMain(t)} · ${t.n}\n${t.a}`, url}).catch(() => {});
  else copy(url, btn);
}
// ---------------------------------------------------------------- export: KML for map apps
function kml() {
  const list = window._list || [];
  const pm = list.map(t => `<Placemark><name>${esc(t.n)}${KO ? '' : ' / ' + esc(t.e)}</name><description>${esc(hoursLine(t))} | ${esc(t.a)}</description><Point><coordinates>${t.lng},${t.lat},0</coordinates></Point></Placemark>`).join('');
  const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Seoul toilets (navaltool.com)</name>${pm}</Document></kml>`], {type: 'application/vnd.google-earth.kml+xml'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'seoul-toilets.kml'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
// ---------------------------------------------------------------- URL state: #lat,lng,zoom & f=filters & t=id   (?lat=&lng= also accepted)
function saveHash() {
  const c = map.getCenter(), f = Object.keys(F).filter(k => F[k]).join('.');
  const h = `${c.lat.toFixed(5)},${c.lng.toFixed(5)},${map.getZoom()}` + (f !== 'open' ? `&f=${f || 'none'}` : '') + (sel ? `&t=${sel.i}` : '') + (ref && ref === me ? '&me=1' : '');
  history.replaceState(null, '', '#' + h);
}
function readUrl() {
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1).replace(/^([\d.]+),([\d.]+),?(\d*)/, 'c=$1,$2,$3'));
  const out = {};
  const lat = parseFloat(q.get('lat')), lng = parseFloat(q.get('lng'));
  if (lat && lng) out.ref = {lat, lng, label: q.get('label') || ''};
  if (h.get('c')) { const [a, b2, z] = h.get('c').split(','); out.center = [+a, +b2]; out.zoom = +z || 16; }
  if (h.get('f')) { for (const k in F) F[k] = false; for (const k of h.get('f').split('.')) if (k in F) F[k] = true; }
  if (h.get('t')) out.t = +h.get('t');
  const near = (q.get('near') || '').toLowerCase();
  if (near) { const a = AREAS.find(a => fold(a[0]).startsWith(fold(near)) || a[2].includes(near)); if (a) out.ref = {lat: a[3], lng: a[4], label: KO ? a[1] : a[0]}; }
  out.me = h.get('me') === '1';
  return out;
}
function setRef(p, z) { ref = p; map.setView([p.lat, p.lng], z || 16); }
function locate() {
  if (!navigator.geolocation) { $('locmsg').textContent = TX.noLoc; return; }
  $('locmsg').textContent = TX.locating;
  navigator.geolocation.getCurrentPosition(pos => {
    const p = {lat: pos.coords.latitude, lng: pos.coords.longitude};
    if (p.lat < BOUNDS[0][0] || p.lat > BOUNDS[1][0] || p.lng < BOUNDS[0][1] || p.lng > BOUNDS[1][1]) { $('locmsg').textContent = TX.outside; return; }
    $('locmsg').textContent = ''; me = p; setRef(p, 16);
  }, () => { $('locmsg').textContent = TX.noLoc; }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 60000});
}
// ---------------------------------------------------------------- UI wiring
$('near').textContent = '📍 ' + TX.nearMe;
$('near').onclick = locate;
$('quick').innerHTML = `<span class="mut">${TX.areaHint}:</span>` + QUICK.map(i => `<button class="chip" data-a="${i}">${esc(KO ? AREAS[i][1] : AREAS[i][0])}</button>`).join('');
$('quick').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = AREAS[+b.dataset.a]; setRef({lat: a[3], lng: a[4], label: KO ? a[1] : a[0]}, 16); };
$('filters').innerHTML = FILTERS.map(([k, lab]) => `<button class="chip" data-f="${k}" aria-pressed="${F[k]}">${lab}</button>`).join('');
$('filters').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; F[b.dataset.f] = !F[b.dataset.f]; b.setAttribute('aria-pressed', F[b.dataset.f]); render(); };
$('list').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const t = T.find(t => t.i === +b.dataset.i); if (t) select(t, true); };
$('kml').textContent = '⬇ ' + TX.kml; $('kml').onclick = kml;
$('bclose').onclick = () => $('big').classList.remove('on');
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('big').classList.remove('on'); });
map.on('moveend', () => { if (T.length) render(); });
map.on('dragstart', () => { if (ref && ref !== me) ref = null; });
// search box with dropdown
const qi = $('q'), dd = $('dd'); let hits = [], hi = -1;
function drawDD() {
  dd.hidden = !qi.value.trim();
  dd.innerHTML = hits.length ? hits.map((it, i) => `<li role="option" id="o${i}" aria-selected="${i === hi}" data-k="${i}"><b>${esc(KO ? it.ko : it.en)}</b>${KO ? (it.k === 't' ? '' : ` <small>${esc(it.en)}</small>`) : ` <small lang="ko">${esc(it.ko)}</small>`}<em>${TX.kinds[it.k]}</em></li>`).join('') : `<li class="nomatch">${TX.noMatch}</li>`;
  qi.setAttribute('aria-activedescendant', hi >= 0 ? 'o' + hi : '');
}
function pick(it) {
  qi.value = KO ? it.ko : it.en; dd.hidden = true; qi.blur();
  if (it.t) { ref = null; select(it.t, true); } else setRef({lat: it.lat, lng: it.lng, label: KO ? it.ko : it.en}, it.k === 'gu' ? 14 : 16);
}
qi.oninput = () => { hits = search(qi.value); hi = hits.length ? 0 : -1; drawDD(); };
qi.onkeydown = e => {
  if (e.key === 'ArrowDown') { hi = Math.min(hits.length - 1, hi + 1); drawDD(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { hi = Math.max(0, hi - 1); drawDD(); e.preventDefault(); }
  else if (e.key === 'Enter' && hits[hi]) { pick(hits[hi]); e.preventDefault(); }
  else if (e.key === 'Escape') dd.hidden = true;
};
dd.onpointerdown = e => { const li = e.target.closest('[data-k]'); if (li) { e.preventDefault(); pick(hits[+li.dataset.k]); } };
qi.onblur = () => setTimeout(() => dd.hidden = true, 150);

$('st').textContent = TX.loading;
fetch('data/toilets.json', {cache: 'no-cache'}).then(r => r.json()).then(d => {
  const fi = d.fields || ['i','lat','lng','n','e','a','g','k','c','h','f','cd','cn','t'];
  T = d.toilets.map(r => { const o = {}; fi.forEach((k, j) => o[k] = r[j]); o.cd = o.cd || 0; o.cn = o.cn || ''; o.t = o.t || ''; return o; });
  HOL = new Set(d.holidays || []); upd = d.updated || '';
  $('upd').textContent = TX.updated(upd);
  buildIndex(T);
  $('filters').querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', F[b.dataset.f]));
  const u = readUrl();
  if (u.ref) setRef(u.ref, 16);
  else if (u.center) map.setView(u.center, u.zoom);
  const t = u.t && T.find(x => x.i === u.t);
  if (t) select(t, !u.center); else render();
  if (u.me || (!u.ref && !u.center && !t)) {
    if (navigator.permissions) navigator.permissions.query({name: 'geolocation'}).then(p => { if (p.state === 'granted' || u.me) locate(); }).catch(() => {});
  }
}).catch(e => { if (!T.length) $('st').textContent = TX.fail; else throw e; });
})();
