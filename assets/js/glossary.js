/* Shipping glossary: live search (English, Korean, aliases, Korean initials, then definitions), category chips,
   starred terms saved on this device (nt_gl_my), # links to one term, and small converters inside some terms. */
(function () {
  const ko = document.documentElement.lang === 'ko';
  const $ = (id) => document.getElementById(id);
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const norm = (x) => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const items = [...document.querySelectorAll('.gs-t')].map((el) => ({ el, id: el.id, c: el.dataset.c, k: el.dataset.k, ch: el.dataset.ch || '', d: norm(el.querySelector('.gs-d').textContent) }));
  const secs = [...document.querySelectorAll('.gs-sec')];
  const inp = $('glFind'), cnt = $('glCount'), none = $('glNone'), myBtn = $('glMyBtn'), myN = $('glMyN'), saved = $('glSaved');
  const chips = [...document.querySelectorAll('#glCats button')];
  const T = ko ? {
    all: (n) => `용어 ${n}개`, some: (v, n) => `${n}개 중 ${v}개`, defs: (q) => `"${q}"라는 이름의 용어는 없어요. 설명에 이 말이 들어간 용어:`, my: '별표한 용어가 아직 없어요. 용어 옆 ☆을 누르세요.',
  } : {
    all: (n) => `${n} terms`, some: (v, n) => `${v} of ${n} terms`, defs: (q) => `No term is called "${q}". Terms whose definition mentions it:`, my: 'No starred terms yet. Tap ☆ next to a term.',
  };
  let cat = '', my;
  try { my = new Set(JSON.parse(localStorage.getItem('nt_gl_my') || '[]')); } catch (e) { my = new Set(); }

  function apply() {
    const raw = inp.value.trim(), q = norm(raw), jamo = /^[ㄱ-ㅎ]+$/.test(q.replace(/ /g, ''));
    const inCat = (it) => !cat || (cat === 'my' ? my.has(it.id) : it.c === cat);
    let vis = items.filter((it) => inCat(it) && (!q || it.k.includes(q) || (jamo && (' ' + it.ch).includes(' ' + q.replace(/ /g, '')))));
    let viaDef = false;
    if (q && !vis.length) { vis = items.filter((it) => inCat(it) && it.d.includes(q)); viaDef = vis.length > 0; }
    const on = new Set(vis.map((it) => it.id));
    items.forEach((it) => { it.el.hidden = !on.has(it.id); });
    secs.forEach((s) => { s.hidden = !s.querySelector('.gs-t:not([hidden])'); });
    none.hidden = vis.length > 0;
    if (!vis.length && cat === 'my' && !q) { none.hidden = false; none.textContent = T.my; }
    cnt.textContent = viaDef ? T.defs(raw) : (vis.length === items.length ? T.all(items.length) : T.some(vis.length, items.length));
  }
  function setCat(c) { cat = c; chips.forEach((b) => b.classList.toggle('on', b.dataset.c === c)); apply(); }
  function paintStars() {
    items.forEach((it) => { const b = it.el.querySelector('.gs-star'), s = my.has(it.id); b.setAttribute('aria-pressed', s); b.textContent = s ? '★' : '☆'; });
    myN.textContent = my.size; myBtn.hidden = !my.size && cat !== 'my'; saved.hidden = !my.size;
  }
  let tm;
  inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(apply, 120); });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); apply(); const f = items.find((it) => !it.el.hidden); if (f) { scrollToEl(f.el, true); flash(f.el); inp.blur(); } }
    if (e.key === 'Escape') { inp.value = ''; apply(); }
  });
  chips.forEach((b) => b.addEventListener('click', () => { setCat(b.dataset.c === cat && b.dataset.c ? '' : b.dataset.c); const s0 = document.querySelector('.gs-sec:not([hidden])'); if (s0 && s0.getBoundingClientRect().top < bar.getBoundingClientRect().bottom) scrollToEl(s0); }));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.gs-star'); if (!b) return;
    const id = b.closest('.gs-t').id; my.has(id) ? my.delete(id) : my.add(id);
    try { localStorage.setItem('nt_gl_my', JSON.stringify([...my])); } catch (er) { /* private mode */ }
    paintStars(); if (cat === 'my') apply();
    if (window.gtag) gtag('event', 'glossary_star', { term: id });
  });
  // a "See also" or title link to a term that is filtered out: clear the filter first
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.gs-t a[href^="#"]'); if (!a) return;
    const it = items.find((x) => '#' + x.id === a.getAttribute('href')); if (!it) return;
    if (it.el.hidden) { inp.value = ''; setCat(''); }
    e.preventDefault(); history.pushState(null, '', '#' + it.id); flash(it.el); scrollToEl(it.el, true);
  });
  function flash(el) { items.forEach((x) => x.el.classList.remove('hit')); el.classList.add('hit'); }
  const bar = document.querySelector('.gs-bar');
  function scrollToEl(el, smooth) { const y = el.getBoundingClientRect().top + scrollY - bar.getBoundingClientRect().height - (parseFloat(getComputedStyle(bar).top) || 0) - 12; scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' }); }
  function goHash() {
    const id = decodeURIComponent(location.hash.slice(1)); const it = items.find((x) => x.id === id); if (!it) return;
    if (it.el.hidden) { inp.value = ''; setCat(''); }
    flash(it.el); requestAnimationFrame(() => scrollToEl(it.el));
  }
  window.addEventListener('hashchange', goHash);

  // ---------- small converters inside some terms ----------
  const nf = (x, d) => (isFinite(x) ? x.toLocaleString(ko ? 'ko-KR' : 'en-US', { maximumFractionDigits: d === undefined ? 2 : d }) : '–');
  const CV = {
    kn: { a: ['knots', '노트', 12], f: (v) => `= ${nf(v * 1.852)} km/h · ${nf(v * 1.150779)} mph · ${nf(v * 0.514444)} m/s` },
    nm: { a: ['nm', '해리', 100], f: (v) => `= ${nf(v * 1.852)} km · ${nf(v * 1.150779)} ${ko ? '마일' : 'statute miles'}` },
    cable: { a: ['cables', '케이블', 5], f: (v) => `= ${nf(v * 185.2, 0)} m · ${nf(v / 10)} nm` },
    fathom: { a: ['fathoms', '패덤', 10], f: (v) => `= ${nf(v * 1.8288)} m · ${nf(v * 6, 0)} ft` },
    teu: { a: ['TEU', 'TEU', 24000], f: (v) => `= ${nf(v / 2, 0)} FEU · ${ko ? '20피트 내부 용적 합계 약' : 'about'} ${nf(v * 33.2, 0)} m³${ko ? '' : ' of 20 ft box space'}` },
    cbm: { a: ['m³', 'm³', 28], f: (v) => `= ${nf(v * 35.3147, 0)} ft³ · ${ko ? '20피트의' : ''} ${nf(v / 33.2 * 100, 0)}%${ko ? '' : ' of a 20 ft'} · ${ko ? '40피트 HC의' : ''} ${nf(v / 76.3 * 100, 0)}%${ko ? '' : ' of a 40 ft HC'}` },
    bbl: { a: ['barrels', '배럴', 2000000], f: (v) => `= ${nf(v * 0.158987, 0)} m³ · ${nf(v * 42, 0)} US gal · ${ko ? '원유 약' : 'about'} ${nf(v / 7.33, 0)} t${ko ? '' : ' of crude'}` },
    lt: { a: ['long tons', '롱톤', 1000], f: (v) => `= ${nf(v * 1.016047)} t · ${nf(v * 1.12)} ${ko ? '쇼트톤' : 'short tons'}` },
    hullspeed: { a: ['m waterline', 'm 수선 길이', 10], f: (v) => `→ ${ko ? '선체 속도 약' : 'hull speed about'} ${nf(2.43 * Math.sqrt(v), 1)} kn (${nf(v * 3.28084, 1)} ft)` },
    froude: { a: ['kn', '노트', 14], b: ['m long', 'm 길이', 120], f: (v, w) => { const fn = v * 0.514444 / Math.sqrt(9.81 * w); return `→ Fn = ${nf(fn, 3)} ${fn > 0.3 ? (ko ? '(조파 저항 급증 구간)' : '(wave resistance climbing fast)') : ''}`; } },
  };
  document.querySelectorAll('.gs-conv').forEach((box) => {
    const c = CV[box.dataset.conv]; if (!c) return;
    const mk = (x) => { const i = document.createElement('input'); i.type = 'number'; i.min = '0'; i.step = 'any'; i.value = x[2]; i.inputMode = 'decimal'; i.setAttribute('aria-label', ko ? x[1] : x[0]); return i; };
    const i1 = mk(c.a), i2 = c.b ? mk(c.b) : null, o = document.createElement('output');
    box.append(i1, document.createTextNode(ko ? c.a[1] : c.a[0]));
    if (i2) box.append(i2, document.createTextNode(ko ? c.b[1] : c.b[0]));
    box.append(o);
    const run = () => { o.textContent = c.f(parseFloat(i1.value), i2 ? parseFloat(i2.value) : 0); };
    [i1, i2].forEach((i) => i && i.addEventListener('input', run)); run();
  });

  paintStars(); apply(); if (location.hash.length > 1) goHash();
})();
