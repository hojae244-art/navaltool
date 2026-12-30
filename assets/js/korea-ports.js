/* Korean port arrivals and departures. Data: korea/data/portcalls/calls.json, written by _korea/fetch_portcalls.py
   (Port-MIS reports, data.go.kr 15006353). Row: p port, n name, cs call sign, f flag, k type, u purpose, pc/pn last port,
   nc/nn next port, a arrival, d departure, e planned departure, b berth, g GT, ag agent, ft [discharged, loaded] t */
(function () {
  const { $, f: num, share, ko } = NT, P = ko ? '../../' : '../', esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const { PORTS, typeOf, PKO, isKo, cname, flag, port, berth, lname, now } = NTKP;   // korea-port-names.js
  const T = ko ? {
    lv: { high: '붐빔', mid: '평소 수준', low: '한산' }, cg: (n, a, b) => `정박지로 먼저 들어온 화물선 ${n}척 (평소 ${a}~${b}척)`, cgl: '혼잡도 보기', ab: '들어온 곳', a: '입항', d: '출항', all: '전체', cont: '컨테이너', tank: '탱커', bulk: '벌크·일반화물', car: '자동차', pass: '여객', oth: '기타',
    from: '직전 항구', to: '다음 항구', berth: '선석', time: '시간', ship: '배', plan: '예정', done: '신고됨', agent: '대리점', flag: '국적', type: '종류', gt: '총톤수', cs: '호출부호', purpose: '목적', cargo: '화물', dis: '양하', load: '적하', arr: '입항', dep: '출항', pdep: '출항 예정', port: '항구',
    none: '이 날에는 맞는 배가 없어요. 다른 날짜나 종류를 골라 보세요.', noFind: (q) => `"${q}"에 맞는 배가 앞뒤 며칠 기록에 없어요. 이름 일부나 호출부호로 찾아보세요.`, found: (n) => `찾은 기록 ${n}건`, more: (n) => `${n}척 더 보기`,
    ships: (n) => `${n}척`, today: '오늘', upd: (s) => `자료 갱신: ${s} (한국 시간)`, old: '자료 갱신이 늦어지고 있어요. 시간이 바뀌었을 수 있으니 꼭 확인하세요.', err: '자료를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', mine: '내가 별표한 배', star: '별표 하기', gone: '지금 기록에 없음', big: '가장 큰 배', starred: '별표한 배는 이 기기에만 저장돼요.', kname: '신고 원문'
  } : {
    lv: { high: 'Busier', mid: 'Usual', low: 'Quieter' }, cg: (n, a, b) => `${n} cargo ships went to an anchorage first (usually ${a}–${b})`, cgl: 'Port congestion', ab: 'Arrived at', a: 'Arrivals', d: 'Departures', all: 'All', cont: 'Container', tank: 'Tanker', bulk: 'Bulk and general', car: 'Car carrier', pass: 'Passenger', oth: 'Other',
    from: 'Last port', to: 'Next port', berth: 'Berth', time: 'Time', ship: 'Ship', plan: 'Planned', done: 'Reported', agent: 'Agent', flag: 'Flag', type: 'Type', gt: 'Gross tonnage', cs: 'Call sign', purpose: 'Purpose', cargo: 'Cargo', dis: 'discharge', load: 'load', arr: 'Arrival', dep: 'Departure', pdep: 'Planned departure', port: 'Port',
    none: 'No matching ships on this day. Try another day or ship type.', noFind: (q) => `No ship matching "${q}" in the days on record. Try part of the name or the call sign.`, found: (n) => `${n} port call${n === 1 ? '' : 's'} found`, more: (n) => `Show ${n} more`,
    ships: (n) => `${n} ship${n === 1 ? '' : 's'}`, today: 'Today', upd: (s) => `Data updated ${s} Korean time`, old: 'The data has not been refreshed for a while. Times may have changed, so check them.', err: 'The data could not be loaded. Please try again in a little while.', mine: 'Ships you follow', star: 'Follow this ship', gone: 'not on record now', big: 'Largest ship', starred: 'Followed ships are saved on this device only.', kname: 'As filed in Korean'
  };
  const PURP = [[/양적하|적양하/, 'Discharging and loading'], [/양하/, 'Discharging'], [/적하|선적/, 'Loading'], [/수리/, 'Repair'], [/급유|유류/, 'Bunkering'], [/선원|교대/, 'Crew change'], [/경유/, 'Transit call'], [/대기|피항/, 'Waiting or shelter'], [/급수|선용품|보급/, 'Supplies'], [/신조|인도/, 'Newbuilding or delivery'], [/검사|검역/, 'Inspection'], [/여객|관광/, 'Passengers'], [/해체|폐선/, 'Demolition']];
  const purp = (u) => (ko ? u : (PURP.find((x) => x[0].test(u || '')) || [0, 'Other'])[1]);
  const D = (s, o) => new Date(s.slice(0, 10) + 'T00:00Z').toLocaleDateString(ko ? 'ko-KR' : 'en-GB', Object.assign({ timeZone: 'UTC' }, o));
  const dlong = (s) => D(s, { weekday: 'short', day: 'numeric', month: 'short' }), full = (s) => (s ? `${dlong(s)}${ko ? ' ' : ', '}${s.slice(11, 16)}` : '');
  const KEY = 'nt_ships'; let my = []; try { my = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const id = (x) => x.cs || x.n, keep = () => { try { localStorage.setItem(KEY, JSON.stringify(my.slice(0, 50))); } catch (e) {} };
  let CG = null, R = [], days = [], meta = {}, limit = 40, open = null;
  const when = (x) => x[$('dir').value] || '';
  const hay = (x) => x.h || (x.h = [x.n, lname(x.n), x.cs, x.ag, x.b, berth(x.b), x.pn, x.nn, port(x.pc, x.pn), port(x.nc, x.nn), cname((x.pc || '').slice(0, 2)), cname((x.nc || '').slice(0, 2)), x.k, typeOf(x.k)[2]].join(' ').toLowerCase());
  const st = NT.state($('form'));

  function row(x, showPort) {
    const dir = $('dir').value, at = showPort ? x.a || x.d : when(x), t = typeOf(x.k), pl = at > now(), k = x.p + '|' + id(x) + '|' + (x.a || x.d), other = dir === 'a' || showPort ? port(x.pc, x.pn) : port(x.nc, x.nn), fav = my.some((m) => m.id === id(x)), isOpen = open === k;
    const pn = PORTS.find((p) => p[0] === x.p);
    const f2 = [[T.arr, full(x.a)], [x.d ? T.dep : T.pdep, full(x.d || x.e)], [T.from, port(x.pc, x.pn) + (x.pc ? ` (${x.pc})` : '')], [T.to, x.nn ? port(x.nc, x.nn) + (x.nc ? ` (${x.nc})` : '') : ''], [T.ab, x.ab ? berth(x.ab) : ''], [T.berth, berth(x.b)], [T.purpose, purp(x.u)], [T.cargo, x.ft ? [x.ft[0] && `${T.dis} ${num(x.ft[0])} t`, x.ft[1] && `${T.load} ${num(x.ft[1])} t`].filter(Boolean).join(', ') : ''], [T.type, ko ? x.k : t[2]], [T.gt, x.g ? num(x.g) : ''], [T.flag, cname(x.f)], [T.cs, x.cs], [T.agent, x.ag], ...(ko || !(isKo(x.b)) ? [] : [[T.kname, [x.b].join(' · ')]])];
    return `<li class="pc-i${isOpen ? ' open' : ''}${pl ? '' : ' past'}"><button type="button" class="pc-row" data-k="${esc(k)}" aria-expanded="${isOpen}"><span class="pc-t"><b>${at.slice(11, 16)}</b><small>${showPort ? `${esc(ko ? pn[2] : pn[1])}<br>${dlong(at)}` : pl ? T.plan : T.done}</small></span>` +
      `<span class="pc-n"><b>${flag(x.f)} ${esc(ko ? x.n : lname(x.n))}</b><small>${!ko && isKo(x.n) ? esc(x.n) + ' · ' : ''}${esc(ko ? x.k : t[2])}${x.g ? ` · ${num(x.g)} GT` : ''}</small></span>` +
      `<span class="pc-p"><small>${dir === 'a' || showPort ? T.from : T.to}</small>${esc(other || '–')}</span><span class="pc-b"><small>${T.berth}</small>${esc(berth(x.b) || '–')}</span></button>` +
      `<button type="button" class="pc-star${fav ? ' on' : ''}" data-s="${esc(id(x))}" data-n="${esc(x.n)}" aria-pressed="${fav}" aria-label="${T.star}: ${esc(x.n)}" title="${T.star}">${fav ? '★' : '☆'}</button>` +
      (isOpen ? `<div class="pc-more"><dl>${f2.filter((r) => r[1]).map((r) => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>` : '') + '</li>';
  }
  function mine() {
    if (!my.length) return '';
    return `<h3>${T.mine}</h3><ul class="pc-list">` + my.map((m) => { const c = R.filter((x) => id(x) === m.id), x = c.find((y) => (y.d || y.e || y.a) >= now()) || c[c.length - 1]; return x ? row(x, true) : `<li class="pc-i none"><span class="pc-row"><span class="pc-t">–</span><span class="pc-n"><b>${esc(ko ? m.n : lname(m.n))}</b><small>${T.gone}</small></span></span><button type="button" class="pc-star on" data-s="${esc(m.id)}" data-n="${esc(m.n)}" aria-label="${T.star}">★</button></li>`; }).join('') + `</ul><p class="hint">${T.starred}</p>`;
  }
  function cong(p) {
    const x = CG && CG.ports[p]; if (!x || !x.level) return '';
    return `<p class="cg-line"><span class="cg-pill ${x.level}">${T.lv[x.level]}</span> ${T.cg(x.now, x.lo, x.hi)} <a href="${P}${ko ? 'ko/' : ''}korea-port-congestion/#port=${p}">${T.cgl} →</a></p>`;
  }
  function run() {
    st.save(); if (!R.length) return;
    const p = $('port').value, dir = $('dir').value, q = $('q').value.trim().toLowerCase();
    if (!days.includes($('day').value)) $('day').value = now().slice(0, 10);
    const day = $('day').value, ty = $('type').value;
    $('ports').innerHTML = PORTS.map(([k, e, o]) => { const n = R.filter((x) => x.p === k && (x[dir] || '').slice(0, 10) === day).length; return `<button type="button" data-p="${k}" class="${k === p ? 'on' : ''}">${ko ? o : e} <small>${n}</small></button>`; }).join('');
    const inPort = R.filter((x) => x.p === p), cnt = days.map((d) => inPort.filter((x) => (x[dir] || '').slice(0, 10) === d).length), mx = Math.max(1, ...cnt), td = now().slice(0, 10);
    $('days').innerHTML = days.map((d, i) => `<button type="button" data-d="${d}" class="${d === day ? 'on' : ''}${d < td ? ' past' : ''}" aria-label="${dlong(d)}: ${T.ships(cnt[i])}"><i><u style="height:${Math.max(3, Math.round((cnt[i] / mx) * 36))}px"></u></i><b>${cnt[i]}</b><span>${d === td ? T.today : D(d, { weekday: 'short' })}</span><small>${+d.slice(5, 7)}/${+d.slice(8)}</small></button>`).join('');
    $('dirs').innerHTML = ['a', 'd'].map((k) => `<button type="button" data-dir="${k}" class="${k === dir ? 'on' : ''}">${T[k]}</button>`).join('');
    const today = inPort.filter((x) => (x[dir] || '').slice(0, 10) === day), tc = {}; today.forEach((x) => { const k = typeOf(x.k)[1]; tc[k] = (tc[k] || 0) + 1; });
    $('types').innerHTML = ['', 'cont', 'tank', 'bulk', 'car', 'pass', 'oth'].filter((k) => !k || tc[k] || k === ty).map((k) => `<button type="button" data-t="${k}" class="${k === ty ? 'on' : ''}">${k ? T[k] : T.all} <small>${k ? tc[k] || 0 : today.length}</small></button>`).join('');
    const stale = Date.parse(now() + 'Z') - Date.parse(meta.updated + 'Z') > 18 * 3600e3;
    let h = '', L2;
    if (q) {
      const w = q.split(/\s+/); L2 = R.filter((x) => w.every((y) => hay(x).includes(y) || (PKO[y] && hay(x).includes(PKO[y])))).sort((a, b) => { const A = a.a || a.d, B = b.a || b.d, t = now(), u = A >= t, v = B >= t; return u !== v ? (u ? -1 : 1) : u ? A.localeCompare(B) : B.localeCompare(A); });
      h = `<div class="out-title"><h2>${T.found(L2.length)}</h2></div>` + (L2.length ? '' : `<p>${esc(T.noFind($('q').value.trim()))}</p>`);
    } else {
      L2 = today.filter((x) => !ty || typeOf(x.k)[1] === ty).sort((a, b) => when(a).localeCompare(when(b)));
      const pn = PORTS.find((x) => x[0] === p), big = L2.reduce((m, x) => ((x.g || 0) > ((m && m.g) || 0) ? x : m), null);
      h = mine() + `<div class="out-title"><h2>${ko ? `${pn[2]} ${T[dir]}, ${dlong(day)}` : `${pn[1]} ${T[dir].toLowerCase()}, ${dlong(day)}`}</h2></div><p class="hint pc-sum">${T.ships(L2.length)}${big ? ` · ${T.big}: ${esc(ko ? big.n : lname(big.n))} (${num(big.g)} GT)` : ''}</p>` + cong(p) + (L2.length ? '' : `<p>${T.none}</p>`);
    }
    h += `<ul class="pc-list">${L2.slice(0, limit).map((x) => row(x, !!q)).join('')}</ul>` + (L2.length > limit ? `<button type="button" class="ghost" id="more">${T.more(L2.length - limit)}</button>` : '');
    h += `<p class="hint">${T.upd(full(meta.at[p] || meta.updated))}</p>` + (stale ? `<p class="warn">${T.old}</p>` : '');
    $('out').innerHTML = h; last = L2;
  }
  let last = [];
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.p) { $('port').value = d.p; $('q').value = ''; } else if (d.d) { $('day').value = d.d; $('q').value = ''; } else if (d.dir) $('dir').value = d.dir; else if (d.t !== undefined && b.parentNode.id === 'types') $('type').value = d.t;
    else if (b.id === 'more') { limit += 100; run(); return; } else if (d.k) { open = open === d.k ? null : d.k; run(); return; }
    else if (d.s) { const i = my.findIndex((m) => m.id === d.s); if (i >= 0) my.splice(i, 1); else { my.unshift({ id: d.s, n: d.n }); if (window.ntTrack) ntTrack('ship_follow', { tool: 'korea-port-schedule' }); } keep(); run(); return; } else return;
    limit = 40; open = null; run();
  });
  $('q').addEventListener('input', () => { limit = 40; run(); });
  $('csv').addEventListener('click', () => {
    const c = (s) => '"' + String(s == null ? '' : s).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"', H = ['port', 'ship', 'call_sign', 'flag', 'type', 'gt', 'arrival_kst', 'departure_kst', 'planned_departure_kst', 'last_port', 'next_port', 'berth', 'berth_korean', 'purpose', 'agent'];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + [H.join(',')].concat(last.map((x) => [x.p, x.n, x.cs, x.f, typeOf(x.k)[2], x.g, x.a, x.d, x.e, port(x.pc, x.pn), port(x.nc, x.nn), berth(x.b), x.b, purp(x.u), x.ag].map(c).join(','))).join('\n')], { type: 'text/csv' }));
    a.download = `korea-port-${$('port').value}-${$('day').value}.csv`; a.click();
  });
  share($('share')); st.load();
  if (!PORTS.some((p) => p[0] === $('port').value)) $('port').value = 'busan'; if (!/^[ad]$/.test($('dir').value)) $('dir').value = 'a';
  fetch(P + 'korea/data/portcalls/congestion.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then((d) => { CG = d; run(); }).catch(() => {});
  fetch(P + 'korea/data/portcalls/calls.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => {
    R = d.rows; meta = d; const t = Date.parse(now().slice(0, 10)); days = [-2, -1, 0, 1, 2, 3, 4, 5].map((i) => new Date(t + i * 864e5).toISOString().slice(0, 10));
    if ($('day').value < now().slice(0, 10)) $('day').value = '';   // a saved visit or link from an earlier day starts from today
    run();
  }).catch(() => { $('out').innerHTML = `<p class="warn">${T.err}</p>`; });
})();
