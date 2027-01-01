/* NavalTool Sea Distance Calculator. Requires eca-route-data.js (ports, waypoint network, map helpers). */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  const T = {
    en: {
      dist: 'Distance', time: 'Time at sea', eta: 'Estimated arrival', avg: 'at', kn: 'kn', days: 'days', h: 'h', d: 'd',
      via: 'Route via', table: 'Sailing time by speed', speed: 'Speed', perDay: 'nm per day', compare: 'Passage options',
      shortest: 'shortest', fastest: 'fastest', extra: 'extra', bad: 'Port not recognised. Pick one from the list, or type coordinates like "35.1, 129.0".',
      same: 'Choose two different ports.', noRoute: 'No sea route found with this passage. Try "Auto".', copied: 'Link copied',
      custom: 'Position', stop: 'Stop', remove: 'Remove', portStay: 'incl. stops', voyTime: 'Voyage time', etaX: 'ETA, excl. port time at both ends', seaT: 'sea', stopsT: 'stops', canalT: { suez: 'Suez transit', panama: 'Panama transit' }, canalNote: 'Voyage time includes canal transit and waiting time (set in More options).', mapNote: 'Map: Natural Earth.', legs: 'Legs', from: 'From', to: 'To',
      cmpChart: 'Voyage time by route', curve: 'Voyage time vs speed', curveHint: 'Hover to read any speed, click to set it.', legChart: 'Days per leg', dayU: 'days', yourSpeed: 'now',
      pass: { auto: 'Auto (shortest)', suez: 'Via Suez', panama: 'Via Panama', cape: 'Via Cape of Good Hope' },
      note: 'Distances follow a simplified network of about 150 ports and 60 ocean waypoints with great-circle legs. Expect a few percent difference from commercial distance tables; do not use for navigation.',
    },
    ko: {
      dist: '거리', time: '항해 시간', eta: '예상 도착', avg: '속력', kn: '노트', days: '일', h: '시간', d: '일',
      via: '경유', table: '속력별 항해 시간', speed: '속력', perDay: '하루 항해 거리(해리)', compare: '통항로별 비교',
      shortest: '최단', fastest: '최단 시간', extra: '추가', bad: '항구를 찾지 못했습니다. 목록에서 고르거나 "35.1, 129.0"처럼 위도, 경도를 입력하세요.',
      same: '서로 다른 항구를 고르세요.', noRoute: '이 통항로로는 항로를 찾지 못했습니다. "자동"을 선택해 보세요.', copied: '링크를 복사했습니다',
      custom: '위치', stop: '경유지', remove: '삭제', portStay: '경유지 포함', voyTime: '항해 소요 시간', etaX: '예상 도착 (출발·도착항 정박 제외)', seaT: '항해', stopsT: '경유지', canalT: { suez: '수에즈 통과', panama: '파나마 통과' }, canalNote: '소요 시간에는 운하 통과·대기 시간이 들어가요 (더 보기 옵션에서 바꿀 수 있어요).', mapNote: '지도: Natural Earth.', legs: '구간', from: '출발', to: '도착',
      cmpChart: '항로별 소요 시간', curve: '속력별 소요 시간', curveHint: '마우스를 올리면 값이 보이고, 클릭하면 그 속력으로 바뀌어요.', legChart: '구간별 항해 일수', dayU: '일', yourSpeed: '현재',
      pass: { auto: '자동 (최단)', suez: '수에즈 경유', panama: '파나마 경유', cape: '희망봉 경유' },
      note: '약 150개 항구와 60개 해상 경유점으로 이루어진 단순화한 항로망을 대권 항로로 연결해 계산합니다. 상용 거리표와 몇 % 차이가 날 수 있으며 항해용으로 쓰지 마세요.',
    },
  }[LANG];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f0 = (x) => Math.round(x).toLocaleString('en-US');
  const f1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const pname = (k) => (PORTS[k] ? (LANG === 'ko' ? PORTS[k].ko : PORTS[k].en) : k);
  const gname = (k) => (PORTS[k] ? pname(k) : (LANG === 'ko' ? GATE_LABEL[k] : GATE_LABEL_EN[k]));

  // ports search
  const keys = Object.keys(PORTS).sort((a, b) => pname(a).localeCompare(pname(b), LANG));
  const label = (k) => `${pname(k)} (${k})`;
  $('portlist').innerHTML = keys.map((k) => `<option value="${esc(label(k))}">`).join('');
  const idx = {};
  keys.forEach((k) => { idx[label(k).toLowerCase()] = k; idx[k.toLowerCase()] = k; idx[PORTS[k].en.toLowerCase()] = k; idx[PORTS[k].ko] = k; });
  function custom(lat, lon) {
    const key = `C${lat.toFixed(2)}_${lon.toFixed(2)}`.replace(/-/g, 'm').replace(/\./g, 'd');
    if (!PORTS[key]) {
      PORTS[key] = { en: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, ko: `${T.custom} ${lat.toFixed(2)}, ${lon.toFixed(2)}`, c: [lon, lat] };
      NODES[key] = [lon, lat];
      const near = Object.entries(BACKBONE).map(([bk, bc]) => ({ bk, d: dist([lon, lat], bc) })).sort((a, b) => a.d - b.d);
      const ok = near.filter((c) => !crossesLandLong([lon, lat], BACKBONE[c.bk]));
      (ok.length ? ok : near).slice(0, 2).forEach((c) => ALL_EDGES.push([key, c.bk]));
    }
    return key;
  }
  function resolve(text) {
    const t = (text || '').trim(); if (!t) return '';
    const hit = idx[t.toLowerCase()] || idx[t]; if (hit) return hit;
    const m = t.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (m && Math.abs(+m[1]) <= 85 && Math.abs(+m[2]) <= 180) return custom(+m[1], +m[2]);
    return keys.find((k) => pname(k).toLowerCase().startsWith(t.toLowerCase()) || PORTS[k].en.toLowerCase().startsWith(t.toLowerCase())) || null;
  }

  // via stops (dynamic list)
  function addVia(val) {
    if ($('vias').children.length >= 5) return;
    const d = document.createElement('div'); d.className = 'via-row';
    d.innerHTML = `<input list="portlist" autocomplete="off" placeholder="${T.stop}" value="${esc(val || '')}"><input type="number" min="0" step="1" value="24" title="h" aria-label="hours in port"><span class="hint">${T.h}</span><button type="button" class="ghost x" aria-label="${T.remove}">×</button>`;
    d.querySelector('.x').onclick = () => { d.remove(); calc(); };
    d.querySelectorAll('input').forEach((i) => i.addEventListener('change', calc));
    $('vias').appendChild(d);
  }
  $('addvia').onclick = () => addVia('');
  $('swap').onclick = () => { const a = $('from').value; $('from').value = $('to').value; $('to').value = a; calc(); };
  document.querySelectorAll('[data-route]').forEach((b) => b.addEventListener('click', () => {
    const [a, z] = b.dataset.route.split('-'); $('from').value = label(a); $('to').value = label(z); $('vias').innerHTML = ''; calc();
  }));
  document.querySelectorAll('[data-kn]').forEach((b) => b.addEventListener('click', () => { $('speed').value = b.dataset.kn; calc(); }));

  // state in URL
  const now = new Date(); now.setMinutes(0, 0, 0);
  const pad = (n) => String(n).padStart(2, '0');
  const localISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  $('dep').value = localISO(now);
  const NR = window.NT_ROUTE || {}; $('from').value = label(PORTS[NR.from] ? NR.from : 'SHA'); $('to').value = label(PORTS[NR.to] ? NR.to : 'RTM');
  (function read() {
    const q = new URLSearchParams(location.hash.slice(1));
    ['from', 'to'].forEach((k) => { if (q.get(k)) $(k).value = PORTS[q.get(k)] ? label(q.get(k)) : q.get(k); });
    ['speed', 'pass', 'margin', 'dep', 'unit', 'csuez', 'cpan'].forEach((k) => { if (q.get(k)) $(k).value = q.get(k); });
    (q.get('via') || '').split('~').filter(Boolean).forEach((v) => addVia(PORTS[v] ? label(v) : v));
  })();
  function write(stops) {
    const q = new URLSearchParams();
    q.set('from', stops[0]); q.set('to', stops[stops.length - 1]);
    if (stops.length > 2) q.set('via', stops.slice(1, -1).join('~'));
    ['speed', 'pass', 'margin', 'unit', 'csuez', 'cpan'].forEach((k) => q.set(k, $(k).value));
    history.replaceState(null, '', '#' + q.toString());
    if (!window.NT_ROUTE) try { localStorage.setItem('nt_last_route', pname(stops[0]) + ' → ' + pname(stops[stops.length - 1])); } catch (e) {}
  }

  function route(stops, pass) {
    const out = { path: [], legs: [], total: 0, samples: [] };
    for (let i = 0; i < stops.length - 1; i++) {
      const r = findRoute(stops[i], stops[i + 1], pass); if (!r) return null;
      let legNm = 0;
      for (let j = 0; j < r.path.length - 1; j++) {
        const ep = edgePts(r.path[j], r.path[j + 1]);
        for (let q = 0; q < ep.length - 1; q++) {
          const a = ep[q], b = ep[q + 1], d = dist(a, b), n = Math.max(1, Math.round(d / 25));
          for (let s = 0; s <= n; s++) out.samples.push({ p: gcPoint(a, b, s / n) });
          legNm += d;
        }
      }
      if (i > 0) out.path.pop();
      out.path.push(...r.path); out.legs.push({ from: stops[i], to: stops[i + 1], nm: legNm }); out.total += legNm;
    }
    out.suez = out.path.includes('SUEZ'); out.panama = out.path.includes('PAN_A') && out.path.includes('PAN_P'); out.cape = out.path.includes('CAPE');
    return out;
  }
  function mapSVG(res, stops) {
    const v = computeView(res), sc = v.sc, px = (v.sc * 100) / Math.max(280, ($('out') && $('out').clientWidth) || 600); let g = '';
    const fs = Math.max(sc * 2.6, 12.5 * px), rr = Math.max(sc * 0.9, 5 * px);
    for (let lo = -180; lo < 180; lo += 30) g += `<path d="${polyPath([[lo, -80], [lo, 0], [lo, 80]], v.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`;
    [-60, -30, 0, 30, 60].forEach((la) => { g += `<path d="${polyPath([[-180, la], [-90, la], [0, la], [90, la], [180, la]], v.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`; });
    if (window.WORLD_LAND) g += WORLD_LAND.svg(v.lon0, v.vb.split(' ').map(Number), '#e6e1d3', '#c9c1ad');
    else LAND.forEach((poly) => { g += `<path d="${polyPath(poly, v.lon0, true)}" fill="#e6e1d3"/>`; });
    g += `<path d="${polyPath(res.samples.map((s) => s.p), v.lon0)}" fill="none" stroke="#0e9aa7" stroke-width="${sc * 0.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
    stops.forEach((k, i) => {
      const [x, y] = project(PORTS[k].c, v.lon0), end = i === 0 || i === stops.length - 1;
      const vb = v.vb.split(' ').map(Number), right = x > vb[0] + vb[2] * 0.7;
      g += `<circle cx="${x}" cy="${y}" r="${end ? rr : rr * 0.7}" fill="${end ? '#0b2545' : '#fff'}" stroke="#0b2545" stroke-width="${sc * 0.25}"/><text x="${right ? x - rr * 1.3 : x + rr * 1.3}" y="${y - rr}" text-anchor="${right ? 'end' : 'start'}" font-size="${fs}" font-weight="700" fill="#0b2545" style="paint-order:stroke;stroke:#f3f7fb;stroke-width:${fs * 0.25}px">${esc(pname(k))}</text>`;
    });
    return `<svg viewBox="${v.vb}" style="width:100%;display:block;background:#f3f7fb;border-radius:12px" role="img" aria-label="Route map">${g}</svg>`;
  }
  const UNITS = { nm: [1, 'nm'], km: [1.852, 'km'], mi: [1.150779, 'mi'] };
  const dfmt = (nm) => { const u = UNITS[$('unit').value] || UNITS.nm; return f0(nm * u[0]) + ' ' + u[1]; };
  const dur = (days) => { let d = Math.floor(days), h = Math.round((days - d) * 24); if (h === 24) { d++; h = 0; } return !d ? `${h}${T.h}` : !h ? `${d}${T.d}` : `${d}${T.d} ${h}${T.h}`; };
  const stat = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;

  // canal transit + waiting days for a route
  const canalDays = (r) => (r.suez ? Math.max(0, parseFloat($('csuez').value) || 0) : 0) + (r.panama ? Math.max(0, parseFloat($('cpan').value) || 0) : 0);
  const canalBits = (r) => [r.suez ? ['suez', Math.max(0, parseFloat($('csuez').value) || 0)] : null, r.panama ? ['panama', Math.max(0, parseFloat($('cpan').value) || 0)] : null].filter((x) => x && x[1] > 0);

  function calc() {
    const out = $('out');
    const raw = [$('from').value, ...[...$('vias').children].map((d) => d.querySelector('input').value), $('to').value].filter((x) => x.trim());
    const stay = [...$('vias').children].filter((d) => d.querySelector('input').value.trim()).reduce((a, d) => a + (parseFloat(d.querySelectorAll('input')[1].value) || 0), 0);
    const stops = [];
    for (const r of raw) { const k = resolve(r); if (!k) { out.innerHTML = `<p class="msg">${T.bad} (“${esc(r)}”)</p>`; return; } if (stops[stops.length - 1] !== k) stops.push(k); }
    if (stops.length < 2) { out.innerHTML = `<p class="msg">${T.same}</p>`; return; }
    const res = route(stops, $('pass').value);
    if (!res) { out.innerHTML = `<p class="msg">${T.noRoute}</p>`; return; }
    write(stops);
    const V = parseFloat($('speed').value) || 14, m = 1 + (parseFloat($('margin').value) || 0) / 100;
    const seaD = (nm, s) => nm / s / 24 * m;            // days at sea incl. weather margin
    const tripD = (r, s) => seaD(r.total, s) + canalDays(r); // + canal transit/waiting
    const sea = seaD(res.total, V), cd = canalDays(res), total = sea + cd + stay / 24;
    const dep = new Date($('dep').value || Date.now()), eta = new Date(dep.getTime() + total * 864e5);
    const etaS = eta.toLocaleString(LANG === 'ko' ? 'ko-KR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    let h = `<div class="grid kpis">${stat(dfmt(res.total), T.dist, true)}${stat(dur(total), `${T.voyTime} · ${V} ${T.kn}`)}${stat(etaS, T.etaX)}</div>`;
    const parts = [`${T.seaT} ${dur(sea)}`].concat(canalBits(res).map(([k, d]) => `${T.canalT[k]} ${dur(d)}`)).concat(stay ? [`${T.stopsT} ${dur(stay / 24)}`] : []);
    if (parts.length > 1) h += `<p class="hint sd-parts">${T.voyTime} = ${parts.map(esc).join(' + ')}</p>`;
    h += `<div style="margin-top:14px">${mapSVG(res, stops)}</div>`;
    const via = res.path.filter((k) => GATE_LABEL_EN[k] || stops.includes(k)).map(gname);
    h += `<p class="hint">${T.via}: ${via.map(esc).join(' → ')}</p>`;
    // hand-off to the TCE calculator: 2 stops = load/discharge; 3+ = open position, load port, discharge port
    const ref = (k) => (/^C[m\d]/.test(k) ? `${PORTS[k].c[1].toFixed(2)}, ${PORTS[k].c[0].toFixed(2)}` : k), tq = new URLSearchParams({ open: stops.length > 2 ? ref(stops[0]) : '', lp: ref(stops[stops.length > 2 ? 1 : 0]), dp: ref(stops[stops.length - 1]), pass: $('pass').value, vL: V, src: 'sea' });
    h += `<p class="sd-tce"><a href="../tce-calculator/#${tq}">${LANG === 'ko' ? '이 항로로 항차 수익(TCE) 계산하기 →' : 'Work out voyage earnings (TCE) on this route →'}</a></p>`;
    if (res.legs.length > 1) h += `<h3>${T.legs}</h3><p class="hint sd-sub">${T.legChart}</p><div id="sdLegChart"></div><div class="tablewrap"><table><tr><th>${T.from}</th><th>${T.to}</th><th class="num">${T.dist}</th><th class="num">${T.time}</th></tr>` +
      res.legs.map((l) => `<tr><td>${esc(pname(l.from))}</td><td>${esc(pname(l.to))}</td><td class="num">${dfmt(l.nm)}</td><td class="num">${dur(seaD(l.nm, V))}</td></tr>`).join('') + '</table></div>';
    // passage comparison
    const opts = ['suez', 'panama', 'cape'].map((p) => ({ p, r: route(stops, p) })).filter((o) => o.r);
    const uniq = []; opts.forEach((o) => { if (!uniq.some((u) => Math.abs(u.r.total - o.r.total) < 5)) uniq.push(o); });
    if (uniq.length > 1) {
      const best = Math.min(...uniq.map((o) => tripD(o.r, V)));
      h += `<h3>${T.compare}</h3><p class="hint sd-sub">${T.cmpChart} (${V} ${T.kn})</p><div id="sdCmpChart"></div><div class="tablewrap"><table><tr><th></th><th class="num">${T.dist}</th><th class="num">${T.voyTime}</th><th class="num">${T.extra}</th></tr>` +
        uniq.sort((a, b) => tripD(a.r, V) - tripD(b.r, V)).map((o) => { const t = tripD(o.r, V), isB = t === best;
          return `<tr${isB ? ' class="best"' : ''}><td>${T.pass[o.p]}${isB ? ' · ' + T.fastest : ''}</td><td class="num">${dfmt(o.r.total)}</td><td class="num">${dur(t)}</td><td class="num">${isB ? '-' : '+' + dur(t - best)}</td></tr>`; }).join('') + '</table></div>';
      if (uniq.some((o) => canalDays(o.r) > 0)) h += `<p class="hint">${T.canalNote}</p>`;
    }
    h += riskHTML(res, dep, V, m);
    // days vs speed curve
    h += `<h3>${T.curve}</h3><div id="sdCurve"></div><p class="hint">${T.curveHint}</p>`;
    // speed table
    const sp = [8, 10, 12, 14, 16, 18, 20, 22, 24];
    h += `<h3>${T.table}</h3><div class="tablewrap"><table><tr><th>${T.speed}</th><th class="num">${T.perDay}</th><th class="num">${T.voyTime}</th><th class="num">${T.eta}</th></tr>` +
      sp.map((s) => { const t = tripD(res, s) + stay / 24, e = new Date(dep.getTime() + t * 864e5);
        return `<tr${Math.abs(s - V) < 0.01 ? ' class="best"' : ''}><td>${s} ${T.kn}</td><td class="num">${f0(s * 24)}</td><td class="num">${dur(t)}</td><td class="num">${e.toLocaleDateString(LANG === 'ko' ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short' })}</td></tr>`; }).join('') + '</table></div>';
    h += `<p class="hint">${T.note} ${T.mapNote}</p>`;
    out.innerHTML = h;
    drawCharts(res, uniq, V, seaD, tripD, stay);
  }
  /* Seasonal hazards and security areas on the route, dated for this departure (port-meta.js routeRisks). */
  function riskHTML(res, dep, V, m) {
    if (!window.routeRisks) return '';
    const ko = LANG === 'ko', pts = res.samples.map((x) => x.p), run = [0];
    for (let i = 1; i < pts.length; i++) run.push(run[i - 1] + dist(pts[i - 1], pts[i]));
    const hits = routeRisks(pts).filter((x) => x.i1 > x.i0 || x.i0 === 0 || x.i1 === pts.length - 1 || x.r.id === 'sgstrait');
    if (!hits.length) return '';
    const at = (i) => new Date(dep.getTime() + run[i] / V / 24 * m * 864e5);
    const fd = (d) => d.toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short' });
    const MS = ko ? ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'] : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const L = ko ? { h: '출발일 기준 날씨·보안 위험', pk: '절정 시기', on: '시기 중', off: '시기 아님', sec: '보안', n: (a, b) => `가는 길 ${b}곳 중 이 날짜에 해당하는 곳 ${a}곳`, note: '계절은 장기 기후 경향이에요. 보안 내용은 2026년 12월 기준이니 UKMTO, JMIC, 보험사에 확인하세요. 날짜는 운하 대기와 경유지 정박을 빼고 계산한 대략값이에요.' }
      : { h: 'Weather and security on your dates', pk: 'peak season', on: 'in season', off: 'out of season', sec: 'security', n: (a, b) => `${a} of ${b} areas on the way are in season or need attention on these dates`, note: 'Seasons are long-term climate patterns. Security notes reflect December 2026: check UKMTO, JMIC and your insurer. Dates are approximate and leave out canal waiting and port stays.' };
    const rows = hits.map((x) => {
      const d0 = at(x.i0), d1 = at(x.i1), ms = new Set();
      for (let t = new Date(d0.getFullYear(), d0.getMonth(), 1); t <= d1; t.setMonth(t.getMonth() + 1)) ms.add(t.getMonth() + 1);
      const st = x.r.sec ? 'sec' : [...ms].some((q) => x.r.pk.includes(q)) ? 'pk' : [...ms].some((q) => x.r.m.includes(q)) ? 'on' : 'off';
      return { x, d0, d1, st };
    });
    const ord = { pk: 0, sec: 1, on: 2, off: 3 };
    rows.sort((a, b) => ord[a.st] - ord[b.st] || a.x.i0 - b.x.i0);
    const act = rows.filter((r) => r.st !== 'off').length;
    let o = `<h3>${L.h}</h3><p class="hint sd-sub">${L.n(act, rows.length)}</p><div class="pp-seas sd-risk">`;
    rows.forEach(({ x, d0, d1, st }) => {
      const t = x.r[ko ? 'ko' : 'en'], span = fd(d0) === fd(d1) ? fd(d0) : `${fd(d0)} – ${fd(d1)}`;
      const strip = x.r.sec ? '' : '<div class="pp-strip">' + MS.map((q, i) => `<i class="${x.r.pk.includes(i + 1) ? 'pk' : x.r.m.includes(i + 1) ? 'on' : ''}">${ko ? i + 1 : q}</i>`).join('') + '</div>';
      o += `<div class="pw-sea${x.r.sec ? ' rk-sec' : ''}${st === 'off' ? ' rk-off' : ''}"><b>${x.r.icon} ${esc(t[0])}</b><small><span class="rk-st ${st}">${L[st]}</span> ${span}</small>${st === 'off' ? '' : `<p>${esc(t[1])}</p>`}${strip}</div>`;
    });
    return o + `</div><p class="hint">${L.note}</p>`;
  }
  function drawCharts(res, uniq, V, seaD, tripD, stay) {
    if (!window.NTChart) return;
    const u = UNITS[$('unit').value] || UNITS.nm;
    if ($('sdLegChart')) NTChart.bars($('sdLegChart'), {
      items: res.legs.map((l) => ({ label: `${pname(l.from)} → ${pname(l.to)}`, value: seaD(l.nm, V), note: dfmt(l.nm) })),
      fmt: dur,
    });
    const cur = res.total;
    if ($('sdCmpChart')) NTChart.bars($('sdCmpChart'), {
      items: uniq.slice().sort((a, b) => tripD(a.r, V) - tripD(b.r, V)).map((o) => ({ label: T.pass[o.p], value: tripD(o.r, V), hl: Math.abs(o.r.total - cur) < 5, note: dfmt(o.r.total) })),
      fmt: dur,
    });
    const lo = Math.max(1, Math.min(6, Math.floor(V - 2))), hi = Math.max(24, Math.ceil(V + 4));
    const pts = (r) => { const a = []; for (let s = lo; s <= hi + 1e-9; s += 0.5) a.push([s, tripD(r, s)]); return a; };
    // other routes; merge any whose curves would lie on top of each other (within 3%)
    const curO = uniq.find((o) => Math.abs(o.r.total - cur) < 5);
    const groups = [];
    uniq.filter((o) => o !== curO).sort((a, b) => tripD(a.r, V) - tripD(b.r, V)).forEach((o) => {
      const g = groups.find((x) => Math.abs(tripD(x[0].r, V) - tripD(o.r, V)) / tripD(o.r, V) < 0.03);
      if (g) g.push(o); else groups.push([o]);
    });
    const curNames = [curO ? T.pass[curO.p] : `${f0(cur * u[0])} ${u[1]}`];
    const sameAsCur = groups.findIndex((g) => Math.abs(tripD(g[0].r, V) - tripD(res, V)) / tripD(res, V) < 0.03);
    if (sameAsCur >= 0) { groups[sameAsCur].forEach((o) => curNames.push(T.pass[o.p])); groups.splice(sameAsCur, 1); }
    const series = [{ name: curNames.join(' / '), points: pts(res), color: NTChart.C[0] }]
      .concat(groups.map((g, i) => ({ name: g.map((o) => T.pass[o.p]).join(' / '), points: pts(g[0].r), color: NTChart.C[i + 1], dash: true })));
    const nowD = tripD(res, V);
    NTChart.line($('sdCurve'), {
      series, xLabel: `${T.speed} (${T.kn})`, yLabel: `${T.voyTime} (${T.dayU})`, xMin: lo, xMax: hi, yMin: 0,
      xFmt: (x) => String(+x.toFixed(1)), yFmt: (y) => f1(y).replace(/\.0$/, ''),
      dots: [{ x: V, y: nowD, label: `${T.yourSpeed} ${V} ${T.kn} · ${dur(nowD)}`, pos: 'below' }],
      onPick: (x) => { const s = Math.round(x * 2) / 2; if (s >= 1) { $('speed').value = s; calc(); } },
    });
  }
  ['from', 'to', 'pass', 'speed', 'margin', 'dep', 'unit', 'csuez', 'cpan'].forEach((id) => $(id).addEventListener('change', calc));
  $('speed').addEventListener('input', () => { clearTimeout(calc.t); calc.t = setTimeout(calc, 300); });
  $('calc').onclick = calc;
  $('share').onclick = () => navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = T.copied; });
  calc();
  // links to a route, country or port on this same page only change the hash, so read it again (2027-01-02)
  window.addEventListener('hashchange', () => { if (/(^|&)from=/.test(location.hash.slice(1))) location.reload(); });
})();
