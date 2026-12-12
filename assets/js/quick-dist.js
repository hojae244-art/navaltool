/* Home page quick sea distance: loads the route engine on first use and answers right away. */
(function () {
  const box = document.getElementById('qd'); if (!box) return;
  const ko = document.documentElement.lang === 'ko', P = box.dataset.p, pre = P + (ko ? 'ko/' : '');
  const SL = JSON.parse(box.dataset.routes || '{}');
  const $ = (id) => document.getElementById(id), out = $('qdOut');
  let ready = null;
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = P + src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  function engine() {
    if (!ready) ready = load('assets/js/sea-lanes.js').then(() => load('assets/js/eca-route-data.js')).then(() => {
      const dl = $('qdList'), keys = Object.keys(PORTS).sort((a, b) => PORTS[a][ko ? 'ko' : 'en'].localeCompare(PORTS[b][ko ? 'ko' : 'en'], ko ? 'ko' : 'en'));
      dl.innerHTML = keys.map((k) => `<option value="${PORTS[k][ko ? 'ko' : 'en']} (${k})"></option>`).join('');
    });
    return ready;
  }
  const norm = (s) => s.normalize('NFC').toLowerCase().replace(/[\s.\-()]/g, '');
  function find(t) {
    t = (t || '').trim(); if (!t) return null;
    const m = t.match(/\(([A-Z0-9_]+)\)\s*$/); if (m && PORTS[m[1]]) return m[1];
    if (PORTS[t.toUpperCase()]) return t.toUpperCase();
    const AL = { pusan: 'PUS', la: 'LAX', ny: 'NYNJ', newyork: 'NYNJ', hk: 'HKG', dubai: 'JEA', '뉴욕': 'NYNJ', '두바이': 'JEA', '엘에이': 'LAX' };
    const n = norm(t), ks = Object.keys(PORTS); if (AL[n] && PORTS[AL[n]]) return AL[n];
    return ks.find((k) => norm(PORTS[k].en) === n || norm(PORTS[k].ko) === n) || ks.find((k) => norm(PORTS[k].en).startsWith(n) || norm(PORTS[k].ko).startsWith(n)) || null;
  }
  function nm(a, b) {
    const r = findRoute(a, b, 'auto'); if (!r) return null; let d = 0;
    for (let j = 0; j < r.path.length - 1; j++) { const ep = edgePts(r.path[j], r.path[j + 1]); for (let q = 0; q < ep.length - 1; q++) d += dist(ep[q], ep[q + 1]); }
    return { d, suez: r.path.includes('SUEZ'), pan: r.path.includes('PAN_A'), cape: r.path.includes('CAPE') };
  }
  const f0 = (x) => Math.round(x).toLocaleString(ko ? 'ko-KR' : 'en-US');
  function run(submit) {
    engine().then(() => {
      const a = find($('qdA').value), b = find($('qdB').value);
      if (!a || !b) { const el = $(!a ? 'qdA' : 'qdB'); out.innerHTML = `<span class="hint">${el.value ? (ko ? '목록에서 항구를 고르세요.' : 'Pick a port from the list.') : (ko ? (a ? '도착 항구를 넣으세요.' : '출발 항구를 넣으세요.') : (a ? 'Now enter the destination port.' : 'Enter a departure port.'))}</span>`; if (submit) el.focus(); return; }
      if (a === b) { out.innerHTML = `<span class="hint">${ko ? '서로 다른 항구를 고르세요.' : 'Choose two different ports.'}</span>`; return; }
      const r = nm(a, b); if (!r) { out.innerHTML = ''; return; }
      const days = r.d / (14 * 24), via = r.suez ? (ko ? '수에즈 경유' : 'via Suez') : r.pan ? (ko ? '파나마 경유' : 'via Panama') : r.cape ? (ko ? '희망봉 경유' : 'via the Cape') : '';
      const slug = SL[a + '-' + b], href = slug ? `${pre}sea-distance/${slug}/` : `${pre}sea-distance/#from=${a}&to=${b}`;
      out.innerHTML = `<b>${f0(r.d)} ${ko ? '해리' : 'nm'}</b> <span>· ${days.toFixed(1)} ${ko ? '일 (14노트)' : 'days at 14 kn'}${via ? ' · ' + via : ''}</span> <a href="${href}">${ko ? '도착일·지도·속력별 보기 →' : 'ETA, map and speeds →'}</a>`;
      if (window.gtag) gtag('event', 'home_quick_distance', { route: a + '-' + b });
    });
  }
  ['qdA', 'qdB'].forEach((id) => { $(id).addEventListener('focus', engine, { once: true }); $(id).addEventListener('change', () => run(false)); });
  box.addEventListener('submit', (e) => { e.preventDefault(); run(true); });
  $('qdSwap').addEventListener('click', () => { const t = $('qdA').value; $('qdA').value = $('qdB').value; $('qdB').value = t; if (t || $('qdA').value) run(false); });
})();
