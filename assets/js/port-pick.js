/* Port search box shared by the live-data tools: English and Korean names, codes, country names and aliases,
   Korean initial consonants, keyboard and touch.
   NTPick(input, { items: [{ k, en, ko, cc, sub, alt: [..] }], onPick(item), none }) */
window.NTPick = (function () {
  const ko = document.documentElement.lang === 'ko', CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cho = (x) => [...x].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch; }).join('').replace(/ /g, '');
  const flag = (cc) => String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0)));
  const ALIAS = { US: 'usa united states america 미국', GB: 'uk united kingdom britain england 영국', AE: 'uae emirates 아랍에미리트', NL: 'holland netherlands 네덜란드', KR: 'south korea korea 한국 대한민국', TR: 'turkey turkiye 튀르키예 터키', CN: 'china 중국', JP: 'japan 일본', BR: 'brazil 브라질', IN: 'india 인도', AU: 'australia 호주', DE: 'germany 독일', SG: 'singapore 싱가포르', ZA: 'south africa 남아공', SA: 'saudi arabia 사우디', VN: 'vietnam 베트남', ID: 'indonesia 인도네시아', ES: 'spain 스페인', IT: 'italy 이탈리아', FR: 'france 프랑스', CA: 'canada 캐나다', MX: 'mexico 멕시코', AR: 'argentina 아르헨티나', EG: 'egypt 이집트', TW: 'taiwan 대만', TH: 'thailand 태국', MY: 'malaysia 말레이시아', PH: 'philippines 필리핀', RU: 'russia 러시아', PL: 'poland 폴란드', GR: 'greece 그리스', CL: 'chile 칠레', PE: 'peru 페루', CO: 'colombia 콜롬비아', NG: 'nigeria 나이지리아', KE: 'kenya 케냐', PT: 'portugal 포르투갈', BE: 'belgium 벨기에', SE: 'sweden 스웨덴', NO: 'norway 노르웨이', DK: 'denmark 덴마크', NZ: 'new zealand 뉴질랜드', OM: 'oman 오만', QA: 'qatar 카타르', KW: 'kuwait 쿠웨이트', PK: 'pakistan 파키스탄', BD: 'bangladesh 방글라데시', LK: 'sri lanka 스리랑카', MA: 'morocco 모로코', PA: 'panama 파나마' };
  function score(q, t, ch) {
    if (t === q) return 100;
    if (t.startsWith(q)) return 85;
    if ((' ' + t).includes(' ' + q)) return 72;
    if (/^[ㄱ-ㅎ]+$/.test(q)) return ch.startsWith(q) ? 65 : ch.includes(q) ? 45 : 0;
    return q.length > 2 && t.includes(q) ? 50 : 0;
  }
  // one or two typing mistakes (missing, extra, wrong or swapped letters), only when nothing else matches
  function near(q, t) {
    const lim = q.length > 6 ? 2 : 1; let best = 9;
    t.split(' ').concat(t).forEach((w) => {
      if (Math.abs(w.length - q.length) > lim) return;
      const d = [...Array(q.length + 1)].map((_, i) => [i]); for (let j = 1; j <= w.length; j++) d[0][j] = j;
      for (let i = 1; i <= q.length; i++) for (let j = 1; j <= w.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (q[i - 1] === w[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && q[i - 1] === w[j - 2] && q[i - 2] === w[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
      best = Math.min(best, d[q.length][w.length]);
    });
    return best <= lim ? 40 - best * 10 : 0;
  }
  return function (inp, o) {
    const name = (x) => (ko ? x.ko : x.en), idx = [];
    o.items.forEach((x) => {
      [x.en, x.ko].concat(x.alt || []).forEach((t) => idx.push({ x, t: norm(t), w: 0 }));
      idx.push({ x, t: x.k.toLowerCase(), w: 1 });
      if (x.cc) idx.push({ x, t: norm(ALIAS[x.cc] || ''), w: 2 }, { x, t: x.cc.toLowerCase(), w: 2 });
      if (x.st) idx.push({ x, t: norm(x.st), w: 1 });
    });
    idx.forEach((e) => (e.ch = cho(e.t)));
    const box = document.createElement('div'); box.className = 'ph-sugg'; box.hidden = true; box.id = inp.id + 'Sug'; box.setAttribute('role', 'listbox');
    inp.parentNode.appendChild(box);
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-controls', box.id); inp.setAttribute('aria-expanded', 'false');
    let hits = [], hi = 0, cur = null;
    const close = () => { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); };
    function open() {
      const q = norm(inp.value), best = new Map();
      if (q) idx.forEach((e) => { let s = score(q, e.t, e.ch); if (!s) return; s -= e.w * 4; if (!best.has(e.x) || s > best.get(e.x)) best.set(e.x, s); });
      if (q.length > 3 && !best.size) idx.forEach((e) => { const s = near(q, e.t); if (s && s > (best.get(e.x) || 0)) best.set(e.x, s); });
      hits = q ? [...best].sort((a, b) => b[1] - a[1] || name(a[0]).localeCompare(name(b[0]))).map((a) => a[0]).slice(0, 8) : o.items.slice(0, 8);
      hi = 0;
      box.innerHTML = hits.length ? hits.map((x, i) => `<button type="button" role="option" data-i="${i}" class="${i ? '' : 'on'}"><span class="fl">${x.cc ? flag(x.cc) : '⚓'}</span><b>${esc(name(x))}</b><small>${esc(x.sub || (ko ? x.en : ''))}</small></button>`).join('') : `<div class="ph-nores">${o.none}</div>`;
      box.hidden = false; inp.setAttribute('aria-expanded', 'true');
    }
    function pick(x) { cur = x; inp.value = name(x); close(); o.onPick(x); }
    inp.addEventListener('input', open);
    inp.addEventListener('focus', () => { inp.select(); });
    inp.addEventListener('click', () => { if (box.hidden) { const v = inp.value; if (cur && v === name(cur)) { inp.value = ''; open(); inp.value = v; inp.select(); } else open(); } });
    inp.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { close(); return; }
      if (box.hidden || !hits.length) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); hi = (hi + (ev.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; [...box.children].forEach((b, i) => b.classList.toggle('on', i === hi)); }
      if (ev.key === 'Enter') { ev.preventDefault(); pick(hits[hi]); }
    });
    box.addEventListener('mousedown', (ev) => ev.preventDefault());
    box.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-i]'); if (b) pick(hits[+b.dataset.i]); });
    inp.addEventListener('blur', () => setTimeout(() => { close(); if (cur) inp.value = name(cur); }, 180));
    return { set(k) { const x = o.items.find((e) => e.k === k); if (x) { cur = x; inp.value = name(x); } return x; }, flag };
  };
})();
/* Port-local time without a library: wall-clock strings (YYYY-MM-DDTHH:MM) in an IANA time zone <-> UTC ms */
window.NTTz = {
  _f: {},
  wall(ms, tz) {
    const f = this._f[tz] || (this._f[tz] = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));
    const p = {}; f.formatToParts(new Date(ms)).forEach((x) => (p[x.type] = x.value));
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  },
  ms(wall, tz) {
    const g = Date.parse(wall + (wall.length < 11 ? 'T00:00' : '') + 'Z'); if (!isFinite(g)) return NaN;
    let t = g; for (let i = 0; i < 3; i++) t += g - Date.parse(this.wall(t, tz) + 'Z');
    return t;
  }
};
