/* Small helpers shared by the simpler calculators: number formatting, URL state and copy-link. */
window.NT = (function () {
  const ko = document.documentElement.lang === 'ko';
  const loc = ko ? 'ko-KR' : 'en-US';
  const $ = (id) => document.getElementById(id);
  const num = (id) => { const e = $(id); return e ? parseFloat(String(e.value).replace(/,/g, '')) : NaN; };
  const f = (x, d = 0) => (isFinite(x) ? x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
  const stat = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  // Save every input/select with an id inside `root` to the URL hash, and restore it on load.
  function state(root) {
    const els = () => [...root.querySelectorAll('input[id],select[id],textarea[id]')].filter((e) => e.type !== 'file' && !('nostate' in e.dataset));
    function load() {
      if (!location.hash || location.hash.length < 3) return false;
      const p = new URLSearchParams(location.hash.slice(1));
      els().forEach((e) => { if (p.has(e.id)) { if (e.type === 'checkbox') e.checked = p.get(e.id) === '1'; else e.value = p.get(e.id); } });
      return true;
    }
    function save(extra) {
      const p = new URLSearchParams();
      els().forEach((e) => p.set(e.id, e.type === 'checkbox' ? (e.checked ? '1' : '0') : e.value));
      if (extra) for (const k in extra) p.set(k, extra[k]);
      history.replaceState(null, '', '#' + p.toString());
    }
    return { load, save };
  }
  function share(btn) {
    if (!btn) return;
    const txt = btn.textContent;
    btn.addEventListener('click', () => {
      const done = () => { btn.textContent = ko ? '링크 복사됨 ✓' : 'Link copied ✓'; setTimeout(() => (btn.textContent = txt), 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  }
  return { ko, loc, $, num, f, stat, state, share };
})();
