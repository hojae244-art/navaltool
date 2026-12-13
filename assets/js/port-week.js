/* Port Week Ahead: which ports close in the next days (public holidays + weekends), upcoming rule dates and
   seasonal weather risks, for all ~150 ports in NavalTool's route network or just "my ports".
   Data: assets/holidays/all.json (python-holidays), PORT_META / SEASONS (port-meta.js), NT_REGS (reg-timeline.js). */
(function () {
  const root = document.getElementById('pwRoot');
  if (!root) return;
  const ko = document.documentElement.lang === 'ko', loc = ko ? 'ko-KR' : 'en-US';
  const BASE = root.dataset.hroot, P = root.dataset.p || '';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = ko ? {
    load: '공휴일 자료를 불러오는 중…', err: '자료를 불러오지 못했어요. 새로고침해 보세요.', all: '전체', my: '★ 내 항구',
    closed: '최소 하루 쉬는 나라', ports: (n) => `항구 ${n}곳`, longest: '가장 긴 휴무', nextRule: '다음 규제 기한', none: '없음',
    days: (n) => `${n}일`, inD: (n) => (n === 0 ? '오늘' : n === 1 ? '내일' : `${n}일 뒤`), quiet: '이 기간에 공휴일 없음 (주말만)',
    hol: '공휴일', we: '주말', wk: '작업일', today: '오늘', noRows: '이 조건에 맞는 항구가 없어요.',
    myEmpty: '아직 내 항구가 없어요. 위 검색창에서 항구를 추가해 보세요.', add: '내 항구에 추가', remove: '빼기', added: '추가됨',
    cal: '전체 공휴일 달력', lay: '정박 기간 계산에 넣기', pick: '날짜 칸을 누르면 그날 쉬는 나라와 항구를 보여 줘요.',
    closedOn: '이날 쉬는 곳', weOnly: '주말인 나라', starts: '시행', peak: '절정', season: '이 기간 계절 위험',
    seasonNone: '고른 항구에는 이 기간에 큰 계절 위험이 없어요.', affects: '해당 항구', rulesNone: '120일 안에 정해진 규제 기한이 없어요.',
    icsName: '항구-공휴일', copied: '링크 복사됨 ✓', nores: '찾는 항구가 없어요. 영어나 한국어 이름으로 찾아보세요.',
    more: (n) => `외 ${n}곳`, addAll: (c) => `${c} 항구 모두 추가`,
  } : {
    load: 'Loading holiday data…', err: 'Could not load the data. Please reload.', all: 'All', my: '★ My ports',
    closed: 'Countries closed at least one day', ports: (n) => `${n} port${n === 1 ? '' : 's'}`, longest: 'Longest closure', nextRule: 'Next rule deadline', none: 'none',
    days: (n) => `${n} day${n === 1 ? '' : 's'}`, inD: (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`), quiet: 'No public holidays in this window (weekends only)',
    hol: 'Holiday', we: 'Weekend', wk: 'Working day', today: 'Today', noRows: 'No ports match this filter.',
    myEmpty: 'No ports saved yet. Add your ports with the search box above.', add: 'Add to my ports', remove: 'Remove', added: 'Added',
    cal: 'Full holiday calendar', lay: 'Use in laytime calculator', pick: 'Tap a day to see which countries and ports are closed.',
    closedOn: 'Closed for a holiday', weOnly: 'Weekend in', starts: 'starts', peak: 'peak', season: 'Seasonal risks in this window',
    seasonNone: 'No major seasonal risk for these ports in this window.', affects: 'Ports', rulesNone: 'No fixed rule deadlines in the next 120 days.',
    icsName: 'port-holidays', copied: 'Link copied ✓', nores: 'No port found. Try the English or Korean name.',
    more: (n) => `+${n} more`, addAll: (c) => `Add all ports in ${c}`,
  };
  const WD = ko ? ['일', '월', '화', '수', '목', '금', '토'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const fD = (d, o) => d.toLocaleDateString(loc, o || { weekday: 'short', month: 'short', day: 'numeric' });
  const flag = (cc) => String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0)));
  const pname = (k) => (ko ? PORTS[k].ko : PORTS[k].en);
  const today = new Date(); today.setHours(0, 0, 0, 0);

  /* ---------- state ---------- */
  let MY = []; try { MY = JSON.parse(localStorage.getItem('nt_pw_my') || '[]').filter((k) => PORT_META[k]); } catch (e) { MY = []; }
  const saveMy = () => { try { localStorage.setItem('nt_pw_my', JSON.stringify(MY)); } catch (e) {} };
  const st = { s: ymd(today), d: 14, r: MY.length ? 'my' : 'all', v: 'grid', sel: null };
  if (location.hash.length > 2) {
    const h = new URLSearchParams(location.hash.slice(1));
    // a saved or shared view never starts in the past: the point is the days ahead
    if (/^\d{4}-\d\d-\d\d$/.test(h.get('s') || '') && h.get('s') >= ymd(today)) st.s = h.get('s');
    if (['7', '14', '30'].includes(h.get('d'))) st.d = +h.get('d');
    if (h.get('r') && (h.get('r') === 'all' || h.get('r') === 'my' || PORT_REGIONS[h.get('r')])) st.r = h.get('r');
    if (h.get('v') === 'list') st.v = 'list';
    if (h.get('p')) { h.get('p').split(',').forEach((k) => { if (PORT_META[k] && !MY.includes(k)) MY.push(k); }); st.r = 'my'; saveMy(); }
  }
  const keep = () => history.replaceState(null, '', '#' + new URLSearchParams({ s: st.s, d: st.d, r: st.r, v: st.v }).toString());

  /* Korean names for the most common holidays (the data has English names only); the rest stay in English. */
  const HKO = {
    "New Year's Day": '신정', 'New Year Holidays': '신년 연휴', "New Year's Eve": '12월 31일(섣달그믐)', 'Christmas Day': '크리스마스', 'Christmas Eve': '크리스마스이브',
    'Second Day of Christmas': '크리스마스 다음 날', "Saint Stephen's Day": '크리스마스 다음 날', 'Boxing Day': '박싱데이',
    'Eid al-Adha': '이드 알아드하(희생절)', 'Eid al-Fitr': '이드 알피트르(라마단 끝)', 'Day of Arafah': '아라파의 날', 'Islamic New Year': '이슬람 새해', 'Ashura': '아슈라',
    "Prophet's Birthday": '예언자 탄신일', "Prophet Muhammad's Birthday": '예언자 탄신일', "Isra' and Mi'raj": '이스라와 미라지',
    'Labor Day': '노동절', 'Labour Day': '노동절', 'May Day': '노동절', 'International Labor Day': '노동절', "Workers' Day": '노동절', "International Workers' Day": '노동절', 'National Labor Day': '노동절',
    'Good Friday': '성금요일', 'Maundy Thursday': '성목요일', 'Easter Sunday': '부활절', 'Easter': '부활절', 'Easter Monday': '부활절 월요일', 'Ascension Day': '예수 승천일',
    'Pentecost': '오순절', 'Pentecost Monday': '오순절 월요일', 'Whit Monday': '오순절 월요일', 'Corpus Christi': '성체 성혈 대축일', 'Assumption Day': '성모 승천일',
    "All Saints' Day": '만성절', "All Souls' Day": '위령의 날', 'Immaculate Conception': '성모 무염시태 대축일', 'Epiphany': '주현절',
    'Independence Day': '독립기념일', 'National Independence Day': '독립기념일', 'National Day': '국경일', 'Constitution Day': '헌법의 날', 'Republic Day': '공화국의 날',
    'Liberation Day': '해방의 날', 'Victory Day': '전승기념일', 'Revolution Day': '혁명기념일', 'Unity Day': '통합의 날', 'Freedom Day': '자유의 날', "Martyrs' Day": '순교자의 날',
    'Chinese New Year': '춘절(음력 설)', 'Chinese New Year (Spring Festival)': '춘절(음력 설)', "Chinese New Year's Eve": '춘절 전날', 'Lunar New Year': '음력 설',
    'Tomb-Sweeping Day': '청명절', 'Dragon Boat Festival': '단오절', 'Mid-Autumn Festival': '중추절', 'Vesak Day': '베삭(부처님 오신 날)', 'Diwali': '디왈리',
    'Songkran Festival': '송끄란(태국 새해)', 'Nowruz': '노루즈(페르시아 새해)', 'Nowruz Holiday': '노루즈 연휴', "Children's Day": '어린이날', "Mother's Day": '어머니날',
    'Midsummer Day': '하지 축일', 'Midsummer Eve': '하지 전야', 'Memorial Day': '메모리얼 데이', 'Thanksgiving': '추수감사절', 'Thanksgiving Day': '추수감사절',
    'Martin Luther King Jr. Day': '마틴 루서 킹 데이', "Washington's Birthday": '대통령의 날', 'Columbus Day': '콜럼버스의 날', 'Veterans Day': '재향군인의 날', 'Juneteenth National Independence Day': '준틴스',
    'Korean New Year': '설날', 'The day preceding Korean New Year': '설날 전날', 'The second day of Korean New Year': '설날 다음날', 'Independence Movement Day': '삼일절',
    "Buddha's Birthday": '부처님 오신 날', 'Chuseok': '추석', 'The day preceding Chuseok': '추석 전날', 'The second day of Chuseok': '추석 다음날',
    'National Foundation Day': '개천절', 'Hangul Day': '한글날',
  };
  const HKR = { 'Liberation Day': '광복절', 'Memorial Day': '현충일', "Children's Day": '어린이날' };
  function hk(n, cc) {
    if (!ko) return n;
    let suf = '';
    n = n.replace(/ \(estimated\)$/, () => { suf += ' (추정)'; return ''; }).replace(/ \(observed\)$/, () => { suf += ' (대체)'; return ''; });
    if (/^Day off/.test(n)) return '대체 휴무일' + suf;
    if (/^(Alternative|Substitute) holiday/i.test(n)) return '대체공휴일' + suf;
    if (cc === 'KR' && HKR[n]) return HKR[n] + suf;
    if (HKO[n]) return HKO[n] + suf;
    const m = n.match(/^(.*) Holidays?$/); if (m && HKO[m[1]]) return HKO[m[1]] + ' 연휴' + suf;
    return n + suf;
  }
  /* ---------- data ---------- */
  let H = null, N = null; // H[cc] = {ymd: name}, N[cc] = [name, slug, weekend, other name]
  const getJ = (f) => fetch(BASE + f).then((r) => { if (!r.ok) throw new Error(f); return r.json(); });
  Promise.all([getJ('all.json'), getJ('names-' + (ko ? 'ko' : 'en') + '.json'), getJ('search.json').catch(() => ({}))])
    .then(([all, names, sx]) => {
      H = {}; N = names; buildIdx(sx.alias);
      for (const cc in all) { H[cc] = {}; all[cc].forEach((e) => { const [d, n0] = e.split('|'); const n = hk(n0, cc); const k = `20${d.slice(0, 2)}-${d.slice(2, 4)}-${d.slice(4, 6)}`; H[cc][k] = H[cc][k] ? H[cc][k] + ' / ' + n : n; }); }
      render();
    })
    .catch(() => { $('pwOut').innerHTML = `<div class="msg">${T.err}</div>`; });

  /* ---------- helpers ---------- */
  function portsInFilter() {
    const keys = Object.keys(PORT_META);
    if (st.r === 'my') return keys.filter((k) => MY.includes(k));
    if (st.r === 'all') return keys;
    return keys.filter((k) => PORT_META[k][2] === st.r);
  }
  function byCountry(keys) {
    const m = {};
    keys.forEach((k) => { const cc = PORT_META[k][0]; (m[cc] = m[cc] || []).push(k); });
    return m;
  }
  const isWe = (cc, d) => (N[cc] ? N[cc][2] : [0, 6]).includes(d.getDay());
  function longestRun(cc, s, e) {
    // longest run of non-working days (weekend or holiday) that contains a holiday and touches [s, e]
    let best = null, run = [], hasH = false;
    for (let d = addD(s, -10); d <= addD(e, 10); d = addD(d, 1)) {
      const h = H[cc] && H[cc][ymd(d)], off = h || isWe(cc, d);
      if (off) { run.push(d); hasH = hasH || !!h; }
      if (!off || d.getTime() === addD(e, 10).getTime()) {
        if (run.length && hasH && run[run.length - 1] >= s && run[0] <= e && (!best || run.length > best.n)) best = { n: run.length, a: run[0], b: run[run.length - 1] };
        run = []; hasH = false;
      }
    }
    return best;
  }

  /* ---------- render ---------- */
  function render() {
    keep();
    const s = pd(st.s), e = addD(s, st.d - 1);
    const days = []; for (let d = s; d <= e; d = addD(d, 1)) days.push(d);
    // controls state
    [...document.querySelectorAll('#pwReg button')].forEach((b) => b.classList.toggle('on', b.dataset.r === st.r));
    const myBtn = document.querySelector('#pwReg button[data-r="my"]'); if (myBtn) myBtn.textContent = T.my + (MY.length ? ` (${MY.length})` : '');
    [...document.querySelectorAll('#pwView button')].forEach((b) => b.classList.toggle('on', b.dataset.v === st.v));
    $('pwFrom').value = st.s; $('pwDays').value = String(st.d);
    renderMy();
    if (!H) return;
    const keys = portsInFilter(), C = byCountry(keys);
    const rows = Object.keys(C).map((cc) => {
      const hs = days.filter((d) => H[cc] && H[cc][ymd(d)]);
      return { cc, ports: C[cc], hs, first: hs.length ? hs[0].getTime() : Infinity, run: hs.length ? longestRun(cc, s, e) : null };
    });
    const busy = rows.filter((r) => r.hs.length).sort((a, b) => a.first - b.first || a.cc.localeCompare(b.cc));
    const quiet = rows.filter((r) => !r.hs.length).sort((a, b) => b.ports.length - a.ports.length);
    // summary tiles
    const nPorts = busy.reduce((t, r) => t + r.ports.length, 0);
    const lr = busy.filter((r) => r.run).sort((a, b) => b.run.n - a.run.n)[0];
    const rule = ruleDates(s)[0];
    $('pwSum').innerHTML =
      tile(`${busy.length} / ${rows.length}`, T.closed + ' · ' + T.ports(nPorts), true) +
      tile(lr ? `${flag(lr.cc)} ${T.days(lr.run.n)}` : T.none, lr ? `${T.longest}: ${esc(N[lr.cc][0])} ${fD(lr.run.a, { month: 'short', day: 'numeric' })}–${fD(lr.run.b, { month: 'short', day: 'numeric' })}` : T.longest) +
      tile(rule ? fD(rule.d, { month: 'short', day: 'numeric' }) : T.none, rule ? `${T.nextRule}: ${esc(rule.t)} (${T.inD(Math.round((rule.d - today) / 864e5))})` : T.nextRule);
    if (!rows.length) { $('pwOut').innerHTML = `<div class="msg">${st.r === 'my' ? T.myEmpty : T.noRows}</div>`; $('pwDay').innerHTML = ''; renderSeasons([], days); renderRules(s); return; }
    $('pwOut').innerHTML = st.v === 'grid' ? grid(busy, quiet, days) : list(busy, quiet, days);
    renderDay();
    renderSeasons(keys, days);
    renderRules(s);
  }
  const tile = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  function portLine(ports) {
    const names = ports.map(pname);
    return esc(names.slice(0, 3).join(', ')) + (names.length > 3 ? ` <em>${T.more(names.length - 3)}</em>` : '');
  }
  function grid(busy, quiet, days) {
    const tk = ymd(today);
    let h = `<div class="pw-scroll"><table class="pw-grid"><thead><tr><th class="pw-c"></th>` +
      days.map((d) => `<th class="${ymd(d) === tk ? 'td' : ''}${d.getDate() === 1 || d === days[0] ? ' m1' : ''}"><span>${WD[d.getDay()]}</span>${d.getDate()}${d.getDate() === 1 || d === days[0] ? `<em>${fD(d, { month: 'short' })}</em>` : ''}</th>`).join('') + '</tr></thead><tbody>';
    busy.forEach((r) => {
      h += `<tr><th class="pw-c"><b>${flag(r.cc)} ${esc(N[r.cc][0])}</b><small>${portLine(r.ports)}</small></th>` + days.map((d) => {
        const k = ymd(d), ho = H[r.cc][k], we = isWe(r.cc, d);
        const cls = (ho ? 'ho' : we ? 'we' : '') + (k === tk ? ' td' : '') + (st.sel && st.sel.k === k && st.sel.cc === r.cc ? ' sel' : '');
        return `<td class="${cls}"><button type="button" data-cc="${r.cc}" data-k="${k}" aria-label="${esc(N[r.cc][0])} ${fD(d)}: ${ho ? esc(ho) : we ? T.we : T.wk}"${ho ? ` title="${esc(ho)}"` : ''}></button></td>`;
      }).join('') + '</tr>';
    });
    h += '</tbody></table></div>';
    h += `<div class="ph-leg"><span class="ho"></span>${T.hol}<span class="we"></span>${T.we}<span class="wk"></span>${T.wk}</div>`;
    if (quiet.length) h += `<p class="pw-quiet"><b>${T.quiet}:</b> ${quiet.map((r) => `${flag(r.cc)} ${esc(N[r.cc][0])}`).join(', ')}</p>`;
    h += `<p class="hint">${T.pick}</p>`;
    return h;
  }
  function list(busy, quiet, days) {
    let h = '<div class="pw-list">';
    days.forEach((d) => {
      const k = ymd(d), off = busy.filter((r) => H[r.cc][k]);
      if (!off.length) return;
      h += `<div class="pw-li"><b>${fD(d)}${k === ymd(today) ? ` · ${T.today}` : ''}</b><ul>` +
        off.map((r) => `<li><button type="button" class="pw-lb" data-cc="${r.cc}" data-k="${k}">${flag(r.cc)} <b>${esc(N[r.cc][0])}</b></button> ${esc(H[r.cc][k])}<small>${portLine(r.ports)}</small></li>`).join('') + '</ul></div>';
    });
    h += '</div>';
    if (quiet.length) h += `<p class="pw-quiet"><b>${T.quiet}:</b> ${quiet.map((r) => `${flag(r.cc)} ${esc(N[r.cc][0])}`).join(', ')}</p>`;
    return h;
  }
  function renderDay() {
    const box = $('pwDay');
    if (!st.sel || !H) { box.innerHTML = ''; return; }
    const { cc, k } = st.sel, d = pd(k), C = byCountry(portsInFilter());
    const off = Object.keys(C).filter((c) => H[c] && H[c][k]);
    const wk = Object.keys(C).filter((c) => !(H[c] && H[c][k]) && isWe(c, d));
    const ho = H[cc] && H[cc][k], we = isWe(cc, d);
    const ports = C[cc] || [];
    box.innerHTML = `<h3>${flag(cc)} ${esc(N[cc][0])} · ${fD(d, { weekday: 'long', month: 'long', day: 'numeric' })}</h3>` +
      `<p><span class="ph-tag ${ho ? 'ho' : we ? 'we' : 'ok'}">${ho ? T.hol : we ? T.we : T.wk}</span> ${ho ? esc(ho) : ''}</p>` +
      `<p class="small">${T.affects}: ${esc(ports.map(pname).join(', '))}</p>` +
      `<div class="ph-act"><a class="btn ghost" href="${P}${ko ? 'ko/' : ''}port-holidays/${N[cc][1]}/">${T.cal}</a><a class="btn ghost" href="${P}${ko ? 'ko/' : ''}laytime-calculator/?hc=${cc}">${T.lay}</a></div>` +
      (off.length ? `<p class="small"><b>${T.closedOn}:</b> ${off.map((c) => `${flag(c)} ${esc(N[c][0])} (${esc(H[c][k])})`).join(', ')}</p>` : '') +
      (wk.length ? `<p class="small"><b>${T.weOnly}:</b> ${wk.map((c) => `${flag(c)} ${esc(N[c][0])}`).join(', ')}</p>` : '');
  }
  function renderSeasons(keys, days) {
    const months = [...new Set(days.map((d) => d.getMonth() + 1))];
    const ks = new Set(keys);
    const act = SEASONS.map((x) => ({ x, p: x.p.filter((k) => ks.has(k)), on: months.some((m) => x.m.includes(m)), peak: months.some((m) => x.pk.includes(m)) }))
      .filter((a) => a.on && a.p.length).sort((a, b) => b.peak - a.peak || b.p.length - a.p.length);
    $('pwSeason').innerHTML = act.length ? act.map((a) => {
      const t = ko ? a.x.ko : a.x.en;
      return `<div class="pw-sea"><b>${a.x.icon} ${esc(t[0])}${a.peak ? ` <span class="ph-tag ho">${T.peak}</span>` : ''}</b><p>${esc(t[1])}</p><small>${T.affects}: ${esc(a.p.map(pname).join(', '))}</small></div>`;
    }).join('') : `<p class="hint">${T.seasonNone}</p>`;
  }
  const EEA = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS NO LI'.split(' '));
  const ARC = new Set('NO IS CA RU GL'.split(' '));
  function ruleDates(s) {
    const R = window.NT_REGS || [], out = [], lim = addD(s, 120);
    const ccs = new Set(portsInFilter().map((k) => PORT_META[k][0]));
    const has = (set) => st.r === 'all' || [...ccs].some((c) => set.has(c));
    R.forEach((r) => {
      if ((r.need === 'eu' && !has(EEA)) || (r.need === 'arc' && !has(ARC))) return;
      const t = (ko ? r.ko : r.en)[0];
      (r.dl || []).forEach(([md, en, kn]) => {
        let d = pd(`${s.getFullYear()}-${md}`); if (d < s) d = pd(`${s.getFullYear() + 1}-${md}`);
        if (d <= lim) out.push({ d, t: ko ? kn : en, r: t });
      });
      const sd = pd(r.d); if (sd >= s && sd <= addD(s, 365)) out.push({ d: sd, t: `${t} ${T.starts}`, r: t });
      (r.phases || []).forEach(([pdx, lab0]) => { const lab = lab0.split('|')[ko && lab0.includes('|') ? 1 : 0]; const d = pd(pdx); if (d > s && d <= addD(s, 365) && d.getTime() !== sd.getTime()) out.push({ d, t: `${t}: ${lab}`, r: t }); });
    });
    return out.sort((a, b) => a.d - b.d);
  }
  function renderRules(s) {
    const L = ruleDates(s).slice(0, 8);
    $('pwRules').innerHTML = L.length ? L.map((x) => `<li><b>${fD(x.d, { year: 'numeric', month: 'short', day: 'numeric' })}</b> ${esc(x.t)} <span class="hint">· ${T.inD(Math.round((x.d - today) / 864e5))}</span></li>`).join('') : `<li class="hint">${T.rulesNone}</li>`;
  }

  /* ---------- my ports: smart search (EN/KO names, codes, country names and aliases, Korean initials) + chips ---------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const norm = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cho = (x) => [...x].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  let IDX = [];
  function buildIdx(alias) {
    IDX = [];
    Object.keys(PORT_META).forEach((k) => {
      const cc = PORT_META[k][0];
      IDX.push({ k, t: norm(PORTS[k].en), w: 0 }, { k, t: norm(PORTS[k].ko), w: 0 }, { k, t: k.toLowerCase(), w: 1 }, { k, t: cc.toLowerCase(), w: 2 });
      if (N && N[cc]) IDX.push({ k, t: norm(N[cc][0]), w: 2 }, { k, t: norm(N[cc][3]), w: 2 });
      if (alias && alias[cc]) IDX.push({ k, t: norm(alias[cc]), w: 2 });
    });
    IDX.forEach((e) => { e.ch = cho(e.t).replace(/ /g, ''); });
  }
  buildIdx();
  function score(q, t, ch) {
    if (t === q) return 100;
    if (t.startsWith(q)) return 85;
    if ((' ' + t).includes(' ' + q)) return 72;
    if (/^[ㄱ-ㅎ]+$/.test(q) && ch.includes(q)) return ch.startsWith(q) ? 65 : 45;
    if (t.includes(q)) return 55;
    return 0;
  }
  function find(qr) {
    const q = norm(qr); if (!q) return [];
    const best = {};
    IDX.forEach((e) => {
      let sc = score(q, e.t, e.ch); if (!sc) return;
      sc -= e.w * 4; // a port name beats a code, a code beats a country with the same score
      if (!best[e.k] || sc > best[e.k].s) best[e.k] = { k: e.k, s: sc, w: e.w };
    });
    const out = Object.values(best).sort((a, b) => b.s - a.s || pname(a.k).localeCompare(pname(b.k), loc));
    // a country query also offers "add all its ports"
    const top = out[0];
    if (top && top.w === 2) {
      const cc = PORT_META[top.k][0], all = Object.keys(PORT_META).filter((k) => PORT_META[k][0] === cc);
      if (all.length > 1) out.unshift({ all: cc, n: all.filter((k) => !MY.includes(k)).length });
    }
    return out.slice(0, 9);
  }
  function renderMy() {
    // 3+ ports of one country show as one chip, so a whole country does not fill the screen
    const g = {}; MY.forEach((k) => { const cc = PORT_META[k][0]; (g[cc] = g[cc] || []).push(k); });
    const done = new Set();
    $('pwMy').innerHTML = MY.map((k) => {
      const cc = PORT_META[k][0];
      if (g[cc].length >= 3) {
        if (done.has(cc)) return ''; done.add(cc);
        return `<span class="chip on" title="${esc(g[cc].map(pname).join(', '))}">${flag(cc)} ${esc(cname(cc))} · ${T.ports(g[cc].length)}<button type="button" data-rm="${g[cc].join(',')}" aria-label="${T.remove} ${esc(cname(cc))}">×</button></span>`;
      }
      return `<span class="chip on">${flag(cc)} ${esc(pname(k))}<button type="button" data-rm="${k}" aria-label="${T.remove} ${esc(pname(k))}">×</button></span>`;
    }).join('');
    $('pwSaved').hidden = !MY.length;
  }
  const inp = $('pwAdd'), sug = $('pwSug');
  let hits = [], hi = 0;
  const cname = (cc) => (N && N[cc] ? N[cc][0] : cc);
  function suggest() {
    if (!norm(inp.value)) { sug.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
    hits = find(inp.value); hi = 0;
    sug.innerHTML = hits.length ? hits.map((x, i) => x.all
      ? `<button type="button" role="option" data-all="${x.all}" class="${i === hi ? 'on' : ''}"><span class="fl">${flag(x.all)}</span><b>${T.addAll(cname(x.all))}</b><small>${T.ports(Object.keys(PORT_META).filter((k) => PORT_META[k][0] === x.all).length)}</small></button>`
      : `<button type="button" role="option" data-k="${x.k}" class="${i === hi ? 'on' : ''}"><span class="fl">${flag(PORT_META[x.k][0])}</span><b>${esc(pname(x.k))}</b><small>${esc(cname(PORT_META[x.k][0]))}${MY.includes(x.k) ? ' · ' + T.added : ''}</small></button>`).join('')
      : `<div class="ph-nores">${T.nores}</div>`;
    sug.hidden = false; inp.setAttribute('aria-expanded', 'true');
  }
  function addAll(cc) {
    Object.keys(PORT_META).forEach((k) => { if (PORT_META[k][0] === cc && !MY.includes(k)) MY.push(k); });
    saveMy(); if (window.ntTrack) window.ntTrack('pw_add_port', { port: cc });
    inp.value = ''; sug.hidden = true; st.r = 'my'; render();
  }
  function addPort(k) {
    if (!MY.includes(k)) { MY.push(k); saveMy(); if (window.ntTrack) window.ntTrack('pw_add_port', { port: k }); }
    inp.value = ''; sug.hidden = true; st.r = 'my'; render();
  }
  inp.addEventListener('input', suggest);
  inp.addEventListener('keydown', (ev) => {
    if (sug.hidden || !hits.length) return;
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); hi = (hi + (ev.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; [...sug.children].forEach((b, i) => b.classList.toggle('on', i === hi)); }
    if (ev.key === 'Enter') { ev.preventDefault(); if (hits[hi].all) addAll(hits[hi].all); else addPort(hits[hi].k); }
    if (ev.key === 'Escape') sug.hidden = true;
  });
  sug.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-k],button[data-all]'); if (!b) return; if (b.dataset.all) addAll(b.dataset.all); else addPort(b.dataset.k); });
  document.addEventListener('click', (ev) => { if (!ev.target.closest('.pw-find')) sug.hidden = true; });
  $('pwMy').addEventListener('click', (ev) => { const b = ev.target.closest('[data-rm]'); if (!b) return; const rm = b.dataset.rm.split(','); MY = MY.filter((k) => !rm.includes(k)); saveMy(); render(); });

  /* ---------- controls ---------- */
  $('pwReg').addEventListener('click', (ev) => { const b = ev.target.closest('button[data-r]'); if (!b) return; st.r = b.dataset.r; st.sel = null; render(); });
  $('pwView').addEventListener('click', (ev) => { const b = ev.target.closest('button[data-v]'); if (!b) return; st.v = b.dataset.v; render(); });
  $('pwFrom').addEventListener('change', () => { if ($('pwFrom').value) { st.s = $('pwFrom').value; st.sel = null; render(); } });
  $('pwDays').addEventListener('change', () => { st.d = +$('pwDays').value; render(); });
  $('pwToday').addEventListener('click', () => { st.s = ymd(today); st.sel = null; render(); });
  $('pwOut').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-cc]'); if (!b) return;
    st.sel = { cc: b.dataset.cc, k: b.dataset.k };
    if (st.v === 'grid') { document.querySelectorAll('.pw-grid td.sel').forEach((t) => t.classList.remove('sel')); b.parentNode.classList.add('sel'); }
    renderDay(); $('pwDay').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  $('pwIcs').addEventListener('click', () => {
    if (!H) return;
    const s = pd(st.s), e = addD(s, st.d - 1), C = byCountry(portsInFilter());
    const st8 = (d) => ymd(d).replace(/-/g, '');
    let ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//Port Week Ahead//EN\r\nCALSCALE:GREGORIAN\r\n';
    for (const cc in C) for (let d = s; d <= e; d = addD(d, 1)) {
      const h = H[cc] && H[cc][ymd(d)]; if (!h) continue;
      ics += `BEGIN:VEVENT\r\nUID:${cc}-${st8(d)}@navaltool.com\r\nDTSTAMP:${st8(today)}T000000Z\r\nDTSTART;VALUE=DATE:${st8(d)}\r\nDTEND;VALUE=DATE:${st8(addD(d, 1))}\r\nSUMMARY:${N[cc][0].replace(/[,;]/g, ' ')}: ${h.replace(/[,;]/g, ' ')}\r\nDESCRIPTION:${C[cc].map(pname).join(' ').replace(/[,;]/g, ' ')}\r\nEND:VEVENT\r\n`;
    }
    ics += 'END:VCALENDAR\r\n';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `${T.icsName}-${st.s}.ics`; a.click();
  });
  $('pwCopy').addEventListener('click', () => {
    const u = new URL(location.href); const h = new URLSearchParams(location.hash.slice(1)); if (st.r === 'my' && MY.length) h.set('p', MY.join(',')); u.hash = h.toString();
    const btn = $('pwCopy'), txt = btn.textContent, done = () => { btn.textContent = T.copied; setTimeout(() => (btn.textContent = txt), 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(u.toString()).then(done, done); else done();
  });
  render();
})();
