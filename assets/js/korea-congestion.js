/* Korean port congestion board. Data: korea/data/portcalls/congestion.json, worked out by _korea/portcalls_stats.py.
   now: cargo ships in port that arrived at an anchorage; lo/med/hi: usual range over 42 days; days [date, anchorage first, in port];
   types {n calls, w went to an anchorage first, direct / via median hours in port}; ships: the ones behind "now". Map outline: Natural Earth (public domain). */
(function () {
  const LAND = 'M382 614L382 614L382 575L370 567L362 573L366 597L378 597L380 613L377 614L370 614L356 605L347 614L337 614L338 609L328 595L326 577L338 593L352 597L344 581L318 561L320 551L324 549L340 553L338 541L358 533L366 527L382 523zM147 -30L174 -19L190 1L218 23L242 75L298 165L306 187L310 219L304 261L304 287L308 291L318 287L318 297L306 341L290 373L270 381L232 381L226 389L228 403L200 397L194 389L170 395L164 401L172 411L170 417L162 421L154 407L144 407L144 415L150 427L138 443L126 435L132 423L132 415L114 429L104 445L92 439L80 449L78 457L74 457L70 439L54 423L56 417L74 421L70 415L80 407L66 407L56 375L72 341L82 335L70 331L72 327L90 315L92 305L84 301L88 291L76 275L76 245L72 223L64 227L46 223L44 215L50 205L70 193L78 191L94 199L102 211L110 199L102 195L92 173L96 163L84 147L84 137L78 121L82 115L62 105L48 109L42 119L36 105L28 105L14 93L8 95L-2 111L-12 119L-20 119L-24 107L-30 105L-30 88L-28 87L-30 85L-30 28L-24 25L-4 23L-30 11L-30 -10L-20 -30zM58 563L52 563L46 557L48 549L60 539L88 531L104 535L106 541L102 551L78 561z', W = 352, H = 584, POS = {"busan":[277,386],"yeosu":[170,410],"ulsan":[306,345],"incheon":[78,151],"pyeongtaek":[96,195],"daesan":[62,191],"masan":[240,381],"gunsan":[76,295],"mokpo":[61,413],"donghae":[284,143],"jeju":[74,533]};
  const { $, f, ko } = NT, me = document.querySelector('script[src*="korea-congestion.js"]').getAttribute('src'), R0 = me.replace(/assets\/js\/korea-congestion\.js.*$/, ''), P = R0 + (ko ? 'ko/' : '');
  const { PORTS, lname, berth, port, typeOf, flag, esc, now } = NTKP;
  const GEO = { busan: [35.05, 129.06], yeosu: [34.8, 127.72], ulsan: [35.47, 129.42], incheon: [37.42, 126.58], pyeongtaek: [36.98, 126.8], daesan: [37.02, 126.38], masan: [35.1, 128.6], gunsan: [35.97, 126.55], mokpo: [34.77, 126.36], donghae: [37.5, 129.15], jeju: [33.53, 126.53] };
  const KEYS = { busan: 'PUS', incheon: 'INC', yeosu: 'KWY' };   // port codes used by the voyage and weather tools
  const T = ko ? {
    high: '붐빔', mid: '평소 수준', low: '한산', '': '대기 드묾', rarely: (n) => `정박지 대기가 드문 항구 ${n}곳 보기`, busy: (a) => `지금 평소보다 붐비는 곳: ${a}`, calm: '지금 평소보다 붐비는 항구는 없어요', quiet: (a) => `평소보다 한산한 곳: ${a}.`,
    n: (x) => `${x}척`, usual: (a, b) => (a === b ? `평소 ${a}척` : `평소 ${a}~${b}척`), next: (a, b) => `3일 안에 ${a}척 입항${b ? `, ${b}척은 정박지로` : ''}`, sub: '정박지로 먼저 들어온 화물선 가운데 아직 출항하지 않은 배의 수예요. 항구를 누르면 자세히 나와요.',
    detail: (p) => `${p} 자세히`, cont: '컨테이너선', tank: '유조선·가스선', bulk: '벌크·일반화물선', car: '자동차선', ask: '어떤 배인가요?',
    first: (w, n, pc) => `${n}척 중 <b>${w}척(${pc}%)</b>이 정박지로 먼저 갔어요.`, never: (n) => `최근 42일 동안 온 ${n}척이 모두 바로 접안했어요.`, more: (h) => ` 바로 접안한 배보다 항구에 <b>${h}</b> 더 머물렀어요.`, less: ' 머문 시간은 바로 접안한 배와 비슷했어요.', few: ' 머문 시간을 비교하기에는 배가 적어요.', stay: (h) => ` 바로 접안한 배는 보통 ${h} 머물러요.`, dur: (h) => (h < 48 ? `${f(h, 0)}시간` : `${f(h / 24, 1)}일`),
    chart: '최근 42일 흐름', band: '평소 범위', y: '정박지로 먼저 온 배 (척)', today: '지금', wind: '바람이 강했던 날', windNote: (n) => (n ? `주황 띠는 평균 풍속이 한때 22노트를 넘은 날이에요(${n}일).` : '이 기간에 평균 풍속이 22노트를 넘은 날은 없어요.'), windErr: '바람 자료를 불러오지 못했어요.', wx: '시간별 비·바람 보기',
    cost: '기다리면 얼마가 드나요?', days: '더 머무는 날', rate: '하루 비용 (USD)', rateTip: '용선료나 체선료처럼 하루에 드는 돈이에요. 20,000은 예시 값이에요.', total: '예상 비용', tce: '항차 수익 계산에 넣기', tceHint: '선적항 대기 일수에 이 값이 들어가요.', lay: '체선료 계산하기',
    ships: (n) => `정박지로 먼저 들어온 배 ${n}척`, note: '지금은 부두로 옮겼을 수도 있어요. 신고 자료에는 옮긴 시각이 나오지 않아요.', arr: '입항', since: (h) => `${h} 전`, out: '출항 신고', none: '지금은 없어요.', b: '신고된 부두', nob: '부두 신고 전', call: '입출항 기록', all: (p) => `${p} 입출항 현황 전체 보기`, showAll: (n) => `${n}척 더 보기`, layShip: '체선료 계산에 넣기', layNote: '입항 시각을 NOR로 넣어요. 실제 NOR 시각으로 고치세요.',
    upd: (s) => `자료 갱신: ${s} (한국 시간)`, old: '자료 갱신이 늦어지고 있어요.', err: '자료를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', load: '하역 목적', inport: (n) => `화물선 ${n}척이 항구에 있어요`
  } : {
    high: 'Busier', mid: 'Usual', low: 'Quieter', '': 'Rarely waits', rarely: (n) => `Show ${n} ports where ships rarely wait at anchorage`, busy: (a) => `${a} ${/ and /.test(a) ? 'are' : 'is'} busier than usual right now`, calm: 'No Korean port is busier than usual right now', quiet: (a) => `Quieter than usual: ${a}.`,
    n: (x) => `${x}`, usual: (a, b) => (a === b ? `usually ${a}` : `usually ${a}–${b}`), next: (a, b) => `${a} due in 3 days${b ? `, ${b} to anchorage` : ''}`, sub: 'Cargo ships that arrived at an anchorage first and have not left the port yet. Select a port for details.',
    detail: (p) => `${p} in detail`, cont: 'Container', tank: 'Tanker and gas', bulk: 'Bulk and general', car: 'Car carrier', ask: 'What kind of ship?',
    first: (w, n, pc) => `<b>${w} of ${n} ships (${pc}%)</b> went to an anchorage first.`, never: (n) => `All ${n} ships in the last 42 days went straight to a berth.`, more: (h) => ` They stayed in port <b>${h}</b> longer than ships that berthed directly.`, less: ' They stayed about as long as ships that berthed directly.', few: ' Too few ships to compare the time in port.', stay: (h) => ` Ships that berth directly usually stay ${h}.`, dur: (h) => (h < 48 ? `${f(h, 0)} hours` : `${f(h / 24, 1)} days`),
    chart: 'Last 42 days', band: 'usual range', y: 'Ships at anchorage first', today: 'now', wind: 'Windy day', windNote: (n) => (n ? `Orange bands are days when the hourly mean wind passed 22 kn (${n} ${n === 1 ? "day" : "days"}).` : 'The hourly mean wind did not pass 22 kn on any day in this period.'), windErr: 'The wind record could not be loaded.', wx: 'Hourly rain and wind',
    cost: 'What would the wait cost?', days: 'Extra days in port', rate: 'Cost per day (USD)', rateTip: 'Hire or demurrage per day. 20,000 is only an example.', total: 'Estimated cost', tce: 'Use in the voyage calculator', tceHint: 'Fills in the waiting days at the load port.', lay: 'Work out demurrage',
    ships: (n) => `${n} ship${n === 1 ? '' : 's'} that went to an anchorage first`, note: 'Some may have moved to a berth since. The reports do not say when a ship shifts.', arr: 'Arrived', since: (h) => `${h} ago`, out: 'departure filed', none: 'None right now.', b: 'Berth filed', nob: 'No berth filed yet', call: 'Port call record', all: (p) => `All ${p} arrivals and departures`, showAll: (n) => `Show ${n} more`, layShip: 'Use in the laytime calculator', layNote: 'The arrival time goes in as the NOR time. Change it to the real one.',
    upd: (s) => `Data updated ${s} Korean time`, old: 'The data has not been refreshed for a while.', err: 'The data could not be loaded. Please try again in a little while.', load: 'Purpose', inport: (n) => `${n} cargo ships in port`
  };
  const name = (k) => { const p = PORTS.find((x) => x[0] === k); return ko ? p[2] : p[1]; };
  const hours = (a, b) => (Date.parse(b + 'Z') - Date.parse(a + 'Z')) / 3600e3;
  const when = (s) => new Date(s + ':00Z').toLocaleString(ko ? 'ko-KR' : 'en-GB', { timeZone: 'UTC', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const st = NT.state($('form')); let D = null, order = [], all = false, seq = 0; const wx = {};
  function spark(x) {
    const v = x.days.map((d) => d[1]).concat(x.now), mx = Math.max(4, ...v), X = (i) => (i / (v.length - 1)) * 116 + 2, Y = (y) => 30 - (y / mx) * 26;
    return `<svg class="cg-sp" viewBox="0 0 122 32" aria-hidden="true"><rect x="2" width="116" y="${Y(x.hi)}" height="${Math.max(1, Y(x.lo) - Y(x.hi))}" fill="#e3ebf4"/><polyline points="${v.map((y, i) => X(i).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="none" stroke="#257de0" stroke-width="2"/><circle cx="${X(v.length - 1)}" cy="${Y(x.now)}" r="3.2" fill="#0b2545"/></svg>`;
  }
  function map(sel) {
    const LAB = { busan: [16, 22, 's'], ulsan: [18, -14, 'm'], masan: [-6, -20, 'm'], yeosu: [0, 1, 'b'], daesan: [-2, 1, 'b'], pyeongtaek: [16, 6, 's'], incheon: [16, 4, 's'], gunsan: [14, 5, 's'], mokpo: [14, 5, 's'], donghae: [-14, 5, 'e'], jeju: [14, 5, 's'] };
    return `<svg viewBox="-28 60 408 510" class="cg-map" role="group" aria-label="${ko ? '항구 지도' : 'Map of ports'}"><rect x="-28" y="60" width="408" height="510" fill="#dcebf7"/><path d="${LAND}" fill="#f7f4ea" stroke="#c9c1ad"/>` +
      order.slice().sort((a, b) => D.ports[b].now - D.ports[a].now).map((k) => { const x = D.ports[k], [cx, cy] = POS[k], r = 6 + Math.sqrt(x.now) * 3.4, big = x.now > 2, l = LAB[k], dx = l[2] === 's' ? r + 5 : l[2] === 'e' ? -r - 5 : 0, dy = l[2] === 'b' ? r + 15 : l[2] === 'm' ? -r - 6 : l[2] === 'l' ? -r - 6 : 5; return `<g class="cg-dot ${x.level || 'none'}${k === sel ? ' on' : ''}" data-p="${k}"><circle cx="${cx}" cy="${cy}" r="${Math.max(16, r + 4)}" fill="transparent" stroke="none"/><circle class="c" cx="${cx}" cy="${cy}" r="${r}"/>${big ? `<text class="v" x="${cx}" y="${cy + 5}">${x.now}</text>` : ''}<text class="l" x="${cx + dx}" y="${cy + dy}" text-anchor="${l[2] === 's' ? 'start' : l[2] === 'e' ? 'end' : 'middle'}">${esc(name(k).split(/[-·]/)[0])}</text></g>`; }).join('') + '</svg>';
  }
  function board() {
    const sel = $('port').value, by = (l) => order.filter((k) => D.ports[k].level === l).map(name), list = (a) => (ko ? a.join(', ') : a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]), hi = by('high'), lo = by('low');
    const main = order.filter((k) => D.ports[k].level), rare = order.filter((k) => !D.ports[k].level), old = hours(D.updated, now()) > 18;
    $('top').innerHTML = `<h2 class="cg-say ${hi.length ? 'high' : ''}">${hi.length ? T.busy(list(hi)) : T.calm}</h2><p class="hint">${lo.length ? T.quiet(list(lo)) + ' ' : ''}${T.sub}</p>` +
      `<div class="cg-top"><div class="cg-list">${rows(main)}${rare.length ? `<details class="cg-more"${rare.includes(sel) ? ' open' : ''}><summary>${T.rarely(rare.length)}</summary>${rows(rare)}</details>` : ''}</div>${map(sel)}</div>` +
      `<p class="hint">${T.upd(when(D.updated))}${old ? ` · <b>${T.old}</b>` : ''}</p>`;
  }
  const rows = (a) => a.map((k) => { const x = D.ports[k]; return `<button type="button" class="cg-row${k === $('port').value ? ' on' : ''}" data-p="${k}" aria-pressed="${k === $('port').value}"><span class="cg-nm"><b>${esc(name(k))}</b><small>${T.next(x.next[0], x.next[1])}</small></span><span class="cg-num"><b>${T.n(x.now)}</b><small>${T.usual(x.lo, x.hi)}</small></span>${spark(x)}<span class="cg-pill ${x.level || 'none'}">${T[x.level]}</span></button>`; }).join('');
  function say(t, x) {
    if (!x.w) return T.never(x.n) + (x.direct ? T.stay(T.dur(x.direct)) : '');
    const g = x.via && x.direct ? x.via - x.direct : null;
    return T.first(x.w, x.n, Math.round((100 * x.w) / x.n)) + (g == null ? T.few : g >= 3 ? T.more(T.dur(g)) : T.less) + (x.direct ? T.stay(T.dur(x.direct)) : '');
  }
  function cost() { const d = parseFloat($('xd').value), r = parseFloat($('rate').value); $('costOut').textContent = isFinite(d * r) ? '$' + f(d * r) : '–'; }
  function detail(keepDays) {
    const p = $('port').value, x = D.ports[p], ts = Object.keys(x.types).sort((a, b) => x.types[b].w - x.types[a].w || x.types[b].n - x.types[a].n);
    if (!ts.includes($('type').value)) $('type').value = ts[0] || '';
    const t = $('type').value, y = x.types[t], nm = name(p);
    if (!keepDays) $('xd').value = y && y.w && y.via && y.via > y.direct ? Math.round(((y.via - y.direct) / 24) * 10) / 10 : 1;
    $('dTitle').textContent = nm; $('dIn').textContent = T.inport(x.in);
    $('types').innerHTML = ts.map((k) => `<button type="button" data-t="${k}" class="${k === t ? 'on' : ''}">${T[k]} <small>${x.types[k].n}</small></button>`).join('');
    $('typeBox').hidden = !ts.length; $('say').innerHTML = y ? say(t, y) : '';
    const L = x.ships.slice().sort((a, b) => a.a.localeCompare(b.a)), show = all ? L : L.slice(0, 8);
    $('ships').innerHTML = `<h3>${T.ships(L.length)}</h3><p class="hint">${L.length ? T.note : T.none}</p><ul class="pc-list">` + show.map((s) => {
      const q = new URLSearchParams({ q: s.n }), ly = new URLSearchParams({ nor: s.a, done: s.d || s.e || '', hc: 'KR' }), ton = s.ft ? s.ft[0] + s.ft[1] : 0; if (ton > 500) ly.set('qty', ton); if (!ly.get('done')) ly.delete('done');
      const bt = s.b && s.b !== s.ab ? `${T.b}: ${berth(s.b)}` : T.nob;
      return `<li class="cg-ship"><div><b>${flag(s.f)} ${esc(ko ? s.n : lname(s.n))}</b><small>${esc(T[s.t])}${s.g ? ` · ${f(s.g)} GT` : ''}${ton ? ` · ${f(ton)} t` : ''} · ${esc(port(s.pc, s.pn))}</small></div><div><b>${T.since(T.dur(Math.max(0, hours(s.a, D.updated))))}</b><small>${when(s.a)} ${T.arr}${s.d ? ` · ${when(s.d)} ${T.out}` : ''}</small></div><div><span>${esc(berth(s.ab || s.b || ''))}</span><small>${esc(bt)}</small></div><div class="cg-act"><a href="${P}korea-port-schedule/#${q}">${T.call}</a><a href="${P}laytime-calculator/#${ly}&r=%5B%5D" title="${T.layNote}">${T.layShip}</a></div></li>`;
    }).join('') + '</ul>' + (L.length > show.length ? `<button type="button" class="ghost" id="moreShips">${T.showAll(L.length - show.length)}</button>` : '') + (L.length ? `<p class="hint">${T.layNote}</p>` : '') + `<p><a href="${P}korea-port-schedule/#port=${p}">${T.all(esc(nm))} →</a></p>`;
    const from = x.days[0][0], to = x.days[x.days.length - 1][0];
    $('wxLink').innerHTML = KEYS[p] ? `<a href="${P}port-weather-history/#${new URLSearchParams({ port: KEYS[p], from: x.days[x.days.length - 14][0], to })}">${T.wx} →</a>` : '';
    cost(); chart(p, x, null); wind(p, from, to); st.save();
  }
  function chart(p, x, windy) {
    const t0 = Date.parse(x.days[0][0]), n = x.days.length, lab = (i) => new Date(t0 + i * 864e5).toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { timeZone: 'UTC', month: 'short', day: 'numeric' }), step = innerWidth < 640 ? 14 : 7, tk = []; for (let i = 0; i <= n; i += step) tk.push(i);
    NTChart.line($('chart'), { height: 230, series: [{ name: T.y, color: '#257de0', points: x.days.map((d, i) => [i, d[1]]).concat([[n, x.now]]) }], xMin: 0, xMax: n, yMin: 0, xTicks: tk, xFmt: (i) => (Math.round(i) >= n ? T.today : lab(Math.round(i))), yFmt: (v) => f(v), yLabel: T.y,
      bands: x.hi ? [{ y0: x.lo, y1: Math.max(x.hi, x.lo + 0.3), color: '#7f93aa', label: T.band }] : [], xbands: (windy || []).map((i) => ({ x0: i - 0.5, x1: i + 0.5, color: '#f47230' })), title: T.chart });
  }
  // windy days from NASA POWER, asked for by the visitor's browser; the chart is complete without them
  async function wind(p, from, to) {
    const s = ++seq, note = (h) => { if (s === seq) $('windNote').textContent = h; }; note('');
    try {
      const k = p + from;
      if (!wx[k]) { const c = (d) => d.replace(/-/g, ''), r = await fetch(`https://power.larc.nasa.gov/api/temporal/hourly/point?parameters=WS10M&community=RE&latitude=${GEO[p][0]}&longitude=${GEO[p][1]}&start=${c(from)}&end=${c(to)}&format=JSON&time-standard=UTC`); if (!r.ok) throw 0; wx[k] = (await r.json()).properties.parameter.WS10M; }
      if (s !== seq) return;
      const mx = {}; Object.entries(wx[k]).forEach(([h, v]) => { if (v < 0) return; const t = Date.UTC(+h.slice(0, 4), +h.slice(4, 6) - 1, +h.slice(6, 8), +h.slice(8)) + 9 * 3600e3, d = new Date(t).toISOString().slice(0, 10); mx[d] = Math.max(mx[d] || 0, v * 1.9438); });
      const x = D.ports[p], w = x.days.map((d, i) => (mx[d[0]] > 22 ? i : -1)).filter((i) => i >= 0); chart(p, x, w); note(T.windNote(w.length));
    } catch (e) { note(T.windErr); }
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-p]'); if (g) { $('port').value = g.dataset.p; $('type').value = ''; all = false; board(); detail(); if (window.ntTrack) ntTrack('port_pick', { tool: 'korea-port-congestion', port: g.dataset.p }); if (innerWidth < 900) $('form').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { $('type').value = b.dataset.t; detail(); } else if (b.id === 'moreShips') { all = true; detail(true); }
  });
  ['xd', 'rate'].forEach((i) => $(i).addEventListener('input', () => { cost(); st.save(); }));
  const go = (slug, set) => { let q; try { q = new URLSearchParams((localStorage.getItem('nt_last_' + slug) || '').replace(/^#/, '')); } catch (e) { q = new URLSearchParams(); } Object.entries(set).forEach(([k, v]) => q.set(k, v)); if (set.lp && (q.get('dp') || 'KWY') === set.lp) q.set('dp', 'SIN'); location.href = P + slug + '/#' + q; };
  $('toTce').addEventListener('click', () => { const k = KEYS[$('port').value]; go('tce-calculator', Object.assign({ wt: $('xd').value || 0 }, k ? { lp: k } : {})); });
  NT.share($('share'));
  fetch(R0 + 'korea/data/portcalls/congestion.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => {
    D = d; const rk = { high: 0, mid: 1, low: 1, '': 2 }; order = PORTS.map((p) => p[0]).filter((k) => d.ports[k] && d.ports[k].in + d.ports[k].next[0] + d.ports[k].now > 2).sort((a, b) => rk[d.ports[a].level] - rk[d.ports[b].level] || d.ports[b].now - d.ports[a].now || d.ports[b].in - d.ports[a].in);
    const had = st.load(), hx = $('xd').value; if (!order.includes($('port').value)) $('port').value = order[0];
    $('body').hidden = false; board(); detail(had && hx !== '');
  }).catch((e) => { console.error(e); $('top').innerHTML = `<p class="warn">${T.err}</p>`; });
})();
