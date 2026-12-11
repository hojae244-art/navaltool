/* Port holiday calendar: route planner chart (index page), year calendar / next holiday / .ics (country pages), directory filter. */
(function () {
  const ko = document.documentElement.lang === 'ko', loc = ko ? 'ko-KR' : 'en-US';
  const $ = (id) => document.getElementById(id);
  const T = ko ? {
    none: '나라를 하나 이상 고르세요.', free: '이 기간에는 공휴일이 없어요.', work: '작업일', list: '이 기간의 공휴일', remove: '빼기',
    wk: '주말', next: '다음 공휴일', inD: (n) => (n === 0 ? '오늘' : n === 1 ? '내일' : `${n}일 뒤`), noNext: '올해 남은 공휴일 없음',
    err: '자료를 불러오지 못했어요. 새로고침해 보세요.', of: (a, b) => `${b}일 중 ${a}일`, dl: '공휴일', unknown: '없는 나라 이름이에요.', tbl: '표로 보기',
  } : {
    none: 'Pick at least one country.', free: 'No public holidays in this window.', work: 'Working days', list: 'Holidays in this window', remove: 'Remove',
    wk: 'Weekend', next: 'Next holiday', inD: (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`), noNext: 'No more holidays in the data',
    err: 'Could not load the data. Please reload.', of: (a, b) => `${a} of ${b}`, dl: 'Holidays', unknown: 'Country not found.', tbl: 'Table view',
  };
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (d, o) => d.toLocaleDateString(loc, o);

  /* ---------- directory filter ---------- */
  const fi = $('phFind');
  if (fi) fi.addEventListener('input', () => {
    const q = fi.value.trim().toLowerCase();
    document.querySelectorAll('#phFind + .ph-dir a').forEach((a) => { a.hidden = q && !a.dataset.k.includes(q); });
  });

  /* ---------- country page ---------- */
  const cp = $('phCountry');
  if (cp) {
    const cc = cp.dataset.cc;
    fetch(cp.dataset.hroot + cc.toLowerCase() + '.json').then((r) => r.json()).then((d) => country(d)).catch(() => { $('phNext').textContent = '–'; });
  }
  function country(d) {
    const all = []; Object.keys(d.years).forEach((y) => d.years[y].forEach((r) => all.push(r)));
    const name = (r) => (ko && r[2]) || r[1];
    // next holiday
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const nx = all.find((r) => pd(r[0]) >= today);
    if (nx) {
      const n = Math.round((pd(nx[0]) - today) / 864e5);
      $('phNext').innerHTML = `${esc(name(nx))}<small class="ph-sub">${fmt(pd(nx[0]), { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} · ${T.inD(n)}</small>`;
    } else $('phNext').textContent = T.noNext;
    // year tabs
    const years = Object.keys(d.years);
    let cur = String(today.getFullYear()); if (!years.includes(cur)) cur = years[0];
    const tabs = document.querySelectorAll('.ph-tabs button');
    const show = (y) => {
      cur = y;
      tabs.forEach((b) => b.classList.toggle('on', b.dataset.y === y));
      document.querySelectorAll('.ph-year').forEach((s) => { s.hidden = s.dataset.y !== y; });
      cal($('phCal'), +y, d.years[y], d.weekend, name);
    };
    tabs.forEach((b) => b.addEventListener('click', () => show(b.dataset.y)));
    show(cur);
    // .ics download
    $('phIcs').addEventListener('click', () => {
      const st = ymd(new Date()).replace(/-/g, '') + 'T000000Z';
      let s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//Port Holidays//EN\r\nCALSCALE:GREGORIAN\r\nX-WR-CALNAME:' + d.name + ' public holidays\r\n';
      all.forEach((r, i) => {
        const a = r[0].replace(/-/g, ''), e = new Date(pd(r[0]).getTime() + 864e5);
        s += `BEGIN:VEVENT\r\nUID:${d.cc}-${a}-${i}@navaltool.com\r\nDTSTAMP:${st}\r\nDTSTART;VALUE=DATE:${a}\r\nDTEND;VALUE=DATE:${ymd(e).replace(/-/g, '')}\r\nSUMMARY:${d.name}: ${name(r).replace(/[,;]/g, ' ')}\r\nTRANSP:TRANSPARENT\r\nEND:VEVENT\r\n`;
      });
      s += 'END:VCALENDAR\r\n';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' }));
      a.download = d.cc.toLowerCase() + '-public-holidays.ics';
      document.body.appendChild(a); a.click(); a.remove();
      if (window.gtag) gtag('event', 'ics_download', { country: d.cc });
    });
  }
  // 12 small month grids, Monday first
  function cal(el, y, rows, wk, name) {
    const hm = {}; rows.forEach((r) => { (hm[r[0]] = hm[r[0]] || []).push(name(r)); });
    const wd = [...Array(7)].map((_, i) => fmt(new Date(2024, 0, 1 + i), { weekday: 'narrow' })); // 2024-01-01 is a Monday
    let h = '';
    for (let m = 0; m < 12; m++) {
      const first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7;
      let g = wd.map((w) => `<i class="h">${w}</i>`).join('') + '<i></i>'.repeat(off);
      for (let dd = 1; dd <= n; dd++) {
        const dt = new Date(y, m, dd), k = ymd(dt), hol = hm[k], we = wk.includes(dt.getDay());
        g += `<i class="${hol ? 'ho' : we ? 'we' : ''}"${hol ? ` title="${esc(fmt(dt, { month: 'short', day: 'numeric' }) + ': ' + hol.join(', '))}"` : ''}>${dd}</i>`;
      }
      h += `<div class="ph-m"><b>${fmt(first, { month: 'long' })}</b><div class="ph-g">${g}</div></div>`;
    }
    el.innerHTML = h;
  }

  /* ---------- route planner (index) ---------- */
  const pl = $('phPlan');
  if (!pl) return;
  const N = window.PHN || {};
  let ALL = null, sel = [];
  const out = $('phOut'), add = $('phAdd');
  $('phList').innerHTML = Object.keys(N).sort((a, b) => N[a][0].localeCompare(N[b][0], loc)).map((c) => `<option value="${esc(N[c][0])}"></option>`).join('');
  const p = new URLSearchParams(location.hash.slice(1));
  sel = (p.get('c') || 'CN,KR,SG,NL,US').split(',').filter((c) => N[c]);
  $('phFrom').value = p.get('from') || ymd(new Date());
  if (p.get('d')) $('phDays').value = p.get('d');
  const chips = () => {
    $('phSel').innerHTML = sel.map((c) => `<button type="button" class="on" data-rm="${c}" aria-label="${T.remove} ${esc(N[c][0])}">${esc(N[c][0])} ✕</button>`).join('') || `<span class="hint">${T.none}</span>`;
  };
  $('phSel').addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) { sel = sel.filter((c) => c !== b.dataset.rm); run(); } });
  pl.querySelectorAll('[data-set]').forEach((b) => b.addEventListener('click', () => { sel = b.dataset.set ? b.dataset.set.split(',') : []; run(); }));
  const tryAdd = () => {
    const v = add.value.trim().toLowerCase(); if (!v) return;
    const c = Object.keys(N).find((k) => N[k][0].toLowerCase() === v || k.toLowerCase() === v);
    if (c) { if (!sel.includes(c)) sel.push(c); add.value = ''; run(); }
  };
  add.addEventListener('change', tryAdd);
  add.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); tryAdd(); } });
  $('phFrom').addEventListener('change', () => run());
  $('phDays').addEventListener('change', () => run());
  chips();
  fetch(pl.dataset.hroot + 'all.json').then((r) => r.json()).then((a) => {
    ALL = {};
    // compact rows "YYMMDD|name" -> { 'YYYY-MM-DD': [names] }
    for (const c in a) { const m = (ALL[c] = {}); a[c].forEach((s) => { const k = '20' + s.slice(0, 2) + '-' + s.slice(2, 4) + '-' + s.slice(4, 6); (m[k] = m[k] || []).push(s.slice(7)); }); }
    run();
  }).catch(() => { out.innerHTML = `<div class="msg">${T.err}</div>`; });
  const weekend = (c) => N[c][2] || [0, 6];
  function run() {
    chips();
    history.replaceState(null, '', '#' + new URLSearchParams({ c: sel.join(','), from: $('phFrom').value, d: $('phDays').value }).toString());
    if (!ALL) return;
    if (!sel.length) { out.innerHTML = `<div class="msg">${T.none}</div>`; return; }
    const from = pd($('phFrom').value || ymd(new Date())), nd = +$('phDays').value;
    const days = [...Array(nd)].map((_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i));
    const cw = 100 / nd, every = (out.clientWidth - 210) / nd >= 17;
    let head = '<div class="ph-row ph-hd"><span class="ph-cn"></span><span class="ph-cells">';
    days.forEach((d, i) => {
      const lab = d.getDate() === 1 || i === 0 ? fmt(d, { month: 'short' }) : '';
      head += `<i style="width:${cw}%">${lab ? `<em>${lab}</em>` : ''}${every || d.getDay() === 1 ? d.getDate() : ''}</i>`;
    });
    head += `</span><span class="ph-wd">${T.work}</span></div>`;
    let body = '', list = [];
    sel.forEach((c) => {
      const hm = ALL[c] || {}, wk = weekend(c);
      let cells = '', work = 0;
      days.forEach((d) => {
        const k = ymd(d), h = hm[k], we = wk.includes(d.getDay());
        if (!h && !we) work++;
        if (h) h.forEach((n) => list.push([k, c, n]));
        cells += `<i style="width:${cw}%" class="${h ? 'ho' : we ? 'we' : ''}"${h || we ? ` title="${esc(N[c][0] + ' · ' + fmt(d, { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + (h ? h.join(', ') : T.wk))}"` : ''}></i>`;
      });
      body += `<div class="ph-row"><a class="ph-cn" href="${N[c][1]}/">${esc(N[c][0])}</a><span class="ph-cells">${cells}</span><span class="ph-wd">${T.of(work, nd)}</span></div>`;
    });
    list.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    let lh = list.length ? `<h3>${T.list}</h3><div class="tablewrap"><table><tr><th>${ko ? '날짜' : 'Date'}</th><th>${ko ? '나라' : 'Country'}</th><th>${ko ? '공휴일' : 'Holiday'}</th></tr>` +
      list.map((r) => `<tr><td>${fmt(pd(r[0]), { weekday: 'short', month: 'short', day: 'numeric' })}</td><td>${esc(N[r[1]][0])}</td><td>${esc(r[2])}</td></tr>`).join('') + '</table></div>'
      : `<div class="msg">${T.free}</div>`;
    out.innerHTML = `<div class="ph-chart" role="img" aria-label="${T.list}">${head}${body}</div><div class="ph-leg"><span class="ho"></span>${T.dl} <span class="we"></span>${T.wk}</div>` + lh;
  }
})();
