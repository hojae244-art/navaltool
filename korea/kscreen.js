/* K-drama & K-pop places map: korea/kdrama-kpop.html. Data comes from window.KS (written by _build/make-kscreen.py).
   Filters, search (English, Korean, initial consonants), a saved list (localStorage nt_kw_kp) and a Leaflet map. */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KS = window.KS || [];
  const COL = { drama: '#f47230', kpop: '#257de0' }, ICON = { drama: '🎬', kpop: '🎤' };
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  let my = new Set(LS.get('nt_kw_kp', []).filter((id) => KS.some((p) => p.id === id)));
  let f = '', sel = null;
  const CH = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...s].map((c) => { const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? CH[Math.floor(n / 588)] : c; }).join('');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  KS.forEach((p) => { p.key = norm([p.en, p.ko, p.fr, p.w, p.k === 'kpop' ? 'kpop k-pop idol concert' : 'kdrama k-drama drama filming'].join(' ')); p.ch = cho(p.ko); });
  const naver = (p) => `https://map.naver.com/p/search/${encodeURIComponent(p.ko)}?c=${p.lng},${p.lat},15,0,0,0,dh`;

  // map
  let map = null; const mk = {};
  if (window.L) {
    map = L.map('ksMap', { scrollWheelZoom: false }).setView([36.4, 127.8], 7);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' }).addTo(map);
    for (const p of KS) {
      mk[p.id] = L.marker([p.lat, p.lng], { title: p.en, icon: L.divIcon({ className: '', html: `<div class="pin" style="background:${COL[p.k]}">${ICON[p.k]}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] }) })
        .addTo(map).on('click', () => pick(p.id, true));
    }
  } else $('ksMap').innerHTML = '<p class="mut" style="padding:12px">The map could not load. The list still works.</p>';

  function shown() {
    const q = norm($('ksQ').value.trim()), isCho = /^[ㄱ-ㅎ\s]+$/.test(q);
    return KS.filter((p) => (!f || (f === 'my' ? my.has(p.id) : f === 'bj' ? (p.a === 'busan' || p.a === 'jeju') : f === 'seoul' || f === 'trip' ? p.a === f : p.k === f)) &&
      (!q || (isCho ? p.ch.includes(q.replace(/\s/g, '')) : q.split(/\s+/).every((w) => p.key.includes(w)))));
  }
  function item(p) {
    const meta = p.sd ? `${p.sd} km from Seoul` : p.a === 'busan' ? 'Busan' : p.a === 'jeju' ? 'Jeju' : 'Seoul';
    return `<li id="k-${p.id}"${sel === p.id ? ' class="on"' : ''}><h3>${ICON[p.k]} ${esc(p.en)} <span class="ko" lang="ko">${esc(p.ko)}</span></h3>` +
      `<div class="fr ${p.k}">${esc(p.fr)}</div><p>${esc(p.w)}</p><p class="go">🚇 ${esc(p.go)}</p><p class="nt">💡 ${esc(p.n)}</p>` +
      `<div class="acts"><button type="button" data-s="${p.id}" aria-pressed="${my.has(p.id)}">${my.has(p.id) ? '★ Saved' : '☆ Save'}</button>` +
      `<a href="${naver(p)}" target="_blank" rel="noopener">Naver Map</a>` +
      (p.nb ? `<a href="${p.nb[0]}.html">${esc(p.nb[1])} area →</a>` : '') +
      (p.a === 'seoul' ? `<a href="now.html#ll=${p.lat},${p.lng}&amp;n=${encodeURIComponent(p.en)}">What's on nearby</a>` : '') +
      `<span class="meta">${meta}${p.ap ? ' · pin approx.' : ''}</span></div></li>`;
  }
  function render() {
    const list = shown();
    $('ksL').innerHTML = list.map(item).join('') ||
      `<li class="empty">${f === 'my' ? 'Nothing saved yet. Tap ☆ Save on any place.' : 'No place matches. Try a drama or group name, like "Goblin" or "BTS".'}</li>`;
    $('ksN').textContent = list.length === KS.length ? `${KS.length} places` : `${list.length} of ${KS.length} places`;
    $('ksMyN').textContent = my.size ? `(${my.size})` : '';
    $('ksSaved').hidden = !my.size;
    if (map) {
      const ids = new Set(list.map((p) => p.id));
      for (const p of KS) { const m = mk[p.id]; if (ids.has(p.id)) { if (!map.hasLayer(m)) m.addTo(map); } else if (map.hasLayer(m)) m.remove(); }
      if (list.length && !sel) map.fitBounds(L.latLngBounds(list.map((p) => [p.lat, p.lng])).pad(0.15), { maxZoom: 13 });
    }
  }
  function pick(id, fromMap) {
    sel = id; const p = KS.find((x) => x.id === id);
    document.querySelectorAll('.pin.sel').forEach((e) => e.classList.remove('sel'));
    if (map && mk[id]) { const e = mk[id].getElement(); if (e && e.firstChild) e.firstChild.classList.add('sel'); if (!fromMap) map.setView([p.lat, p.lng], Math.max(map.getZoom(), 13)); }
    document.querySelectorAll('#ksL li.on').forEach((e) => e.classList.remove('on'));
    const li = $('k-' + id);
    if (li) { li.classList.add('on'); if (fromMap) li.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    history.replaceState(null, '', '#' + id);
  }
  $('ksF').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    f = b.dataset.f; sel = null;
    [...$('ksF').children].forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render();
  });
  $('ksQ').addEventListener('input', () => { sel = null; render(); });
  $('ksL').addEventListener('click', (e) => {
    const s = e.target.closest('[data-s]');
    if (s) {
      const id = s.dataset.s; my.has(id) ? my.delete(id) : my.add(id); LS.set('nt_kw_kp', [...my]);
      try { window.gtag && window.gtag('event', 'kplace_save', { place: id }); } catch (er) { /* no analytics */ }
      render(); return;
    }
    if (e.target.closest('a')) return;
    const li = e.target.closest('li[id^="k-"]'); if (li) pick(li.id.slice(2), false);
  });
  render();
  const h = location.hash.slice(1); if (h && KS.some((p) => p.id === h)) { pick(h, false); const li = $('k-' + h); if (li) li.scrollIntoView({ block: 'center' }); }
})();
