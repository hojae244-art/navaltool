/* Ship on Your Map: drop real-size ships on any place, drag and turn them, save a picture.
   Map: MapLibre GL JS (BSD-3) with OpenFreeMap tiles (OpenStreetMap data). Place search: Nominatim (OSM). */
(function () {
  const ko = document.documentElement.lang === 'ko';
  const $ = (id) => document.getElementById(id);
  const loc = ko ? 'ko-KR' : 'en-US';
  const f = (x, d = 0) => x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const host = $('smMap');
  if (!host || !window.maplibregl) { if (host) host.classList.add('nogl'); return; }

  // id, en, ko, length m, beam m, colour, kind
  const SHIPS = [
    ['seawise', 'Seawise Giant (longest ship ever)', '시와이즈 자이언트 (역대 최장)', 458.5, 68.8, '#7c3aed', 'tank'],
    ['ulcv', 'Ultra large container ship', '초대형 컨테이너선', 400, 61.5, '#0e9aa7', 'box'],
    ['cruise', 'Largest cruise ship', '최대급 크루즈선', 365, 48.5, '#f59e0b', 'pax'],
    ['vloc', 'Very large ore carrier', '초대형 광석선', 362, 65, '#a16207', 'bulk'],
    ['qmax', 'Largest LNG carrier', '최대급 LNG선', 345, 53.8, '#2563eb', 'gas'],
    ['cvn', 'Supercarrier (Nimitz class)', '초대형 항공모함 (니미츠급)', 333, 40.8, '#475569', 'cvn'],
    ['vlcc', 'VLCC crude tanker', 'VLCC 원유 운반선', 330, 60, '#b91c1c', 'tank'],
    ['titanic', 'RMS Titanic (1912)', '타이타닉 (1912)', 269.1, 28.2, '#1f2937', 'pax'],
    ['pctc', 'Car carrier', '자동차 운반선', 200, 36.5, '#db2777', 'box'],
    ['ddg', 'Destroyer', '구축함', 155, 20, '#64748b', 'navy'],
    ['yacht', 'Superyacht', '슈퍼요트', 100, 16, '#0f766e', 'pax'],
    ['tug', 'Harbour tug', '항만 예인선', 32, 12, '#ea580c', 'small']
  ];
  const BY = Object.fromEntries(SHIPS.map((s) => [s[0], s]));
  // name en, name ko, lat, lng, zoom
  const PLACES = [
    ['Seoul City Hall', '서울시청', 37.5663, 126.9779], ['Gangnam Station', '강남역', 37.4979, 127.0276],
    ['Haeundae Beach', '해운대', 35.1587, 129.1604], ['Times Square', '타임스스퀘어', 40.758, -73.9855],
    ['Eiffel Tower', '에펠탑', 48.8584, 2.2945], ['Tower Bridge', '타워브리지', 51.5055, -0.0754],
    ['Sydney Opera House', '시드니 오페라하우스', -33.8568, 151.2153], ['Tokyo Station', '도쿄역', 35.6812, 139.7671]
  ];
  const T = ko ? {
    pick: '배를 눌러 지도에 올리세요', remove: '지우기', heading: '방향', none: '배를 하나 골라 지도에 올려 보세요.',
    pitches: '축구장', len: '길이', beam: '폭', area: '면적', drag: '배를 끌어서 옮기고, 둥근 손잡이를 돌려 방향을 바꾸세요.',
    notFound: '장소를 찾지 못했어요. 다른 이름으로 검색해 보세요.', searching: '찾는 중…', copied: '링크 복사됨 ✓', saved: '사진 저장됨 ✓',
    locErr: '위치를 가져오지 못했어요. 브라우저에서 위치 권한을 허용해 주세요.', on: '위에 올린', tiles: '지도를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.',
    cmp: (s) => `축구장 ${f(s[3] / 105, 1)}개 길이 · 63빌딩(249 m)의 ${f(s[3] / 249, 1)}배 · 롯데월드타워(555 m)의 ${f((s[3] / 555) * 100)}%`
  } : {
    pick: 'Tap a ship to drop it on the map', remove: 'Remove', heading: 'Heading', none: 'Pick a ship to drop it on the map.',
    pitches: 'football pitches', len: 'Length', beam: 'Beam', area: 'Area', drag: 'Drag a ship to move it; drag its round handle to turn it.',
    notFound: 'No place found. Try another name.', searching: 'Searching…', copied: 'Link copied ✓', saved: 'Picture saved ✓',
    locErr: 'Could not get your location. Allow location access in your browser.', on: 'on', tiles: 'The map could not load. Please try again in a moment.',
    cmp: (s) => `${f(s[3] / 105, 1)} football pitches long · ${f((s[3] / 330) * 100)}% of the Eiffel Tower's height · ${f(s[3] / 93, 1)}× the Statue of Liberty`
  };

  // ---------- state ----------
  let ships = []; // {id, lat, lng, hdg}
  let sel = -1, placeName = '', pending = '';
  const defPlace = ko ? PLACES[0] : PLACES[3];

  function readHash() {
    if (location.hash.length < 3) return false;
    const p = new URLSearchParams(location.hash.slice(1));
    ships = (p.get('s') || '').split(';').map((t) => { const m = t.split(','); if (m.length === 1 && BY[m[0]]) { pending = m[0]; return null; } return BY[m[0]] ? { id: m[0], lat: +m[1], lng: +m[2], hdg: +m[3] || 0 } : null; }).filter((x) => x && isFinite(x.lat) && isFinite(x.lng));
    placeName = p.get('n') || '';
    const v = (p.get('v') || '').split(',').map(Number);
    return { ok: true, view: v.length === 3 && v.every(isFinite) ? v : null };
  }
  function writeHash() {
    const c = map.getCenter();
    const p = new URLSearchParams();
    if (ships.length) p.set('s', ships.map((s) => [s.id, s.lat.toFixed(5), s.lng.toFixed(5), Math.round(s.hdg)].join(',')).join(';'));
    p.set('v', [c.lat.toFixed(5), c.lng.toFixed(5), map.getZoom().toFixed(2)].join(','));
    if (placeName) p.set('n', placeName);
    history.replaceState(null, '', '#' + p.toString());
  }

  // ---------- geometry: hull outline in metres, then to lng/lat ----------
  function outline(s) {
    const L = s[3], B = s[4], h = L / 2, b = B / 2, pts = [];
    pts.push([-h, -b * 0.82], [-h + L * 0.03, -b], [L * 0.18, -b]);
    for (let i = 1; i <= 8; i++) { const t = i / 8; pts.push([L * 0.18 + t * (h - L * 0.18), -b * Math.sqrt(1 - t * t * 0.98)]); }
    pts.push([h, 0]);
    for (let i = 8; i >= 1; i--) { const t = i / 8; pts.push([L * 0.18 + t * (h - L * 0.18), b * Math.sqrt(1 - t * t * 0.98)]); }
    pts.push([L * 0.18, b], [-h + L * 0.03, b], [-h, b * 0.82]);
    return pts;
  }
  function deck(s) { // angled flight deck for the carrier
    const L = s[3], h = L / 2;
    return [[-h + 2, -38.5], [h - 8, -25], [h - 8, 15], [-h + 2, 33]];
  }
  function toLL(o, pts) {
    const r = (o.hdg * Math.PI) / 180, kx = 1 / (111320 * Math.cos((o.lat * Math.PI) / 180)), ky = 1 / 110540;
    const ring = pts.map(([x, y]) => { const e = x * Math.sin(r) + y * Math.cos(r), n = x * Math.cos(r) - y * Math.sin(r); return [o.lng + e * kx, o.lat + n * ky]; });
    ring.push(ring[0]);
    return ring;
  }
  function offset(o, along) { // point "along" metres from the centre towards the bow
    const r = (o.hdg * Math.PI) / 180;
    return [o.lng + (along * Math.sin(r)) / (111320 * Math.cos((o.lat * Math.PI) / 180)), o.lat + (along * Math.cos(r)) / 110540];
  }
  function features() {
    const fs = [];
    ships.forEach((o, i) => {
      const s = BY[o.id];
      fs.push({ type: 'Feature', properties: { i, c: s[5], sel: i === sel ? 1 : 0 }, geometry: { type: 'Polygon', coordinates: [toLL(o, outline(s))] } });
      if (s[6] === 'cvn') fs.push({ type: 'Feature', properties: { i, c: s[5], sel: i === sel ? 1 : 0, deck: 1 }, geometry: { type: 'Polygon', coordinates: [toLL(o, deck(s))] } });
    });
    return { type: 'FeatureCollection', features: fs };
  }

  // ---------- map ----------
  const init = readHash();
  const style = host.dataset.style || 'https://tiles.openfreemap.org/styles/liberty';
  const map = new maplibregl.Map({
    container: host, style, center: [defPlace[3], defPlace[2]], zoom: 15, attributionControl: { compact: true },
    canvasContextAttributes: { preserveDrawingBuffer: true }, preserveDrawingBuffer: true, dragRotate: false, pitchWithRotate: false
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  map.on('error', (e) => { if (e && e.error && /style|tile|Failed to fetch/i.test(String(e.error.message || ''))) $('smMsg').textContent = T.tiles; });

  const markers = []; // per ship: {label, handle}
  function syncMarkers() {
    while (markers.length > ships.length) { const m = markers.pop(); m.label.remove(); m.handle.remove(); }
    ships.forEach((o, i) => {
      const s = BY[o.id];
      if (!markers[i]) {
        const el = document.createElement('div'); el.className = 'sm-label';
        const hd = document.createElement('div'); hd.className = 'sm-handle'; hd.title = T.heading; hd.innerHTML = '<span>↻</span>';
        const label = new maplibregl.Marker({ element: el, draggable: true }).setLngLat([o.lng, o.lat]).addTo(map);
        const handle = new maplibregl.Marker({ element: hd, draggable: true }).setLngLat(offset(o, s[3] / 2 + 14)).addTo(map);
        label.on('dragstart', () => select(+el.dataset.i));
        label.on('drag', () => { const k = +el.dataset.i, p = label.getLngLat(); ships[k].lat = p.lat; ships[k].lng = p.lng; redraw(false); });
        label.on('dragend', () => { writeHash(); track('ship_move'); });
        handle.on('dragstart', () => select(+el.dataset.i));
        handle.on('drag', () => {
          const k = +el.dataset.i, o2 = ships[k], p = handle.getLngLat();
          const dx = (p.lng - o2.lng) * Math.cos((o2.lat * Math.PI) / 180), dy = p.lat - o2.lat;
          o2.hdg = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360; redraw(false, true);
        });
        handle.on('dragend', () => { redraw(); writeHash(); track('ship_rotate'); });
        el.addEventListener('click', () => select(+el.dataset.i));
        markers[i] = { label, handle, el, hd };
      }
      const m = markers[i];
      m.el.dataset.i = i; m.el.classList.toggle('on', i === sel);
      m.el.innerHTML = `<i>✥</i><b>${ko ? s[2] : s[1]}</b><span>${f(s[3])} m</span>`;
      m.label.setLngLat([o.lng, o.lat]);
      m.hd.classList.toggle('on', i === sel);
      m.handle.setLngLat(offset(o, s[3] / 2 + Math.max(14, s[3] * 0.08)));
    });
  }
  function redraw(full = true, keepHandle = false) {
    const src = map.getSource('ships'); if (src) src.setData(features());
    if (full || !keepHandle) syncMarkers(); else syncMarkers();
    panel();
  }
  map.on('load', () => {
    map.addSource('ships', { type: 'geojson', data: features() });
    map.addLayer({ id: 'ship-shadow', type: 'fill', source: 'ships', paint: { 'fill-color': '#000', 'fill-opacity': 0.18, 'fill-translate': [3, 3] } });
    map.addLayer({ id: 'ship-fill', type: 'fill', source: 'ships', paint: { 'fill-color': ['get', 'c'], 'fill-opacity': ['case', ['==', ['get', 'deck'], 1], 0.55, 0.85] } });
    map.addLayer({ id: 'ship-line', type: 'line', source: 'ships', paint: { 'line-color': ['case', ['==', ['get', 'sel'], 1], '#ffffff', '#0b2545'], 'line-width': ['case', ['==', ['get', 'sel'], 1], 3, 1.2] } });
    map.on('click', 'ship-fill', (e) => { const ft = e.features && e.features[0]; if (ft) select(ft.properties.i); });
    map.on('mouseenter', 'ship-fill', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'ship-fill', () => { map.getCanvas().style.cursor = ''; });
    if (init && init.view) map.jumpTo({ center: [init.view[1], init.view[0]], zoom: init.view[2] });
    if (!ships.length) { addShip(pending || (ko ? 'ulcv' : 'titanic'), true); }
    else { sel = ships.length - 1; redraw(); }
    map.on('moveend', writeHash);
  });

  function fitShip(o) {
    const s = BY[o.id], ring = toLL(o, outline(s));
    const lons = ring.map((p) => p[0]), lats = ring.map((p) => p[1]);
    map.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]], { padding: Math.min(host.clientWidth, host.clientHeight) * 0.18, maxZoom: 18, duration: 600 });
  }
  function addShip(id, fit) {
    const c = map.getCenter();
    // next to the last ship if there is one, otherwise in the middle of the map
    const last = ships[ships.length - 1];
    const o = { id, lat: c.lat, lng: c.lng, hdg: last ? last.hdg : 90 };
    if (last && !fit) { const s = BY[last.id], gap = (s[4] + BY[id][4]) / 2 + 20, r = ((last.hdg + 90) * Math.PI) / 180; o.lat = last.lat + (gap * Math.cos(r)) / 110540; o.lng = last.lng + (gap * Math.sin(r)) / (111320 * Math.cos((last.lat * Math.PI) / 180)); }
    if (ships.length >= 4) ships.shift();
    ships.push(o); sel = ships.length - 1; redraw();
    if (fit) fitShip(o);
    writeHash(); track('ship_add', { ship: id });
  }
  function select(i) { sel = i; redraw(); }

  // ---------- panel ----------
  $('smShips').innerHTML = SHIPS.map((s) => `<button type="button" data-id="${s[0]}"><i style="background:${s[5]}"></i>${ko ? s[2] : s[1]} <em>${f(s[3])} m</em></button>`).join('');
  $('smShips').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) addShip(b.dataset.id, !ships.length); });
  $('smPlaces').innerHTML = PLACES.map((p, i) => `<button type="button" data-i="${i}">${ko ? p[1] : p[0]}</button>`).join('');
  $('smPlaces').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (!b) return; const p = PLACES[+b.dataset.i]; goTo(p[2], p[3], ko ? p[1] : p[0]); });
  function goTo(lat, lng, name) {
    placeName = name || '';
    const c = map.getCenter(), dLat = lat - c.lat, dLng = lng - c.lng;
    ships.forEach((o) => { o.lat += dLat; o.lng += dLng; }); // move the ships along with the view
    redraw();
    map.jumpTo({ center: [lng, lat] });
    if (ships[sel]) fitShip(ships[sel]);
    writeHash(); track('place_change');
  }
  $('smSearch').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('smQ').value.trim(); if (!q) return;
    $('smMsg').textContent = T.searching;
    fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=' + (ko ? 'ko' : 'en') + '&q=' + encodeURIComponent(q))
      .then((r) => r.json()).then((j) => {
        if (!j.length) { $('smMsg').textContent = T.notFound; return; }
        $('smMsg').textContent = ''; goTo(+j[0].lat, +j[0].lon, q); track('place_search');
      }).catch(() => { $('smMsg').textContent = T.notFound; });
  });
  $('smLoc').addEventListener('click', () => {
    if (!navigator.geolocation) { $('smMsg').textContent = T.locErr; return; }
    navigator.geolocation.getCurrentPosition((p) => { $('smMsg').textContent = ''; goTo(p.coords.latitude, p.coords.longitude, ''); track('place_mylocation'); },
      () => { $('smMsg').textContent = T.locErr; }, { enableHighAccuracy: false, timeout: 10000 });
  });

  function panel() {
    const o = ships[sel], box = $('smSel');
    if (!o) { box.innerHTML = `<p class="hint">${T.none}</p>`; return; }
    const s = BY[o.id];
    box.innerHTML = `<div class="sm-cur"><i style="background:${s[5]}"></i><b>${ko ? s[2] : s[1]}</b><button type="button" class="ghost sm-rm" id="smRm">${T.remove}</button></div>
      <div class="grid kpis"><div class="stat hl"><b>${f(s[3])} m</b><span>${T.len}</span></div><div class="stat"><b>${f(s[4], 1)} m</b><span>${T.beam}</span></div></div>
      <p class="hint" style="margin:8px 0">${T.cmp(s)}</p>
      <label for="smHdg">${T.heading} <b>${Math.round(o.hdg)}°</b></label><input type="range" id="smHdg" min="0" max="359" step="1" value="${Math.round(o.hdg)}">`;
    $('smHdg').addEventListener('input', (e) => { ships[sel].hdg = +e.target.value; const src = map.getSource('ships'); if (src) src.setData(features()); syncMarkers(); box.querySelector('label b').textContent = Math.round(ships[sel].hdg) + '°'; });
    $('smHdg').addEventListener('change', writeHash);
    $('smRm').addEventListener('click', () => { ships.splice(sel, 1); sel = ships.length - 1; redraw(); writeHash(); });
  }

  // ---------- picture and share ----------
  function picture() {
    const src = map.getCanvas(), w = src.width, h = src.height, dpr = w / src.clientWidth;
    const c = document.createElement('canvas'); c.width = w; c.height = h + Math.round(56 * dpr);
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    g.font = `700 ${Math.round(13 * dpr)}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    ships.forEach((o) => {
      const s = BY[o.id], p = map.project([o.lng, o.lat]), t = `${ko ? s[2] : s[1]} · ${f(s[3])} m`;
      const tw = g.measureText(t).width + 14 * dpr;
      g.fillStyle = 'rgba(11,37,69,.85)'; g.fillRect(p.x * dpr - tw / 2, p.y * dpr - 12 * dpr, tw, 24 * dpr);
      g.fillStyle = '#fff'; g.fillText(t, p.x * dpr, p.y * dpr);
    });
    g.fillStyle = '#0b2545'; g.fillRect(0, h, w, c.height - h);
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `700 ${Math.round(16 * dpr)}px system-ui, sans-serif`;
    const names = ships.map((o) => (ko ? BY[o.id][2] : BY[o.id][1])).join(', ');
    g.fillText(placeName ? (ko ? `${placeName} 위의 ${names}` : `${names} ${T.on} ${placeName}`) : names, 14 * dpr, h + 20 * dpr);
    g.font = `${Math.round(12 * dpr)}px system-ui, sans-serif`; g.fillStyle = '#7fdbe3';
    g.fillText('navaltool.com · © OpenStreetMap contributors, OpenFreeMap', 14 * dpr, h + 40 * dpr);
    return c;
  }
  $('smPng').addEventListener('click', () => {
    const c = picture(), a = document.createElement('a');
    a.href = c.toDataURL('image/png'); a.download = 'ship-on-map.png'; a.click();
    flash($('smPng'), T.saved); track('export_png');
  });
  $('smShare').addEventListener('click', () => {
    writeHash();
    const url = location.href, title = document.title;
    if (navigator.share) navigator.share({ title, url }).then(() => track('share_native')).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => { flash($('smShare'), T.copied); track('share_link'); });
  });
  $('smFull').addEventListener('click', () => { const w = host.closest('.sm-view'); if (document.fullscreenElement) document.exitFullscreen(); else if (w.requestFullscreen) w.requestFullscreen(); });
  document.addEventListener('fullscreenchange', () => setTimeout(() => map.resize(), 100));
  function flash(b, t) { const o = b.innerHTML; b.textContent = t; setTimeout(() => (b.innerHTML = o), 1800); }
  function track(n, x) { if (window.ntTrack) window.ntTrack(n, x); }
  $('smHint').textContent = T.drag;
})();
