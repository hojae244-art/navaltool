/* NavalTool shared UI: mobile menu, live recalculation, friendly messages. */
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('header.site nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  if (btn && nav) document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
  // Header lane menus: tap or Enter opens one, a tap elsewhere or Escape closes it.
  var dds = [].slice.call(document.querySelectorAll('header.site .dd'));
  function shut(except) { dds.forEach(function (d) { if (d !== except) { d.classList.remove('open'); d.querySelector('.ddb').setAttribute('aria-expanded', 'false'); } }); }
  dds.forEach(function (d) {
    var b = d.querySelector('.ddb');
    b.addEventListener('click', function () { var o = d.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); shut(d); });
  });
  if (dds.length) {
    document.addEventListener('click', function (e) { if (!e.target.closest('header.site .dd')) shut(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = document.querySelector('header.site .dd.open'); shut(); if (o) o.querySelector('.ddb').focus(); } });
  }
  // Port / list boxes: select the old text on focus so typing replaces it.
  document.addEventListener('focusin', function (e) { var el = e.target; if (el.tagName === 'INPUT' && el.getAttribute('list') && el.value) { try { el.select(); } catch (x) {} } });
  // Live update: any container with data-live="buttonId" re-runs that button when an input changes.
  document.querySelectorAll('[data-live]').forEach(function (box) {
    var ids = box.getAttribute('data-live').split(' ');
    var t; function run() { clearTimeout(t); t = setTimeout(function () { ids.forEach(function (i) { var b = document.getElementById(i); if (b) b.click(); }); }, 350); }
    box.addEventListener('input', function (e) {
      var el = e.target; if (el.type === 'file' || el.getAttribute('list')) return; run();
    });
    box.addEventListener('change', function (e) { if (e.target.type !== 'file') run(); });
  });
})();

/* Analytics events (GA4) and cookie consent banner. Inputs are never sent, only which feature was used. */
(function () {
  var ko = document.documentElement.lang === 'ko';
  var seg = location.pathname.replace(/^\/(ko\/)?/, '').split('/')[0].replace('.html', '') || 'home';
  function track(name, extra) {
    if (typeof gtag !== 'function') return;
    var p = { tool: seg, lang: ko ? 'ko' : 'en' }; for (var k in extra || {}) p[k] = extra[k];
    gtag('event', name, p);
  }
  window.ntTrack = track;
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-kofi]');
    if (k) track('kofi_click', { place: k.getAttribute('data-kofi') });
    var x = e.target.closest && e.target.closest('[data-xls]');
    if (x) track('excel_click', { place: x.getAttribute('data-xls') });
    // The game screen itself carries no analytics tag, so count a play when someone presses a link that opens it.
    var g = e.target.closest && e.target.closest('a[href*="game/play/"]');
    if (g) track('game_start');
  });
  var NAMES = { calc: 'calculate', calcA: 'calculate', calcB: 'calculate', share: 'share_link', csv: 'export_csv',
    print: 'print', png: 'export_png', sample: 'load_sample', play: 'play_animation', add: 'add_leg' };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[id]');
    if (b && e.isTrusted && NAMES[b.id]) track(NAMES[b.id]);
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && a.hostname && a.hostname !== location.hostname) track('outbound_click', { link_domain: a.hostname });
  });
  var used = false;
  function firstUse(e) {
    if (used || !e.isTrusted || !e.target.closest('main')) return;
    if (!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    used = true; track('tool_use');
  }
  document.addEventListener('input', firstUse); document.addEventListener('change', firstUse);
  document.addEventListener('change', function (e) { if (e.isTrusted && e.target.type === 'file' && e.target.files.length) track('upload_file'); });

  // Consent banner: shown to visitors in European time zones (where analytics is off by default) and from the footer link.
  var KEY = 'nt_consent', saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v });
    var el = document.getElementById('nt-consent'); if (el) el.remove();
  }
  function show() {
    if (document.getElementById('nt-consent')) return;
    var d = document.createElement('div'); d.id = 'nt-consent'; d.className = 'consent';
    var pp = document.querySelector('footer a[href$="privacy.html"]');
    d.innerHTML = '<p>' + (ko ? '방문 통계(Google Analytics)와 광고(Google AdSense)에 쿠키를 써도 될까요? 계산에 입력한 값은 수집하지 않습니다. '
      : 'May we use cookies for visitor statistics (Google Analytics) and ads (Google AdSense)? Values you enter in the calculators are never collected. ')
      + (pp ? '<a href="' + pp.getAttribute('href') + '">' + (ko ? '개인정보처리방침' : 'Privacy policy') + '</a>' : '') + '</p>'
      + '<div><button class="ghost" data-v="denied">' + (ko ? '거부' : 'Decline') + '</button><button data-v="granted">' + (ko ? '동의' : 'Accept') + '</button></div>';
    d.addEventListener('click', function (e) { var v = e.target.getAttribute('data-v'); if (v) setChoice(v); });
    document.body.appendChild(d);
  }
  if (!saved && /^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores))/.test(tz)) show();
  document.querySelectorAll('.cookie-link').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); show(); }); });
})();

