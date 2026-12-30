/* Laytime and demurrage / despatch. Steps through the port stay minute by minute:
   terms exclusions (SHEX etc.) and deductions apply only until laytime expires
   ("once on demurrage, always on demurrage"), unless a deduction is marked to apply on demurrage too. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const T = ko ? {
    hcN: (n, c) => `${c} 공휴일 ${n}일을 넣었어요.`, hc0: (c) => `이 기간에는 ${c} 공휴일이 없어요.`, hcFri: ' 이 나라의 주말은 금요일이 포함돼요. FHEX 조건인지 확인하세요.', hcErr: '공휴일 자료를 불러오지 못했어요.',
    from: '부터', to: '까지', why: '사유', pct: '계산 비율 %', dem: '체선 중에도', del: '삭제', add: '+ 공제 시간 추가',
    fill: '허용 정박 시간과 시작·종료 시각을 입력하세요.', allowed: '허용 정박 기간', used: '사용한 정박 기간', usedSub: '허용 범위 안', onDem: '체선 시간', saved: '절약 시간(조출)',
    demAmt: '체선료', desAmt: '조출료', expired: '정박 기간 만료', start: '정박 기간 시작', none: '만료 안 됨', day: '날짜', counted: '계산된 시간',
    excl: '조건상 제외', ded: '공제', cum: '누적', state: '일별 정박 시간 계산서', legend: ['계산', '조건상 제외', '공제', '체선'],
    rain: '비로 작업 중단', tl: '정박 시간 타임라인', cumT: '누적 사용 시간 vs 허용 시간', lanes: ['턴 타임', '계산', '조건상 제외', '공제', '체선'], cumS: '사용한 시간(누적)', allowS: '허용 정박 기간', yL: '사용한 시간(일)', exp: '만료', nor: 'NOR', done: '완료', desBand: '조출(절약 시간)', cumHint: '선이 평평한 구간은 시간이 계산되지 않은 때예요. 회색 음영은 조건상 제외 시간이에요.', hintDem: ' 빨간 음영은 체선 시간이에요.', hintDes: ' 청록색 음영은 남은 정박 시간(조출)이에요.', d: '일', h: '시간', mi: '분', bad: '종료 시각이 시작 시각보다 빠릅니다.', badRow: '공제 시간의 시작·종료를 확인하세요.', wts: '작업 시간 절약(WTS) 기준', ats: '전체 시간 절약(ATS) 기준', gencon: 'GENCON 방식', projExp: '정박 기간이 만료됐을 시각', total: '전체 계산 시간'
  } : {
    hcN: (n, c) => `Added ${n} public holiday${n > 1 ? 's' : ''} in ${c}.`, hc0: (c) => `No public holidays in ${c} around these dates.`, hcFri: ' The weekend here includes Friday: check whether your terms are FHEX.', hcErr: 'Could not load the holiday data.',
    from: 'From', to: 'To', why: 'Reason', pct: 'Counts %', dem: 'Also on demurrage', del: 'Remove', add: '+ Add a deduction',
    fill: 'Enter allowed laytime and the start and end times.', allowed: 'Laytime allowed', used: 'Laytime used', usedSub: 'up to the allowance', onDem: 'Time on demurrage', saved: 'Time saved (despatch)',
    demAmt: 'Demurrage', desAmt: 'Despatch', expired: 'Laytime expired', start: 'Laytime commenced', none: 'not expired', day: 'Date', counted: 'Counted',
    excl: 'Excluded by terms', ded: 'Deducted', cum: 'Running total', state: 'Daily laytime statement', legend: ['Counting', 'Excluded by terms', 'Deduction', 'Demurrage'],
    rain: 'Rain, loading stopped', tl: 'Laytime timeline', cumT: 'Laytime used vs allowed', lanes: ['Turn time', 'Counts', 'Excluded by terms', 'Deducted', 'Demurrage'], cumS: 'Time used (cumulative)', allowS: 'Laytime allowed', yL: 'Time used (days)', exp: 'Expires', nor: 'NOR', done: 'Done', desBand: 'Despatch (time saved)', cumHint: 'Flat stretches are time that did not count. Grey shading is time excluded by the terms.', hintDem: ' Red shading is time on demurrage.', hintDes: ' The teal band is laytime left unused (despatch).', d: 'd', h: 'h', mi: 'm', bad: 'Completion is before laytime starts.', badRow: 'Check the start and end of each deduction.', wts: 'working time saved (WTS)', ats: 'all time saved (ATS)', gencon: 'GENCON style', projExp: 'Laytime would have expired', total: 'Total time counted'
  };
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const show = (d) => d.toLocaleString(NT.loc, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
  const dhm = (min) => { const neg = min < 0; min = Math.round(Math.abs(min)); const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60; return (neg ? '−' : '') + (d ? d + T.d + ' ' : '') + h + T.h + ' ' + pad(m) + T.mi; };
  const dhmC = (min) => { min = Math.round(Math.abs(min)); const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60; return (d ? d + (ko ? '일 ' : 'd ') : '') + pad(h) + ':' + pad(m); };
  const parse = (s) => (s ? new Date(s) : null);

  // ---------- deductions table ----------
  const body = $('rows');
  function addRow(r = {}) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input type="datetime-local" class="rf" value="${r.f || ''}"></td><td><input type="datetime-local" class="rt" value="${r.t || ''}"></td>` +
      `<td><input class="rw nm" value="${r.w || ''}" placeholder="${T.why}"></td><td><input type="number" class="rp" min="0" max="100" value="${r.p ?? 0}" style="width:70px"></td>` +
      `<td class="c"><input type="checkbox" class="rd"${r.d ? ' checked' : ''}></td><td><button type="button" class="ghost x" aria-label="${T.del}">✕</button></td>`;
    tr.querySelector('.x').onclick = () => { tr.remove(); $('calc').click(); };
    body.appendChild(tr);
  }
  $('addrow').onclick = () => { addRow({ p: 0 }); };
  const rowsData = () => [...body.querySelectorAll('tr')].map((tr) => ({ f: tr.querySelector('.rf').value, t: tr.querySelector('.rt').value, w: tr.querySelector('.rw').value, p: +tr.querySelector('.rp').value || 0, d: tr.querySelector('.rd').checked }));

  // excluded by terms? (only before demurrage)
  function excluded(dt, terms, hol) {
    const wd = dt.getDay(), hr = dt.getHours() + dt.getMinutes() / 60, ymd = iso(dt).slice(0, 10);
    const isHol = hol.has(ymd);
    switch (terms) {
      case 'shex': return wd === 0 || isHol;
      case 'satpm': return (wd === 6 && hr >= 12) || wd === 0 || (wd === 1 && hr < 8) || isHol;
      case 'sshex': return wd === 6 || wd === 0 || isHol;
      case 'fhex': return wd === 5 || isHol;
      case 'tfhex': return (wd === 4 && hr >= 12) || wd === 5 || isHol;
      default: return false;
    }
  }

  // ---------- charts ----------
  const COL = ['#9cc3ef', '#0e9aa7', '#cbd5e1', '#f4b942', '#c62828']; // turn, counts, excluded, deducted, demurrage
  const INK = '#0b2545', INK2 = '#5b6b7f', GRID = '#e6ecf3';
  const hm = (d) => pad(d.getHours()) + ':' + pad(d.getMinutes());
  const dayLab = (d) => d.toLocaleDateString(NT.loc, { weekday: 'short', day: 'numeric' });
  // midnight ticks between a and b (ms), thinned to at most n
  function midnights(a, b, n) {
    const out = [], d = new Date(a); d.setHours(24, 0, 0, 0);
    for (; d.getTime() < b; d.setDate(d.getDate() + 1)) out.push(d.getTime());
    const k = Math.ceil(out.length / n) || 1;
    return out.filter((_, i) => i % k === 0);
  }
  function gantt(el, o) {
    const W = Math.round(Math.max(330, Math.min(560, el.clientWidth || 560))), lw = W < 450 ? 110 : 118, r = 10, lh = 22, top = 36, lanes = T.lanes.length, ph = lanes * lh, Hh = top + ph + 26;
    const pw = W - lw - r, X = (t) => lw + (t - o.t0) / (o.end - o.t0) * pw;
    let g = `<svg viewBox="0 0 ${W} ${Hh}" class="ntc" role="img" aria-label="${T.tl}">`;
    T.lanes.forEach((l, i) => {
      const y = top + i * lh;
      if (i % 2 === 0) g += `<rect x="${lw}" y="${y}" width="${pw}" height="${lh}" fill="#f6f8fb"/>`;
      g += `<text x="${lw - 8}" y="${y + lh / 2 + 4}" text-anchor="end" font-size="11" fill="${INK2}">${l}</text>`;
    });
    midnights(o.t0, o.end, W < 450 ? 4 : 7).forEach((t) => {
      g += `<line x1="${X(t)}" x2="${X(t)}" y1="${top}" y2="${top + ph}" stroke="${GRID}"/>`;
      g += `<text x="${X(t)}" y="${top + ph + 15}" text-anchor="middle" font-size="11" fill="${INK2}">${dayLab(new Date(t))}</text>`;
    });
    const bar = (lane, a, b, col, tipTxt, op) => {
      const x = X(a), w = Math.max(1, X(b) - x), y = top + lane * lh + 4;
      g += `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${lh - 8}" rx="2" fill="${col}"${op ? ` opacity="${op}"` : ''}><title>${tipTxt}: ${show(new Date(a))} – ${show(new Date(b))}</title></rect>`;
    };
    if (o.start > o.t0) bar(0, o.t0, o.start, COL[0], T.lanes[0]);
    o.segs.forEach((s) => bar(s.kind + 1, s.from, s.to, COL[s.kind + 1], T.lanes[s.kind + 1]));
    // NOR, completion, expiry markers
    const mk = (t, lab, anchor, strong) => {
      g += `<line x1="${X(t)}" x2="${X(t)}" y1="${top - (strong ? 18 : 4)}" y2="${top + ph}" stroke="${INK}"${strong ? ' stroke-width="1.6"' : ' stroke-dasharray="4 3" opacity=".55"'}/>`;
      g += `<text x="${X(t) + (anchor === 'end' ? -4 : anchor === 'start' ? 4 : 0)}" y="${top - (strong ? 22 : 6)}" text-anchor="${anchor}" font-size="11" font-weight="${strong ? 700 : 400}" fill="${INK}">${lab}</text>`;
    };
    mk(o.t0, T.nor, 'start');
    mk(o.end, T.done, 'end');
    if (o.exp) { const x = X(o.exp), a = x < lw + 80 ? 'start' : x > W - r - 120 ? 'end' : 'middle'; mk(o.exp, `${T.exp} ${dayLab(new Date(o.exp))} ${hm(new Date(o.exp))}`, a, true); }
    g += '</svg>';
    el.innerHTML = g;
  }
  function cumChart(el, o) {
    const H = (t) => (t - o.t0) / 3600e3, endH = H(o.end);
    const xf = (x) => { const d = new Date(o.t0 + x * 3600e3); return d.getHours() || d.getMinutes() ? dayLab(d) + ' ' + hm(d) : dayLab(d); };
    const yf = (v) => (Math.abs(v) < 10 ? NT.f(v, 1) : NT.f(v, 0));
    const xbands = [];
    (o.segsX || []).forEach((s) => xbands.push(s)); // excluded-by-terms stretches, light grey
    const bands = [];
    if (o.isDem && o.exp) xbands.push({ x0: H(o.exp), x1: endH, color: COL[4] });
    if (!o.isDem) bands.push({ y0: o.total, y1: o.allowed, color: COL[1], label: T.desBand });
    NTChart.line(el, {
      series: [
        { name: T.cumS, points: o.cps, color: NTChart.C[0] },
        { name: T.allowS, points: [[0, o.allowed], [endH, o.allowed]], color: INK2, dash: true }
      ],
      xMin: 0, xMax: endH, yMin: 0, xTicks: midnights(o.t0, o.end, (el.clientWidth || 560) < 450 ? 3 : 6).map(H), xFmt: xf, yFmt: yf, yLabel: T.yL,
      xbands, bands,
      dots: [{ x: endH, y: o.total, label: yf(o.total) + T.d }],
      markers: o.exp ? [{ x: H(o.exp) }] : [], title: T.cumT
    });
  }

  $('calc').onclick = () => {
    const out = $('out');
    const qty = num('qty'), rate = num('rate'), hrs = num('allowh');
    const allowedMin = hrs > 0 ? hrs * 60 : qty > 0 && rate > 0 ? qty / rate * 1440 : 0;
    $('allowHint').textContent = allowedMin ? '= ' + dhm(allowedMin) : '';
    const nor = parse($('nor').value), done = parse($('done').value);
    if (!allowedMin || !nor || !done) { out.innerHTML = `<div class="msg">${T.fill}</div>`; return; }
    const terms = $('terms').value, hol = new Set(($('hol').value || '').split(/[\s,;]+/).filter(Boolean));
    const gencon = $('norrule').value === 'gencon';
    $('turn').disabled = gencon;
    let start;
    if (gencon) {
      // GENCON cl. 6(c) wording: NOR up to and including 12:00 -> 13:00 same day; after 12:00 -> 06:00 next working day
      start = new Date(nor);
      if (nor.getHours() * 60 + nor.getMinutes() <= 720) start.setHours(13, 0, 0, 0);
      else { start.setHours(6, 0, 0, 0); let n = 0; do { start.setDate(start.getDate() + 1); n++; } while (n < 14 && terms !== 'shinc' && excluded(new Date(start.getTime() + 6 * 3600e3), terms, hol)); }
    } else start = new Date(nor.getTime() + (num('turn') || 0) * 3600e3);
    if (done <= start) { out.innerHTML = `<div class="msg">${T.bad}</div>`; return; }
    const ded = rowsData().map((r) => ({ ...r, F: parse(r.f), Tt: parse(r.t) })).filter((r) => r.F && r.Tt);
    if (ded.some((r) => r.Tt <= r.F)) { out.innerHTML = `<div class="msg">${T.badRow}</div>`; return; }
    const demRate = num('demr') || 0, desRate = $('desr').value === '' ? demRate / 2 : num('desr') || 0;
    let used = 0, onDem = 0, expiredAt = null; const segs = []; const days = {};
    const STEP = 5; // minutes
    const t0 = nor.getTime(), H = (t) => (t - t0) / 3600e3, cps = [[0, 0], [H(start.getTime()), 0]]; let prevK = null;
    for (let t = start.getTime(); t < done.getTime(); t += STEP * 60e3) {
      const dt = new Date(t), m = Math.min(STEP, (done.getTime() - t) / 60e3);
      const dem = used >= allowedMin - 1e-9;
      let k = 1, kind = dem ? 3 : 0;
      if (!dem && excluded(dt, terms, hol)) { k = 0; kind = 1; }
      else for (const r of ded) if (dt >= r.F && dt < r.Tt && (!dem || r.d)) { const kk = r.p / 100; if (kk < k) { k = kk; kind = 2; } }
      let cm = m * k;
      if (k !== prevK) { cps.push([H(t), (used + onDem) / 1440]); prevK = k; }
      if (!dem && used + cm > allowedMin) { const rest = allowedMin - used; used = allowedMin; expiredAt = new Date(t + rest / k * 60e3); onDem += cm - rest; }
      else if (dem) onDem += cm; else used += cm;
      if (used >= allowedMin && !expiredAt) expiredAt = new Date(t + m * 60e3);
      if (expiredAt && !cps.exp) { cps.exp = 1; cps.push([H(expiredAt.getTime()), allowedMin / 1440]); }
      const key = iso(dt).slice(0, 10);
      const dd = days[key] || (days[key] = { c: 0, x: 0, d: 0, dem: 0 });
      if (kind === 3) dd.dem += cm; else dd.c += cm; if (kind === 1) dd.x += m; if (kind === 2) dd.d += m - cm;
      const last = segs[segs.length - 1];
      if (last && last.kind === kind) last.to = t + m * 60e3; else segs.push({ kind, from: t, to: t + m * 60e3 });
    }
    cps.push([H(done.getTime()), (used + onDem) / 1440]);
    const isDem = onDem > 0.5, ats = $('desb').value === 'ats';
    let saved = allowedMin - used, projExp = null;
    if (!isDem && saved > 0.5) {
      // project when laytime would have expired had work continued (terms exclusions still apply)
      let left = allowedMin - used, t = done.getTime(), n = 0;
      while (left > 1e-9 && n++ < 60 * 24 * 12 * 2) { const m = Math.min(STEP, left); if (!excluded(new Date(t), terms, hol)) left -= m; t += m * 60e3; }
      projExp = new Date(t);
      if (ats) saved = (t - done.getTime()) / 60e3;
    }
    const amount = isDem ? onDem / 1440 * demRate : saved / 1440 * desRate;
    let h = '<div class="grid kpis">' +
      stat((isDem ? '' : '') + '$' + f(amount, 0), isDem ? T.demAmt : T.desAmt, true) +
      stat(dhm(isDem ? onDem : saved), isDem ? T.onDem : T.saved) +
      stat(dhm(allowedMin), T.allowed) + stat(dhm(used), T.used + (isDem ? ' (' + T.usedSub + ')' : '')) + '</div>';
    h += `<p style="margin-top:12px">${T.start}${gencon ? ' (' + T.gencon + ')' : ''}: <b>${show(start)}</b> · ${T.expired}: <b>${expiredAt && used >= allowedMin ? show(expiredAt) : T.none}</b>` +
      (isDem ? ` · ${T.total}: <b>${dhm(used + onDem)}</b>` : projExp ? ` · ${T.projExp}: <b>${show(projExp)}</b> · ${ats ? T.ats : T.wts}` : '') + '</p>';
    h += `<h3>${T.tl}</h3><div class="lt-gantt" id="ltGantt"></div>`;
    h += `<h3>${T.cumT}</h3><div id="ltCum"></div><p class="hint">${T.cumHint}${isDem ? T.hintDem : T.hintDes}</p>`;
    let rows = '', cum = 0;
    const DV = Object.values(days), hasX = DV.some((v) => v.x > 0.5), hasD = DV.some((v) => v.d > 0.5), hasM = DV.some((v) => v.dem > 0.5);
    const cell = (show, v) => (show ? `<td class="num">${v > 0.5 ? dhmC(v) : ''}</td>` : '');
    Object.entries(days).forEach(([k, v]) => {
      cum += v.c + v.dem;
      const dt = new Date(k + 'T12:00');
      rows += `<tr><td>${dt.toLocaleDateString(NT.loc, { weekday: 'short', day: 'numeric', month: 'numeric' })}</td><td class="num">${dhmC(v.c)}</td>${cell(hasX, v.x)}${cell(hasD, v.d)}${cell(hasM, v.dem)}<td class="num">${dhmC(cum)}</td></tr>`;
    });
    h += `<h3>${T.state}</h3><div class="tablewrap lt-tab"><table><tr><th>${T.day}</th><th class="num">${T.counted}</th>${hasX ? `<th class="num">${T.excl}</th>` : ''}${hasD ? `<th class="num">${T.ded}</th>` : ''}${hasM ? `<th class="num">${T.legend[3]}</th>` : ''}<th class="num">${T.cum}</th></tr>${rows}</table></div>`;
    out.innerHTML = h;
    const exOk = expiredAt && used >= allowedMin ? expiredAt.getTime() : null;
    gantt($('ltGantt'), { t0, start: start.getTime(), end: done.getTime(), segs, exp: exOk });
    cumChart($('ltCum'), { segsX: segs.filter((x) => x.kind === 1).map((x) => ({ x0: (x.from - t0) / 3600e3, x1: (x.to - t0) / 3600e3, color: '#94a3b8' })), t0, start: start.getTime(), end: done.getTime(), cps, allowed: allowedMin / 1440, exp: exOk, isDem, total: (used + onDem) / 1440 });
    st.save({ r: JSON.stringify(rowsData()) });
  };

  const st = NT.state($('form'));
  const p = new URLSearchParams(location.hash.slice(1));
  if (st.load() && p.get('r')) { try { JSON.parse(p.get('r')).forEach(addRow); } catch (e) {} }
  else {
    // example: Wednesday NOR 09:00 in the coming week, so the SATPM weekend falls inside laytime
    const d = new Date(); d.setDate(d.getDate() + ((10 - d.getDay()) % 7 || 7)); d.setHours(9, 0, 0, 0);
    $('nor').value = iso(d);
    const done = new Date(d.getTime() + (6 * 24 + 4) * 3600e3); $('done').value = iso(done);
    const r1 = new Date(d.getTime() + 30 * 3600e3);
    addRow({ f: iso(r1), t: iso(new Date(r1.getTime() + 7 * 3600e3)), w: T.rain, p: 0, d: false });
  }
  // port country -> fill in its public holidays around NOR..completion (data made for /port-holidays/)
  const hcSel = $('hc'), holIn = $('hol');
  const HB = (document.querySelector('script[src*="laytime.js"]') || {}).src.replace(/js\/laytime\.js.*$/, 'holidays/');
  let hcData = null;
  function fillHol() {
    const c = hcSel.value; if (!c) return;
    const cname = hcSel.options[hcSel.selectedIndex].text;
    const go = (d) => {
      hcData = d;
      const a = parse($('nor').value), b = parse($('done').value);
      const lo = a ? a.getTime() - 3 * 864e5 : Date.now(), hi = b ? b.getTime() + 14 * 864e5 : Date.now() + 365 * 864e5;
      const days = [];
      Object.keys(d.years).forEach((y) => d.years[y].forEach((r) => { const t = new Date(r[0] + 'T12:00').getTime(); if (t >= lo && t <= hi && !days.includes(r[0])) days.push(r[0]); }));
      holIn.value = days.join(', '); holIn.dataset.auto = holIn.value;
      $('hcHint').textContent = (days.length ? T.hcN(days.length, cname) : T.hc0(cname)) + (d.weekend.includes(5) && !/fhex/.test($('terms').value) ? T.hcFri : '');
      $('calc').click();
    };
    if (hcData && hcData.cc === c) go(hcData);
    else fetch(HB + c.toLowerCase() + '.json').then((r) => r.json()).then(go).catch(() => { $('hcHint').textContent = T.hcErr; });
  }
  hcSel.addEventListener('change', fillHol);
  ['nor', 'done'].forEach((id) => $(id).addEventListener('change', () => { if (hcSel.value && holIn.value === (holIn.dataset.auto || '')) fillHol(); }));
  const qhc = new URLSearchParams(location.search).get('hc');
  if (qhc && hcSel.querySelector(`option[value="${qhc.toUpperCase().replace(/[^A-Z]/g, '')}"]`)) { hcSel.value = qhc.toUpperCase(); fillHol(); }
  else if (hcSel.value && !holIn.value) fillHol();
  // port weather history: carry the dates and the stoppages entered here; it brings the checked rain times back
  $('rainChk').addEventListener('click', (e) => {
    const a = $('nor').value.slice(0, 10), b = $('done').value.slice(0, 10); if (!a || !b) return;
    e.preventDefault(); const base = $('rainChk').getAttribute('href');
    let port = ''; try { port = new URLSearchParams((localStorage.getItem('nt_last_port-weather-history') || '').slice(1)).get('port') || ''; } catch (x) {}
    const q = new URLSearchParams({ from: a, to: b, lt: '1' }); if (port) q.set('port', port);
    // rows that came from the weather record itself are not checked against it again
    const c = rowsData().filter((r) => r.f && r.t && !/\((weather model|날씨 모델)\)/.test(r.w)).map((r) => ({ f: r.f, t: r.t })); if (c.length) q.set('c', JSON.stringify(c));
    location.href = base + '#' + q;
  });
  body.addEventListener('input', () => $('calc').click());
  body.addEventListener('change', () => $('calc').click());
  NT.share($('share'));
  $('calc').click();
})();
