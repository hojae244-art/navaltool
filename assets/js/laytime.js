/* Laytime and demurrage / despatch. Steps through the port stay minute by minute:
   terms exclusions (SHEX etc.) and deductions apply only until laytime expires
   ("once on demurrage, always on demurrage"), unless a deduction is marked to apply on demurrage too. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const T = ko ? {
    from: '부터', to: '까지', why: '사유', pct: '계산 비율 %', dem: '체선 중에도', del: '삭제', add: '+ 공제 시간 추가',
    fill: '허용 정박 시간과 시작·종료 시각을 입력하세요.', allowed: '허용 정박 기간', used: '사용한 정박 기간', onDem: '체선 시간', saved: '절약 시간(조출)',
    demAmt: '체선료', desAmt: '조출료', expired: '정박 기간 만료', start: '정박 기간 시작', none: '만료 안 됨', day: '날짜', counted: '계산된 시간',
    excl: '조건상 제외', ded: '공제', cum: '누적', state: '일별 정박 시간 계산서', legend: ['계산', '조건상 제외', '공제', '체선'],
    rain: '비로 작업 중단', d: '일', h: '시간', mi: '분', bad: '종료 시각이 시작 시각보다 빠릅니다.', badRow: '공제 시간의 시작·종료를 확인하세요.'
  } : {
    from: 'From', to: 'To', why: 'Reason', pct: 'Counts %', dem: 'Also on demurrage', del: 'Remove', add: '+ Add a deduction',
    fill: 'Enter allowed laytime and the start and end times.', allowed: 'Laytime allowed', used: 'Laytime used', onDem: 'Time on demurrage', saved: 'Time saved (despatch)',
    demAmt: 'Demurrage', desAmt: 'Despatch', expired: 'Laytime expired', start: 'Laytime commenced', none: 'not expired', day: 'Date', counted: 'Counted',
    excl: 'Excluded by terms', ded: 'Deducted', cum: 'Running total', state: 'Daily laytime statement', legend: ['Counting', 'Excluded by terms', 'Deduction', 'Demurrage'],
    rain: 'Rain, loading stopped', d: 'd', h: 'h', mi: 'm', bad: 'Completion is before laytime starts.', badRow: 'Check the start and end of each deduction.'
  };
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const show = (d) => d.toLocaleString(NT.loc, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
  const dhm = (min) => { const neg = min < 0; min = Math.round(Math.abs(min)); const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60; return (neg ? '−' : '') + (d ? d + T.d + ' ' : '') + h + T.h + ' ' + pad(m) + T.mi; };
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

  $('calc').onclick = () => {
    const out = $('out');
    const qty = num('qty'), rate = num('rate'), hrs = num('allowh');
    const allowedMin = hrs > 0 ? hrs * 60 : qty > 0 && rate > 0 ? qty / rate * 1440 : 0;
    $('allowHint').textContent = allowedMin ? '= ' + dhm(allowedMin) : '';
    const nor = parse($('nor').value), done = parse($('done').value);
    if (!allowedMin || !nor || !done) { out.innerHTML = `<div class="msg">${T.fill}</div>`; return; }
    const start = new Date(nor.getTime() + (num('turn') || 0) * 3600e3);
    if (done <= start) { out.innerHTML = `<div class="msg">${T.bad}</div>`; return; }
    const terms = $('terms').value, hol = new Set(($('hol').value || '').split(/[\s,;]+/).filter(Boolean));
    const ded = rowsData().map((r) => ({ ...r, F: parse(r.f), Tt: parse(r.t) })).filter((r) => r.F && r.Tt);
    if (ded.some((r) => r.Tt <= r.F)) { out.innerHTML = `<div class="msg">${T.badRow}</div>`; return; }
    const demRate = num('demr') || 0, desRate = $('desr').value === '' ? demRate / 2 : num('desr') || 0;
    let used = 0, onDem = 0, expiredAt = null; const segs = []; const days = {};
    const STEP = 5; // minutes
    for (let t = start.getTime(); t < done.getTime(); t += STEP * 60e3) {
      const dt = new Date(t), m = Math.min(STEP, (done.getTime() - t) / 60e3);
      const dem = used >= allowedMin - 1e-9;
      let k = 1, kind = dem ? 3 : 0;
      if (!dem && excluded(dt, terms, hol)) { k = 0; kind = 1; }
      else for (const r of ded) if (dt >= r.F && dt < r.Tt && (!dem || r.d)) { const kk = r.p / 100; if (kk < k) { k = kk; kind = 2; } }
      let cm = m * k;
      if (!dem && used + cm > allowedMin) { const rest = allowedMin - used; used = allowedMin; expiredAt = new Date(t + rest / k * 60e3); onDem += cm - rest; }
      else if (dem) onDem += cm; else used += cm;
      if (used >= allowedMin && !expiredAt) expiredAt = new Date(t + m * 60e3);
      const key = iso(dt).slice(0, 10);
      const dd = days[key] || (days[key] = { c: 0, x: 0, d: 0, dem: 0 });
      if (kind === 3) dd.dem += cm; else dd.c += cm; if (kind === 1) dd.x += m; if (kind === 2) dd.d += m - cm;
      const last = segs[segs.length - 1];
      if (last && last.kind === kind) last.to = t + m * 60e3; else segs.push({ kind, from: t, to: t + m * 60e3 });
    }
    const saved = allowedMin - used;
    const isDem = onDem > 0.5;
    const amount = isDem ? onDem / 1440 * demRate : saved / 1440 * desRate;
    let h = '<div class="grid kpis">' +
      stat((isDem ? '' : '') + '$' + f(amount, 0), isDem ? T.demAmt : T.desAmt, true) +
      stat(dhm(isDem ? onDem : saved), isDem ? T.onDem : T.saved) +
      stat(dhm(allowedMin), T.allowed) + stat(dhm(used + onDem), T.used) + '</div>';
    h += `<p style="margin-top:12px">${T.start}: <b>${show(start)}</b> · ${T.expired}: <b>${expiredAt && used >= allowedMin ? show(expiredAt) : T.none}</b></p>`;
    // timeline bar
    const COL = ['#0e9aa7', '#cbd5e1', '#f4b942', '#c62828'], span = done.getTime() - start.getTime();
    h += '<div style="display:flex;height:22px;border-radius:7px;overflow:hidden;margin:10px 0 6px">' + segs.map((s) => `<div title="${T.legend[s.kind]}: ${show(new Date(s.from))} – ${show(new Date(s.to))}" style="width:${(s.to - s.from) / span * 100}%;background:${COL[s.kind]}"></div>`).join('') + '</div>';
    h += '<div class="hint" style="display:flex;gap:14px;flex-wrap:wrap">' + T.legend.map((l, i) => `<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${COL[i]};margin-right:4px"></span>${l}</span>`).join('') + '</div>';
    let rows = '', cum = 0;
    Object.entries(days).forEach(([k, v]) => {
      cum += v.c + v.dem;
      const dt = new Date(k + 'T12:00');
      rows += `<tr><td>${dt.toLocaleDateString(NT.loc, { weekday: 'short', day: 'numeric', month: 'short' })}</td><td class="num">${dhm(v.c)}</td><td class="num">${v.x ? dhm(v.x) : ''}</td><td class="num">${v.d ? dhm(v.d) : ''}</td><td class="num">${v.dem ? dhm(v.dem) : ''}</td><td class="num">${dhm(cum)}</td></tr>`;
    });
    h += `<h3>${T.state}</h3><div class="tablewrap"><table><tr><th>${T.day}</th><th class="num">${T.counted}</th><th class="num">${T.excl}</th><th class="num">${T.ded}</th><th class="num">${T.legend[3]}</th><th class="num">${T.cum}</th></tr>${rows}</table></div>`;
    out.innerHTML = h;
    st.save({ r: JSON.stringify(rowsData()) });
  };

  const st = NT.state($('form'));
  const p = new URLSearchParams(location.hash.slice(1));
  if (st.load() && p.get('r')) { try { JSON.parse(p.get('r')).forEach(addRow); } catch (e) {} }
  else {
    // example: Monday NOR 09:00 in the coming week
    const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); d.setHours(9, 0, 0, 0);
    $('nor').value = iso(d);
    const done = new Date(d.getTime() + (4 * 24 + 20) * 3600e3); $('done').value = iso(done);
    const r1 = new Date(d.getTime() + 30 * 3600e3);
    addRow({ f: iso(r1), t: iso(new Date(r1.getTime() + 7 * 3600e3)), w: T.rain, p: 0, d: false });
  }
  body.addEventListener('input', () => $('calc').click());
  body.addEventListener('change', () => $('calc').click());
  NT.share($('share'));
  $('calc').click();
})();
