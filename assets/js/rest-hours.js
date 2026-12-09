/* Seafarer hours of rest checker (MLC 2006 Standard A2.3 / STCW Regulation VIII/1, Code A-VIII/1).
   7 days x 48 half-hour slots. 1 = work, 0 = rest. */
(function () {
  const { ko, $, f } = NT;
  const D = 7, S = 48;
  let g = Array.from({ length: D }, () => new Array(S).fill(0));
  const T = ko ? {
    day: (i) => `${i + 1}일차`, rest: '휴식', work: '근무', ok: '모든 기준을 충족합니다.',
    r10: (d, h) => `${d}: 어느 24시간 동안 휴식이 ${h}시간뿐입니다 (최소 10시간).`,
    r77: (h) => `7일 동안 휴식이 ${h}시간입니다 (최소 77시간).`,
    r2: (d) => `${d}: 10시간 휴식을 2번 이내의 휴식으로 채우지 못하는 24시간이 있습니다.`,
    r6: (d) => `${d}: 6시간 이상 이어지는 휴식이 없는 24시간이 있습니다.`,
    r14: (d, h) => `${d}: 휴식 사이 간격이 ${h}시간입니다 (최대 14시간).`,
    w14: (d, h) => `${d}: 어느 24시간 동안 근무가 ${h}시간입니다 (근무시간 기준 최대 14시간).`,
    w72: (h) => `7일 근무 ${h}시간: 근무시간 기준(최대 72시간)을 고른 기국이라면 초과입니다.`,
    cols: ['날짜', '휴식', '근무', '24시간 중 최소 휴식', '휴식 2회 합계(최소)', '가장 긴 휴식', '휴식 횟수', '누적 휴식', '판정'],
    tot: '7일 합계', restW: '7일 휴식', workW: '7일 근무', minR: '24시간 최소 휴식', viol: '위반 건수', allok: '모든 기준 충족', h: '시간', pass: '✅', fail: '❌',
    c24: '24시간 구간별 휴식', c24y: '휴식 (시간)', c24x: '구간 끝', c24s: '직전 24시간 휴식', lim10: '최소 10시간 미만', worst: '최저', breach: '위반 구간',
    c24h: '각 점은 그 시각에 끝나는 24시간 동안의 휴식이에요. 차트를 누르면 해당 24시간이 격자에 주황색 밑줄로 표시돼요.',
    c7: '7일 누적 휴식', c7s: '누적 휴식', c7p: '77시간 페이스 (하루 11시간)', c7y: '누적 휴식 (시간)', c7x: '경과',
    c7h: (r, ok) => ok ? `7일 휴식 ${r}시간으로 77시간 기준을 충족해요.` : `7일 휴식이 ${r}시간이라 77시간 기준에 못 미쳐요.`,
    dayN: (i) => `${i + 1}일차`, end: '끝', periods: '휴식 횟수', cum: '누적 휴식', sum: '일별 요약'
  } : {
    day: (i) => `Day ${i + 1}`, rest: 'Rest', work: 'Work', ok: 'All rest-hour rules are met.',
    r10: (d, h) => `${d}: only ${h} h of rest in a 24-hour period (minimum 10 h).`,
    r77: (h) => `${h} h of rest in the 7-day period (minimum 77 h).`,
    r2: (d) => `${d}: in some 24-hour period the 10 h of rest needs more than 2 rest periods.`,
    r6: (d) => `${d}: some 24-hour period has no rest of at least 6 hours in one block.`,
    r14: (d, h) => `${d}: ${h} h between rest periods (maximum 14 h).`,
    w14: (d, h) => `${d}: ${h} h of work in a 24-hour period (hours-of-work limit 14 h).`,
    w72: (h) => `${h} h of work in 7 days: over the 72 h limit if your flag uses hours of work instead of hours of rest.`,
    cols: ['Day', 'Rest', 'Work', 'Min. rest in any 24 h', 'Best 2 rest periods (min.)', 'Longest rest', 'Rest periods', 'Rest so far', 'Status'],
    tot: '7-day total', restW: 'Rest in 7 days', workW: 'Work in 7 days', minR: 'Least rest in any 24 h', viol: 'issues found', viol1: 'issue found', allok: 'All rules met', h: 'h', pass: '✅', fail: '❌',
    c24: 'Rest in each rolling 24 hours', c24y: 'Rest (h)', c24x: 'Window ending', c24s: 'Rest in the previous 24 h', lim10: 'Below the 10 h minimum', worst: 'Least', breach: 'Breach',
    c24h: 'Each point is the rest in the 24 hours ending at that time. Tap the chart to underline that 24-hour window in orange on the grid.',
    c7: 'Rest over the 7 days', c7s: 'Rest so far', c7p: '77 h pace (11 h a day)', c7y: 'Rest so far (h)', c7x: 'Elapsed',
    c7h: (r, ok) => ok ? `${r} h of rest in 7 days meets the 77 h minimum.` : `${r} h of rest in 7 days is below the 77 h minimum.`,
    dayN: (i) => `Day ${i + 1}`, end: 'end', periods: 'Rest periods', cum: 'Rest so far', sum: 'Day by day'
  };
  const PRE = {
    w4: () => g.map(() => slots([[0, 4], [12, 16]])),
    w4b: () => g.map(() => slots([[4, 8], [16, 20]])),
    w6: () => g.map(() => slots([[0, 6], [12, 18]])),
    day: () => g.map((_, i) => (i < 6 ? slots([[8, 12], [13, 17]]) : new Array(S).fill(0))),
    port: () => g.map((_, i) => (i === 2 || i === 3 ? slots([[6, 22]]) : slots([[0, 4], [12, 16]]))),
    clear: () => g.map(() => new Array(S).fill(0))
  };
  function slots(ranges) { const a = new Array(S).fill(0); ranges.forEach(([s, e]) => { for (let i = s * 2; i < e * 2; i++) a[i] = 1; }); return a; }

  // ---------- grid ----------
  const grid = $('grid');
  const narrow = () => window.matchMedia('(max-width:640px)').matches;
  let isN = null;
  function build() {
    isN = narrow();
    const half = isN ? 2 : 1, per = S / half, hrs = 24 / half;
    grid.className = isN ? 'n' : '';
    let h = `<div class="rh-row rh-head"><span></span>` + Array.from({ length: hrs }, (_, i) => `<b>${String(i).padStart(2, '0')}</b>`).join('') + '<em></em></div>';
    for (let d = 0; d < D; d++) {
      for (let k = 0; k < half; k++) {
        const lab = isN ? (k ? '<small>12-24</small>' : T.day(d) + ' <small>00-12</small>') : T.day(d);
        h += `<div class="rh-row${isN && k ? ' pm' : ''}" data-d="${d}"><span>${lab}</span>`;
        for (let s = k * per; s < (k + 1) * per; s++) h += `<i data-d="${d}" data-s="${s}"></i>`;
        h += k === half - 1 ? `<em id="rh${d}"></em></div>` : '<em></em></div>';
      }
    }
    grid.innerHTML = h;
    if (isN) grid.querySelectorAll('.rh-head b').forEach((x, i) => (x.textContent = i % 2 ? '' : String(i).padStart(2, '0') + '/' + (i + 12)));
  }
  window.addEventListener('resize', () => { if (narrow() !== isN) { build(); paint(); check(); } });
  function paint() {
    grid.querySelectorAll('i').forEach((c) => c.classList.toggle('w', !!g[c.dataset.d][c.dataset.s]));
  }
  let mode = null;
  const cellAt = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.matches && el.matches('#grid i') ? el : null; };
  grid.addEventListener('pointerdown', (e) => {
    const c = cellAt(e); if (!c) return; e.preventDefault();
    mode = g[c.dataset.d][c.dataset.s] ? 0 : 1; set(c);
  });
  window.addEventListener('pointermove', (e) => { if (mode === null) return; const c = cellAt(e); if (c) set(c); });
  window.addEventListener('pointerup', () => { if (mode !== null) { mode = null; winEnd = null; check(); } });
  function set(c) { const d = +c.dataset.d, s = +c.dataset.s; if (g[d][s] !== mode) { g[d][s] = mode; c.classList.toggle('w', !!mode); } }

  // ---------- rules ----------
  function check() {
    const flat = g.flat(), N = flat.length, issues = [], dayBad = new Array(D).fill(false), rows = [];
    const bad = new Set();
    // runs (rest or work) on the whole week
    const runs = []; let st = 0;
    for (let i = 1; i <= N; i++) if (i === N || flat[i] !== flat[st]) { runs.push({ v: flat[st], s: st, e: i }); st = i; }
    let min24 = Infinity, max24w = 0, cumR = 0;
    for (let d = 0; d < D; d++) {
      const a = g[d], restH = a.filter((x) => !x).length / 2;
      // rolling 24 h windows starting in this day (the last day only checks its own calendar day)
      let minR = Infinity, maxW = 0, minTop2 = Infinity, minTop1 = Infinity;
      for (let s0 = d * S; s0 < (d + 1) * S; s0++) {
        if (s0 + S > N && s0 !== d * S) break;
        const e0 = Math.min(s0 + S, N), len = e0 - s0;
        let r = 0; for (let k = s0; k < e0; k++) r += flat[k] ? 0 : 1;
        const pcs = runs.filter((q) => !q.v && q.e > s0 && q.s < e0).map((q) => (Math.min(q.e, e0) - Math.max(q.s, s0)) / 2).sort((x, y) => y - x); // only the part inside this 24 h window counts
        const top2 = (pcs[0] || 0) + (pcs[1] || 0);
        if (len === S) { minR = Math.min(minR, r / 2); maxW = Math.max(maxW, (S - r) / 2); }
        minTop2 = Math.min(minTop2, top2); minTop1 = Math.min(minTop1, pcs[0] || 0);
      }
      const dr = runs.filter((r) => !r.v && r.e > d * S && r.s < (d + 1) * S);
      const longest = dr.reduce((m, r) => Math.max(m, (r.e - r.s) / 2), 0);
      const work = runs.filter((r) => r.v && r.e > d * S && r.s < (d + 1) * S);
      const maxGap = work.reduce((m, r) => Math.max(m, (r.e - r.s) / 2), 0);
      const name = T.day(d); let okd = true;
      if (isFinite(minR) && minR < 10) { issues.push(T.r10(name, f(minR, 1))); okd = false; }
      if ((!isFinite(minR) || minR >= 10) && minTop2 < 10) { issues.push(T.r2(name)); okd = false; }
      if (minTop1 < 6) { issues.push(T.r6(name)); okd = false; }
      if (maxGap > 14) { issues.push(T.r14(name, f(maxGap, 1))); okd = false; }
      if (isFinite(minR)) { min24 = Math.min(min24, minR); max24w = Math.max(max24w, maxW); }
      dayBad[d] = !okd;
      cumR += restH;
      const nPer = dr.length;
      rows.push(`<tr${okd ? '' : ' class="rh-bad"'}><td>${name}</td><td class="num">${f(restH, 1)}</td><td class="num">${f(24 - restH, 1)}</td><td class="num">${isFinite(minR) ? f(minR, 1) : '–'}</td><td class="num">${f(Math.min(minTop2, 24), 1)}</td><td class="num">${f(longest, 1)}</td><td class="num">${nPer}</td><td class="num">${f(cumR, 1)}</td><td class="num">${okd ? T.pass : T.fail}</td></tr>`);
      $('rh' + d).textContent = okd ? '✓' : '!'; $('rh' + d).className = okd ? 'ok' : 'bad';
    }
    const rest7 = flat.filter((x) => !x).length / 2, work7 = 168 - rest7;
    if (rest7 < 77) issues.unshift(T.r77(f(rest7, 1)));
    const notes = [];
    if (max24w > 14) notes.push(T.w14('', f(max24w, 1)).replace(/^: /, ''));
    if (work7 > 72) notes.push(T.w72(f(work7, 1)));
    let h = '<div class="grid kpis">' + NT.stat(issues.length ? T.fail + ' ' + issues.length : T.pass, issues.length ? (issues.length === 1 && T.viol1 ? T.viol1 : T.viol) : T.allok, true) +
      NT.stat(f(rest7, 1) + ' ' + T.h, T.restW + ' (≥ 77)') + NT.stat(f(work7, 1) + ' ' + T.h, T.workW) + NT.stat(f(min24, 1) + ' ' + T.h, T.minR + ' (≥ 10)') + '</div>';
    h += issues.length ? `<div class="msg" style="margin-top:12px"><ul style="margin:0;padding-left:18px">${issues.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : `<p style="margin-top:12px">✅ ${T.ok}</p>`;
    if (notes.length) h += `<p class="hint">${notes.join(' ')}</p>`;
    h += `<div class="rh-charts"><div><h3>${T.c24}</h3><div id="rhC24"></div><p class="hint">${T.c24h}</p></div>`;
    h += `<div><h3>${T.c7}</h3><div id="rhC7"></div><p class="hint">${T.c7h(f(rest7, 1), rest7 >= 77)}</p></div></div>`;
    h += `<h3>${T.sum}</h3><div class="tablewrap rh-tab" style="margin-top:6px"><table><tr>${T.cols.map((c, i) => `<th${i ? ' class="num"' : ''}>${c}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
    $('out').innerHTML = h;
    charts(flat, rest7);
    history.replaceState(null, '', '#g=' + g.map((a) => parseInt(a.join(''), 2).toString(36)).join('.'));
  }
  // ---------- charts ----------
  let winEnd = null; // slot index where the highlighted 24 h window ends
  const xf = (x) => { if (x >= 168 - 1e-9 && x % 24 === 0) return T.end; const d = Math.floor(x / 24), hh = x - d * 24; return hh === 0 ? T.dayN(d) : `${T.dayN(d)} ${String(Math.floor(hh)).padStart(2, '0')}:${hh % 1 ? '30' : '00'}`; };
  function markWin() {
    grid.querySelectorAll('i.rh-win').forEach((c) => c.classList.remove('rh-win'));
    if (winEnd == null) return;
    grid.querySelectorAll('i').forEach((c) => { const k = +c.dataset.d * S + +c.dataset.s; if (k >= winEnd - S && k < winEnd) c.classList.add('rh-win'); });
  }
  function charts(flat, rest7) {
    const N = flat.length, pts = [], bad = [];
    let r = 0; for (let k = 0; k < S; k++) r += flat[k] ? 0 : 1;
    let worst = null;
    for (let t = S; t <= N; t++) {
      if (t > S) r += (flat[t - 1] ? 0 : 1) - (flat[t - 1 - S] ? 0 : 1);
      const x = t / 2, v = r / 2; pts.push([x, v]);
      if (!worst || v < worst[1]) worst = [x, v, t];
      if (v < 10) { const l = bad[bad.length - 1]; if (l && l.x1 === x - 0.5) l.x1 = x; else bad.push({ x0: x, x1: x, color: '#c62828' }); }
    }
    bad.forEach((b) => { b.x0 -= 0.25; b.x1 += 0.25; });
    if (winEnd == null || winEnd < S || winEnd > N) winEnd = worst[2];
    const dayTicks = [24, 48, 72, 96, 120, 144, 168];
    NTChart.line($('rhC24'), {
      series: [{ name: T.c24s, points: pts, color: NTChart.C[0] }],
      xMin: 24, xMax: 168, yMin: 0, yMax: 24, xTicks: dayTicks, xFmt: xf, yFmt: (v) => f(v, v % 1 ? 1 : 0),
      xLabel: T.c24x, yLabel: T.c24y, height: 240,
      bands: [{ y0: 0, y1: 10, color: '#c62828', label: T.lim10 }], xbands: bad,
      dots: [{ x: worst[0], y: worst[1], label: `${T.worst} ${f(worst[1], 1)} ${T.h}`, color: worst[1] < 10 ? '#c62828' : '#0b2545' }],
      markers: [{ x: winEnd / 2 }], title: T.c24,
      onPick: (x) => { winEnd = Math.max(S, Math.min(N, Math.round(x * 2))); markWin(); charts(flat, rest7); }
    });
    // cumulative rest vs 77 h pace
    const cp = [[0, 0]]; let c = 0;
    for (let k = 0; k < N; k++) { const nc = c + (flat[k] ? 0 : 0.5); if ((flat[k] ? 1 : 0) !== (flat[k - 1] ? 1 : 0) || k === 0) cp.push([k / 2, c]); c = nc; }
    cp.push([N / 2, c]);
    NTChart.line($('rhC7'), {
      series: [{ name: T.c7s, points: cp, color: NTChart.C[0], area: true }, { name: T.c7p, points: [[0, 0], [168, 77]], color: '#5b6b7f', dash: true }],
      xMin: 0, xMax: 168, yMin: 0, xTicks: [0].concat(dayTicks), xFmt: xf, yFmt: (v) => f(v, v % 1 ? 1 : 0),
      xLabel: T.c7x, yLabel: T.c7y, height: 220,
      dots: [{ x: 168, y: rest7, label: `${f(rest7, 1)} ${T.h}`, color: rest7 < 77 ? '#c62828' : '#0b2545' }], title: T.c7
    });
    markWin();
  }
  function load() {
    const m = location.hash.match(/g=([0-9a-z.]+)/);
    if (!m) return false;
    const parts = m[1].split('.'); if (parts.length !== D) return false;
    g = parts.map((p) => { const b = parseInt(p, 36).toString(2).padStart(S, '0').slice(-S); return b.split('').map(Number); });
    return true;
  }
  document.querySelectorAll('[data-pre]').forEach((b) => b.addEventListener('click', () => { g = PRE[b.dataset.pre](); winEnd = null; paint(); check(); }));
  build();
  if (!load()) g = PRE.w4();
  paint(); check();
  NT.share($('share'));
})();
