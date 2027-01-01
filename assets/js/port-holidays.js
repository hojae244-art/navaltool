/* Port holiday calendar.
   Index: smart country/port search, overlapping month calendar + timeline (one colour per country), summary tiles,
   day details, long breaks, working-day calculator, holiday list. Country pages: jump search, year calendar with
   tap details, long breaks, next holiday, .ics download. Data: assets/holidays/ (made by _build/make-holidays.py). */
(function () {
  const ko = document.documentElement.lang === 'ko', loc = ko ? 'ko-KR' : 'en-US';
  const $ = (id) => document.getElementById(id);
  const host = document.querySelector('[data-hroot]');
  if (!host) return;
  const BASE = host.dataset.hroot;
  const T = ko ? {
    none: '위 검색창에서 나라나 항구를 골라 보세요.', free: '이 기간에는 공휴일이 없어요.', remove: '빼기', max: '한 번에 8개 나라까지 비교할 수 있어요.',
    wk: '주말', work: '작업일', hol: '공휴일', inD: (n) => (n === 0 ? '오늘' : n === 1 ? '내일' : `${n}일 뒤`), noNext: '자료 안에 남은 공휴일 없음',
    err: '자료를 불러오지 못했어요. 새로고침해 보세요.', of: (a, b) => `${a}/${b}일`, nores: '찾는 나라가 없어요. 영어 이름이나 항구 이름으로도 찾아 보세요.',
    port: '항구', alias: '다른 이름', allWork: '모두 일하는 날', someOff: '한 나라라도 쉬는 날', longest: '가장 긴 연휴', days: (n) => `${n}일`,
    noBreak: '3일 넘는 연휴 없음', breaks: '3일 이상 쉬는 연휴', allOff: '모두 쉬는 날(공휴일 포함)', partWk: '일부 나라만 주말',
    working: '작업일', result: '끝나는 날', cal: '달력상 일수', skip: (h, w) => `공휴일 ${h}일, 주말 ${w}일 건너뜀`, beyond: '자료(2028년) 밖이라 계산할 수 없어요.',
    date: '날짜', country: '나라', tap: '날짜를 누르면 나라별로 쉬는지 보여 줘요.', workYear: (n, b) => `작업일 ${n}일 · 3일 이상 연휴 ${b}번`,
  } : {
    none: 'Search a country or port above to start.', free: 'No public holidays in this window.', remove: 'Remove', max: 'You can compare up to 8 countries at once.',
    wk: 'Weekend', work: 'Working day', hol: 'Holiday', inD: (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`), noNext: 'No more holidays in the data',
    err: 'Could not load the data. Please reload.', of: (a, b) => `${a}/${b} d`, nores: 'No match. Try the English name, a code like AE, or a port name.',
    port: 'port', alias: 'also called', allWork: 'Days everyone works', someOff: 'Days someone is closed', longest: 'Longest break', days: (n) => `${n} day${n > 1 ? 's' : ''}`,
    noBreak: 'No break of 3+ days', breaks: 'Long breaks (3+ days off in a row)', allOff: 'Everyone closed (holiday)', partWk: 'Weekend for some',
    working: 'Working days', result: 'Ends on', cal: 'Calendar days', skip: (h, w) => `skips ${h} holiday${h === 1 ? '' : 's'}, ${w} weekend days`, beyond: 'Past the end of the data (2028).',
    date: 'Date', country: 'Country', tap: 'Tap a day to see who is closed.', workYear: (n, b) => `${n} working days · ${b} long break${b === 1 ? '' : 's'}`,
  };
  const PAL = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (d, o) => d.toLocaleDateString(loc, o);
  const fD = (d) => fmt(d, { weekday: 'short', month: 'short', day: 'numeric' });
  const flag = (cc) => String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0)));
  const getJ = (f) => fetch(BASE + f).then((r) => { if (!r.ok) throw new Error(f); return r.json(); });

  /* ---------- smart search ---------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cho = (s) => [...s].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  let N = null, IDX = null, idxP = null;
  function loadIndex() {
    if (!idxP) idxP = Promise.all([getJ(`names-${ko ? 'ko' : 'en'}.json`), getJ('search.json')]).then(([names, sx]) => {
      N = names; IDX = [];
      for (const c in N) {
        IDX.push({ c, t: norm(N[c][0]), k: 0 }, { c, t: norm(N[c][3]), k: 0 }, { c, t: c.toLowerCase(), k: 1 });
        if (sx.alias[c]) IDX.push({ c, t: norm(sx.alias[c]), k: 1, raw: sx.alias[c] });
      }
      sx.ports.forEach(([en, c, kn]) => { if (N[c]) IDX.push({ c, t: norm(en + ' ' + kn), k: 2, raw: ko ? kn : en }); });
      IDX.forEach((e) => { e.ch = cho(e.t).replace(/ /g, ''); });
    });
    return idxP;
  }
  function score(q, e) {
    const t = e.t;
    if (t === q) return 100;
    if (t.startsWith(q)) return 85;
    if ((' ' + t).includes(' ' + q)) return 72;
    if (/^[ㄱ-ㅎ]+$/.test(q) && e.ch.includes(q)) return e.ch.startsWith(q) ? 65 : 45;
    if (t.includes(q)) return 55;
    if (q.length >= 3 && !e.k) { let i = 0; for (const ch of t) if (ch === q[i]) i++; if (i === q.length) return 20; }
    return 0;
  }
  function search(qr, limit) {
    const q = norm(qr); if (!q) return [];
    const best = {};
    IDX.forEach((e) => {
      let s = score(q, e); if (!s) return;
      if (e.k) s -= 3; // a real name beats an alias or a port with the same score
      if (!best[e.c] || s > best[e.c].s) best[e.c] = { c: e.c, s, k: e.k, raw: e.raw };
    });
    return Object.values(best).sort((a, b) => b.s - a.s || N[a.c][0].localeCompare(N[b.c][0], loc)).slice(0, limit || 999);
  }
  function combo(input, onPick) {
    const box = document.createElement('div'); box.className = 'ph-sugg'; box.hidden = true; box.setAttribute('role', 'listbox');
    input.parentNode.appendChild(box); input.setAttribute('role', 'combobox'); input.setAttribute('aria-expanded', 'false');
    let items = [], cur = 0;
    const why = (r) => {
      if (r.k === 2) return `${T.port}: ${r.raw}`;
      if (r.k === 1 && r.raw) { const q = norm(input.value).split(' ')[0]; const hit = r.raw.split(' ').find((w) => norm(w).startsWith(q)); return hit ? `${T.alias}: ${hit.length <= 3 ? hit.toUpperCase() : hit[0].toUpperCase() + hit.slice(1)}` : N[r.c][3]; }
      return N[r.c][3];
    };
    const draw = () => {
      if (!input.value.trim()) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
      items = search(input.value, 8); cur = 0;
      box.innerHTML = items.length ? items.map((r, i) => `<button type="button" role="option" data-i="${i}"${i === cur ? ' class="on"' : ''}><span class="fl">${flag(r.c)}</span><b>${esc(N[r.c][0])}</b><small>${esc(why(r))}</small></button>`).join('')
        : `<div class="ph-nores">${T.nores}</div>`;
      box.hidden = false; input.setAttribute('aria-expanded', 'true');
    };
    const pick = (i) => { const r = items[i]; if (!r) return; box.hidden = true; input.value = ''; onPick(r.c); };
    input.addEventListener('focus', () => loadIndex().then(draw));
    input.addEventListener('input', () => loadIndex().then(draw));
    input.addEventListener('keydown', (e) => {
      if (box.hidden || !items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; box.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === cur)); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(cur); }
      else if (e.key === 'Escape') box.hidden = true;
    });
    box.addEventListener('mousedown', (e) => e.preventDefault());
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) pick(+b.dataset.i); });
    input.addEventListener('blur', () => setTimeout(() => { box.hidden = true; }, 150));
  }

  /* ---------- shared helpers ---------- */
  // runs of 3+ consecutive days off (weekend or holiday) that include at least one holiday
  function breaks(days, offOf) {
    const out = []; let run = null;
    const end = () => { if (run && run.n >= 3 && run.h.length) out.push(run); run = null; };
    days.forEach((d) => {
      const o = offOf(d);
      if (o) { if (!run) run = { s: d, e: d, n: 0, h: [] }; run.e = d; run.n++; if (o.h) o.h.forEach((x) => { if (!run.h.includes(x)) run.h.push(x); }); }
      else end();
    });
    end();
    return out;
  }
  const range = (s, e) => (ymd(s) === ymd(e) ? fmt(s, { month: 'short', day: 'numeric' }) : `${fmt(s, { month: 'short', day: 'numeric' })} – ${fmt(e, { month: 'short', day: 'numeric' })}`);
  const WDN = [...Array(7)].map((_, i) => fmt(new Date(2024, 0, 1 + i), { weekday: 'narrow' })); // Monday first (2024-01-01 was a Monday)
  function breakRows(list, showName) {
    const mx = Math.max(5, ...list.map((b) => b.n));
    return '<div class="ph-brk">' + list.map((b) => `<div class="ph-br"><span class="ph-brd">${range(b.s, b.e)}</span>` +
      `<span class="ph-brbar"><i style="width:${(b.n / mx) * 100}%;background:${b.col}"></i><em>${T.days(b.n)}</em></span>` +
      `<span class="ph-brn">${showName ? `<span class="dot" style="background:${b.col}"></span>${esc(b.name)} · ` : ''}${esc(b.h.slice(0, 2).join(', '))}</span></div>`).join('') + '</div>';
  }
  const tag = (o) => (o ? (o.h ? `<span class="ph-tag ho">${T.hol}</span> ${esc(o.h.join(', '))}` : `<span class="ph-tag we">${T.wk}</span>`) : `<span class="ph-tag ok">${T.work}</span>`);

  /* ---------- directory filter (index) ---------- */
  const fi = $('phFind');
  if (fi) fi.addEventListener('input', () => loadIndex().then(() => {
    const q = fi.value.trim(), hit = q ? new Set(search(q).map((r) => r.c.toLowerCase())) : null;
    document.querySelectorAll('#phFind + .ph-dir a').forEach((a) => { a.hidden = !!hit && !hit.has(a.dataset.k.slice(-2)); });
  }));

  /* ---------- country page ---------- */
  const cp = $('phCountry');
  if (cp) {
    const jump = $('phJump');
    if (jump) combo(jump, (c) => { location.href = N[c][1] ? '../' + N[c][1] + '/' : '../#c=' + c; });
    getJ(cp.dataset.cc.toLowerCase() + '.json').then(country).catch(() => { $('phNext').textContent = '–'; });
  }
  function country(d) {
    const all = []; Object.keys(d.years).forEach((y) => d.years[y].forEach((r) => all.push(r)));
    const nm = (r) => (ko && r[2]) || r[1];
    const hm = {}; all.forEach((r) => { (hm[r[0]] = hm[r[0]] || []).push(nm(r)); });
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const nx = all.find((r) => pd(r[0]) >= today);
    if (nx) {
      const n = Math.round((pd(nx[0]) - today) / 864e5);
      $('phNext').innerHTML = `${esc(nm(nx))}<small class="ph-sub">${fmt(pd(nx[0]), { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} · ${T.inD(n)}</small>`;
    } else $('phNext').textContent = T.noNext;
    const years = Object.keys(d.years);
    let cur = String(today.getFullYear()); if (!years.includes(cur)) cur = years[0];
    const tabs = document.querySelectorAll('.ph-tabs button');
    const offOf = (dt) => { const h = hm[ymd(dt)], w = d.weekend.includes(dt.getDay()); return h || w ? { h, w } : null; };
    const show = (y) => {
      cur = y;
      tabs.forEach((b) => b.classList.toggle('on', b.dataset.y === y));
      document.querySelectorAll('.ph-year').forEach((s) => { s.hidden = s.dataset.y !== y; });
      const days = []; for (let dt = new Date(+y, 0, 1); dt.getFullYear() === +y; dt = addD(dt, 1)) days.push(dt);
      const work = days.filter((x) => !offOf(x)).length, br = breaks(days, offOf);
      let h = '';
      for (let m = 0; m < 12; m++) {
        const first = new Date(+y, m, 1), n = new Date(+y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7;
        let g = WDN.map((w) => `<i class="h">${w}</i>`).join('') + '<i></i>'.repeat(off);
        for (let dd = 1; dd <= n; dd++) {
          const dt = new Date(+y, m, dd), k = ymd(dt), o = offOf(dt);
          g += `<button type="button" class="${o ? (o.h ? 'ho' : 'we') : ''}" data-k="${k}"${hm[k] ? ` title="${esc(hm[k].join(', '))}"` : ''}>${dd}</button>`;
        }
        h += `<div class="ph-m"><b>${fmt(first, { month: 'long' })}</b><div class="ph-g">${g}</div></div>`;
      }
      $('phCal').innerHTML = h;
      $('phCalDay').innerHTML = `<span class="hint">${T.workYear(work, br.length)}. ${T.tap}</span>`;
      $('phBreaks').innerHTML = br.length ? `<h3>${T.breaks}</h3>` + breakRows(br.map((b) => ({ ...b, col: '#f47230' })), false) : '';
    };
    $('phCal').addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      $('phCal').querySelectorAll('.sel').forEach((x) => x.classList.remove('sel')); b.classList.add('sel');
      const dt = pd(b.dataset.k);
      $('phCalDay').innerHTML = `<b>${fmt(dt, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</b> · ${tag(offOf(dt))}`;
    });
    tabs.forEach((b) => b.addEventListener('click', () => show(b.dataset.y)));
    show(cur);
    $('phIcs').addEventListener('click', () => {
      const st = ymd(new Date()).replace(/-/g, '') + 'T000000Z';
      let s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//Port Holidays//EN\r\nCALSCALE:GREGORIAN\r\nX-WR-CALNAME:' + d.name + ' public holidays\r\n';
      all.forEach((r, i) => {
        const a = r[0].replace(/-/g, '');
        s += `BEGIN:VEVENT\r\nUID:${d.cc}-${a}-${i}@navaltool.com\r\nDTSTAMP:${st}\r\nDTSTART;VALUE=DATE:${a}\r\nDTEND;VALUE=DATE:${ymd(addD(pd(r[0]), 1)).replace(/-/g, '')}\r\nSUMMARY:${d.name}: ${nm(r).replace(/[,;]/g, ' ')}\r\nTRANSP:TRANSPARENT\r\nEND:VEVENT\r\n`;
      });
      s += 'END:VCALENDAR\r\n';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' }));
      a.download = d.cc.toLowerCase() + '-public-holidays.ics';
      document.body.appendChild(a); a.click(); a.remove();
      if (window.gtag) gtag('event', 'ics_download', { country: d.cc });
    });
  }

  /* ---------- route planner (index) ---------- */
  const pl = $('phPlan');
  if (!pl) return;
  let ALL = null, sel = [], view = 'cal', pickDay = null;
  const slot = {};
  const out = $('phOut');
  const p = new URLSearchParams(location.hash.slice(1));
  const want = (p.has('c') ? p.get('c') : 'CN,KR,SG,NL,US').split(',').filter(Boolean).slice(0, 8);
  $('phFrom').value = p.get('from') || ymd(new Date());
  if (p.get('d')) $('phDays').value = p.get('d');
  if (p.get('v') === 'line') view = 'line';
  $('phWs').value = p.get('ws') || $('phFrom').value;
  if (p.get('n')) $('phWn').value = p.get('n');
  const color = (c) => PAL[slot[c]];
  function addC(c) {
    if (sel.includes(c)) return;
    if (sel.length >= 8) { flash(T.max); return; }
    const used = new Set(sel.map((x) => slot[x]));
    if (slot[c] === undefined || used.has(slot[c])) { let i = 0; while (used.has(i)) i++; slot[c] = i; } // a country keeps its colour
    sel.push(c);
  }
  function flash(m) { const e = document.createElement('span'); e.className = 'hint ph-warn'; e.textContent = m; $('phSel').appendChild(e); setTimeout(() => e.remove(), 3000); }
  combo($('phAdd'), (c) => { addC(c); run(); });
  $('phSel').addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) { sel = sel.filter((c) => c !== b.dataset.rm); run(); } });
  pl.querySelectorAll('[data-set]').forEach((b) => b.addEventListener('click', () => { sel = []; (b.dataset.set ? b.dataset.set.split(',') : []).forEach(addC); run(); }));
  pl.querySelectorAll('.ph-view button').forEach((b) => b.addEventListener('click', () => { view = b.dataset.v; run(); }));
  ['phFrom', 'phDays', 'phWs', 'phWn'].forEach((id) => $(id).addEventListener('change', () => run()));
  $('phWn').addEventListener('input', () => run());
  out.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { pickDay = b.dataset.k; run(); } });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (view === 'line') run(); }, 200); });

  Promise.all([getJ('all.json'), loadIndex()]).then(([a]) => {
    ALL = {};
    for (const c in a) { const m = (ALL[c] = {}); a[c].forEach((s) => { const k = '20' + s.slice(0, 2) + '-' + s.slice(2, 4) + '-' + s.slice(4, 6); (m[k] = m[k] || []).push(s.slice(7)); }); }
    want.forEach((c) => { if (N[c]) addC(c); });
    run();
  }).catch(() => { out.innerHTML = `<div class="msg">${T.err}</div>`; });

  const offC = (c, d) => { const h = ALL[c] && ALL[c][ymd(d)], w = N[c][2].includes(d.getDay()); return h || w ? { h, w } : null; };
  const MAXD = new Date(2028, 11, 31);

  function run() {
    $('phSel').innerHTML = sel.map((c) => `<button type="button" class="on" data-rm="${c}" style="--c:${color(c)}" aria-label="${T.remove} ${esc(N[c][0])}"><span class="dot"></span>${flag(c)} ${esc(N[c][0])} <span aria-hidden="true">✕</span></button>`).join('') || `<span class="hint">${T.none}</span>`;
    pl.querySelectorAll('.ph-view button').forEach((b) => b.classList.toggle('on', b.dataset.v === view));
    history.replaceState(null, '', '#' + new URLSearchParams({ c: sel.join(','), from: $('phFrom').value, d: $('phDays').value, v: view, ws: $('phWs').value, n: $('phWn').value }).toString());
    if (!ALL) return;
    if (!sel.length) { out.innerHTML = `<div class="msg">${T.none}</div>`; ['phSum', 'phDay', 'phBreaks', 'phWork', 'phList2'].forEach((id) => { $(id).innerHTML = ''; }); return; }
    const from = pd($('phFrom').value || ymd(new Date())), nd = +$('phDays').value;
    const days = [...Array(nd)].map((_, i) => addD(from, i));
    const inWin = new Set(days.map(ymd));
    let allWork = 0, best = null;
    const list = [], brs = [];
    days.forEach((d) => {
      const offs = sel.map((c) => offC(c, d));
      if (offs.every((o) => !o)) allWork++;
      sel.forEach((c, i) => { if (offs[i] && offs[i].h) offs[i].h.forEach((n) => list.push([ymd(d), c, n])); });
    });
    sel.forEach((c) => breaks(days, (d) => offC(c, d)).forEach((b) => { b.col = color(c); b.name = N[c][0]; brs.push(b); if (!best || b.n > best.n) best = b; }));
    brs.sort((a, b) => a.s - b.s || b.n - a.n);
    $('phSum').innerHTML = `<div class="stat"><b>${T.of(allWork, nd)}</b><span>${T.allWork}</span></div><div class="stat"><b>${T.of(nd - allWork, nd)}</b><span>${T.someOff}</span></div>` +
      `<div class="stat hl"><b>${best ? `${esc(best.name)} · ${T.days(best.n)}` : '–'}</b><span>${best ? `${T.longest}: ${range(best.s, best.e)}` : T.noBreak}</span></div>`;
    out.innerHTML = (view === 'cal' ? calView(days, inWin) : lineView(days)) +
      `<div class="ph-leg">${sel.map((c) => `<em><span style="background:${color(c)}"></span>${esc(N[c][0])}</em>`).join('')}<em><span class="we"></span>${T.wk}</em>${view === 'cal' ? `<em><span class="wp"></span>${T.partWk}</em><em><span class="ao"></span>${T.allOff}</em>` : ''}</div>`;
    // details for the picked day (default: first holiday in the window)
    if (!pickDay || !inWin.has(pickDay)) { list.sort((a, b) => (a[0] < b[0] ? -1 : 1)); pickDay = (list[0] || [ymd(from)])[0]; }
    const pdy = pd(pickDay);
    out.querySelectorAll(`[data-k="${pickDay}"]`).forEach((b) => b.classList.add('sel'));
    $('phDay').innerHTML = `<b>${fmt(pdy, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</b><span class="hint"> · ${T.tap}</span><div class="ph-dayrows">` +
      sel.map((c) => `<div><span class="dot" style="background:${color(c)}"></span>${esc(N[c][0])} ${tag(offC(c, pdy))}</div>`).join('') + '</div>';
    $('phBreaks').innerHTML = brs.length ? `<h3>${T.breaks}</h3>` + breakRows(brs, true) : '';
    // working-day calculator: N working days after the start date
    const ws = pd($('phWs').value || ymd(from)), wn = Math.max(1, Math.min(250, Math.round(+$('phWn').value || 1)));
    $('phWork').innerHTML = `<div class="tablewrap"><table><tr><th>${T.country}</th><th>${T.result}</th><th class="num">${T.cal}</th><th></th></tr>` + sel.map((c) => {
      let d = ws, left = wn, hs = 0, wk = 0;
      while (left > 0 && d < MAXD) { d = addD(d, 1); const o = offC(c, d); if (!o) left--; else if (o.h) hs++; else wk++; }
      const ok = left === 0;
      return `<tr><td><span class="dot" style="background:${color(c)}"></span>${esc(N[c][0])}</td><td><b>${ok ? fmt(d, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) : '–'}</b></td><td class="num">${ok ? Math.round((d - ws) / 864e5) : ''}</td><td class="small">${ok ? T.skip(hs, wk) : T.beyond}</td></tr>`;
    }).join('') + '</table></div>';
    list.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    $('phList2').innerHTML = list.length ? `<div class="tablewrap"><table><tr><th>${T.date}</th><th>${T.country}</th><th>${T.hol}</th></tr>` +
      list.map((r) => `<tr><td>${fD(pd(r[0]))}</td><td><span class="dot" style="background:${color(r[1])}"></span><a href="${N[r[1]][1] ? N[r[1]][1] + '/' : '#c=' + r[1]}">${esc(N[r[1]][0])}</a></td><td>${esc(r[2])}</td></tr>`).join('') + '</table></div>' : `<div class="msg">${T.free}</div>`;
  }
  // month grids covering the window; each day shows one coloured bar per country on holiday
  function calView(days, inWin) {
    const s = days[0], e = days[days.length - 1];
    let h = '<div class="ph-mcal">';
    for (let m = new Date(s.getFullYear(), s.getMonth(), 1); m <= e; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) {
      // only the weeks that touch the window
      const last = new Date(m.getFullYear(), m.getMonth() + 1, 0);
      const a = m < s ? addD(s, -((s.getDay() + 6) % 7)) : m, z = last > e ? addD(e, 6 - ((e.getDay() + 6) % 7)) : last;
      const d0 = a.getMonth() === m.getMonth() && a.getFullYear() === m.getFullYear() ? a.getDate() : 1;
      const n = z.getMonth() === m.getMonth() && z.getFullYear() === m.getFullYear() ? z.getDate() : last.getDate();
      const off = (new Date(m.getFullYear(), m.getMonth(), d0).getDay() + 6) % 7;
      let g = WDN.map((w) => `<i class="h">${w}</i>`).join('') + '<i></i>'.repeat(off);
      for (let dd = d0; dd <= n; dd++) {
        const d = new Date(m.getFullYear(), m.getMonth(), dd), k = ymd(d), inside = inWin.has(k);
        const offs = sel.map((c) => offC(c, d)), wkN = offs.filter((o) => o && o.w).length, hol = offs.some((o) => o && o.h);
        const cls = [!inside && 'out', wkN === sel.length && 'we', wkN && wkN < sel.length && 'wp', inside && hol && offs.every((o) => o) && 'ao'].filter(Boolean).join(' ');
        const bars = sel.map((c, i) => (offs[i] && offs[i].h ? `<i style="background:${color(c)}"></i>` : '')).join('');
        g += `<button type="button" class="${cls}" data-k="${k}"${inside ? '' : ' tabindex="-1"'}><span>${dd}</span><span class="bars">${bars}</span></button>`;
      }
      h += `<div class="ph-mm"><b>${fmt(m, { month: 'long', year: 'numeric' })}</b><div class="ph-mg">${g}</div></div>`;
    }
    return h + '</div>';
  }
  function lineView(days) {
    const nd = days.length, cw = 100 / nd, every = (out.clientWidth - 210) / nd >= 17;
    let h = '<div class="ph-chart"><div class="ph-row ph-hd"><span class="ph-cn"></span><span class="ph-cells">';
    days.forEach((d, i) => {
      const lab = d.getDate() === 1 || i === 0 ? fmt(d, { month: 'short' }) : '';
      h += `<i style="width:${cw}%">${lab ? `<em>${lab}</em>` : ''}${every || d.getDay() === 1 ? d.getDate() : ''}</i>`;
    });
    h += `</span><span class="ph-wd">${T.working}</span></div>`;
    sel.forEach((c) => {
      let cells = '', work = 0;
      days.forEach((d) => {
        const o = offC(c, d); if (!o) work++;
        cells += `<i style="width:${cw}%${o && o.h ? `;background:${color(c)}` : ''}" class="${o ? (o.h ? 'ho' : 'we') : ''}" data-k="${ymd(d)}"></i>`;
      });
      h += `<div class="ph-row"><a class="ph-cn" href="${N[c][1] ? N[c][1] + '/' : '#c=' + c}"><span class="dot" style="background:${color(c)}"></span>${esc(N[c][0])}</a><span class="ph-cells">${cells}</span><span class="ph-wd">${T.of(work, nd)}</span></div>`;
    });
    return h + '</div>';
  }
  // links to a route, country or port on this same page only change the hash, so read it again (2027-01-02)
  window.addEventListener('hashchange', () => { if (/(^|&)c=/.test(location.hash.slice(1))) location.reload(); });
})();
