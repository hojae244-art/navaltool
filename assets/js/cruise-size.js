/* Largest cruise ships: ranking drawn to one scale, compare two, search. Data comes from cruise-ships-data.js (window.CRUISE). */
(function () {
  const { ko, $, f } = NT, D = window.CRUISE;
  if (!D || !$('czOut')) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Korean particle by the last sound of a name (받침 있으면 첫째, 없으면 둘째)
  const jo = (w, a, b) => { const ch = String(w).trim().slice(-1), c = ch.charCodeAt(0); if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 ? a : b; return '013678'.includes(ch) ? a : b; };
  const T = ko ? {
    gt: '총톤수', len: '길이', pax: '승객', crew: '승무원', beam: '폭', line: '선사', cls: '급', year: '취항', yard: '조선소', space: '승객 1명당 공간', pitch: '축구장과 비교',
    vs: '대', none: '찾는 배가 없어요. 영어나 한글 이름, 선사 이름으로 찾아보세요.', loading: '사진을 불러오는 중…', noPhoto: '이 배의 자유 이용 사진을 불러오지 못했어요.', photoBy: '사진', via: '위키미디어 공용',
    wiki: '위키백과 문서', sick: '덜 흔들리는 객실 찾기', size: '화물선·항공모함과 크기 비교', cmpNone: '비교 안 함', ships: '크루즈선', refs: '익숙한 것들',
    about: '약', max: '최대', dbl: '2인 1실 기준', guests: '명', unknown: '확인 못 함', gtUnit: 'GT', perGuest: 'GT/명', roomy: '숫자가 클수록 한 사람이 쓰는 공간이 넓어요',
    pitches: (n) => `축구장 ${n}개를 이은 길이`, rank: (n) => `${n}위`, more: (n) => `나머지 ${n}척 더 보기`, less: '위쪽만 보기', scale: '같은 축척으로 그린 크루즈선',
    sayShip: (a, b, xl, xg) => `${a}${jo(a, '은', '는')} ${b}보다 길이가 ${xl}배, 총톤수가 ${xg}배예요.`, sayRef: (a, b, x) => `${a}의 길이는 ${b}의 ${x}배예요.`, sayRefS: (a, b, x) => `${a}의 길이는 ${b}의 ${x}%예요.`,
    same: (a, b) => `${a}${jo(a, '과', '와')} ${b}${jo(b, '은', '는')} 총톤수가 같아요.`,
    close: (a, b, dg, dl) => `${a}${jo(a, '은', '는')} ${b}보다 총톤수가 ${dg} GT 크고, 길이는 ${dl ? Math.abs(dl) + ' m ' + (dl > 0 ? '길어요' : '짧아요') : '거의 같아요'}.`, noteGt: (n) => `총톤수 순서예요. 1~${n}위는 세계 순위와 같고, 그 아래는 선사·급별 대표 배만 실었어요.`, noteOther: '이 목록에 실린 배들끼리의 순서예요.',
    tBig: '가장 큰 배 (총톤수)', tLong: '가장 긴 배', tPax: '승객이 가장 많은 배 (2인 1실)', tRoom: '1명당 공간이 가장 넓은 배', tie: (n) => `외 ${n}척`,
    recTitle: '가장 큰 여객선 기록', recCap: '그 시대에 가장 컸던 여객선의 총톤수예요. 1972~1987년에는 더 큰 배가 없어져 기록이 내려갔어요.', inService: '년 취항', ft: ''
  } : {
    gt: 'Gross tonnage', len: 'Length', pax: 'Guests', crew: 'Crew', beam: 'Beam', line: 'Cruise line', cls: 'Class', year: 'In service since', yard: 'Built by', space: 'Space per guest', pitch: 'Football pitches',
    vs: 'vs', none: 'No ship found. Try an English or Korean name, or a cruise line.', loading: 'Loading photo…', noPhoto: 'No freely licensed photo could be loaded for this ship.', photoBy: 'Photo', via: 'Wikimedia Commons',
    wiki: 'Wikipedia article', sick: 'Find the calmest cabin', size: 'Compare with cargo ships and carriers', cmpNone: 'No comparison', ships: 'Cruise ships', refs: 'Familiar things',
    about: 'about', max: 'max', dbl: 'double occupancy', guests: '', unknown: 'not confirmed', gtUnit: 'GT', perGuest: 'GT per guest', roomy: 'a higher number means more room per person',
    pitches: (n) => `${n} pitches end to end`, rank: (n) => `#${n}`, more: (n) => `Show ${n} more ships`, less: 'Show fewer', scale: 'Cruise ships drawn to the same scale',
    sayShip: (a, b, xl, xg) => `${a} is ${xl} times as long as ${b} and has ${xg} times its gross tonnage.`, sayRef: (a, b, x) => `${a} is ${x} times as long as ${b}.`, sayRefS: (a, b, x) => `${a} is ${x}% as long as ${b}.`,
    same: (a, b) => `${a} and ${b} have the same gross tonnage.`,
    close: (a, b, dg, dl) => `${a} is ${dg} GT larger than ${b} and ${dl ? Math.abs(dl) + ' m ' + (dl > 0 ? 'longer' : 'shorter') : 'about the same length'}.`, noteGt: (n) => `Ranked by gross tonnage. Places 1 to ${n} match the world ranking; below that only one or two ships per line and class are listed.`, noteOther: 'Order among the ships listed on this page.',
    tBig: 'Largest (gross tonnage)', tLong: 'Longest', tPax: 'Most guests (double occupancy)', tRoom: 'Most space per guest', tie: (n) => `+${n} more`,
    recTitle: 'The record for the largest passenger ship', recCap: 'Gross tonnage of the largest passenger ship of its day. From 1972 to 1987 the record fell because the bigger ships were gone.', inService: '', ft: 'ft'
  };
  const SHIPS = D.ships.map((s) => Object.assign({}, s, { n: ko ? s.ko : s.en, kind: 'ship' }));
  const TITANIC = Object.assign({}, D.titanic, { n: ko ? D.titanic.ko : D.titanic.en, kind: 'old' });
  const REFS = D.refs.map((r) => Object.assign({}, r, { n: ko ? r.ko : r.en, kind: 'ref' }));
  const BY = {}; SHIPS.concat([TITANIC], REFS).forEach((s) => (BY[s.id] = s));
  const lineName = (id) => D.lines[id][ko ? 1 : 0];
  const m = (x) => f(Math.round(x));
  const lenTxt = (x) => `${m(x)} m` + (ko ? '' : ` (${f(Math.round(x * 3.28084))} ft)`);
  const gtTxt = (s) => (s.approx ? T.about + ' ' : '') + f(s.gt) + ' ' + (s.grt ? 'GRT' : T.gtUnit);
  const space = (s) => (s.pax2 ? s.gt / s.pax2 : 0);
  const COL = { ship: '#1d4e89', top: '#0b2545', old: '#b45309', ref: '#6b7c93', cmp: '#c2410c' };

  // ---- drawing: side silhouettes. Length is to scale; height and shape are simplified. Bow points right. ----
  const SIL = {
    mega: [[0.01, 0, 0, 0.045, 0.97, 0.045, 1, 0.06, 0.95, 0], [0.03, 0.045, 0.03, 0.135, 0.06, 0.135, 0.06, 0.15, 0.8, 0.15, 0.83, 0.12, 0.86, 0.12, 0.89, 0.085, 0.92, 0.085, 0.94, 0.045], [0.3, 0.15, 0.31, 0.185, 0.37, 0.185, 0.385, 0.15], [0.7, 0.15, 0.705, 0.168, 0.73, 0.168, 0.735, 0.15]],
    liner: [[0.01, 0, 0, 0.05, 0.93, 0.05, 1, 0.075, 0.93, 0], [0.06, 0.05, 0.06, 0.11, 0.1, 0.11, 0.1, 0.125, 0.68, 0.125, 0.72, 0.1, 0.76, 0.1, 0.79, 0.075, 0.83, 0.05], [0.4, 0.125, 0.41, 0.17, 0.47, 0.17, 0.48, 0.125]],
    classic: [[0.02, 0, 0, 0.04, 0.03, 0.055, 0.97, 0.055, 1, 0.062, 0.985, 0], [0.2, 0.055, 0.2, 0.085, 0.74, 0.085, 0.74, 0.055], [0.29, 0.085, 0.295, 0.15, 0.325, 0.15, 0.33, 0.085], [0.4, 0.085, 0.405, 0.15, 0.435, 0.15, 0.44, 0.085], [0.51, 0.085, 0.515, 0.15, 0.545, 0.15, 0.55, 0.085], [0.62, 0.085, 0.625, 0.15, 0.655, 0.15, 0.66, 0.085]]
  };
  const HT = { mega: 0.185, liner: 0.17, classic: 0.15 };
  const hOf = (o, k) => (o.kind === 'ref' ? (o.id === 'pitch' ? 8 : Math.max(14, o.L * 0.1 * k)) : HT[o.sil] * o.L * k);
  function shape(o, k, x0, base, fill) {
    const l = o.L * k;
    if (o.kind === 'ref') {
      if (o.id === 'pitch') return `<rect x="${x0}" y="${(base - 8).toFixed(1)}" width="${l.toFixed(1)}" height="8" rx="1.5" fill="#3f9a57"/><path d="M${(x0 + l / 2).toFixed(1)} ${(base - 8).toFixed(1)}v8" stroke="#fff" stroke-width="1"/>`;
      const h = Math.max(14, l * 0.1); // a tower lying on its side, base to the left
      return `<path d="M${x0} ${base}V${(base - h).toFixed(1)}L${(x0 + l).toFixed(1)} ${(base - h / 2 - 1).toFixed(1)}v2Z" fill="${fill}"/>`;
    }
    const g = SIL[o.sil].map((p) => { let d = ''; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + (x0 + p[i] * l).toFixed(1) + ' ' + (base - p[i + 1] * l).toFixed(1); return `<path d="${d}Z"/>`; }).join('');
    const band = o.sil === 'classic' ? '' : `<path d="M${(x0 + 0.09 * l).toFixed(1)} ${(base - 0.075 * l).toFixed(1)}H${(x0 + 0.8 * l).toFixed(1)}M${(x0 + 0.09 * l).toFixed(1)} ${(base - 0.105 * l).toFixed(1)}H${(x0 + 0.78 * l).toFixed(1)}" stroke="#fff" stroke-opacity=".45" stroke-width="${Math.max(1, 0.006 * l).toFixed(1)}"/>`;
    return `<g fill="${fill}">${g}</g>${band}`;
  }
  const sea = (x, y, w) => `<path d="M${x} ${y}H${x + w}" stroke="#9fc3d8" stroke-width="2" stroke-linecap="round"/>`;
  const width = (el) => Math.max(280, Math.min(900, Math.round((el && el.clientWidth) || 640)));
  const LMAX = Math.max(...SHIPS.map((s) => s.L));
  function duo(a, b) {
    const W = width($('czOut')), pad = 8, list = b ? [a, b] : [a], k = (W - pad * 2) / Math.max(...list.map((o) => o.L));
    let y = 6, h = '';
    list.forEach((o, i) => {
      const hh = hOf(o, k); y += hh;
      h += (o.kind === 'ref' ? '' : sea(pad, y + 1, W - pad * 2)) + shape(o, k, pad, y, i ? COL.cmp : COL.top);
      h += `<text x="${pad}" y="${y + 17}" font-size="13" fill="#5a6a80">${esc(o.n)} · ${m(o.L)} m</text>`;
      y += 28;
    });
    return `<svg viewBox="0 0 ${W} ${y}" role="img" aria-label="${esc(list.map((o) => o.n).join(' ' + T.vs + ' '))}" class="nt-duo">${h}</svg>`;
  }

  // ---- state ----
  const SORTS = { gt: (s) => s.gt, len: (s) => s.L, pax: (s) => s.pax2 || 0, space: (s) => space(s), year: (s) => s.year };
  let cur = SHIPS[0].id, cmp = 'titanic', sort = 'gt', line = '', all = false;
  {
    const p = new URLSearchParams(location.hash.slice(1));
    if (BY[p.get('s')] && BY[p.get('s')].kind !== 'ref') cur = p.get('s');
    if (p.has('c')) cmp = BY[p.get('c')] && p.get('c') !== cur ? p.get('c') : '';
    if (cmp === cur) cmp = '';
    if (SORTS[p.get('o')]) sort = p.get('o');
    if (D.lines[p.get('l')]) line = p.get('l');
    all = p.get('a') === '1';
  }
  function save() { const p = new URLSearchParams(); p.set('s', cur); p.set('c', cmp); if (sort !== 'gt') p.set('o', sort); if (line) p.set('l', line); if (all) p.set('a', '1'); history.replaceState(null, '', '#' + p.toString()); }

  // ---- ranking drawn to one scale ----
  const FIRST = 10;
  const sortVal = (s) => (sort === 'gt' ? gtTxt(s) : sort === 'len' ? `${m(s.L)} m` : sort === 'pax' ? (s.pax2 ? f(s.pax2) + (ko ? '명' : ' guests') : T.unknown) : sort === 'space' ? (s.pax2 ? f(space(s), 1) + ' ' + T.perGuest : T.unknown) : String(s.year));
  function ranked() {
    const v = SORTS[sort], list = SHIPS.filter((s) => !line || s.line === line).sort((a, b) => v(b) - v(a) || a.year - b.year);
    let r = 0; list.forEach((s, i) => { if (!i || v(s) !== v(list[i - 1])) r = i + 1; s.rank = r; });
    return list;
  }
  function lineup() {
    const full = ranked(), list = all || full.length <= FIRST + 2 ? full : full.slice(0, FIRST);
    if (!all && !list.some((s) => s.id === cur)) { const c = full.find((s) => s.id === cur); if (c) list.push(c); }
    const W = width($('czScale')), pad = 8, k = (W - pad * 2) / LMAX;
    let y = 4, h = '';
    list.forEach((s) => {
      const hh = hOf(s, k), top = y; y += 40 + hh;
      h += `<g class="nt-row${s.id === cur ? ' on' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(T.rank(s.rank) + ' ' + s.n)}">`
        + `<rect x="0" y="${top}" width="${W}" height="${hh + 48}" rx="8" fill="none" pointer-events="all" class="nt-hit"/>`
        + `<text x="${pad}" y="${top + 16}" font-size="14" font-weight="700" fill="#152238">${T.rank(s.rank)} ${esc(s.n)}</text>`
        + `<text x="${pad}" y="${top + 33}" font-size="12.5" fill="#5a6a80">${esc(lineName(s.line))} · ${s.year}</text>`
        + `<text x="${W - pad}" y="${top + 33}" font-size="13" font-weight="700" fill="#1d4e89" text-anchor="end">${esc(sortVal(s))}</text>`
        + sea(pad, y + 1, W - pad * 2) + shape(s, k, pad, y, s.top ? COL.top : COL.ship) + '</g>';
      y += 12;
    });
    $('czScale').innerHTML = `<svg viewBox="0 0 ${W} ${y}" class="nt-lineup" role="group" aria-label="${T.scale}">${h}</svg>`;
    const rest = full.length - list.length, btn = $('czMore');
    btn.hidden = full.length <= FIRST + 2; btn.textContent = all ? T.less : T.more(rest);
    $('czNote').textContent = sort === 'gt' && !line ? T.noteGt(SHIPS.filter((x) => x.top).length) : T.noteOther;
  }

  // ---- photo: lead picture of the ship's English Wikipedia article, with the credit Commons reports ----
  const API = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query&';
  const PH = {};
  const plain = (html) => { const d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  function photo(title) {
    if (PH[title]) return PH[title];
    return (PH[title] = fetch(API + 'redirects=1&prop=pageimages&piprop=name|thumbnail&pithumbsize=960&pilicense=free&titles=' + encodeURIComponent(title)).then((r) => r.json()).then((j) => {
      const pg = j && j.query && j.query.pages && j.query.pages[0];
      if (!pg || !pg.thumbnail || !pg.pageimage) return null;
      return fetch(API + 'prop=imageinfo&iiprop=extmetadata|url&iiextmetadatafilter=Artist|LicenseShortName&titles=' + encodeURIComponent('File:' + pg.pageimage)).then((r) => r.json()).then((k) => {
        const fp = k && k.query && k.query.pages && k.query.pages[0], ii = fp && fp.imageinfo && fp.imageinfo[0], md = ii && ii.extmetadata;
        if (!ii || !md || fp.imagerepository !== 'shared' || !md.LicenseShortName) return null; // only files hosted on Commons with a stated licence
        return { src: pg.thumbnail.source, w: pg.thumbnail.width, h: pg.thumbnail.height, artist: plain((md.Artist && md.Artist.value) || '').slice(0, 90), lic: plain(md.LicenseShortName.value), page: ii.descriptionurl };
      });
    }).catch(() => null));
  }
  function showPhoto() {
    const s = BY[cur], box = $('czPhoto'), key = cur; if (!box) return;
    box.innerHTML = `<p class="hint">${T.loading}</p>`;
    photo(s.wiki).then((p) => {
      if (key !== cur || !$('czPhoto')) return;
      if (!p || !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.src)) { box.innerHTML = `<p class="hint">${T.noPhoto}</p>`; return; }
      box.innerHTML = `<figure class="nt-fig"><img src="${esc(p.src)}" width="${+p.w || 960}" height="${+p.h || 640}" alt="${esc(s.n)}" loading="lazy" decoding="async">`
        + `<figcaption>${T.photoBy}: ${p.artist ? esc(p.artist) + ' · ' : ''}${esc(p.lic)} · <a href="${esc(p.page)}" target="_blank" rel="noopener">${T.via}</a></figcaption></figure>`;
      box.querySelector('img').addEventListener('error', () => { box.innerHTML = `<p class="hint">${T.noPhoto}</p>`; });
    });
  }

  // ---- detail panel ----
  const stat = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;
  const paxTxt = (s) => (s.pax2 ? f(s.pax2) + (ko ? '명' : '') : T.unknown);
  const paxFull = (s) => (s.kind === 'old' ? f(s.pax2) + (ko ? '명' : '') : (s.pax2 ? `${f(s.pax2)}${ko ? '명' : ''} (${T.dbl})` : T.unknown) + (s.paxMax ? (ko ? `, ${T.max} ${f(s.paxMax)}명` : `, ${T.max} ${f(s.paxMax)}`) : ''));
  const x1 = (x) => f(x, x < 10 ? 1 : 0);
  function render() {
    const s = BY[cur], c = cmp && BY[cmp];
    $('czName').innerHTML = esc(s.n) + (c ? ` <span class="hint">${T.vs}</span> ${esc(c.n)}` : '');
    let h = duo(s, c);
    if (c && c.kind === 'ref') { const x = s.L / c.L; h += `<p class="nt-say">${x >= 1 ? T.sayRef(esc(s.n), esc(c.n), x1(x)) : T.sayRefS(esc(s.n), esc(c.n), f(x * 100))}</p>`; }
    else if (c) {
      const a = s.gt >= c.gt ? s : c, b = a === s ? c : s;
      h += `<p class="nt-say">${a.gt === b.gt ? T.same(esc(a.n), esc(b.n)) : a.gt / b.gt < 1.25 ? T.close(esc(a.n), esc(b.n), f(a.gt - b.gt), Math.round(a.L) - Math.round(b.L)) : T.sayShip(esc(a.n), esc(b.n), x1(a.L / b.L), x1(a.gt / b.gt))}</p>`;
    }
    if (c && c.kind !== 'ref') {
      const row = (l, fn) => `<tr><th>${l}</th><td>${fn(s)}</td><td>${fn(c)}</td></tr>`;
      h += `<div class="tablewrap"><table class="nt-tab"><thead><tr><th></th><th>${esc(s.n)}</th><th>${esc(c.n)}</th></tr></thead><tbody>`
        + row(T.gt, gtTxt) + row(T.len, (o) => lenTxt(o.L)) + row(T.beam, (o) => f(o.B, o.B % 1 ? 1 : 0) + ' m') + row(T.pax, paxFull)
        + row(T.crew, (o) => (o.crew ? f(o.crew) + (ko ? '명' : '') : T.unknown)) + row(T.space, (o) => (o.pax2 ? f(space(o), 1) + ' ' + T.perGuest : T.unknown))
        + row(T.year, (o) => o.year + (ko ? '년' : '')) + row(T.line, (o) => esc(lineName(o.line))) + row(T.yard, (o) => esc(o.yard[ko ? 1 : 0]))
        + '</tbody></table></div>';
    } else {
      h += '<div class="grid nt-stats">' + stat(gtTxt(s), T.gt) + stat(lenTxt(s.L), T.len) + stat(paxTxt(s), T.pax + (s.kind === 'old' ? '' : ` (${T.dbl})`)) + stat(s.crew ? f(s.crew) + (ko ? '명' : '') : T.unknown, T.crew) + '</div>'
        + `<dl class="nt-dl"><dt>${T.line}</dt><dd>${esc(lineName(s.line))} · ${esc(ko ? s.clsKo : s.cls)} · ${s.year}${ko ? '년 취항' : ''}</dd>`
        + `<dt>${T.yard}</dt><dd>${esc(s.yard[ko ? 1 : 0])}</dd>`
        + `<dt>${T.pax}</dt><dd>${paxFull(s)}</dd>`
        + `<dt>${T.beam}</dt><dd>${f(s.B, s.B % 1 ? 1 : 0)} m</dd>`
        + (s.pax2 ? `<dt>${T.space}</dt><dd>${f(space(s), 1)} ${T.perGuest} <span class="hint">(${T.roomy})</span></dd>` : '')
        + `<dt>${T.pitch}</dt><dd>${T.pitches(f(s.L / 105, 1))}</dd></dl>`;
    }
    h += '<div id="czPhoto"></div>'
      + `<p class="nt-links"><a href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.wiki.replace(/ /g, '_'))}" target="_blank" rel="noopener">${T.wiki}</a> · <a href="../seasickness/">${T.sick}</a> · <a href="../ship-size-comparison/">${T.size}</a></p>`;
    $('czOut').innerHTML = h;
    lineup();
    $('czCmp').value = cmp; $('czLine').value = line;
    document.querySelectorAll('#czSort button').forEach((b) => b.classList.toggle('on', b.dataset.o === sort));
    save(); showPhoto();
  }
  function pick(id) { if (!BY[id] || BY[id].kind === 'ref') return; cur = id; if (cmp === id) cmp = ''; render(); }
  function toResult() { const o = $('czName'); if (o && o.getBoundingClientRect && (o.getBoundingClientRect().top < 0 || o.getBoundingClientRect().top > innerHeight * 0.6)) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ---- controls ----
  const opt = (o) => `<option value="${o.id}">${esc(o.n)}${o.kind === 'ref' ? ` (${m(o.L)} m)` : ''}</option>`;
  $('czCmp').innerHTML = `<option value="">${T.cmpNone}</option>` + opt(TITANIC) + `<optgroup label="${T.refs}">${REFS.map(opt).join('')}</optgroup><optgroup label="${T.ships}">${SHIPS.map(opt).join('')}</optgroup>`;
  $('czCmp').addEventListener('change', (e) => { cmp = e.target.value === cur ? '' : e.target.value; render(); });
  { const used = [...new Set(SHIPS.map((s) => s.line))]; $('czLine').innerHTML = `<option value="">${ko ? '모든 선사' : 'All cruise lines'}</option>` + used.map((id) => `<option value="${id}">${esc(lineName(id))}</option>`).join(''); }
  $('czLine').addEventListener('change', (e) => { line = e.target.value; all = false; const l = ranked(); if (line && !l.some((s) => s.id === cur)) cur = l[0].id; if (cmp === cur) cmp = ''; render(); });
  $('czSort').addEventListener('click', (e) => { const b = e.target.closest('button[data-o]'); if (b) { sort = b.dataset.o; render(); } });
  $('czMore').addEventListener('click', () => { all = !all; lineup(); save(); });
  const rowPick = (e) => { const g = e.target.closest('.nt-row'); if (g) { pick(g.dataset.id); toResult(); } };
  $('czScale').addEventListener('click', rowPick);
  $('czScale').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rowPick(e); } });

  // ---- search: English and Korean names, cruise lines, classes, Korean initial consonants ----
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...s].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c <= 11171 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9\u3131-\u314e\uac00-\ud7a3]+/g, ' ').trim();
  const IDX = SHIPS.concat([TITANIC]).map((s) => ({ id: s.id, label: s.n, sub: lineName(s.line) + ' · ' + s.year, keys: [s.en, s.ko, D.lines[s.line][0], D.lines[s.line][1], s.cls, s.clsKo].concat((s.alias || '').split(' ').filter(Boolean)).map(norm) }));
  IDX.forEach((x) => { x.cho = x.keys.map((k) => cho(k).replace(/ /g, '')); });
  function find(q) {
    const n = norm(q), nc = n.replace(/ /g, ''); if (!n) return [];
    const onlyCho = /^[\u3131-\u314e]+$/.test(nc);
    return IDX.map((x, at) => {
      let s = 0;
      x.keys.forEach((k, i) => {
        if (onlyCho) { const c = x.cho[i]; if (c.startsWith(nc)) s = Math.max(s, 60 + (i < 2 ? 6 : 0)); else if (c.includes(nc)) s = Math.max(s, 40); return; }
        const name = i < 2 ? 6 : 0, kc = k.replace(/ /g, '');
        if (k === n) s = Math.max(s, 100 + name); else if (k.startsWith(n) || kc.startsWith(nc)) s = Math.max(s, 80 + name); else if (k.split(' ').some((w) => w.startsWith(n))) s = Math.max(s, 70 + name); else if (k.includes(n) || kc.includes(nc)) s = Math.max(s, 50 + name);
      });
      return { x, s, at };
    }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s || a.at - b.at).slice(0, 8).map((r) => r.x);
  }
  const q = $('czQ'), sg = $('czSugg'); let hits = [], act = -1;
  function drawSugg() {
    sg.innerHTML = hits.length ? hits.map((x, i) => `<button type="button" role="option" id="czS${i}" data-i="${i}" class="${i === act ? 'on' : ''}" aria-selected="${i === act}">${esc(x.label)} <span class="hint">${esc(x.sub)}</span></button>`).join('') : `<div class="hint nt-none">${T.none}</div>`;
    sg.hidden = !q.value.trim(); q.setAttribute('aria-expanded', String(!sg.hidden));
    if (act >= 0) q.setAttribute('aria-activedescendant', 'czS' + act); else q.removeAttribute('aria-activedescendant');
  }
  function choose(x) { if (!x) return; q.value = ''; sg.hidden = true; q.setAttribute('aria-expanded', 'false'); if (line && BY[x.id].line !== line) line = ''; pick(x.id); toResult(); }
  q.addEventListener('input', () => { hits = find(q.value); act = hits.length ? 0 : -1; drawSugg(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!hits.length) return; e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; drawSugg(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(hits[Math.max(act, 0)]); }
    else if (e.key === 'Escape') { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); }
  });
  sg.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) choose(hits[+b.dataset.i]); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nt-find')) { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); } });

  // ---- summary tiles ----
  {
    const best = (v) => { const top = Math.max(...SHIPS.map(v)); return SHIPS.filter((s) => v(s) === top); };
    const name = (l) => esc(l[0].n) + (l.length > 1 ? ` <small>${T.tie(l.length - 1)}</small>` : '');
    const big = best((s) => s.gt), lon = best((s) => Math.round(s.L)), pax = best((s) => s.pax2 || 0), room = best((s) => Math.round(space(s) * 10));
    const tile = (l, v, cap) => `<button type="button" class="stat cz-tile" data-id="${l[0].id}"><b>${name(l)}</b><span>${cap} · ${v}</span></button>`;
    $('czTiles').innerHTML = tile(big, gtTxt(big[0]), T.tBig) + tile(lon, m(lon[0].L) + ' m', T.tLong) + tile(pax, f(pax[0].pax2) + (ko ? '명' : ''), T.tPax) + tile(room, f(space(room[0]), 1) + ' ' + T.perGuest, T.tRoom);
    $('czTiles').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) { if (line && BY[b.dataset.id].line !== line) line = ''; pick(b.dataset.id); toResult(); } });
  }

  // ---- record chart: the largest passenger ship of its day ----
  function record() {
    const el = $('czRec'); if (!el) return;
    const W = width(el), H = 250, L = 46, R = 12, Tp = 16, B = 26, R0 = D.record, x0 = 1900, x1y = 2030, yMax = 260000;
    const X = (y) => L + (y - x0) / (x1y - x0) * (W - L - R), Y = (g) => H - B - g / yMax * (H - B - Tp);
    let h = '';
    [50000, 100000, 150000, 200000, 250000].forEach((g) => { h += `<path d="M${L} ${Y(g).toFixed(1)}H${W - R}" stroke="#e3eaf1"/><text x="${L - 6}" y="${(Y(g) + 4).toFixed(1)}" font-size="11" fill="#5a6a80" text-anchor="end">${g / 1000}k</text>`; });
    [1900, 1925, 1950, 1975, 2000, 2025].forEach((y) => { h += `<text x="${X(y).toFixed(1)}" y="${H - 8}" font-size="11" fill="#5a6a80" text-anchor="middle">${y}</text>`; });
    let d = '';
    R0.forEach((r, i) => { d += (i ? `H${X(r[0]).toFixed(1)}V` : `M${X(r[0]).toFixed(1)} `) + Y(r[2]).toFixed(1); });
    d += `H${X(2026).toFixed(1)}`;
    h += `<path d="${d}" fill="none" stroke="#1d4e89" stroke-width="2.5" stroke-linejoin="round"/>`;
    R0.forEach((r) => {
      h += `<circle cx="${X(r[0]).toFixed(1)}" cy="${Y(r[2]).toFixed(1)}" r="${r[3] ? 4 : 2.2}" fill="${r[3] ? '#c2410c' : '#1d4e89'}"><title>${esc(r[1])} (${r[0]}): ${f(r[2])}</title></circle>`;
      if (r[3]) { const right = X(r[0]) > W - 150; h += `<text x="${(X(r[0]) + (right ? -8 : 8)).toFixed(1)}" y="${(Y(r[2]) + (r[3] === 2 ? 15 : -7)).toFixed(1)}" font-size="12" font-weight="700" fill="#152238" text-anchor="${right ? 'end' : 'start'}">${esc(ko ? r[4] : r[1])} ${r[0]}</text>`; }
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="nt-lineup" role="img" aria-label="${T.recTitle}">${h}</svg><p class="hint">${T.recCap}</p>`;
  }

  NT.share($('share'));
  render(); record();
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { $('czOut').firstElementChild && render(); record(); }, 200); });
})();
