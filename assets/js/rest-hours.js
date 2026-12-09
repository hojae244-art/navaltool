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
    cols: ['날짜', '휴식', '근무', '24시간 중 최소 휴식', '휴식 2회 합계(최소)', '가장 긴 휴식', '판정'],
    tot: '7일 합계', restW: '7일 휴식', workW: '7일 근무', minR: '24시간 최소 휴식', viol: '위반', h: '시간', pass: '✅', fail: '❌'
  } : {
    day: (i) => `Day ${i + 1}`, rest: 'Rest', work: 'Work', ok: 'All rest-hour rules are met.',
    r10: (d, h) => `${d}: only ${h} h of rest in a 24-hour period (minimum 10 h).`,
    r77: (h) => `${h} h of rest in the 7-day period (minimum 77 h).`,
    r2: (d) => `${d}: in some 24-hour period the 10 h of rest needs more than 2 rest periods.`,
    r6: (d) => `${d}: some 24-hour period has no rest of at least 6 hours in one block.`,
    r14: (d, h) => `${d}: ${h} h between rest periods (maximum 14 h).`,
    w14: (d, h) => `${d}: ${h} h of work in a 24-hour period (hours-of-work limit 14 h).`,
    w72: (h) => `${h} h of work in 7 days: over the 72 h limit if your flag uses hours of work instead of hours of rest.`,
    cols: ['Day', 'Rest', 'Work', 'Min. rest in any 24 h', 'Best 2 rest periods (min.)', 'Longest rest', 'Status'],
    tot: '7-day total', restW: 'Rest in 7 days', workW: 'Work in 7 days', minR: 'Least rest in any 24 h', viol: 'Issues', h: 'h', pass: '✅', fail: '❌'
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
    if (isN) grid.querySelectorAll('.rh-head b').forEach((x, i) => (x.textContent = i % 2 ? '' : '+' + i));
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
  window.addEventListener('pointerup', () => { if (mode !== null) { mode = null; check(); } });
  function set(c) { const d = +c.dataset.d, s = +c.dataset.s; if (g[d][s] !== mode) { g[d][s] = mode; c.classList.toggle('w', !!mode); } }

  // ---------- rules ----------
  function check() {
    const flat = g.flat(), N = flat.length, issues = [], dayBad = new Array(D).fill(false), rows = [];
    const bad = new Set();
    // runs (rest or work) on the whole week
    const runs = []; let st = 0;
    for (let i = 1; i <= N; i++) if (i === N || flat[i] !== flat[st]) { runs.push({ v: flat[st], s: st, e: i }); st = i; }
    let min24 = Infinity, max24w = 0;
    for (let d = 0; d < D; d++) {
      const a = g[d], restH = a.filter((x) => !x).length / 2;
      // rolling 24 h windows starting in this day (the last day only checks its own calendar day)
      let minR = Infinity, maxW = 0, minTop2 = Infinity, minTop1 = Infinity;
      for (let s0 = d * S; s0 < (d + 1) * S; s0++) {
        if (s0 + S > N && s0 !== d * S) break;
        const e0 = Math.min(s0 + S, N), len = e0 - s0;
        let r = 0; for (let k = s0; k < e0; k++) r += flat[k] ? 0 : 1;
        const pcs = runs.filter((q) => !q.v && q.e > s0 && q.s < e0).map((q) => (q.e - q.s) / 2).sort((x, y) => y - x);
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
      rows.push(`<tr><td>${name}</td><td class="num">${f(restH, 1)}</td><td class="num">${f(24 - restH, 1)}</td><td class="num">${isFinite(minR) ? f(minR, 1) : '–'}</td><td class="num">${f(Math.min(minTop2, 24), 1)}</td><td class="num">${f(longest, 1)}</td><td class="num">${okd ? T.pass : T.fail}</td></tr>`);
      $('rh' + d).textContent = okd ? '✓' : '!'; $('rh' + d).className = okd ? 'ok' : 'bad';
    }
    const rest7 = flat.filter((x) => !x).length / 2, work7 = 168 - rest7;
    if (rest7 < 77) issues.unshift(T.r77(f(rest7, 1)));
    const notes = [];
    if (max24w > 14) notes.push(T.w14('', f(max24w, 1)).replace(/^: /, ''));
    if (work7 > 72) notes.push(T.w72(f(work7, 1)));
    let h = '<div class="grid kpis">' + NT.stat(issues.length ? T.fail + ' ' + issues.length : T.pass, T.viol, true) +
      NT.stat(f(rest7, 1) + ' ' + T.h, T.restW + ' (≥ 77)') + NT.stat(f(work7, 1) + ' ' + T.h, T.workW) + NT.stat(f(min24, 1) + ' ' + T.h, T.minR + ' (≥ 10)') + '</div>';
    h += issues.length ? `<div class="msg" style="margin-top:12px"><ul style="margin:0;padding-left:18px">${issues.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : `<p style="margin-top:12px">✅ ${T.ok}</p>`;
    if (notes.length) h += `<p class="hint">${notes.join(' ')}</p>`;
    h += `<div class="tablewrap" style="margin-top:12px"><table><tr>${T.cols.map((c, i) => `<th${i ? ' class="num"' : ''}>${c}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
    $('out').innerHTML = h;
    history.replaceState(null, '', '#g=' + g.map((a) => parseInt(a.join(''), 2).toString(36)).join('.'));
  }
  function load() {
    const m = location.hash.match(/g=([0-9a-z.]+)/);
    if (!m) return false;
    const parts = m[1].split('.'); if (parts.length !== D) return false;
    g = parts.map((p) => { const b = parseInt(p, 36).toString(2).padStart(S, '0').slice(-S); return b.split('').map(Number); });
    return true;
  }
  document.querySelectorAll('[data-pre]').forEach((b) => b.addEventListener('click', () => { g = PRE[b.dataset.pre](); paint(); check(); }));
  build();
  if (!load()) g = PRE.w4();
  paint(); check();
  NT.share($('share'));
})();
