/* Korean port arrivals and departures. Data: korea/data/portcalls/calls.json, written by _korea/fetch_portcalls.py
   (Port-MIS reports, data.go.kr 15006353). Row: p port, n name, cs call sign, f flag, k type, u purpose, pc/pn last port,
   nc/nn next port, a arrival, d departure, e planned departure, b berth, g GT, ag agent, ft [discharged, loaded] t */
(function () {
  const { $, f: num, share, ko } = NT, P = ko ? '../../' : '../', esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PORTS = [['busan', 'Busan', '부산'], ['yeosu', 'Yeosu-Gwangyang', '여수·광양'], ['ulsan', 'Ulsan', '울산'], ['incheon', 'Incheon', '인천'], ['pyeongtaek', 'Pyeongtaek-Dangjin', '평택·당진'], ['daesan', 'Daesan', '대산'], ['pohang', 'Pohang', '포항'], ['masan', 'Masan', '마산'], ['gunsan', 'Gunsan', '군산'], ['mokpo', 'Mokpo', '목포'], ['donghae', 'Donghae', '동해'], ['jeju', 'Jeju', '제주']];
  const T = ko ? {
    a: '입항', d: '출항', all: '전체', cont: '컨테이너', tank: '탱커', bulk: '벌크·일반화물', car: '자동차', pass: '여객', oth: '기타',
    from: '직전 항구', to: '다음 항구', berth: '선석', time: '시간', ship: '배', plan: '예정', done: '신고됨', agent: '대리점', flag: '국적', type: '종류', gt: '총톤수', cs: '호출부호', purpose: '목적', cargo: '화물', dis: '양하', load: '적하', arr: '입항', dep: '출항', pdep: '출항 예정', port: '항구',
    none: '이 날에는 맞는 배가 없어요. 다른 날짜나 종류를 골라 보세요.', noFind: (q) => `"${q}"에 맞는 배가 앞뒤 며칠 기록에 없어요. 이름 일부나 호출부호로 찾아보세요.`, found: (n) => `찾은 배 ${n}척`, more: (n) => `${n}척 더 보기`,
    ships: (n) => `${n}척`, today: '오늘', upd: (s) => `자료 갱신: ${s} (한국 시간)`, old: '자료 갱신이 늦어지고 있어요. 시간이 바뀌었을 수 있으니 꼭 확인하세요.', err: '자료를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', mine: '내가 별표한 배', star: '별표 하기', gone: '지금 기록에 없음', big: '가장 큰 배', starred: '별표한 배는 이 기기에만 저장돼요.', kname: '신고 원문'
  } : {
    a: 'Arrivals', d: 'Departures', all: 'All', cont: 'Container', tank: 'Tanker', bulk: 'Bulk and general', car: 'Car carrier', pass: 'Passenger', oth: 'Other',
    from: 'Last port', to: 'Next port', berth: 'Berth', time: 'Time', ship: 'Ship', plan: 'Planned', done: 'Reported', agent: 'Agent', flag: 'Flag', type: 'Type', gt: 'Gross tonnage', cs: 'Call sign', purpose: 'Purpose', cargo: 'Cargo', dis: 'discharge', load: 'load', arr: 'Arrival', dep: 'Departure', pdep: 'Planned departure', port: 'Port',
    none: 'No matching ships on this day. Try another day or ship type.', noFind: (q) => `No ship matching "${q}" in the days on record. Try part of the name or the call sign.`, found: (n) => `${n} ship${n === 1 ? '' : 's'} found`, more: (n) => `Show ${n} more`,
    ships: (n) => `${n} ship${n === 1 ? '' : 's'}`, today: 'Today', upd: (s) => `Data updated ${s} Korean time`, old: 'The data has not been refreshed for a while. Times may have changed, so check them.', err: 'The data could not be loaded. Please try again in a little while.', mine: 'Ships you follow', star: 'Follow this ship', gone: 'not on record now', big: 'Largest ship', starred: 'Followed ships are saved on this device only.', kname: 'As filed in Korean'
  };
  const TYPE = [[/컨테이너/, 'cont', 'Container ship'], [/원유/, 'tank', 'Crude oil tanker'], [/석유제품/, 'tank', 'Oil products tanker'], [/케미/, 'tank', 'Chemical tanker'], [/LNG/i, 'tank', 'LNG carrier'], [/LPG/i, 'tank', 'LPG carrier'], [/가스/, 'tank', 'Gas carrier'], [/유조|탱커|급유/, 'tank', 'Tanker'], [/자동차/, 'car', 'Car carrier'], [/여객|크루즈|카페리/, 'pass', 'Passenger ship'], [/산물|벌크|광석|석탄|시멘트|양곡/, 'bulk', 'Bulk carrier'], [/냉동|냉장/, 'bulk', 'Reefer ship'], [/일반화물|화물|원목|철강|핫코일|모래/, 'bulk', 'General cargo ship'], [/예선|예인|견인/, 'oth', 'Tug'], [/부선/, 'oth', 'Barge'], [/어선|어획/, 'oth', 'Fishing vessel']];
  const typeOf = (k) => TYPE.find((t) => t[0].test(k || '')) || [0, 'oth', 'Other ship'];
  const PURP = [[/양적하|적양하/, 'Discharging and loading'], [/양하/, 'Discharging'], [/적하|선적/, 'Loading'], [/수리/, 'Repair'], [/급유|유류/, 'Bunkering'], [/선원|교대/, 'Crew change'], [/경유/, 'Transit call'], [/대기|피항/, 'Waiting or shelter'], [/급수|선용품|보급/, 'Supplies'], [/신조|인도/, 'Newbuilding or delivery'], [/검사|검역/, 'Inspection'], [/여객|관광/, 'Passengers'], [/해체|폐선/, 'Demolition']];
  const purp = (u) => (ko ? u : (PURP.find((x) => x[0].test(u || '')) || [0, 'Other'])[1]);
  const KP = { 부산: 'Busan', 부산신항: 'Busan New Port', 인천: 'Incheon', 평택: 'Pyeongtaek', '평택.당진': 'Pyeongtaek-Dangjin', 평택당진: 'Pyeongtaek-Dangjin', 당진: 'Dangjin', 대산: 'Daesan', 군산: 'Gunsan', 장항: 'Janghang', 보령: 'Boryeong', 태안: 'Taean', 목포: 'Mokpo', 완도: 'Wando', 여수: 'Yeosu', 여천: 'Yeocheon', 광양: 'Gwangyang', 삼천포: 'Samcheonpo', 하동: 'Hadong', 통영: 'Tongyeong', 고현: 'Gohyeon', 옥포: 'Okpo', 거제: 'Geoje', 마산: 'Masan', 진해: 'Jinhae', 울산: 'Ulsan', 포항: 'Pohang', 삼척: 'Samcheok', 동해: 'Donghae', '동해.묵호': 'Donghae-Mukho', 묵호: 'Mukho', 옥계: 'Okgye', 속초: 'Sokcho', 호산: 'Hosan', 제주: 'Jeju', 서귀포: 'Seogwipo', 경인: 'Gyeongin', 영흥: 'Yeongheung', 기타항: 'Other Korean port' };
  const isKo = (s) => /[가-힣]/.test(s || '');
  const cname = (() => { let d = null; try { d = new Intl.DisplayNames([ko ? 'ko' : 'en'], { type: 'region' }); } catch (e) {} return (c) => { try { return d && /^[A-Z]{2}$/.test(c) ? d.of(c) : c || ''; } catch (e) { return c; } }; })();
  const flag = (c) => (/^[A-Z]{2}$/.test(c || '') ? String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0))) : '⚓');
  const title = (s) => s.replace(/[A-Z][A-Z']+/g, (w) => w[0] + w.slice(1).toLowerCase());
  const port = (c, n) => { if (!n) return ''; if (/OTHER PORT/i.test(n)) return cname((c || '').slice(0, 2)); if (isKo(n)) return ko ? n : KP[n.replace(/항$/, '')] || KP[n] || cname((c || '').slice(0, 2)); return title(n); };
  // berth names: known operators and words are translated, the rest is written in Latin letters (Revised Romanization, simplified)
  const WORDS = /*WORDS*/[];
  const L = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'], V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'], F = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
  const roman = (w) => { const s = [...w].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return L[Math.floor(c / 588)] + V[Math.floor((c % 588) / 28)] + F[c % 28]; }).join(''); return s[0].toUpperCase() + s.slice(1); };
  const berth = (b) => { if (!b || ko || !isKo(b)) return b || ''; let s = b; WORDS.forEach(([r, e]) => (s = s.replace(r, e))); return s.replace(/[가-힣]+/g, (w) => ' ' + roman(w) + ' ').replace(/\s+/g, ' ').replace(/ ([,)])/g, '$1').replace(/\( /g, '(').trim(); };

  const now = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16);
  const D = (s, o) => new Date(s.slice(0, 10) + 'T00:00Z').toLocaleDateString(ko ? 'ko-KR' : 'en-GB', Object.assign({ timeZone: 'UTC' }, o));
  const dlong = (s) => D(s, { weekday: 'short', day: 'numeric', month: 'short' }), full = (s) => (s ? `${dlong(s)}${ko ? ' ' : ', '}${s.slice(11, 16)}` : '');
  const KEY = 'nt_ships'; let my = []; try { my = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const id = (x) => x.cs || x.n, keep = () => { try { localStorage.setItem(KEY, JSON.stringify(my.slice(0, 50))); } catch (e) {} };
  let R = [], days = [], meta = {}, limit = 40, open = null;
  const when = (x) => x[$('dir').value] || '';
  const hay = (x) => x.h || (x.h = [x.n, x.cs, x.ag, x.b, berth(x.b), x.pn, x.nn, port(x.pc, x.pn), port(x.nc, x.nn), cname((x.pc || '').slice(0, 2)), cname((x.nc || '').slice(0, 2)), x.k, typeOf(x.k)[2]].join(' ').toLowerCase());
  const st = NT.state($('form'));

  function row(x, showPort) {
    const dir = $('dir').value, at = showPort ? x.a || x.d : when(x), t = typeOf(x.k), pl = at > now(), k = x.p + '|' + id(x) + '|' + (x.a || x.d), other = dir === 'a' || showPort ? port(x.pc, x.pn) : port(x.nc, x.nn), fav = my.some((m) => m.id === id(x)), isOpen = open === k;
    const pn = PORTS.find((p) => p[0] === x.p);
    const f2 = [[T.arr, full(x.a)], [x.d ? T.dep : T.pdep, full(x.d || x.e)], [T.from, port(x.pc, x.pn) + (x.pc ? ` (${x.pc})` : '')], [T.to, x.nn ? port(x.nc, x.nn) + (x.nc ? ` (${x.nc})` : '') : ''], [T.berth, berth(x.b)], [T.purpose, purp(x.u)], [T.cargo, x.ft ? [x.ft[0] && `${T.dis} ${num(x.ft[0])} t`, x.ft[1] && `${T.load} ${num(x.ft[1])} t`].filter(Boolean).join(', ') : ''], [T.type, ko ? x.k : t[2]], [T.gt, x.g ? num(x.g) : ''], [T.flag, cname(x.f)], [T.cs, x.cs], [T.agent, x.ag], ...(ko || !(isKo(x.b)) ? [] : [[T.kname, [x.b].join(' · ')]])];
    return `<li class="pc-i${isOpen ? ' open' : ''}${pl ? '' : ' past'}"><button type="button" class="pc-row" data-k="${esc(k)}" aria-expanded="${isOpen}"><span class="pc-t"><b>${at.slice(11, 16)}</b><small>${showPort ? `${esc(ko ? pn[2] : pn[1])}<br>${dlong(at)}` : pl ? T.plan : T.done}</small></span>` +
      `<span class="pc-n"><b>${flag(x.f)} ${esc(x.n)}</b><small>${esc(ko ? x.k : t[2])}${x.g ? ` · ${num(x.g)} GT` : ''}</small></span>` +
      `<span class="pc-p"><small>${dir === 'a' || showPort ? T.from : T.to}</small>${esc(other || '–')}</span><span class="pc-b"><small>${T.berth}</small>${esc(berth(x.b) || '–')}</span></button>` +
      `<button type="button" class="pc-star${fav ? ' on' : ''}" data-s="${esc(id(x))}" data-n="${esc(x.n)}" aria-pressed="${fav}" aria-label="${T.star}: ${esc(x.n)}" title="${T.star}">${fav ? '★' : '☆'}</button>` +
      (isOpen ? `<div class="pc-more"><dl>${f2.filter((r) => r[1]).map((r) => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>` : '') + '</li>';
  }
  function mine() {
    if (!my.length) return '';
    return `<h3>${T.mine}</h3><ul class="pc-list">` + my.map((m) => { const c = R.filter((x) => id(x) === m.id), x = c.find((y) => (y.d || y.e || y.a) >= now()) || c[c.length - 1]; return x ? row(x, true) : `<li class="pc-i none"><span class="pc-row"><span class="pc-t">–</span><span class="pc-n"><b>${esc(m.n)}</b><small>${T.gone}</small></span></span><button type="button" class="pc-star on" data-s="${esc(m.id)}" data-n="${esc(m.n)}" aria-label="${T.star}">★</button></li>`; }).join('') + `</ul><p class="hint">${T.starred}</p>`;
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
      const w = q.split(/\s+/); L2 = R.filter((x) => w.every((y) => hay(x).includes(y))).sort((a, b) => (a.a || a.d).localeCompare(b.a || b.d));
      h = `<div class="out-title"><h2>${T.found(L2.length)}</h2></div>` + (L2.length ? '' : `<p>${esc(T.noFind($('q').value.trim()))}</p>`);
    } else {
      L2 = today.filter((x) => !ty || typeOf(x.k)[1] === ty).sort((a, b) => when(a).localeCompare(when(b)));
      const pn = PORTS.find((x) => x[0] === p), big = L2.reduce((m, x) => ((x.g || 0) > ((m && m.g) || 0) ? x : m), null);
      h = mine() + `<div class="out-title"><h2>${ko ? `${pn[2]} ${T[dir]}, ${dlong(day)}` : `${pn[1]} ${T[dir].toLowerCase()}, ${dlong(day)}`}</h2></div><p class="hint pc-sum">${T.ships(L2.length)}${big ? ` · ${T.big}: ${esc(big.n)} (${num(big.g)} GT)` : ''}</p>` + (L2.length ? '' : `<p>${T.none}</p>`);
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
  fetch(P + 'korea/data/portcalls/calls.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => {
    R = d.rows; meta = d; const t = Date.parse(now().slice(0, 10)); days = [-2, -1, 0, 1, 2, 3, 4, 5].map((i) => new Date(t + i * 864e5).toISOString().slice(0, 10));
    // a saved link or last visit can point to a day that is over: start from today then
    run();
  }).catch(() => { $('out').innerHTML = `<p class="warn">${T.err}</p>`; });
})();
