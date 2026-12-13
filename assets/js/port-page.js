/* Port pages (/ports/<slug>/): live local time, today's status and the next 30 days of public holidays and
   weekends in the port's own time zone; on /ports/ the directory search and "my ports" row.
   Data: assets/holidays/<cc>.json (python-holidays), saved ports in localStorage nt_pw_my (shared with Port Week Ahead). */
(function () {
  const ko = document.documentElement.lang === 'ko', loc = ko ? 'ko-KR' : 'en-GB';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let MY = []; try { MY = JSON.parse(localStorage.getItem('nt_pw_my') || '[]'); } catch (e) { MY = []; }
  const saveMy = () => { try { localStorage.setItem('nt_pw_my', JSON.stringify(MY)); } catch (e) {} };
  const track = (n, p) => { try { window.ntTrack && ntTrack(n, p); } catch (e) {} };

  /* ---------- directory page ---------- */
  const R = $('ppRoot');
  if (!R) {
    const q = $('ppFind'); if (!q) return;
    const links = [...document.querySelectorAll('.ph-dir a[data-k]')];
    const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
    const cho = (x) => [...x].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch; }).join('');
    const norm = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ ]+/g, ' ').replace(/\s+/g, ' ').trim();
    links.forEach((a) => { a._k = norm(a.dataset.k); a._c = cho(a.dataset.k); });
    const none = $('ppNone');
    const run = () => {
      const v = norm(q.value), isCho = /^[ㄱ-ㅎ]+$/.test(v.replace(/ /g, ''));
      let n = 0;
      links.forEach((a) => { const hit = !v || (isCho ? a._c.replace(/ /g, '').includes(v.replace(/ /g, '')) : v.split(' ').every((w) => a._k.includes(w))); a.hidden = !hit; if (hit) n++; });
      document.querySelectorAll('.pp-reg').forEach((s) => { s.hidden = !s.querySelector('a:not([hidden])'); });
      if (none) none.hidden = n > 0;
      if (v && n === 1 && q._enter) { location.href = links.find((a) => !a.hidden).href; }
      q._enter = false;
    };
    q.addEventListener('input', run);
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const f = links.find((a) => !a.hidden); if (q.value && f) location.href = f.href; } });
    // saved ports first
    const myBox = $('ppMy');
    if (myBox) {
      const mine = MY.map((k) => links.find((a) => a.dataset.p === k)).filter(Boolean);
      if (mine.length) {
        myBox.innerHTML = '<b>' + (ko ? '★ 내 항구' : '★ My ports') + '</b> ' + mine.map((a) => `<a class="chip" href="${a.href}">${esc(a.firstChild.textContent.trim())}</a>`).join('') +
          `<small class="nt-saved">💾 ${ko ? '이 기기에 저장됨 (항구 2주 일정과 같이 써요)' : 'Saved on this device (shared with Port Week Ahead)'}</small>`;
        myBox.hidden = false;
      }
    }
    return;
  }

  /* ---------- one port ---------- */
  const K = R.dataset.k, cc = R.dataset.cc, tz = R.dataset.tz, BASE = R.dataset.hroot;
  try { const m = location.pathname.match(/\/ports\/([a-z0-9-]+)\/$/); if (m) localStorage.setItem('nt_last_port', JSON.stringify({ s: m[1], en: R.dataset.en, ko: R.dataset.ko })); } catch (e) {}
  const hn = (n) => (ko && window.holKo ? window.holKo(n, cc) : n);
  const T = ko ? {
    work: '평일(근무일)', wkend: '주말', none: '자료 없음', inD: (n) => (n === 0 ? '오늘' : n === 1 ? '내일' : `${n}일 뒤`),
    ahead: (h) => `내 시간보다 ${h} 빠름`, behind: (h) => `내 시간보다 ${h} 느림`, same: '내 시간과 같음', hr: (h) => (h % 1 ? h.toFixed(1) : h) + '시간',
    list: '앞으로 30일의 공휴일', noHol: '앞으로 30일 동안 공휴일이 없어요. 주말만 쉬어요.', err: '공휴일 자료를 불러오지 못했어요.',
    save: '☆ 내 항구에 저장', saved: '★ 저장됨 · 내 항구 2주 일정 보기 →', savedNote: '💾 이 기기에 저장됐어요. 항구 2주 일정과 같이 써요.',
    wdays: (n) => `앞으로 14일 중 근무일 ${n}일`, long: (n) => `${n}일 연속 휴무`,
  } : {
    work: 'Working day', wkend: 'Weekend', none: 'No data', inD: (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`),
    ahead: (h) => `${h} ahead of you`, behind: (h) => `${h} behind you`, same: 'Same as your time', hr: (h) => (h % 1 ? h.toFixed(1) : h) + ' h',
    list: 'Public holidays in the next 30 days', noHol: 'No public holidays in the next 30 days, only weekends.', err: 'Could not load the holiday data.',
    save: '☆ Save to my ports', saved: '★ Saved · see my ports\' next two weeks →', savedNote: '💾 Saved on this device. Port Week Ahead uses the same list.',
    wdays: (n) => `${n} working days in the next 14`, long: (n) => `${n} days off in a row`,
  };

  // date helpers in the port's zone
  const fmtYMD = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });
  const ymdTz = (d) => fmtYMD.format(d);
  const addD = (ymd, n) => { const d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const dow = (ymd) => new Date(ymd + 'T12:00:00Z').getUTCDay();
  const rng = (a, b) => (a.slice(0, 7) === b.slice(0, 7) ? (ko ? `${+a.slice(5, 7)}월 ${+a.slice(8)}~${+b.slice(8)}일` : `${+a.slice(8)}–${+b.slice(8)} ${label(a, { month: 'short' })}`)
    : `${label(a, { day: 'numeric', month: 'short' })} – ${label(b, { day: 'numeric', month: 'short' })}`);
  const label = (ymd, o) => new Date(ymd + 'T12:00:00Z').toLocaleDateString(loc, Object.assign({ timeZone: 'UTC' }, o));
  function offsetMin(d) {
    const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
      .formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    return Math.round((Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute) - (d.getTime() - d.getSeconds() * 1000 - d.getMilliseconds())) / 60000);
  }
  const fmtTime = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false });
  const fmtDay = new Intl.DateTimeFormat(loc, { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' });
  function tick() {
    const now = new Date(), off = offsetMin(now), mine = -now.getTimezoneOffset(), diff = (off - mine) / 60;
    const sign = off >= 0 ? '+' : '−', a = Math.abs(off);
    $('ppTime').textContent = fmtTime.format(now);
    $('ppTz').innerHTML = esc(`${fmtDay.format(now)} · UTC${sign}${Math.floor(a / 60)}${a % 60 ? ':' + String(a % 60).padStart(2, '0') : ''}`) + '<br>' +
      esc(Math.abs(diff) < 0.01 ? T.same : diff > 0 ? T.ahead(T.hr(diff)) : T.behind(T.hr(-diff)));
  }
  tick(); setInterval(tick, 30000);

  // save toggle (same list as Port Week Ahead)
  const star = $('ppStar');
  function drawStar() {
    if (!star) return;
    const on = MY.includes(K);
    star.textContent = on ? T.saved : T.save;
    star.classList.toggle('ghost', on);
    const n = $('ppSaved'); if (n) n.hidden = !on;
  }
  if (star) {
    star.addEventListener('click', (e) => {
      if (MY.includes(K)) return; // second tap follows the link to Port Week Ahead
      e.preventDefault(); MY.push(K); saveMy(); drawStar(); track('pp_save_port', { port: K });
    });
    drawStar();
  }

  // holidays
  fetch(BASE + cc.toLowerCase() + '.json').then((r) => r.json()).then((J) => {
    const WE = J.weekend || [0, 6], H = {};
    Object.values(J.years || {}).forEach((ys) => ys.forEach((h) => { const n = cc === 'KR' && ko && h[2] ? h[2] : hn(h[1]); (H[h[0]] = H[h[0]] || []).push(n); }));
    const today = ymdTz(new Date());
    const kind = (d) => (H[d] ? 'ho' : WE.includes(dow(d)) ? 'we' : 'wk');
    // today and next holiday
    const tk = kind(today);
    $('ppToday').textContent = tk === 'ho' ? H[today][0] : tk === 'we' ? T.wkend : T.work;
    if (tk === 'ho') $('ppToday').parentNode.classList.add('pp-off');
    let nx = null; for (let i = 1; i < 400; i++) { const d = addD(today, i); if (H[d]) { nx = [d, i]; break; } }
    if (nx) {
      $('ppNext').textContent = label(nx[0], { day: 'numeric', month: 'short' }) + ' · ' + T.inD(nx[1]);
      $('ppNextL').textContent = H[nx[0]][0];
    } else { $('ppNext').textContent = T.none; }
    // calendar: Monday of this week, five weeks
    const start = addD(today, -((dow(today) + 6) % 7)), end = addD(today, 30);
    let h = '<div class="pp-g"><div class="pp-wk">' + [1, 2, 3, 4, 5, 6, 0].map((w) => `<b class="${WE.includes(w) ? 'we' : ''}">${label(addD('2026-12-13', w), { weekday: 'short' })}</b>`).join('') + '</div><div class="pp-days">';
    const hol = [];
    let wd14 = 0;
    for (let i = 0; i < 35; i++) {
      const d = addD(start, i), k = kind(d), past = d < today, out = d > end;
      const m = d.slice(8) === '01' || i === 0 ? `<em>${label(d, { month: 'short' })}</em>` : '';
      const tip = H[d] ? H[d].join(' / ') : k === 'we' ? T.wkend : T.work;
      h += `<span class="${k}${past || out ? ' past' : ''}${d === today ? ' td' : ''}" title="${esc(label(d, { weekday: 'short', day: 'numeric', month: 'short' }) + ': ' + tip)}">${m}${+d.slice(8)}</span>`;
      if (!past && !out && H[d]) hol.push(d);
      if (d >= today && d < addD(today, 14) && k === 'wk') wd14++;
    }
    h += '</div>';
    // longest run of days off in the window (holidays + weekends)
    let run = 0, best = 0, bestStart = null, cur = null;
    for (let i = 0; i <= 30; i++) { const d = addD(today, i); if (kind(d) !== 'wk') { if (!run) cur = d; run++; if (run > best) { best = run; bestStart = cur; } } else run = 0; }
    h += `<p class="pp-note">${T.wdays(wd14)}${best >= 3 ? ` · <b>${T.long(best)}</b> (${rng(bestStart, addD(bestStart, best - 1))})` : ''}</p>`;
    h += `</div><div class="pp-side"><h3>${T.list}</h3>` + (hol.length ? '<ul class="pp-hl">' + hol.map((d) => `<li><b>${esc(label(d, { weekday: 'short', day: 'numeric', month: 'short' }))}</b> ${esc(H[d].join(' / '))} <span class="hint">${T.inD(Math.round((new Date(d) - new Date(today)) / 864e5))}</span></li>`).join('') + '</ul>' : `<p class="hint">${T.noHol}</p>`) + '</div>';
    $('ppCal').innerHTML = h;
  }).catch(() => { $('ppCal').innerHTML = `<p class="hint">${T.err}</p>`; $('ppToday').textContent = T.none; $('ppNext').textContent = T.none; });
})();