/* Email links are assembled in the browser to keep the plain address out of the HTML. */
document.querySelectorAll('a.em[data-u]').forEach(function (a) {
  var m = a.getAttribute('data-u') + '@' + a.getAttribute('data-d');
  a.href = 'mailto:' + m + '?subject=NavalTool'; a.textContent = m;
  a.addEventListener('click', function () { if (window.ntTrack) window.ntTrack('contact_email'); });
});

/* Tool finder: search box + category chips (All tools) or audience doors (home) filter the tool cards / tiles. */
(function () {
  var box = document.querySelector('.finder'); if (!box) return;
  var input = box.querySelector('input'), chips = box.querySelectorAll('.chip'), empty = document.querySelector('.fempty');
  var scope = box.parentNode, cat = '', aud = '', t, show = box.querySelector('.tshow');
  function norm(s) { return (s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); }
  function apply() {
    var words = norm(input.value).split(/\s+/).filter(Boolean), shown = 0;
    scope.querySelectorAll('.tools a[data-k], .tiles a[data-k]').forEach(function (a) {
      var hay = norm(a.getAttribute('data-k') + ' ' + a.textContent);
      var ok = (!cat || a.getAttribute('data-cat') === cat) && (!aud || (' ' + a.getAttribute('data-aud') + ' ').indexOf(' ' + aud + ' ') >= 0) &&
        words.every(function (w) { return hay.indexOf(w) >= 0; });
      a.hidden = !ok; if (ok) shown++;
    });
    scope.querySelectorAll('.tgroup').forEach(function (g) { g.hidden = !g.querySelector('a[data-k]:not([hidden])'); });
    if (empty) empty.hidden = shown > 0;
    if (show) { show.hidden = !aud; var d = aud && box.querySelector('.door[data-aud="' + aud + '"] b'); show.querySelector('span').textContent = d ? d.textContent + ' · ' + shown : ''; }
  }
  input.addEventListener('input', function () {
    apply(); clearTimeout(t);
    t = setTimeout(function () { if (input.value && window.ntTrack) window.ntTrack('tool_search', { search_term: input.value.slice(0, 40) }); }, 1500);
  });
  box.addEventListener('click', function (e) {
    var c = e.target.closest('.chip, .linkish'); if (!c) return;
    if (c.hasAttribute('data-aud')) {
      var v = c.getAttribute('data-aud'); aud = aud === v ? '' : v;
      if (aud && window.ntTrack) window.ntTrack('home_door', { door: aud });
    } else cat = c.getAttribute('data-cat');
    chips.forEach(function (x) { var on = x.hasAttribute('data-aud') ? x.getAttribute('data-aud') === aud && !!aud : x.getAttribute('data-cat') === cat; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    apply();
  });
  chips.forEach(function (x) { x.setAttribute('aria-pressed', x.classList.contains('on') ? 'true' : 'false'); });
})();

/* Phone keyboards: show the number pad on numeric inputs. */
document.querySelectorAll('main input[type=number]').forEach(function (el) {
  // iOS decimal pads have no minus key, so only inputs that cannot go negative get one.
  if (!el.hasAttribute('inputmode') && el.min !== '' && +el.min >= 0) el.setAttribute('inputmode', 'decimal');
});

/* Mobile: when the results card is off screen, a floating preview shows the headline result and, on tools
   with a map, plan or drawing, a live mini copy of it, so you can watch it change while you edit. Tap to jump. */
(function () {
  var card = document.querySelector('.out-card');
  if (!card || document.querySelector('.wb-view') || !('IntersectionObserver' in window)) return;
  var ko = document.documentElement.lang === 'ko';
  var pill = document.createElement('div'); pill.className = 'rpill'; pill.setAttribute('role', 'button'); pill.tabIndex = 0;
  pill.setAttribute('aria-label', ko ? '결과로 이동' : 'Jump to results');
  pill.innerHTML = '<div class="rthumb"></div><div class="rline"></div><button type="button" class="rclose" aria-label="' + (ko ? '닫기' : 'Close') + '">×</button>';
  document.body.appendChild(pill);
  var thumb = pill.querySelector('.rthumb'), line = pill.querySelector('.rline');
  var visible = true, interacted = false, last = '', closed = false, tq = 0;
  function head() {
    var s = card.querySelector('.stat.hl') || card.querySelector('.stat');
    if (!s) return '';
    var b = s.querySelector('b'), l = s.querySelector('span');
    return b ? '<b>' + b.textContent + '</b><span>' + (l ? l.textContent : '') + '</span><em>↓</em>' : '';
  }
  function bigVisual() {
    var best = null;
    card.querySelectorAll('svg, canvas').forEach(function (v) {
      var r = v.getBoundingClientRect(); if (r.height > 80 && r.width > 200 && (!best || r.height * r.width > best.a)) best = { el: v, a: r.height * r.width };
    });
    return best && best.el;
  }
  function copyVisual() {
    tq = 0;
    var v = bigVisual(); if (!v) { thumb.innerHTML = ''; pill.classList.remove('has-thumb'); return; }
    var c;
    if (v.tagName.toLowerCase() === 'canvas') { c = document.createElement('img'); try { c.src = v.toDataURL(); } catch (e) { return; } }
    else {
      c = v.cloneNode(true); c.removeAttribute('id');
      if (!c.getAttribute('viewBox')) { var r = v.getBoundingClientRect(); c.setAttribute('viewBox', '0 0 ' + Math.round(r.width) + ' ' + Math.round(r.height)); }
      c.removeAttribute('width'); c.removeAttribute('height'); c.style.width = '100%'; c.style.height = '100%';
    }
    thumb.innerHTML = ''; thumb.appendChild(c); pill.classList.add('has-thumb');
  }
  function update() {
    var h = head(); if (h !== last) line.innerHTML = last = h;
    var want = !closed && (!!h || pill.classList.contains('has-thumb')) && !visible && (interacted || window.pageYOffset > 250) && card.getBoundingClientRect().top > 0;
    pill.classList.toggle('show', want);
  }
  function changed() { if (!tq) tq = setTimeout(function () { copyVisual(); update(); }, 250); update(); }
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; update(); }, { threshold: 0.05 }).observe(card);
  new MutationObserver(changed).observe(card, { childList: true, subtree: true, characterData: true, attributes: true });
  function touched(e) { if (e.target.closest('main')) { interacted = true; update(); } }
  document.addEventListener('input', touched); document.addEventListener('change', touched);
  document.addEventListener('click', function (e) { if (e.target.closest('main button')) { interacted = true; setTimeout(update, 50); } });
  window.addEventListener('scroll', update, { passive: true });
  copyVisual(); update();
  pill.addEventListener('click', function (e) {
    if (e.target.closest('.rclose')) { closed = true; update(); return; }
    window.scrollTo({ top: card.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'smooth' });
    if (window.ntTrack) window.ntTrack('jump_to_result');
  });
  pill.addEventListener('keydown', function (e) { if (e.key === 'Enter') pill.click(); });
})();

