/* Port weather history: hour-by-hour rain and wind at a port from NASA POWER (MERRA-2 / GEOS-IT), read straight from
   the visitor's browser. Lists rain and wind stoppages, checks Statement of Facts entries against them and hands the
   stoppages to the laytime calculator. Model values for a grid cell about 50 km wide, not a gauge on the berth. */
(function () {
  const { ko, $, f, stat } = NT;
  const root = document.querySelector('script[src*="port-rain.js"]').getAttribute('src').replace(/assets\/js\/port-rain\.js.*$/, ''), P = root + (ko ? 'ko/' : '');
  const HR = 3600e3, KN = 1.943844, tz = () => PORT_META[port.k][1];
  const T = ko ? {
    none: '찾는 항구가 없어요. 영어나 한국어 이름으로 찾아보세요.', pick: '항구를 고르세요.', dates: '시작일과 종료일을 확인하세요.', long: '한 번에 31일까지 볼 수 있어요. 종료일을 줄여 주세요.',
    future: '아직 기록이 없는 날짜예요. 이 도구는 지난 날씨만 보여 줘요.', last: '최근 10일 보기', load: 'NASA에서 날씨 기록을 가져오는 중…', err: 'NASA 자료를 가져오지 못했어요. 잠시 뒤 다시 시도해 주세요.', retry: '다시 시도', empty: '이 날짜의 기록이 아직 올라오지 않았어요. 보통 2~3일 뒤에 나와요.',
    rainH: '비로 멈췄을 시간', rainS: (t, n) => `시간당 ${t} mm 이상, ${n}번`, windH: '바람 한도 초과', windS: (t) => `${t} kn 이상`, tot: '총 강수량', totS: (d) => `기록 있는 ${d}일`, h: '시간',
    grid: '날짜와 시각별 비', tap: '칸을 누르면 그 시각의 비와 바람이 나와요. 시각은 항구 현지 시각이에요.', bins: ['비 없음', '0.1~0.5', '0.5~2', '2~7.5', '7.5 이상'], mmh: 'mm/h', over: '바람 한도 초과', miss: '아직 기록 없음',
    det: (d, r, w, b) => `<b>${d}</b> · 비 ${r} mm/h · 바람 ${w} kn (풍력 ${b})`, detNo: (d) => `<b>${d}</b> · 아직 기록이 없어요.`,
    list: '멈췄을 만한 시간', use: '넣기', from: '시작', to: '끝', why: '이유', amount: '비·바람', rain: '비', wind: '강풍', max: '최대', noStop: '이 기준으로는 멈췄을 시간이 없어요. 비 기준을 낮춰 보세요.',
    send: (n) => `고른 ${n}건을 레이타임 계산기에 넣기`, sendHint: '계산하던 내용이 있으면 그 위에 공제 시간으로 더해져요.', row: { rain: '비 (날씨 모델)', wind: '강풍 (날씨 모델)' },
    ok: '기록과 맞음', part: '일부만 맞음', no: '비 기록 없음', na: '아직 기록 없음', cmp: (a, b, m) => `${b}시간 중 ${a}시간에 비, 합계 ${m} mm`, sof: 'SOF 비교 결과', del: '삭제',
    upto: (d) => `기록은 ${d}까지 나와 있어요.`, bft: '풍력', csv: '항구-날씨', wd: ['일', '월', '화', '수', '목', '금', '토'], mean: '비 온 시간 평균', src: '자료: NASA POWER'
  } : {
    none: 'No port found. Try the English or Korean name, or the country.', pick: 'Choose a port.', dates: 'Check the first and last day.', long: 'You can view up to 31 days at a time. Choose an earlier last day.',
    future: 'These dates have no record yet. This tool only shows past weather.', last: 'Show the last 10 days', load: 'Getting the weather record from NASA…', err: 'Could not get the data from NASA. Please try again in a moment.', retry: 'Try again', empty: 'The record for these dates is not out yet. It usually appears 2 to 3 days later.',
    rainH: 'Rain stoppage', rainS: (t, n) => `${t} mm/h or more, ${n} spell${n === 1 ? '' : 's'}`, windH: 'Wind over your limit', windS: (t) => `${t} kn or more`, tot: 'Total rain', totS: (d) => `${d} day${d === '1' ? '' : 's'} on record`, h: 'h',
    grid: 'Rain by day and hour', tap: 'Tap a cell to see the rain and wind in that hour. Times are local time at the port.', bins: ['Dry', '0.1-0.5', '0.5-2', '2-7.5', '7.5+'], mmh: 'mm/h', over: 'Wind over limit', miss: 'Not on record yet',
    det: (d, r, w, b) => `<b>${d}</b> · rain ${r} mm/h · wind ${w} kn (force ${b})`, detNo: (d) => `<b>${d}</b> · not on record yet.`,
    list: 'Likely stoppages', use: 'Use', from: 'From', to: 'To', why: 'Reason', amount: 'Rain / wind', rain: 'Rain', wind: 'Strong wind', max: 'max', noStop: 'Nothing reaches your limits in this period. Try a lower rain limit.',
    send: (n) => `Add ${n} stoppage${n === 1 ? '' : 's'} to the laytime calculator`, sendHint: 'If you have a calculation open there, they are added to it as deductions.', row: { rain: 'Rain (weather model)', wind: 'Strong wind (weather model)' },
    ok: 'Matches', part: 'Partly matches', no: 'No rain on record', na: 'Not on record yet', cmp: (a, b, m) => `rain in ${a} of ${b} h, ${m} mm in total`, sof: 'Statement of Facts check', del: 'Remove',
    upto: (d) => `The record runs to ${d}.`, bft: 'force', csv: 'port-weather', wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mean: '', src: 'Source: NASA POWER'
  };
  const COL = ['#eef3f8', '#cfe3fa', '#8fbdf0', '#3f87dd', '#0f4c97'], bin = (r) => (r < 0.1 ? 0 : r < 0.5 ? 1 : r < 2 ? 2 : r < 7.5 ? 3 : 4);
  const BFT = [1, 4, 7, 11, 17, 22, 28, 34, 41, 48, 56, 64], bft = (kn) => { const v = Math.round(kn); let i = 0; while (i < 12 && v >= BFT[i]) i++; return i; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const show = (wall, noDay) => { const d = new Date(wall + 'Z'), o = { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }; if (!noDay) Object.assign(o, { weekday: 'short', day: 'numeric', month: 'short' }); return d.toLocaleString(ko ? 'ko-KR' : 'en-GB', o); };
  const items = Object.keys(PORT_META).filter((k) => PORTS[k]).map((k) => ({ k, en: PORTS[k].en, ko: PORTS[k].ko, cc: PORT_META[k][0] }));
  const POP = ['SSA', 'SIN', 'PUS', 'SHA', 'RTM', 'HOU'].filter((k) => PORT_META[k]);
  let port = null, H = null, spells = [], seq = 0;
  const st = NT.state($('form')), out = $('out');

  // ---------- Statement of Facts rows ----------
  const cBody = $('claims');
  function addClaim(r = {}) {
    const d = document.createElement('div'); d.className = 'pr-claim';
    d.innerHTML = `<label>${T.from}<input type="datetime-local" class="cf" data-nostate value="${esc(r.f || '')}"></label><label>${T.to}<input type="datetime-local" class="ct" data-nostate value="${esc(r.t || '')}"></label><button type="button" class="ghost" aria-label="${T.del}">✕</button>`;
    d.querySelector('button').onclick = () => { d.remove(); draw(); };
    cBody.appendChild(d);
  }
  const claims = () => [...cBody.children].map((d) => ({ f: d.querySelector('.cf').value, t: d.querySelector('.ct').value })).filter((c) => c.f && c.t);
  $('addClaim').onclick = () => { const a = $('from').value; addClaim(a ? { f: a + 'T08:00', t: a + 'T12:00' } : {}); draw(); };

  const pk = NTPick($('portQ'), { items, none: T.none, onPick: (x) => { port = x; $('port').value = x.k; run(); if (window.ntTrack) window.ntTrack('port_rain', { port: x.k }); } });
  const keep = (x) => x.replace(/^(.+?) (\d\d:\d\d)$/, (m, d, t) => `<span class="nw">${innerWidth < 700 ? d.replace(ko ? /^\d+월 / : / \w+,?$/, '') : d}</span> <span class="nw">${t}</span>`);
  const day = (ms) => new Date(ms).toISOString().slice(0, 10), today = () => NTTz.wall(Date.now(), port ? tz() : 'UTC').slice(0, 10);
  const add = (d, n) => day(Date.parse(d) + n * 864e5);
  const save = () => { const c = claims(); st.save(Object.assign({}, c.length ? { c: JSON.stringify(c) } : {}, lt ? { lt: '1' } : {})); };
  function lastTen() { $('to').value = add(today(), -2); $('from').value = add(today(), -11); run(); }
  const msg = (t, btn, fn) => { out.innerHTML = `<div class="msg">${t}${btn ? `<br><button type="button" class="small-btn" id="msgBtn">${btn}</button>` : ''}</div>`; if (btn) $('msgBtn').onclick = fn; };

  async function run() {
    const a = $('from').value, b = $('to').value; H = null;
    if (!port) return msg(T.pick);
    if (!a || !b || b < a) return msg(T.dates);
    if ((Date.parse(b) - Date.parse(a)) / 864e5 > 30) return msg(T.long);
    save();
    if (a > today()) return msg(T.future, T.last, lastTen);
    const id = ++seq; out.innerHTML = `<div class="pr-load" role="status">${T.load}</div>`;
    // one day more on each side covers every time zone
    const s = add(a, -1), e = [add(b, 1), day(Date.now())].sort()[0], [lo, la] = PORTS[port.k].c;
    const u = `https://power.larc.nasa.gov/api/temporal/hourly/point?parameters=PRECTOTCORR,WS10M&community=RE&longitude=${lo}&latitude=${la}&start=${s.replace(/-/g, '')}&end=${e.replace(/-/g, '')}&format=JSON&time-standard=UTC`;
    let j;
    try {
      const key = 'nt_pr_' + u.slice(60), c = sessionStorage.getItem(key);
      if (c) j = JSON.parse(c);
      else {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 30000);
        const r = await fetch(u, { signal: ctl.signal }); clearTimeout(to);
        if (!r.ok) throw new Error(r.status);
        j = (await r.json()).properties.parameter;
        try { sessionStorage.setItem(key, JSON.stringify(j)); } catch (x) {}
      }
    } catch (x) { if (id === seq) msg(T.err, T.retry, run); return; }
    if (id !== seq) return;
    H = [];
    const z = tz(), t0 = NTTz.ms(a, z), t1 = NTTz.ms(add(b, 1), z);
    for (let t = Math.floor(t0 / HR) * HR; t < t1; t += HR) {
      const k = new Date(t).toISOString().replace(/[-T]/g, '').slice(0, 10), r = j.PRECTOTCORR[k], w = j.WS10M[k], ok = r != null && r > -900;
      const wall = NTTz.wall(t, z);
      if (wall.slice(0, 10) >= a && wall.slice(0, 10) <= b) H.push({ t, wall, ok, r: ok ? r : 0, w: w != null && w > -900 ? w * KN : null });
    }
    draw();
  }

  function findSpells(kind, test, gap) {
    const L = []; let c = null;
    H.forEach((h) => {
      if (h.ok && test(h)) { if (c && h.t - c.end <= gap * HR) { c.end = h.t + HR; } else { c = { kind, a: h.t, end: h.t + HR }; L.push(c); } }
    });
    L.forEach((s) => { const x = H.filter((h) => h.t >= s.a && h.t < s.end); s.mm = x.reduce((n, h) => n + h.r, 0); s.mr = Math.max(...x.map((h) => h.r)); s.mw = Math.max(...x.map((h) => h.w || 0)); s.h = (s.end - s.a) / HR; s.f = NTTz.wall(s.a, tz()); s.to = NTTz.wall(s.end, tz()); s.on = true; });
    return L;
  }
  const amt = (s) => (s.kind === 'rain' ? `<span class="nw">${f(s.mm, 1)} mm</span> <span class="hint mh">(${T.max} ${f(s.mr, 1)} mm/h)</span>` : `${T.max} ${f(s.mw)} kn`);

  function draw() {
    if (!H) return; save();
    const ok = H.filter((h) => h.ok); if (!ok.length) return msg(T.empty, T.last, lastTen);
    const rl = +$('rl').value, wl = +$('wl').value, gap = +$('gap').value;
    const R = findSpells('rain', (h) => h.r >= rl, gap), W = wl ? findSpells('wind', (h) => h.w != null && h.w >= wl, gap) : [];
    // a rain and a wind spell may overlap; the laytime calculator deducts any minute only once
    spells = R.concat(W).sort((x, y) => x.a - y.a);
    const hrs = (L) => L.reduce((n, s) => n + s.h, 0), windH = ok.filter((h) => wl && h.w >= wl).length;
    let h = `<p class="pr-title"><b>${esc(ko ? port.ko : port.en)}</b> <span class="hint">${ko ? '현지 시각' : 'local time'} ${tz().replace(/_/g, ' ')}</span></p><div class="grid kpis">` +
      stat(`${f(hrs(R))} ${T.h}`, `${T.rainH} · ${T.rainS(rl, R.length)}`, true) + (wl ? stat(`${f(windH)} ${T.h}`, `${T.windH} · ${T.windS(wl)}`) : '') + stat(`${f(ok.reduce((n, x) => n + x.r, 0), 1)} mm`, `${T.tot} · ${T.totS(f(ok.length / 24, ok.length % 24 ? 1 : 0))}`) + '</div>';
    if (ok.length < H.length) h += `<p class="hint pr-upto">ℹ️ ${T.upto(show(NTTz.wall(ok[ok.length - 1].t + HR, tz())))}</p>`;
    // claims first: that is the question of someone who came with a Statement of Facts
    const C = claims();
    if (C.length) h += `<h3>${T.sof}</h3><ul class="pr-cmp">` + C.map((c) => {
      const a = NTTz.ms(c.f, tz()), b = NTTz.ms(c.t, tz()), x = H.filter((q) => q.t < b && q.t + HR > a), y = x.filter((q) => q.ok), wet = y.filter((q) => q.r >= rl);
      const k = !y.length ? 'na' : !wet.length ? 'no' : wet.length / y.length >= 0.6 ? 'ok' : 'part';
      return `<li class="${k}"><span class="pr-v">${T[k]}</span><span>${show(c.f)} – ${show(c.t, c.f.slice(0, 10) === c.t.slice(0, 10))}${y.length ? `<br><small>${T.cmp(wet.length, y.length, f(y.reduce((n, q) => n + q.r, 0), 1))}</small>` : ''}</span></li>`;
    }).join('') + '</ul>';
    // day x hour grid
    const days = [...new Set(H.map((x) => x.wall.slice(0, 10)))], by = {}; H.forEach((x, i) => (by[x.wall.slice(0, 13)] = i));
    h += `<h3>${T.grid}</h3><div class="pr-grid" id="prGrid"><div class="pr-r pr-hd"><span></span>${Array.from({ length: 24 }, (_, i) => `<i>${i % 6 ? '' : String(i).padStart(2, '0')}</i>`).join('')}</div>` + days.map((d) => {
      const w = new Date(d + 'T00:00Z').getUTCDay();
      return `<div class="pr-r"><span class="${w % 6 ? '' : 'we'}">${T.wd[w]} ${+d.slice(8)}</span>` + Array.from({ length: 24 }, (_, i) => {
        const n = by[d + 'T' + String(i).padStart(2, '0')], x = H[n];
        if (!x) return '<b></b>';
        const lab = `${show(x.wall)} ${x.ok ? f(x.r, 1) + ' mm/h' : T.miss}`;
        return `<button type="button" data-n="${n}" class="${x.ok ? '' : 'na'}${wl && x.w >= wl ? ' w' : ''}" style="${x.ok ? 'background:' + COL[bin(x.r)] : ''}" aria-label="${lab}" title="${lab}"></button>`;
      }).join('') + '</div>';
    }).join('') + `</div><div class="pr-leg">${COL.map((c, i) => `<span><i style="background:${c}"></i>${T.bins[i]}</span>`).join('')}<span>${T.mmh}</span>${wl ? `<span><i class="w"></i>${T.over}</span>` : ''}${ok.length < H.length ? `<span><i class="na"></i>${T.miss}</span>` : ''}</div><p class="pr-det" id="prDet" aria-live="polite">${T.tap}</p>`;
    h += `<h3>${T.list}</h3>`;
    if (spells.length) {
      h += `<div class="tablewrap"><table class="pr-tab"><tr><th>${T.use}</th><th>${T.from}</th><th>${T.to}</th><th class="num">${T.h}</th><th>${T.amount}</th></tr>` + spells.map((s, i) => `<tr><td><input type="checkbox" data-s="${i}" checked aria-label="${T.use} ${show(s.f)}"></td><td>${keep(show(s.f))}</td><td>${keep(show(s.to, s.f.slice(0, 10) === s.to.slice(0, 10)))}</td><td class="num">${f(s.h)}</td><td><span class="pr-k ${s.kind}">${T[s.kind]}</span> ${amt(s)}</td></tr>`).join('') + '</table></div>' +
        `<div class="actions"><button type="button" id="send">${T.send(spells.length)}</button></div><p class="hint">${T.sendHint}</p>`;
    } else h += `<p class="hint">${T.noStop}</p>`;
    out.innerHTML = h;
  }
  out.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-n]');
    if (b) { const x = H[+b.dataset.n]; out.querySelectorAll('.pr-grid .sel').forEach((e) => e.classList.remove('sel')); b.classList.add('sel'); $('prDet').innerHTML = x.ok ? T.det(show(x.wall), f(x.r, 1), x.w == null ? '–' : f(x.w), x.w == null ? '–' : bft(x.w)) : T.detNo(show(x.wall)); }
    if (ev.target.id === 'send') send();
  });
  out.addEventListener('change', (ev) => { if (ev.target.dataset.s == null) return; spells[+ev.target.dataset.s].on = ev.target.checked; const n = spells.filter((s) => s.on).length; $('send').textContent = T.send(n); $('send').disabled = !n; });

  // ---------- hand-off to the laytime calculator ----------
  function send() {
    const rows = spells.filter((s) => s.on).map((s) => ({ f: s.f, t: s.to, w: T.row[s.kind], p: 0, d: false }));
    let q = null;
    try { const old = new URLSearchParams((localStorage.getItem('nt_last_laytime-calculator') || '').replace(/^#/, '')); if (old.get('nor') && old.get('done') && old.get('nor').slice(0, 10) <= $('to').value && old.get('done').slice(0, 10) >= $('from').value) q = old; } catch (e) {}
    if (q) {
      let had = []; try { had = JSON.parse(q.get('r') || '[]'); } catch (e) {}
      const mine = Object.values(T.row); // running the check twice replaces the earlier model rows
      q.set('r', JSON.stringify(had.filter((r) => !mine.includes(r.w)).concat(rows)));
    } else { q = new URLSearchParams({ nor: $('from').value + 'T08:00', done: $('to').value + 'T18:00', hc: port.cc, r: JSON.stringify(rows) }); }
    if (window.ntTrack) window.ntTrack('port_rain_send', { n: rows.length });
    location.href = P + 'laytime-calculator/#' + q.toString();
  }
  $('csv').onclick = () => {
    if (!H) return;
    const L = ['local_time,utc,rain_mm_per_h,wind_kn'].concat(H.map((h) => [h.wall.replace('T', ' '), new Date(h.t).toISOString().slice(0, 16) + 'Z', h.ok ? h.r : '', h.w == null ? '' : h.w.toFixed(1)].join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + L.join('\r\n')], { type: 'text/csv' })); a.download = `${T.csv}-${port.en.toLowerCase().replace(/[^a-z]+/g, '-')}-${$('from').value}.csv`; a.click();
  };

  // ---------- start ----------
  const hp = new URLSearchParams(location.hash.slice(1)), lt = hp.get('lt') === '1';
  st.load();
  try { JSON.parse(hp.get('c') || '[]').forEach(addClaim); } catch (e) {}
  port = pk.set($('port').value) || pk.set('SSA') || pk.set('SIN'); $('port').value = port.k;
  if (!$('from').value || !$('to').value) { $('to').value = add(today(), -2); $('from').value = add(today(), -11); }
  $('pop').innerHTML = POP.map((k) => `<button type="button" data-k="${k}">${esc(ko ? PORTS[k].ko : PORTS[k].en)}</button>`).join('');
  $('pop').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { port = pk.set(b.dataset.k); $('port').value = port.k; run(); } });
  ['from', 'to'].forEach((i) => $(i).addEventListener('change', run));
  ['rl', 'wl', 'gap'].forEach((i) => $(i).addEventListener('change', () => (H ? draw() : run())));
  cBody.addEventListener('change', draw);
  if (cBody.children.length) $('sofBox').open = true;
  NT.share($('share'));
  run();
})();
