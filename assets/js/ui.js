/* NavalTool shared UI: mobile menu, live recalculation, friendly messages. */
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('header.site nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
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
    if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: v });
    var el = document.getElementById('nt-consent'); if (el) el.remove();
  }
  function show() {
    if (document.getElementById('nt-consent')) return;
    var d = document.createElement('div'); d.id = 'nt-consent'; d.className = 'consent';
    var pp = document.querySelector('footer a[href$="privacy.html"]');
    d.innerHTML = '<p>' + (ko ? '방문 통계(Google Analytics)를 위해 쿠키를 써도 될까요? 계산에 입력한 값은 수집하지 않습니다. '
      : 'May we use cookies for visitor statistics (Google Analytics)? Values you enter in the calculators are never collected. ')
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