/* Phone: the page intro is clipped to two lines; tap it to read the rest. */
document.querySelectorAll('.pagehead .lead').forEach(function (l) {
  l.addEventListener('click', function () { l.classList.toggle('open'); });
});

/* Recently used tools: remembered on this device only (localStorage), shown above the tool list. */
(function () {
  var KEY = 'nt_recent', list = [];
  try { list = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  var m = location.pathname.match(/^\/(?:ko\/)?([a-z0-9-]+)\/$/);
  if (m && document.querySelector('.out-card, .wb-view, #out, [data-recent]')) {
    list = [m[1]].concat(list.filter(function (x) { return x !== m[1]; })).slice(0, 4);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  var finder = document.querySelector('.finder');
  if (!finder || !list.length) return;
  var ko = document.documentElement.lang === 'ko', html = '';
  list.forEach(function (slug) {
    var card = document.querySelector('.tools a[href$="/' + slug + '/"], .tools a[href="' + slug + '/"]');
    if (!card) return;
    var icon = card.querySelector('.ticon svg'), name = card.querySelector('b').textContent;
    html += '<a href="' + card.getAttribute('href') + '">' + (icon ? icon.outerHTML : '') + name + '</a>';
  });
  if (!html) return;
  var d = document.createElement('div'); d.className = 'recent';
  d.innerHTML = '<span>' + (ko ? '최근 사용' : 'Recently used') + '</span>' + html;
  finder.parentNode.insertBefore(d, finder);
})();

/* Split layout: a "more below" button inside the pinned result card when it scrolls */
(function () {
  var card = document.querySelector('.tool.split > .card:last-child');
  if (!card) return;
  var ko = document.documentElement.lang === 'ko';
  var b = document.createElement('button'); b.type = 'button'; b.className = 'more-cue'; b.hidden = true;
  b.textContent = ko ? '아래에 더 있어요 ↓' : 'More below ↓';
  card.appendChild(b);
  b.addEventListener('click', function () { card.scrollBy({ top: card.clientHeight * 0.8, behavior: 'smooth' }); });
  function upd() {
    if (b.parentNode !== card) card.appendChild(b);
    b.hidden = !(card.scrollHeight - card.clientHeight - card.scrollTop > 60 && getComputedStyle(card).position === 'sticky');
  }
  card.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
  if (window.MutationObserver) new MutationObserver(function () { setTimeout(upd, 50); }).observe(card, { childList: true, subtree: true });
  setTimeout(upd, 300);
})();

/* Home: show 4 random picks from the featured pool on every visit. */
(function () {
  var f = document.getElementById('feat'); if (!f) return;
  var c = [].slice.call(f.children);
  for (var i = c.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = c[i]; c[i] = c[j]; c[j] = t; }
  c.forEach(function (a, k) { a.classList.toggle('pick', k < 4); f.appendChild(a); });
  f.classList.add('rot');
})();

/* Home: hero search with a dropdown of matching tools (names, keywords, Korean initials). */
(function () {
  var inp = document.getElementById('hfind'); if (!inp) return;
  var box = inp.closest('.hsearch').querySelector('.hsugg'), hi = 0, res = [];
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC'); }
  function cho(s) { return s.replace(/[가-힣]/g, function (ch) { return CHO[Math.floor((ch.charCodeAt(0) - 0xac00) / 588)]; }); }
  var items = [].map.call(document.querySelectorAll('.lane a[data-k], .tiles a[data-k]'), function (a) {
    var name = a.querySelector('b').textContent;
    return { a: a, name: name, n: norm(name), k: norm(a.getAttribute('data-k')), c: cho(name.replace(/\s+/g, '')), icon: a.querySelector('.ticon').outerHTML };
  });
  var ko = document.documentElement.lang === 'ko';
  function draw() {
    var q = norm(inp.value.trim()); if (!q) { box.hidden = true; return; }
    var words = q.split(/\s+/), jamo = /^[ㄱ-ㅎ]+$/.test(q);
    res = items.map(function (it) {
      var s = it.n.indexOf(q) === 0 ? 100 : it.n.indexOf(q) >= 0 ? 80 : jamo && it.c.indexOf(q) >= 0 ? 70 :
        words.every(function (w) { return it.k.indexOf(w) >= 0 || it.n.indexOf(w) >= 0; }) ? 50 : 0;
      return { it: it, s: s };
    }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 7);
    hi = 0;
    box.innerHTML = res.length ? res.map(function (r, k) { return '<a href="' + r.it.a.getAttribute('href') + '"' + (k === 0 ? ' class="on"' : '') + '>' + r.it.icon + '<b>' + r.it.name + '</b></a>'; }).join('') :
      '<p>' + (ko ? '맞는 도구가 없어요. <a href="contact.html">만들어 달라고 제안하기</a>' : 'No tool matches. <a href="contact.html">Suggest one</a>') + '</p>';
    box.hidden = false;
  }
  inp.addEventListener('input', draw); inp.addEventListener('focus', draw);
  inp.addEventListener('keydown', function (e) {
    if (box.hidden || !res.length) return;
    var links = [].filter.call(box.children, function (x) { return x.tagName === 'A'; });
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach(function (l, k) { l.classList.toggle('on', k === hi); }); }
    else if (e.key === 'Enter') { e.preventDefault(); if (window.ntTrack) window.ntTrack('tool_search', { search_term: inp.value.slice(0, 40) }); location.href = links[hi].href; }
    else if (e.key === 'Escape') box.hidden = true;
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.hsearch')) box.hidden = true; });
})();

/* Fold secondary inputs into a "More options" box so each calculator starts short.
   Fields keep their ids and defaults; they move inside the same section, so tool scripts keep working. */
(function () {
  const ko = document.documentElement.lang === 'ko';
  const slug = location.pathname.replace(/^\/(ko\/)?/, '').split('/')[0];
  const G = {
    'tce-calculator': [[['adc', 'brk', 'lterms', 'dterms', 'turn', 'wt'], 'Commissions, laytime terms and waiting', '수수료, 하역 조건, 대기'],
      [['pi', 'pwL', 'pwD', 'pfuel'], 'Fuel used in port', '항구에서 쓰는 연료'],
      [['toll', 'misc', 'inc'], 'Canal tolls, other costs and income', '운하 통행료, 기타 비용·수입']],
    'ukc-squat-calculator': [[['heel', 'wave', 'method', 'rho0'], 'Heel, waves, squat formula and density', '횡경사, 파도, 스쿼트 공식, 밀도'],
      [['hwt', 'hwh', 'lwt', 'lwh', 'pt'], 'Tide window (high and low water)', '조석 창 (고조·저조)']],
    'cii-calculator': [[['f_lng', 'f_lpg', 'f_meoh'], 'LNG, LPG and methanol', 'LNG, LPG, 메탄올'],
      [['xfuel', 'xdist'], 'Exclusions (voyage adjustments)', '제외 항목 (항해 조정)']],
    'boat-capacity': [[['aw', 'kw', 'batt'], 'Typical weights (change if you know better)', '기본 무게 (알면 바꾸세요)']],
    'eca-fuel-planner': [[['margin', 'exp', 'kmgo', 'hire'], 'Margin, speed exponent, MGO factor and hire', '여유율, 속력 지수, MGO 계수, 용선료']],
    'boat-fuel': [[['gph', 'kn'], 'I already know my fuel burn or speed', '연료 소모량이나 속력을 이미 알아요']],
    'draft-survey-calculator': [[['vsl', 'port'], 'Vessel name and port (for the report)', '선박 이름과 항구 (보고서용)']]
  }[slug];
  if (!G) return;
  G.forEach(([ids, en, kn]) => {
    const wraps = ids.map((id) => { const el = document.getElementById(id); return el && el.closest('.grid > *'); }).filter(Boolean);
    if (!wraps.length) return;
    const grid = wraps[0].parentElement;
    const d = document.createElement('details'); d.className = 'adv fold';
    d.innerHTML = `<summary>${ko ? kn : en} <span class="hint">${ko ? '선택' : 'optional'}</span></summary><div class="body"><div class="grid"></div></div>`;
    grid.after(d);
    const g2 = d.querySelector('.grid'); wraps.forEach((w) => { const og = w.parentElement; g2.appendChild(w); if (og !== grid && !og.children.length) og.remove(); });
    if (!grid.children.length) grid.remove();
  });
})();

/* Saved-on-this-device note on tools, and "Continue where you left off" on the home page. */
(function () {
  var ko = document.documentElement.lang === 'ko', LS = window.localStorage;
  var get = function (k) { try { return LS.getItem(k); } catch (e) { return null; } };
  var m = location.pathname.match(/^\/(?:ko\/)?([a-z0-9-]+)\/$/);
  var form = document.querySelector('.tool .card:not(.out-card)');
  if (m && form) {
    var key = 'nt_last_' + m[1], shown = false;
    var note = function (restored) {
      if (shown || !get(key)) return; shown = true;
      var p = document.createElement('p'); p.className = 'hint nt-saved';
      p.innerHTML = '💾 ' + (restored ? (ko ? '<b>지난번 입력값을 불러왔어요.</b> ' : '<b>Your last inputs are back.</b> ') : '') +
        (ko ? '입력값은 이 기기에 자동 저장돼서 다음에 와도 그대로예요. ' : 'Inputs are saved on this device, so they will be here next time. ') +
        '<button type="button" class="linkbtn">' + (ko ? '처음 값으로' : 'Reset') + '</button>';
      p.querySelector('button').addEventListener('click', function () { try { LS.removeItem(key); } catch (e) {} location.href = location.pathname; });
      var hs = []; try { hs = JSON.parse(get('nt_hist_' + m[1]) || '[]'); } catch (e) {}
      var cur = location.hash, old = hs.filter(function (x) { return x.u !== cur; }).slice(0, 4);
      if (old.length) {
        var tl = function (t) { var d = new Date(t), now = new Date(); return d.toDateString() === now.toDateString() ? (ko ? '오늘 ' : 'Today ') + d.toLocaleTimeString(ko ? 'ko-KR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString(ko ? 'ko-KR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); };
        var hd = document.createElement('span'); hd.className = 'nt-hist';
        // label each with the first input that differs from now, e.g. "Today 14:02 · Cargo 123"
        var qp = function (h) { var o = {}; h.replace(/^#/, '').split('&').forEach(function (kv) { var a = kv.split('='); if (a[0]) o[a[0]] = decodeURIComponent((a[1] || '').replace(/\+/g, ' ')); }); return o; };
        var now = qp(cur), lab = function (k) { var el = document.getElementById(k) || document.querySelector('[name="' + k + '"]'), l = el && (document.querySelector('label[for="' + el.id + '"]') || el.closest('label')); var t = l ? l.textContent.replace(/\s+/g, ' ').trim() : k; return t.length > 16 ? t.slice(0, 15) + '…' : t; };
        var diff = function (h) { var o = qp(h); for (var k in o) if (o[k] !== '' && o[k] !== now[k]) return lab(k) + ' ' + (o[k].length > 10 ? o[k].slice(0, 9) + '…' : o[k]); return ''; };
        var e2 = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
        hd.innerHTML = '<span>' + (ko ? '🕘 이전 계산:' : '🕘 Earlier:') + '</span>' + old.map(function (x, i) { var df = diff(x.u); return '<button type="button" data-i="' + i + '">' + tl(x.t) + (df ? ' · ' + e2(df) : '') + '</button>'; }).join('');
        hd.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var u = old[+b.getAttribute('data-i')].u; location.hash = u.slice(1); location.reload(); });
        p.appendChild(hd);
      }
      form.appendChild(p);
    };
    if (window.NT_RESTORED) note(true);
    form.addEventListener('change', function () { setTimeout(function () { note(false); }, 900); });
  }
  var box = document.getElementById('resume'); if (!box) return;
  var names = {}, list = [], items = [];
  try { names = JSON.parse(box.getAttribute('data-names')); list = JSON.parse(get('nt_recent') || '[]'); } catch (e) {}
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var card = function (href, icon, name, sub, hot) { return '<a href="' + href + '"' + (hot ? ' class="hot"' : '') + '><span class="ri">' + icon + '</span><span class="rt"><b>' + esc(name) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</span><span class="rg">→</span></a>'; };
  var add = function () { items.push(card.apply(null, arguments)); };
  var ago = function (t) { var d = Math.round((Date.now() - t) / 864e5); return d < 1 ? (ko ? '오늘' : 'today') : d === 1 ? (ko ? '어제' : 'yesterday') : (ko ? d + '일 전' : d + ' days ago'); };
  // Korea this week first: "N new events since your last visit" is the best reason to come back
  var kwLast = null; try { kwLast = JSON.parse(get('nt_kw_last') || 'null'); } catch (e) {}
  var sv = []; try { sv = JSON.parse(get('nt_kw_saved') || '[]'); } catch (e) {}
  var kwSlot = kwLast || sv.length ? items.push('') - 1 : -1;
  var trip = null; try { trip = JSON.parse(get('nt_kw_trip') || 'null'); } catch (e) {}
  if (trip && /^\d{4}-\d\d-\d\d$/.test(trip.b || '') && new Date(trip.b + 'T23:59') >= new Date()) {
    var fd = function (x) { var d = new Date(x + 'T12:00'); return d.toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short' }); };
    add('/korea/trip-planner.html', '🗓', ko ? '내 한국 여행' : 'My Korea trip', fd(trip.a) + ' – ' + fd(trip.b));
  }
  var route = get('nt_last_route');
  list.forEach(function (slug) {
    if (!names[slug]) return;
    var pw = []; if (slug === 'port-week') { try { pw = JSON.parse(get('nt_pw_my') || '[]'); } catch (e) {} }
    var hs = []; try { hs = JSON.parse(get('nt_hist_' + slug) || '[]'); } catch (e) {}
    var sub = slug === 'sea-distance' && route ? route
      : pw.length ? (ko ? '내 항구 ' + pw.length + '곳' : pw.length + (pw.length === 1 ? ' port saved' : ' ports saved'))
      : hs.length > 1 ? (ko ? '계산 ' + hs.length + '개 저장 · ' : hs.length + ' calculations saved · ') + ago(hs[0].t)
      : hs.length ? (ko ? '입력값 저장됨 · ' : 'inputs saved · ') + ago(hs[0].t)
      : get('nt_last_' + slug) ? (ko ? '입력값 저장됨' : 'inputs saved') : '';
    var ic = document.querySelector('a[href="' + slug + '/"] .ticon svg, a[href$="/' + slug + '/"] .ticon svg');
    add(slug + '/', ic ? ic.outerHTML : '🧮', names[slug], sub);
  });
  var lp = null; try { lp = JSON.parse(get('nt_last_port') || 'null'); } catch (e) {}
  if (lp && /^[a-z0-9-]+$/.test(lp.s || '')) add('ports/' + lp.s + '/', '⚓', ko ? lp.ko + '항' : 'Port of ' + lp.en, ko ? '마지막으로 본 항구' : 'last port viewed');
  var kwItem = function (n) {
    var hot = n > 0, sub = hot ? (ko ? '지난 방문 뒤 새 행사 ' + n + '개' : n + ' new since your last visit') : sv.length ? (ko ? sv.length + '개 찜함' : sv.length + ' saved') : (ko ? '이번 주 행사 지도' : "this week's events map");
    items[kwSlot] = card('/korea/' + (hot ? '?src=resume_new' : ''), hot ? '🆕' : '🇰🇷', 'Korea this week', sub, hot);
  };
  var draw = function () { var h = items.filter(Boolean).slice(0, 5).join(''); if (!h) return; box.querySelector('.resume-row').innerHTML = h; box.hidden = false; };
  if (kwSlot >= 0) {
    kwItem(0); draw();
    // tiny daily file: how many events were first seen on each date
    if (kwLast) fetch('/korea/data/digest.json').then(function (r) { return r.json(); }).then(function (d) {
      var n = 0; for (var k in d.fs || {}) if (k > kwLast) n += d.fs[k];
      if (n) { kwItem(n); draw(); }
    }).catch(function () {});
  } else draw();
})();

/* Was this useful? vote: one tap, stored on this device, sent to GA as an event (no text, no personal data). */
(function () {
  var box = document.querySelector('[data-fbbox]'); if (!box) return;
  var ko = document.documentElement.lang === 'ko';
  var seg = location.pathname.replace(/^\/(ko\/)?/, '').split('/')[0].replace('.html', '') || 'home';
  var key = 'nt_fb_' + seg, msg = box.querySelector('.fbmsg'), link = box.querySelector('.fbl');
  function show(v) {
    [].forEach.call(box.querySelectorAll('button'), function (b) { b.classList.toggle('on', b.getAttribute('data-fb') === v); });
    msg.hidden = false; msg.textContent = box.getAttribute('data-thanks') + (v === 'down' ? ' ' + box.getAttribute('data-why') + ' →' : '');
    if (v === 'down') link.style.fontWeight = '700';
  }
  var saved = null; try { saved = localStorage.getItem(key); } catch (e) {}
  if (saved) show(saved);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-fb]'); if (!b) return;
    var v = b.getAttribute('data-fb'); try { localStorage.setItem(key, v); } catch (er) {}
    if (window.ntTrack) window.ntTrack('tool_feedback', { vote: v });
    show(v);
  });
})();
