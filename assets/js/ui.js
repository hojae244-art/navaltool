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
