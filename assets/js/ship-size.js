/* Ship size comparison. Typical public dimensions (approximate) for ship classes, famous ships and landmarks. */
(function () {
  const { ko, $, f } = NT;
  // id, en, ko, length m, beam m, draught m, group, note en, note ko
  const S = [
    ['ulcv', 'Ultra large container ship', '초대형 컨테이너선', 400, 61.5, 16.5, 'box', '~24,000 TEU', '약 24,000 TEU'],
    ['neo', 'Neopanamax container ship', '네오파나막스 컨테이너선', 366, 51, 15.2, 'box', '~14,000 TEU', '약 14,000 TEU'],
    ['pmx', 'Panamax container ship', '파나막스 컨테이너선', 294, 32.3, 12, 'box', '~4,500 TEU', '약 4,500 TEU'],
    ['feeder', 'Feeder container ship', '피더 컨테이너선', 172, 27.5, 9.5, 'box', '~1,700 TEU', '약 1,700 TEU'],
    ['vlcc', 'VLCC crude tanker', 'VLCC 원유 운반선', 330, 60, 22.5, 'tank', '~2 million barrels', '약 200만 배럴'],
    ['suezmax', 'Suezmax tanker', '수에즈막스 탱커', 274, 48, 17, 'tank', '~1 million barrels', '약 100만 배럴'],
    ['aframax', 'Aframax tanker', '아프라막스 탱커', 245, 44, 15, 'tank', '~110,000 DWT', '약 11만 DWT'],
    ['mr', 'MR product tanker', 'MR 석유제품선', 183, 32.2, 12.5, 'tank', '~50,000 DWT', '약 5만 DWT'],
    ['vloc', 'Very large ore carrier', '초대형 광석선', 362, 65, 23, 'bulk', '~400,000 DWT', '약 40만 DWT'],
    ['cape', 'Capesize bulk carrier', '케이프사이즈 벌크선', 292, 45, 18.2, 'bulk', '~180,000 DWT', '약 18만 DWT'],
    ['ultra', 'Ultramax bulk carrier', '울트라막스 벌크선', 200, 32.3, 13.3, 'bulk', '~63,000 DWT', '약 6.3만 DWT'],
    ['handy', 'Handysize bulk carrier', '핸디사이즈 벌크선', 180, 30, 10.5, 'bulk', '~38,000 DWT', '약 3.8만 DWT'],
    ['qmax', 'Largest LNG carrier (Q-Max)', '최대급 LNG선 (Q-Max)', 345, 53.8, 12, 'gas', '266,000 m³', '266,000 m³'],
    ['lng', 'Standard LNG carrier', '표준 LNG 운반선', 295, 46.4, 11.5, 'gas', '~174,000 m³', '약 174,000 m³'],
    ['pctc', 'Car carrier', '자동차 운반선', 200, 36.5, 10, 'roro', '~7,000 cars', '약 7,000대'],
    ['ropax', 'Ro-pax ferry', '카페리', 200, 30, 6.8, 'roro', '~2,500 lane metres', '약 2,500 차선미터'],
    ['cruise', 'Largest cruise ship class', '최대급 크루즈선', 365, 48.5, 9.3, 'pax', '~7,600 guests', '승객 약 7,600명'],
    ['qm2', 'Ocean liner Queen Mary 2', '오션 라이너 퀸 메리 2', 345, 41, 10.3, 'pax', '2004', '2004년'],
    ['titanic', 'RMS Titanic (1912)', '타이타닉 (1912)', 269.1, 28.2, 10.5, 'pax', '1912', '1912년'],
    ['seawise', 'Seawise Giant, longest ship ever', '시와이즈 자이언트 (역대 최장)', 458.5, 68.8, 24.6, 'tank', '1979-2010', '1979~2010년'],
    ['cvn', 'Supercarrier (Nimitz class)', '초대형 항공모함 (니미츠급)', 333, 40.8, 11.3, 'navy', 'flight deck 77 m wide', '비행갑판 폭 77 m'],
    ['ddg', 'Destroyer', '구축함', 155, 20, 9.4, 'navy', '~9,000 t', '약 9,000톤'],
    ['ffg', 'Frigate', '호위함', 135, 16, 5, 'navy', '~4,000 t', '약 4,000톤'],
    ['yacht', 'Superyacht', '슈퍼요트', 100, 16, 4.5, 'small', '', ''],
    ['tug', 'Harbour tug', '항만 예인선', 32, 12, 5.5, 'small', '~70 t bollard pull', '예인력 약 70톤'],
    ['sail', '40 ft sailboat', '40피트 요트', 12, 4, 2, 'small', '', '']
  ];
  // landmarks: id, en, ko, length (m), width (m), kind
  const L = [
    ['pitch', 'Football pitch', '축구장', 105, 68, 'pitch'],
    ['eiffel', 'Eiffel Tower (lying down)', '에펠탑 (눕힌 길이)', 330, 125, 'tower'],
    ['empire', 'Empire State Building (lying down)', '엠파이어 스테이트 빌딩 (눕힌 길이)', 443, 57, 'tower'],
    ['lotte', 'Lotte World Tower (lying down)', '롯데월드타워 (눕힌 길이)', 555, 70, 'tower'],
    ['b747', 'Boeing 747-8 jet', '보잉 747-8 여객기', 76.3, 68.4, 'plane']
  ];
  const CAN = [
    ['Panamax', '파나막스', 294.13, 32.31, 12.04], ['Neopanamax', '네오파나막스', 366, 51.25, 15.2],
    ['Suez', '수에즈', 1e9, 77.5, 20.1], ['Malacca', '말라카', 470, 60, 20.5]
  ];
  const GR = ko ? { box: '컨테이너선', tank: '탱커', bulk: '벌크선', gas: '가스선', roro: '로로·카페리', pax: '여객선', navy: '함정', small: '소형선', land: '랜드마크 비교' }
    : { box: 'Container ships', tank: 'Tankers', bulk: 'Bulk carriers', gas: 'Gas carriers', roro: 'Ro-ro & ferries', pax: 'Passenger ships', navy: 'Naval', small: 'Small craft', land: 'Compare with' };
  const COLS = ['#1d4e89', '#0e9aa7', '#f4b942', '#c2410c', '#7c3aed', '#15803d', '#be185d', '#475569'];
  const T = ko ? { name: '이름', L: '길이', B: '폭', T: '흘수', fit: '운하·해협 통과', x: '타이타닉 대비', pitch: '축구장', max: '최대 8개까지 고를 수 있습니다.', pick: '배를 하나 이상 고르세요.', m: 'm', note: '치수는 공개 자료 기준의 대표값(근사)입니다. 통과 여부는 길이·폭·흘수만 본 단순 비교입니다.' }
    : { name: 'Name', L: 'Length', B: 'Beam', T: 'Draught', fit: 'Canal / strait fit', x: 'vs Titanic', pitch: 'pitches', max: 'You can pick up to 8.', pick: 'Pick at least one ship.', m: 'm', note: 'Dimensions are typical public figures (approximate). Canal fit is a simple length/beam/draught check.' };
  const BY = {}; S.forEach((s) => (BY[s[0]] = { id: s[0], n: ko ? s[2] : s[1], L: s[3], B: s[4], T: s[5], g: s[6], note: ko ? s[8] : s[7] }));
  L.forEach((l) => (BY[l[0]] = { id: l[0], n: ko ? l[2] : l[1], L: l[3], B: l[4], g: 'land', kind: l[5] }));
  let sel = ['ulcv', 'titanic', 'cvn', 'pitch'];
  // buildings for the "stand it up" view: en, ko, height m, base width m, style
  const BLD = [
    ['63 Building, Seoul', '63빌딩', 249, 40, 'box'], ['Eiffel Tower', '에펠탑', 330, 125, 'eiffel'],
    ['Empire State Building', '엠파이어 스테이트 빌딩', 443, 57, 'step'], ['Lotte World Tower', '롯데월드타워', 555, 70, 'taper'],
    ['Burj Khalifa', '부르즈 할리파', 828, 80, 'taper']
  ];
  const FUN = [ // en, ko, length m, emoji
    ['city buses', '시내버스', 12, '🚌'], ['blue whales', '흰긴수염고래', 30, '🐋'], ['Boeing 747s', '보잉 747', 76.3, '✈️'], ['football pitches', '축구장', 105, '⚽']
  ];
  let view = /v=up/.test(location.hash) ? 'up' : 'top';

  // chips
  const box = $('pick'); let h = '';
  [...new Set(S.map((s) => s[6])), 'land'].forEach((g) => {
    h += `<div class="pick-g"><span class="hint">${GR[g]}</span><div class="chips">` + Object.values(BY).filter((o) => o.g === g).map((o) => `<button type="button" data-id="${o.id}">${o.n}</button>`).join('') + '</div></div>';
  });
  box.innerHTML = `<div class="chips vtog" role="group" aria-label="View"><button type="button" data-v="top">${ko ? '위에서 보기' : 'From above'}</button><button type="button" data-v="up">${ko ? '건물 옆에 세우기' : 'Stand it up next to buildings'}</button></div>` + h;
  box.addEventListener('click', (e) => {
    const v = e.target.closest('button[data-v]'); if (v) { view = v.dataset.v; draw(); return; }
    const b = e.target.closest('button[data-id]'); if (!b) return;
    const id = b.dataset.id, i = sel.indexOf(id);
    if (i >= 0) sel.splice(i, 1); else { if (sel.length >= 8) { $('msg').textContent = T.max; return; } sel.push(id); }
    $('msg').textContent = ''; draw();
  });

  function shape(o, x0, yc, k) {
    const l = o.L * k, b = o.B * k, y = yc;
    if (o.kind === 'pitch') return `<rect x="${x0}" y="${y - b / 2}" width="${l}" height="${b}" fill="#4ade80" stroke="#15803d" stroke-width="1"/><line x1="${x0 + l / 2}" y1="${y - b / 2}" x2="${x0 + l / 2}" y2="${y + b / 2}" stroke="#fff"/><circle cx="${x0 + l / 2}" cy="${y}" r="${9.15 * k}" fill="none" stroke="#fff"/>`;
    if (o.kind === 'tower') return `<polygon points="${x0},${y - b / 2} ${x0 + l * 0.35},${y - b * 0.12} ${x0 + l},${y - 0.6} ${x0 + l},${y + 0.6} ${x0 + l * 0.35},${y + b * 0.12} ${x0},${y + b / 2}" fill="#94a3b8" stroke="#475569" stroke-width="1"/>`;
    if (o.kind === 'plane') return `<path d="M${x0},${y} L${x0 + l * 0.08},${y - 2 * k} L${x0 + l * 0.85},${y - 2.2 * k} Q${x0 + l},${y} ${x0 + l * 0.85},${y + 2.2 * k} L${x0 + l * 0.08},${y + 2 * k} Z M${x0 + l * 0.42},${y} L${x0 + l * 0.3},${y - b / 2} L${x0 + l * 0.38},${y - b / 2} L${x0 + l * 0.6},${y} L${x0 + l * 0.38},${y + b / 2} L${x0 + l * 0.3},${y + b / 2} Z M${x0},${y} L${x0 - 1},${y - 10 * k} L${x0 + l * 0.1},${y - 10 * k} L${x0 + l * 0.14},${y} L${x0 + l * 0.1},${y + 10 * k} L${x0 - 1},${y + 10 * k} Z" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>`;
    return null;
  }
  function hull(o, x0, yc, k, col) {
    const l = o.L * k, b = o.B * k / 2, y = yc;
    const bowStart = o.g === 'navy' || o.g === 'small' ? 0.55 : 0.8;
    const d = `M${x0},${y - b * 0.82} Q${x0},${y - b} ${x0 + l * 0.05},${y - b} L${x0 + l * bowStart},${y - b} Q${x0 + l * 0.97},${y - b * 0.7} ${x0 + l},${y} Q${x0 + l * 0.97},${y + b * 0.7} ${x0 + l * bowStart},${y + b} L${x0 + l * 0.05},${y + b} Q${x0},${y + b} ${x0},${y + b * 0.82} Z`;
    let s = `<path d="${d}" fill="${col}" fill-opacity=".85" stroke="#0b2545" stroke-width="1"/>`;
    if (o.id === 'cvn') s += `<path d="M${x0 + l * 0.02},${y - 38.5 * k} L${x0 + l * 0.98},${y - 25 * k} L${x0 + l * 0.98},${y + 15 * k} L${x0 + l * 0.02},${y + 33 * k} Z" fill="${col}" fill-opacity=".35" stroke="#0b2545" stroke-width=".8" stroke-dasharray="3 2"/>`;
    return s;
  }
  function draw() {
    box.querySelectorAll('button[data-id]').forEach((b) => b.classList.toggle('on', sel.includes(b.dataset.id)));
    box.querySelectorAll('button[data-v]').forEach((b) => b.classList.toggle('on', b.dataset.v === view));
    document.querySelector('.out-title h2').textContent = view === 'up' ? (ko ? '배를 세우면 건물보다 클까?' : 'Stood on end, next to famous buildings') : (ko ? '같은 축척, 위에서 본 모습' : 'To scale, seen from above');
    const items = sel.map((id) => BY[id]).filter(Boolean);
    if (!items.length) { $('viz').innerHTML = ''; $('out').innerHTML = `<div class="msg">${T.pick}</div>`; history.replaceState(null, '', location.pathname); return; }
    if (view === 'up') drawUp(items); else {
    const W = Math.max(320, ($('viz').clientWidth || 900) - 20), padL = 6, padR = 10, maxL = Math.max(...items.map((o) => o.L)), k = (W - padL - padR) / maxL;
    let y = 34, s = '';
    // ruler
    const step = (maxL > 300 ? 50 : maxL > 120 ? 20 : maxL > 40 ? 10 : 2) * (W < 600 ? 2 : 1);
    for (let m = 0; m <= maxL + 0.01; m += step) { const x = padL + m * k; s += `<line x1="${x}" y1="22" x2="${x}" y2="28" stroke="#5a6a80"/><text x="${x}" y="17" font-size="11" text-anchor="${m === 0 ? 'start' : 'middle'}" fill="#5a6a80">${m}${m === 0 ? ' m' : ''}</text>`; }
    s += `<line x1="${padL}" y1="28" x2="${padL + maxL * k}" y2="28" stroke="#5a6a80"/>`;
    items.forEach((o, i) => {
      const col = COLS[i % COLS.length], bh = Math.max((o.id === 'cvn' ? 77 : o.B) * k, 6), lab = 18;
      y += lab; const yc = y + (o.id === 'cvn' ? 38.5 * k : bh / 2);
      s += `<text x="${padL}" y="${y - 5}" font-size="13" font-weight="700" fill="#0b2545">${o.n} <tspan font-weight="400" fill="#5a6a80">${f(o.L, o.L < 50 ? 1 : 0)} × ${f(o.B, 1)} m</tspan></text>`;
      s += shape(o, padL, yc, k) || hull(o, padL, yc, k, col);
      y += bh + 14;
    });
    s += `<line x1="${padL}" y1="30" x2="${padL}" y2="${y - 10}" stroke="#94a3b8" stroke-dasharray="3 3"/>`;
    $('viz').innerHTML = `<svg viewBox="0 0 ${W} ${y}" style="width:100%;display:block" role="img">${s}</svg>`;
    }
    funBox(items);
    // table
    const tit = BY.titanic.L;
    let t = `<div class="tablewrap"><table><tr><th>${T.name}</th><th class="num">${T.L}</th><th class="num">${T.B}</th><th class="num">${T.T}</th><th class="num">${T.x}</th><th>${T.fit}</th></tr>`;
    items.forEach((o) => {
      const fit = o.T ? CAN.map(([en, kn, cl, cb, ct]) => `<span title="${ko ? kn : en}" style="white-space:nowrap">${o.L <= cl && o.B <= cb && o.T <= ct ? '✅' : '❌'} ${ko ? kn : en}</span>`).join(' ') : '';
      t += `<tr><td>${o.n}${o.note ? `<br><span class="hint">${o.note}</span>` : ''}</td><td class="num">${f(o.L, 1)} m</td><td class="num">${f(o.B, 1)} m</td><td class="num">${o.T ? f(o.T, 1) + ' m' : '–'}</td><td class="num">× ${f(o.L / tit, 2)}</td><td style="font-size:.85rem">${fit}</td></tr>`;
    });
    $('out').innerHTML = t + `</table></div><p class="hint">${T.note}</p>`;
    history.replaceState(null, '', '#s=' + sel.join(',') + (view === 'up' ? '&v=up' : ''));
  }
  function drawUp(items) {
    const ships = items.filter((o) => o.g !== 'land');
    const all = [...ships.map((o) => ({ n: o.n, h: o.L, w: Math.max(o.B, 8), ship: o })), ...BLD.map((b) => ({ n: ko ? b[1] : b[0], h: b[2], w: b[3], st: b[4] }))].sort((a, b) => a.h - b.h);
    const W = Math.max(320, ($('viz').clientWidth || 900) - 20), H = W < 600 ? 380 : 460, top = 30, base = H - 46;
    const maxH = Math.max(...all.map((o) => o.h)), k = (base - top) / maxH, slot = W / all.length;
    let s = `<rect x="0" y="${base}" width="${W}" height="${H - base}" fill="#cbd5c0"/>`;
    for (let m = 100; m < maxH; m += maxH > 600 ? 200 : 100) { const y = base - m * k; s += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="#94a3b8" stroke-dasharray="2 4"/><text x="2" y="${y - 3}" font-size="10" fill="#5a6a80">${m} m</text>`; }
    let ci = 0;
    all.forEach((o, i) => {
      const cx = slot * i + slot / 2, h = o.h * k, w = Math.min(slot * 0.7, Math.max(o.w * k, 6)), x = cx - w / 2, y = base - h;
      if (o.ship) {
        const col = COLS[ci++ % COLS.length];
        s += `<path d="M${x},${base} L${x},${y + w * 0.6} Q${cx},${y - w * 0.2} ${x + w},${y + w * 0.6} L${x + w},${base} Z" fill="${col}" fill-opacity=".9" stroke="#0b2545"/>`;
      } else if (o.st === 'eiffel') {
        s += `<path d="M${x},${base} Q${cx - w * 0.12},${base - h * 0.45} ${cx - 1.5},${y} L${cx + 1.5},${y} Q${cx + w * 0.12},${base - h * 0.45} ${x + w},${base} L${cx + w * 0.18},${base} Q${cx},${base - h * 0.2} ${cx - w * 0.18},${base} Z" fill="#8a6d4b" stroke="#5b4630"/>`;
      } else if (o.st === 'taper') {
        s += `<path d="M${x},${base} L${cx - w * 0.12},${y + h * 0.08} L${cx},${y} L${cx + w * 0.12},${y + h * 0.08} L${x + w},${base} Z" fill="#a7b4c2" stroke="#475569"/>`;
      } else if (o.st === 'step') {
        s += `<path d="M${x},${base} L${x},${base - h * 0.55} L${x + w * 0.15},${base - h * 0.55} L${x + w * 0.15},${base - h * 0.8} L${cx - w * 0.15},${base - h * 0.8} L${cx - 1},${y} L${cx + 1},${y} L${cx + w * 0.15},${base - h * 0.8} L${x + w * 0.85},${base - h * 0.8} L${x + w * 0.85},${base - h * 0.55} L${x + w},${base - h * 0.55} L${x + w},${base} Z" fill="#b8a98f" stroke="#6b5d45"/>`;
      } else s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d4a017" stroke="#8a6a0a"/>`;
      s += `<text x="${cx}" y="${y - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#0b2545">${f(o.h, 0)} m</text>`;
      const words = o.n.split(' '), lines = []; let ln = '';
      words.forEach((wd) => { if ((ln + ' ' + wd).trim().length > Math.max(7, slot / (slot < 60 ? 5.2 : 6.5))) { lines.push(ln.trim()); ln = wd; } else ln += ' ' + wd; }); lines.push(ln.trim());
      lines.slice(0, 3).forEach((t, j) => (s += `<text x="${cx}" y="${base + 14 + j * 12}" font-size="${slot < 60 ? 8.5 : 10.5}" text-anchor="middle" fill="${o.ship ? '#0b2545' : '#334155'}" font-weight="${o.ship ? 700 : 400}">${t}</text>`));
    });
    if (!ships.length) s += `<text x="${W / 2}" y="${top + 10}" text-anchor="middle" font-size="13" fill="#5a6a80">${ko ? '배를 하나 고르세요' : 'Pick a ship to stand it up'}</text>`;
    $('viz').innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block" role="img">${s}</svg>`;
  }
  function funBox(items) {
    const o = items.find((x) => x.g !== 'land'); let el = $('fun');
    if (!el) { el = document.createElement('div'); el.id = 'fun'; el.className = 'funbox'; $('viz').after(el); }
    if (!o) { el.innerHTML = ''; return; }
    const walk = o.L / (5000 / 60);
    el.innerHTML = `<b>${o.n}</b> ${ko ? '길이는' : 'is as long as'} ` + FUN.map(([en, kn, l, e]) => `<span>${e} <b>${f(o.L / l, o.L / l < 10 ? 1 : 0)}</b> ${ko ? kn : en}</span>`).join('') + `<span>🚶 ${ko ? '갑판 끝까지 걸어서' : 'walk bow to stern in'} <b>${f(walk, 1)}</b> ${ko ? '분' : 'min'}</span>`;
  }
  const m = location.hash.match(/s=([a-z0-9,]+)/); if (m) sel = m[1].split(',').filter((x) => BY[x]).slice(0, 8);
  NT.share($('share'));
  draw();
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 200); });
})();
