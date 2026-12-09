/* NavalTool Sea Distance Calculator. Requires eca-route-data.js (ports, waypoint network, map helpers). */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  const T = {
    en: {
      dist: 'Distance', time: 'Time at sea', eta: 'Estimated arrival', avg: 'at', kn: 'kn', days: 'days', h: 'h', d: 'd',
      via: 'Route via', table: 'Sailing time by speed', speed: 'Speed', perDay: 'nm per day', compare: 'Passage options',
      shortest: 'shortest', extra: 'extra', bad: 'Port not recognised. Pick one from the list, or type coordinates like "35.1, 129.0".',
      same: 'Choose two different ports.', noRoute: 'No sea route found with this passage. Try "Auto".', copied: 'Link copied',
      custom: 'Position', stop: 'Stop', remove: 'Remove', portStay: 'incl. port time', legs: 'Legs', from: 'From', to: 'To',
      cmpChart: 'Days at sea by route', curve: 'Days at sea vs speed', curveHint: 'Hover to read any speed, click to set it.', legChart: 'Days per leg', dayU: 'days', yourSpeed: 'now',
      pass: { auto: 'Auto (shortest)', suez: 'Via Suez', panama: 'Via Panama', cape: 'Via Cape of Good Hope' },
      note: 'Distances follow a simplified network of about 150 ports and 60 ocean waypoints with great-circle legs. Expect a few percent difference from commercial distance tables; do not use for navigation.',
    },
    ko: {
      dist: '거리', time: '항해 시간', eta: '예상 도착', avg: '속력', kn: '노트', days: '일', h: '시간', d: '일',
      via: '경유', table: '속력별 항해 시간', speed: '속력', perDay: '하루 항해 거리(해리)', compare: '통항로별 비교',
      shortest: '최단', extra: '추가', bad: '항구를 찾지 못했습니다. 목록에서 고르거나 "35.1, 129.0"처럼 위도, 경도를 입력하세요.',
      same: '서로 다른 항구를 고르세요.', noRoute: '이 통항로로는 항로를 찾지 못했습니다. "자동"을 선택해 보세요.', copied: '링크를 복사했습니다',
      custom: '위치', stop: '경유지', remove: '삭제', portStay: '정박 시간 포함', legs: '구간', from: '출발', to: '도착',
      cmpChart: '항로별 항해 일수', curve: '속력별 항해 일수', curveHint: '마우스를 올리면 값이 보이고, 클릭하면 그 속력으로 바뀌어요.', legChart: '구간별 항해 일수', dayU: '일', yourSpeed: '현재',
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
  $('from').value = label('SHA'); $('to').value = label('RTM');
  (function read() {
    const q = new URLSearchParams(location.hash.slice(1));
    ['from', 'to'].forEach((k) => { if (q.get(k)) $(k).value = PORTS[q.get(k)] ? label(q.get(k)) : q.get(k); });
    ['speed', 'pass', 'margin', 'dep', 'unit'].forEach((k) => { if (q.get(k)) $(k).value = q.get(k); });
    (q.get('via') || '').split('~').filter(Boolean).forEach((v) => addVia(PORTS[v] ? label(v) : v));
  })();
  function write(stops) {
    const q = new URLSearchParams();
    q.set('from', stops[0]); q.set('to', stops[stops.length - 1]);
    if (stops.length > 2) q.set('via', stops.slice(1, -1).join('~'));
    ['speed', 'pass', 'margin', 'unit'].forEach((k) => q.set(k, $(k).value));
    history.replaceState(null, '', '#' + q.toString());
  }

  function route(stops, pass) {
    const out = { path: [], legs: [], total: 0, samples: [] };
    for (let i = 0; i < stops.length - 1; i++) {
      const r = findRoute(stops[i], stops[i + 1], pass); if (!r) return null;
      let legNm = 0;
      for (let j = 0; j < r.path.length - 1; j++) {
        const a = NODES[r.path[j]], b = NODES[r.path[j + 1]], d = dist(a, b), n = Math.max(1, Math.round(d / 25));
        for (let s = 0; s <= n; s++) out.samples.push({ p: gcPoint(a, b, s / n) });
        legNm += d;
      }
      if (i > 0) out.path.pop();
      out.path.push(...r.path); out.legs.push({ from: stops[i], to: stops[i + 1], nm: legNm }); out.total += legNm;
    }
    out.suez = out.path.includes('SUEZ'); out.panama = out.path.includes('PAN_A') && out.path.includes('PAN_P'); out.cape = out.path.includes('CAPE');
    return out;
  }
  function mapSVG(res, stops) {
    const v = computeView(res), sc = v.sc; let g = '';
    for (let lo = -180; lo < 180; lo += 30) g += `<path d="${polyPath([[lo, -80], [lo, 0], [lo, 80]], v.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`;
    [-60, -30, 0, 30, 60].forEach((la) => { g += `<path d="${polyPath([[-180, la], [-90, la], [0, la], [90, la], [180, la]], v.lon0)}" stroke="#d5dde7" stroke-width="${sc * 0.12}" fill="none"/>`; });
    LAND.forEach((poly) => { g += `<path d="${polyPath(poly, v.lon0, true)}" fill="#e6e1d3" stroke="#cbc3ae" stroke-width="${sc * 0.1}"/>`; });
    g += `<path d="${polyPath(res.samples.map((s) => s.p), v.lon0)}" fill="none" stroke="#0e9aa7" stroke-width="${sc * 0.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
    stops.forEach((k, i) => {
      const [x, y] = project(PORTS[k].c, v.lon0), end = i === 0 || i === stops.length - 1;
      const vb = v.vb.split(' ').map(Number), right = x > vb[0] + vb[2] * 0.7;
      g += `<circle cx="${x}" cy="${y}" r="${sc * (end ? 0.9 : 0.6)}" fill="${end ? '#0b2545' : '#fff'}" stroke="#0b2545" stroke-width="${sc * 0.25}"/><text x="${right ? x - sc : x + sc}" y="${y - sc * 0.8}" text-anchor="${right ? 'end' : 'start'}" font-size="${sc * 2.6}" font-weight="700" fill="#0b2545" style="paint-order:stroke;stroke:#f3f7fb;stroke-width:${sc * 0.6}px">${esc(pname(k))}</text>`;
    });
    return `<svg viewBox="${v.vb}" style="width:100%;display:block;background:#f3f7fb;border-radius:12px" role="img" aria-label="Route map">${g}</svg>`;
  }
  const UNITS = { nm: [1, 'nm'], km: [1.852, 'km'], mi: [1.150779, 'mi'] };
  const dfmt = (nm) => { const u = UNITS[$('unit').value] || UNITS.nm; return f0(nm * u[0]) + ' ' + u[1]; };
  const dur = (days) => { const d = Math.floor(days), h = Math.round((days - d) * 24); return h === 24 ? `${d + 1}${T.d}` : `${d}${T.d} ${h}${T.h}`; };
  const stat = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;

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
    const sea = res.total / V / 24 * m, total = sea + stay / 24;
    const dep = new Date($('dep').value || Date.now()), eta = new Date(dep.getTime() + total * 864e5);
    const etaS = eta.toLocaleString(LANG === 'ko' ? 'ko-KR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    let h = `<div class="grid kpis">${stat(dfmt(res.total), T.dist, true)}${stat(dur(sea), `${T.time} ${T.avg} ${V} ${T.kn}`)}${stat(etaS, T.eta + (stay ? ` (${T.portStay})` : ''))}</div>`;
    h += `<div style="margin-top:14px">${mapSVG(res, stops)}</div>`;
    const via = res.path.filter((k) => GATE_LABEL_EN[k] || stops.includes(k)).map(gname);
    h += `<p class="hint">${T.via}: ${via.map(esc).join(' → ')}</p>`;
    if (res.legs.length > 1) h += `<h3>${T.legs}</h3><p class="hint sd-sub">${T.legChart}</p><div id="sdLegChart"></div><div class="tablewrap"><table><tr><th>${T.from}</th><th>${T.to}</th><th class="num">${T.dist}</th><th class="num">${T.time}</th></tr>` +
      res.legs.map((l) => `<tr><td>${esc(pname(l.from))}</td><td>${esc(pname(l.to))}</td><td class="num">${dfmt(l.nm)}</td><td class="num">${dur(l.nm / V / 24 * m)}</td></tr>`).join('') + '</table></div>';
    // passage comparison
    const opts = ['suez', 'panama', 'cape'].map((p) => ({ p, r: route(stops, p) })).filter((o) => o.r);
    const uniq = []; opts.forEach((o) => { if (!uniq.some((u) => Math.abs(u.r.total - o.r.total) < 5)) uniq.push(o); });
    if (uniq.length > 1) {
      const best = Math.min(...uniq.map((o) => o.r.total));
      h += `<h3>${T.compare}</h3><p class="hint sd-sub">${T.cmpChart} (${V} ${T.kn})</p><div id="sdCmpChart"></div><div class="tablewrap"><table><tr><th></th><th class="num">${T.dist}</th><th class="num">${T.time} (${V} ${T.kn})</th><th class="num">${T.extra}</th></tr>` +
        uniq.sort((a, b) => a.r.total - b.r.total).map((o) => `<tr${o.r.total === best ? ' class="best"' : ''}><td>${T.pass[o.p]}${o.r.total === best ? ' · ' + T.shortest : ''}</td><td class="num">${dfmt(o.r.total)}</td><td class="num">${dur(o.r.total / V / 24 * m)}</td><td class="num">${o.r.total === best ? '-' : '+' + dfmt(o.r.total - best) + ' / +' + dur((o.r.total - best) / V / 24 * m)}</td></tr>`).join('') + '</table></div>';
    }
    // days vs speed curve
    h += `<h3>${T.curve}</h3><div id="sdCurve"></div><p class="hint">${T.curveHint}</p>`;
    // speed table
    const sp = [8, 10, 12, 14, 16, 18, 20, 22, 24];
    h += `<h3>${T.table}</h3><div class="tablewrap"><table><tr><th>${T.speed}</th><th class="num">${T.perDay}</th><th class="num">${T.time}</th><th class="num">${T.eta}</th></tr>` +
      sp.map((s) => { const t = res.total / s / 24 * m + stay / 24, e = new Date(dep.getTime() + t * 864e5);
        return `<tr${Math.abs(s - V) < 0.01 ? ' class="best"' : ''}><td>${s} ${T.kn}</td><td class="num">${f0(s * 24)}</td><td class="num">${dur(t)}</td><td class="num">${e.toLocaleDateString(LANG === 'ko' ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short' })}</td></tr>`; }).join('') + '</table></div>';
    h += `<p class="hint">${T.note}</p>`;
    out.innerHTML = h;
    drawCharts(res, stops, uniq, V, m);
  }
  function drawCharts(res, stops, uniq, V, m) {
    if (!window.NTChart) return;
    const days = (nm, s) => nm / s / 24 * m;
    const dayFmt = (x) => f1(x);
    const u = UNITS[$('unit').value] || UNITS.nm;
    if ($('sdLegChart')) NTChart.bars($('sdLegChart'), {
      items: res.legs.map((l) => ({ label: `${pname(l.from)} → ${pname(l.to)}`, value: days(l.nm, V), note: dfmt(l.nm) })),
      fmt: dayFmt, unit: T.dayU,
    });
    const cur = res.total;
    if ($('sdCmpChart')) NTChart.bars($('sdCmpChart'), {
      items: uniq.slice().sort((a, b) => a.r.total - b.r.total).map((o) => ({ label: T.pass[o.p], value: days(o.r.total, V), hl: Math.abs(o.r.total - cur) < 5, note: dfmt(o.r.total) })),
      fmt: dayFmt, unit: T.dayU,
    });
    const lo = Math.max(1, Math.min(6, Math.floor(V - 2))), hi = Math.max(24, Math.ceil(V + 4)), pts = (nm) => { const a = []; for (let s = lo; s <= hi + 1e-9; s += 0.5) a.push([s, days(nm, s)]); return a; };
    const others = uniq.filter((o) => Math.abs(o.r.total - cur) >= 5).sort((a, b) => a.r.total - b.r.total);
    const curName = (uniq.find((o) => Math.abs(o.r.total - cur) < 5) || {}).p;
    const series = [{ name: curName ? T.pass[curName] : `${f0(cur * u[0])} ${u[1]}`, points: pts(cur), color: NTChart.C[0] }]
      .concat(others.map((o, i) => ({ name: T.pass[o.p], points: pts(o.r.total), color: NTChart.C[i + 1], dash: true })));
    NTChart.line($('sdCurve'), {
      series, xLabel: `${T.speed} (${T.kn})`, yLabel: `${T.time} (${T.dayU})`, xMin: lo, xMax: hi, yMin: 0,
      xFmt: (x) => String(+x.toFixed(1)), yFmt: (y) => f1(y).replace(/\.0$/, ''),
      dots: [{ x: V, y: days(cur, V), label: `${T.yourSpeed} ${V} ${T.kn} · ${f1(days(cur, V))} ${T.dayU}` }],
      onPick: (x) => { const s = Math.round(x * 2) / 2; if (s >= 1) { $('speed').value = s; calc(); } },
    });
  }
  ['from', 'to', 'pass', 'speed', 'margin', 'dep', 'unit'].forEach((id) => $(id).addEventListener('change', calc));
  $('speed').addEventListener('input', () => { clearTimeout(calc.t); calc.t = setTimeout(calc, 300); });
  $('calc').onclick = calc;
  $('share').onclick = () => navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = T.copied; });
  calc();
})();
