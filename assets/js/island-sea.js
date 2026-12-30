/* Island sea info: pick a Korean island and see today's ferries, wave forecast, tides and the route's
   cancellation history in one place, with a plain-language verdict. Data: korea/data/sea/ (GitHub Actions). */
(function () {
  const { ko, $, f } = NT;
  const root = $('isApp'), BASE = root.dataset.root;
  const T = ko ? {
    find: '섬·항구 검색: 울릉도, 우도, 백령도, 포항…', none: '찾는 섬이 없어요. 다른 이름이나 항구로 찾아 보세요.', today: '오늘', tomorrow: '내일',
    run: (a, b) => `${b}편 중 ${a}편 운항`, oldFerry: (u) => `오늘 여객선 자료를 아직 받지 못했어요 (마지막 갱신 ${u}). 결항됐다는 뜻은 아니니 운항 여부는 터미널에 확인하세요.`, src: ['여객선', '파고', '물때'], noFerry: '오늘 이 섬 항로에서 출항한 배가 실시간 자료에 없어요. 통제됐거나 자료를 보내지 않는 항로일 수 있어요.', cancel: (n) => `결항·통제 ${n}편`, wave: '최대 파고 (오늘)', hist: '이 달 결항 비율 (기록)',
    st: { ok: '운항 중', cx: '결항', done: '도착', other: '신호 없음' }, time: '시각', route: '항로', ship: '배', status: '상태', port: '기항지',
    verdict: { good: '가기 좋아요', mid: '조금 흔들려요', bad: '결항 가능성 높아요', unk: '자료 확인 중' },
    why: (w, c) => `파고 최대 ${w}m${c != null ? `, 이 달 결항 비율 ${c}%` : ''}`, best: (d, w) => `앞으로 사흘 중 가장 잔잔한 날: ${d} (최대 ${w}m)`,
    wavesT: '파고 예보 (m)', tidesT: '물때 (조위 cm)', histT: '달마다 결항 비율', last30: (p) => `최근 30일 결항 ${p}%`, bestM: (m, p) => `가장 잘 다니는 달: ${m} (${p}%)`, worstM: (m, p) => `결항이 가장 많은 달: ${m} (${p}%)`,
    high: '고조', low: '저조', range: (d, r) => `이번 주 물때 차가 가장 큰 날: ${d} (${r}cm, 갯벌·바닷길 보기 좋음)`, upd: '자료 갱신', noData: '아직 이 섬의 자료가 없어요. 몇 시간 뒤 다시 확인해 주세요.',
    caution: '주의 2m', yday: (a, b, d) => `${d || '어제'} 이 섬 항로: 계획 ${b}편 중 ${a}편 운항`, left: (a, b) => `오늘 출항한 배 (운항 중 ${a}, 도착 ${b})`, feedNote: '출항한 배만 실시간으로 나와요. 결항된 배는 이 목록에 나오지 않으니 결항 여부는 터미널에 확인하세요.', danger: '결항 많음 3m', m: (i) => `${i + 1}월`, pct: '결항 %', noStats: '이 섬 항로의 통계가 아직 없어요.', more: (n) => `+ ${n}편 더 보기`,
  } : {
    find: 'Search an island or port: Ulleungdo, Udo, Jeju, Pohang…', none: 'No island found. Try another name or a port.', today: 'Today', tomorrow: 'Tomorrow',
    run: (a, b) => `${a} of ${b} sailings running`, oldFerry: (u) => `Today's sailings have not come in yet (last update ${u}). This does not mean they are cancelled: please check with the terminal.`, src: ['ferries', 'waves', 'tides'], noFerry: 'No departed sailings on these routes in the live feed today. They may be cancelled or the route may not report.', cancel: (n) => `${n} cancelled`, wave: 'Highest waves today', hist: 'Cancelled in this month (records)',
    st: { ok: 'Under way', cx: 'Cancelled', done: 'Arrived', other: 'No signal' }, time: 'Time', route: 'Route', ship: 'Ship', status: 'Status', port: 'Port',
    verdict: { good: 'Good day to go', mid: 'A bit rough', bad: 'Ferries likely cancelled', unk: 'Checking data' },
    why: (w, c) => `waves up to ${w} m${c != null ? `, ${c}% of sailings cancelled in this month in the records` : ''}`, best: (d, w) => `Calmest of the next 3 days: ${d} (up to ${w} m)`,
    wavesT: 'Wave forecast (m)', tidesT: 'Tides (height, cm)', histT: 'Sailings cancelled by month', last30: (p) => `Last 30 days: ${p}% cancelled`, bestM: (m, p) => `Most reliable month: ${m} (${p}%)`, worstM: (m, p) => `Most cancellations: ${m} (${p}%)`,
    high: 'High', low: 'Low', range: (d, r) => `Biggest tide range this week: ${d} (${r} cm, best for tidal flats and sea-parting walks)`, upd: 'Data updated', noData: 'No data for this island yet. Please check again in a few hours.',
    caution: 'Caution 2 m', yday: (a, b, d) => `${d || 'Yesterday'} on these routes: ${a} of ${b} planned sailings ran`, left: (a, b) => `Sailings departed today (${a} under way, ${b} arrived)`, feedNote: 'Only departed sailings appear in this live feed. Cancelled sailings do not show here, so confirm with the terminal.', danger: 'Often cancelled 3 m', m: (i) => new Date(2026, i, 1).toLocaleDateString('en-US', { month: 'short' }), pct: '% cancelled', noStats: 'No statistics for these routes yet.', more: (n) => `Show ${n} more`,
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (n) => fetch(BASE + n + '.json').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  // Korean time, wherever the visitor is: sailing days, tide times and forecasts are all in it
  const now = new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 6e4), ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const dLab = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)).toLocaleDateString(NT.loc, { weekday: 'short', month: 'short', day: 'numeric' });
  const stCls = (s) => { s = String(s || ''); return /결항|통제|취소|중지/.test(s) ? 'cx' : /완료|도착/.test(s) ? 'done' : /운항|출항|입항/.test(s) ? 'ok' : 'other'; };

  // Revised Romanization for Korean names on the English page (main sound-change rules; place-name spellings fixed below)
  const RI = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  const RV = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const RF = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
  const LINK = { 1: 'g', 2: 'kk', 4: 'n', 7: 'd', 8: 'r', 16: 'm', 17: 'b', 19: 's', 20: 'ss', 22: 'j', 23: 'ch', 24: 'k', 25: 't', 26: 'p' };
  const FIX = { '울릉': 'Ulleung', '신라': 'Silla', '한림': 'Hallim', '독도': 'Dokdo', '백령': 'Baengnyeong', '대청': 'Daecheong', '흑산': 'Heuksan', '덕적': 'Deokjeok', '녹동': 'Nokdong', '격포': 'Gyeokpo', '묵호': 'Mukho', '팽목': 'Paengmok', '삼목': 'Sammok' };
  function rr(t) {
    if (ko || !t || !/[가-힣]/.test(t)) return t || '';
    Object.keys(FIX).forEach((k) => { t = t.split(k).join('|' + FIX[k].toLowerCase() + '|'); });
    t = t.replace(/직항/g, 'direct').replace(/순환/g, 'loop').replace(/편도/g, 'one-way').replace(/정기/g, 'regular').replace(/홀수일/g, 'odd days').replace(/짝수일/g, 'even days');
    const sy = [...t].map((x) => { const c = x.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? { i: Math.floor(c / 588), m: Math.floor((c % 588) / 28), f: c % 28 } : x; });
    sy.forEach((x, k) => { if (typeof x === 'object') x.lead = RI[x.i]; });
    sy.forEach((x, k) => {
      const n = sy[k + 1]; if (typeof x !== 'object' || typeof n !== 'object') return;
      if (x.f && n.i === 11 && LINK[x.f]) { n.lead = LINK[x.f]; x.f = 0; }
      else if ((x.f === 8 || x.f === 4) && n.i === 5) { x.tail = 'l'; n.lead = 'l'; }
    });
    return sy.map((x) => (typeof x === 'object' ? x.lead + RV[x.m] + (x.tail ?? RF[x.f]) : x)).join('').replace(/\|/g, '')
      .replace(/(^|[\s\-(\/,·])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  }
  const dual = (k) => (ko || !/[가-힣]/.test(k || '') ? esc(k) : `${esc(rr(k))}<small class="is-ko">${esc(k)}</small>`);
  let ISL = [], DATA = {}, cur = null, showAll = false;

  Promise.all(['islands', 'ferry', 'waves', 'tides', 'stats'].map(get)).then(([isl, fe, wv, td, stt]) => {
    ISL = (isl && isl.islands) || []; DATA = { fe, wv, td, stt };
    $('isUpd').textContent = [fe, wv, td].map((x, k) => x && x.updated && `${T.src[k]} ${x.updated}`).filter(Boolean).join(' · ') || '–';
    const p = new URLSearchParams(location.hash.slice(1));
    pick(p.get('i') || 'jeju');
    $('isChips').innerHTML = ISL.slice(0, 10).map((i) => `<button type="button" data-i="${i.id}">${esc(ko ? i.ko : i.en)}</button>`).join('');
  });
  $('isChips').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) pick(b.dataset.i); });

  // smart search over islands, their ports and English names (Korean initial consonants too)
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ]+/g, '');
  const cho = (s) => [...s].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  const PORTS = { ulleung: '포항 묵호 강릉 후포 pohang mukho gangneung hupo', jeju: '목포 완도 여수 부산 인천 고흥 녹동 mokpo wando yeosu busan', udo: '성산 seongsan', marado: '모슬포 송악산 mosulpo', chuja: '제주 완도 jeju', baengnyeong: '인천 incheon', yeonpyeong: '인천 incheon', deokjeok: '인천 대부도 방아머리 incheon', jawol: '인천 대부도 incheon', heuksan: '목포 mokpo', hongdo: '목포 mokpo', gageo: '목포 mokpo', geomun: '여수 고흥 녹동 yeosu', cheongsan: '완도 wando', bogil: '완도 해남 땅끝 wando haenam', oeyeon: '대천 보령 daecheon boryeong', eocheong: '군산 gunsan', wido: '격포 부안 gyeokpo', yokji: '통영 삼덕 tongyeong', maemul: '통영 거제 저구 tongyeong', bijin: '통영 tongyeong', oedo: '거제 geoje', gwanmae: '진도 팽목 jindo', geumo: '여수 돌산 yeosu', imja: '신안 점암 sinan', dokdo: '울릉 ulleung' };
  function search(q) {
    q = norm(q); if (!q) return [];
    const jamo = /^[ㄱ-ㅎ]+$/.test(q);
    return ISL.map((i) => {
      const names = [i.ko, i.en, ...i.kw].map(norm), ports = norm(PORTS[i.id] || '');
      let s = 0;
      names.forEach((n) => { if (n === q) s = Math.max(s, 100); else if (n.startsWith(q)) s = Math.max(s, 80); else if (n.includes(q)) s = Math.max(s, 60); if (jamo && cho(n).startsWith(q)) s = Math.max(s, 65); });
      if (!s && ports.includes(q)) s = 40;
      return { i, s, port: !names.some((n) => n.includes(q)) && s === 40 };
    }).filter((x) => x.s).sort((a, b) => b.s - a.s).slice(0, 8);
  }
  const inp = $('isFind'), box = document.createElement('div'); box.className = 'ph-sugg'; box.hidden = true; inp.parentNode.appendChild(box);
  let res = [], hi = 0;
  const draw = () => {
    res = search(inp.value); hi = 0;
    if (!inp.value.trim()) { box.hidden = true; return; }
    box.innerHTML = res.length ? res.map((r, k) => `<button type="button" data-k="${k}"${k === 0 ? ' class="on"' : ''}><span class="fl">🏝️</span><b>${esc(ko ? r.i.ko : r.i.en)}</b><small>${esc(r.port ? (ko ? '출발 항구에서 찾음' : 'via departure port') : (ko ? r.i.en : r.i.ko))}</small></button>`).join('') : `<div class="ph-nores">${T.none}</div>`;
    box.hidden = false;
  };
  inp.addEventListener('input', draw); inp.addEventListener('focus', draw);
  inp.addEventListener('keydown', (e) => {
    if (box.hidden || !res.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + res.length) % res.length; box.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === hi)); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(hi); } else if (e.key === 'Escape') box.hidden = true;
  });
  const choose = (k) => { if (!res[k]) return; box.hidden = true; inp.value = ''; inp.blur(); pick(res[k].i.id); };
  box.addEventListener('mousedown', (e) => e.preventDefault());
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) choose(+b.dataset.k); });
  inp.addEventListener('blur', () => setTimeout(() => { box.hidden = true; }, 150));
  $('isFerry').addEventListener('click', (e) => { if (e.target.closest('.is-more')) { showAll = true; render(); } });

  function pick(id) { cur = ISL.find((i) => i.id === id) || ISL[0]; showAll = false; if (!cur) return; history.replaceState(null, '', '#i=' + cur.id); render(); }
  const match = (txt) => cur.kw.some((k) => String(txt || '').includes(k));

  function render() {
    const i = cur, { fe, wv, td, stt } = DATA;
    document.querySelectorAll('#isChips button').forEach((b) => b.classList.toggle('on', b.dataset.i === i.id));
    $('isName').textContent = ko ? i.ko : `${i.en} (${i.ko})`;
    // ferries today/tomorrow for routes touching this island
    const day0 = ymd(now), day9 = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)), hasDay = !!(fe && fe.days && fe.days[day0]);
    const r0 = ((fe && fe.days && fe.days[day0]) || []).filter((r) => match(r[2]) || match(r[3]) || match(r[4]));
    const sail0 = r0.filter((r) => stCls(r[5]) === 'ok').length, done0 = r0.filter((r) => stCls(r[5]) === 'done').length;
    // waves: today's max and the calmest of the next 3 days
    const W = (wv && wv.islands && wv.islands[i.id] && wv.islands[i.id].f) || [];
    const byDay = {}; W.forEach(([k, w]) => { if (w >= 0 && k.slice(0, 8) >= day0) { const d = k.slice(0, 8); byDay[d] = Math.max(byDay[d] ?? 0, w); } });
    const wToday = byDay[day0] ?? byDay[Object.keys(byDay)[0]];
    const days3 = Object.keys(byDay).sort().slice(0, 3), calm = days3.reduce((a, d) => (a == null || byDay[d] < byDay[a] ? d : a), null);
    // history: routes whose name matches the island
    const SR = Object.values((stt && stt.routes) || {}).filter((r) => match(r.name));
    const M = [...Array(12)].map((_, k) => SR.reduce((a, r) => [a[0] + r.months[k][0], a[1] + r.months[k][1], a[2] + (r.months[k][2] || 0)], [0, 0, 0]));
    const pctOf = (x) => (x[0] ? Math.max(0, Math.round(((x[0] - x[1]) / x[0]) * 100)) : null);
    const mPct = M.map(pctOf), cm = mPct[now.getMonth()];
    const l30 = SR.reduce((a, r) => [a[0] + r.last30[0], a[1] + r.last30[1]], [0, 0]);
    // yesterday from the daily statistics (planned vs sailed)
    const yd = SR.reduce((a, r) => (r.yday && (!a.d || r.yday[0] >= a.d) ? { d: r.yday[0], p: (a.d === r.yday[0] ? a.p : 0) + r.yday[1], r: (a.d === r.yday[0] ? a.r : 0) + r.yday[2] } : a), {});
    // verdict: waves today, then this month's cancellation history
    let v = 'unk';
    if (wToday != null) v = wToday >= 3 ? 'bad' : wToday >= 2 || (cm != null && cm >= 25) ? 'mid' : 'good';
    $('isVerdict').className = 'is-verdict ' + v;
    $('isVerdict').innerHTML = `<b>${T.verdict[v]}</b><span>${wToday != null ? T.why(f(wToday, 1), cm) : T.noData}</span>` +
      (yd.p ? `<small>${T.yday(yd.r, yd.p, yd.d === day9 ? '' : dLab(yd.d))}</small>` : '') +
      (calm && days3.length > 1 ? `<small>${T.best(dLab(calm), f(byDay[calm], 1))}</small>` : '');
    $('isSum').innerHTML = NT.stat(hasDay ? String(r0.length) : '–', T.left(...(hasDay ? [sail0, done0] : ['–', '–'])), false) +
      NT.stat(wToday != null ? f(wToday, 1) + ' m' : '–', T.wave) + NT.stat(cm != null ? cm + '%' : '–', T.hist);
    // ferry table
    const tbl = (rs, lab) => {
      if (!rs.length) return '';
      const lim = showAll ? rs.length : 8;
      return `<h3>${lab}</h3><div class="tablewrap"><table><tr><th>${T.time}</th><th>${T.route}</th><th>${T.ship}</th><th>${T.status}</th></tr>` +
        rs.slice(0, lim).map((r) => { const c = stCls(r[5]); return `<tr class="is-${c}"><td><b>${esc(String(r[0] || '').replace(/^(\d\d)(\d\d)$/, '$1:$2'))}</b></td><td>${dual(r[2])}${r[4] ? ` <span class="hint">${esc(rr(r[4]))}</span>` : ''}</td><td>${dual(r[1])}</td><td><span class="ph-tag ${c === 'cx' ? 'ho' : c === 'ok' ? 'ok' : 'we'}">${esc(ko ? r[5] : T.st[c] || r[5])}</span></td></tr>`; }).join('') +
        '</table></div>' + (rs.length > lim ? `<button type="button" class="ghost is-more">${T.more(rs.length - lim)}</button>` : '');
    };
    $('isFerry').innerHTML = (tbl(r0, T.today) || `<div class="msg">${hasDay || !fe ? T.noFerry : T.oldFerry(esc(fe.updated))}</div>`) + `<p class="small">${T.feedNote}</p>`;
    // wave chart
    if (W.length) {
      const pts = W.filter((x) => x[1] >= 0).map(([k, w]) => [(new Date(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6, 8), +k.slice(8, 10)) - now) / 36e5, w]);
      NTChart.line($('isWave'), { xLabel: ko ? '지금부터 시간' : 'hours from now', yLabel: 'm', height: 220, yMin: 0,
        series: [{ name: T.wavesT, points: pts, color: '#257de0' }],
        bands: [{ y0: 2, y1: 3, color: '#f2a600', label: T.caution }, { y0: 3, y1: 20, color: '#ec4647', label: T.danger }] });
    } else $('isWave').innerHTML = `<div class="msg">${T.noData}</div>`;
    // tides
    const S = td && td.stations && td.stations[i.tide];
    if (S && Object.keys(S.days).some((d) => d >= day0 && S.days[d].length)) {
      let best = null; const pts = [];
      const ds = Object.keys(S.days).filter((d) => d >= day0).sort();
      const list = ds.map((d) => {
        const ex = S.days[d]; if (!ex.length) return '';
        const hs = ex.map((x) => x[1]), rg = Math.max(...hs) - Math.min(...hs);
        if (!best || rg > best[1]) best = [d, rg];
        ex.forEach(([t, cm2]) => { const [hh, mm] = t.split(':').map(Number); if (d <= ds[2]) pts.push([(new Date(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8), hh, mm) - now) / 36e5, cm2]); });
        return `<tr><td><b>${dLab(d)}</b></td><td>${ex.map(([t, cm2, k]) => `<span class="is-tide ${k % 2 ? 'h' : 'l'}">${k % 2 ? '▲' : '▼'} ${t} ${f(cm2, 0)}</span>`).join(' ')}</td></tr>`;
      }).join('');
      // smooth the curve between highs and lows (cosine), so it reads like a tide curve
      const sm = []; pts.sort((a, b) => a[0] - b[0]);
      for (let k = 0; k < pts.length - 1; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; for (let s = 0; s < 6; s++) { const u = s / 6; sm.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * (1 - Math.cos(Math.PI * u)) / 2]); } }
      if (pts.length) sm.push(pts[pts.length - 1]);
      NTChart.line($('isTide'), { xLabel: ko ? '지금부터 시간' : 'hours from now', yLabel: 'cm', height: 200, series: [{ name: rr(S.name || i.tideName), points: sm, color: '#0e9aa7' }] });
      $('isTideList').innerHTML = `<p class="is-ins">${T.range(dLab(best[0]), f(best[1], 0))}</p><div class="tablewrap"><table>${list}</table></div><p class="small">${ko ? '관측 지점' : 'Tide station'}: ${dual(S.name || i.tideName)}</p>`;
    } else { $('isTide').innerHTML = `<div class="msg">${T.noData}</div>`; $('isTideList').innerHTML = ''; }
    // cancellation history
    if (SR.length && M.some((x) => x[0])) {
      const valid = mPct.map((p, k) => [p, k]).filter((x) => x[0] != null);
      const bestM = valid.reduce((a, x) => (x[0] < a[0] ? x : a)), worstM = valid.reduce((a, x) => (x[0] > a[0] ? x : a));
      NTChart.cols($('isHist'), { cats: [...Array(12)].map((_, k) => T.m(k)), yLabel: T.pct, height: 210, fmt: (x) => f(x, 0),
        series: [{ name: T.pct, color: '#f47230', colors: mPct.map((_, k) => (k === now.getMonth() ? '#c2410c' : '#f4a06f')), values: mPct.map((x) => x || 0) }] });
      $('isHistIns').innerHTML = `<p class="is-ins">${T.bestM(T.m(bestM[1]), bestM[0])} · ${T.worstM(T.m(worstM[1]), worstM[0])}${l30[0] ? ' · ' + T.last30(pctOf(l30)) : ''}</p>` +
        `<p class="small">${SR.map((r) => esc(rr(r.name))).join(', ')} · ${SR[0].from.slice(0, 4)}.${SR[0].from.slice(4, 6)}–${SR[0].to.slice(0, 4)}.${SR[0].to.slice(4, 6)}</p>`;
    } else { $('isHist').innerHTML = `<div class="msg">${T.noStats}</div>`; $('isHistIns').innerHTML = ''; }
  }
})();
