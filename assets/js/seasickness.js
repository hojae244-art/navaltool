/* Seasickness risk planner. No live weather: typical monthly wave climate per sea area (rough,
   long-term averages) or the user's own forecast. Motion model: rms vertical acceleration of a
   random sea (ω² · Hs/4), a simple ship response by wavelength/length, cabin position factors,
   ISO 2631-1 motion sickness dose value MSDV = a_w,rms · √t and vomiting % ≈ MSDV / 3. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const L = (en, k) => (ko ? k : en);
  // id, en, ko, winter Hs (m), summer Hs, winter Tp (s), summer Tp, hemisphere, storm months, storm name en/ko
  const SEAS = [
    ['caribbean', 'Caribbean', '카리브해', 1.8, 1.3, 7, 6.5, 'N', [6, 11], 'hurricane season', '허리케인 시즌'],
    ['med_w', 'Western Mediterranean', '서지중해 (스페인·프랑스·이탈리아)', 1.4, 0.7, 6.5, 5, 'N'],
    ['med_e', 'Greek islands & eastern Med', '그리스 섬·동지중해', 1.2, 0.9, 6, 5, 'N'],
    ['n_atl', 'North Atlantic crossing', '북대서양 횡단', 4.0, 2.0, 10, 8.5, 'N'],
    ['biscay', 'Bay of Biscay', '비스케이만', 3.5, 1.5, 10, 8, 'N'],
    ['north_sea', 'North Sea & British Isles', '북해·영국 주변', 2.9, 1.2, 8, 6.5, 'N'],
    ['norway', 'Norwegian coast (open sea)', '노르웨이 연안 (외해 구간)', 3.0, 1.4, 9, 7, 'N'],
    ['baltic', 'Baltic Sea', '발트해', 1.3, 0.6, 5.5, 4.5, 'N'],
    ['ny_bermuda', 'US East Coast & Bermuda', '미국 동부·버뮤다', 2.6, 1.4, 8.5, 7, 'N', [8, 10], 'hurricane season', '허리케인 시즌'],
    ['gulf_mex', 'Gulf of Mexico', '멕시코만', 1.3, 0.7, 6, 5, 'N', [6, 11], 'hurricane season', '허리케인 시즌'],
    ['alaska', 'Gulf of Alaska (open sea legs)', '알래스카만 (외해 구간)', 3.5, 1.6, 10, 8, 'N'],
    ['us_west', 'US West Coast & Mexican Riviera', '미국 서부·멕시코 해안', 2.5, 1.8, 11, 9, 'N'],
    ['hawaii', 'Hawaii', '하와이', 2.2, 1.7, 10, 9, 'N'],
    ['korea_s', 'Korea Strait & Jeju', '대한해협·제주 바다', 1.6, 0.9, 6, 5.5, 'N', [7, 10], 'typhoon season', '태풍 시즌'],
    ['east_sea', 'East Sea (Sea of Japan)', '동해 (울릉도 등)', 1.8, 0.8, 7, 5.5, 'N', [8, 9], 'typhoon season', '태풍 시즌'],
    ['yellow', 'Yellow Sea (West Sea)', '서해 (황해)', 1.4, 0.7, 5.5, 4.5, 'N', [7, 9], 'typhoon season', '태풍 시즌'],
    ['japan_pac', 'Japan Pacific coast', '일본 태평양 연안', 2.2, 1.6, 8.5, 8, 'N', [7, 10], 'typhoon season', '태풍 시즌'],
    ['se_asia', 'Southeast Asia (Singapore–Vietnam)', '동남아 (싱가포르~베트남)', 1.4, 0.9, 6, 5, 'N', [9, 11], 'typhoon season', '태풍 시즌'],
    ['tasman', 'Tasman Sea (Australia–New Zealand)', '태즈먼해 (호주~뉴질랜드)', 3.0, 2.3, 10, 9, 'S'],
    ['drake', 'Drake Passage (Antarctica)', '드레이크 해협 (남극)', 4.8, 3.6, 11, 10, 'S'],
    ['sheltered', 'Sheltered water (fjords, Inside Passage, rivers)', '잔잔한 내해 (피오르, 인사이드 패시지, 강)', 0.4, 0.3, 3.5, 3, 'N'],
  ];
  // id, en, ko, length (m), extra factor (roll/stabilisers/jerky motion)
  const SHIPS = [
    ['mega', 'Mega cruise ship (360 m)', '초대형 크루즈선 (360 m)', 360, 0.85],
    ['cruise', 'Large cruise ship (290 m)', '대형 크루즈선 (290 m)', 290, 0.9],
    ['midcruise', 'Mid-size cruise ship (200 m)', '중형 크루즈선 (200 m)', 200, 0.95],
    ['expedition', 'Expedition ship (110 m)', '탐험 크루즈선 (110 m)', 110, 1.0],
    ['ropax', 'Large car ferry (180 m)', '대형 카페리 (180 m)', 180, 1.0],
    ['ferry', 'Ferry (120 m)', '여객선 (120 m)', 120, 1.0],
    ['smallferry', 'Small ferry (60 m)', '소형 여객선 (60 m)', 60, 1.1],
    ['fastcat', 'Fast catamaran ferry (40 m)', '쾌속 카타마란 (40 m)', 40, 1.25],
    ['charter', 'Fishing or tour boat (15 m)', '낚싯배·관광선 (15 m)', 15, 1.4],
    ['yacht', 'Sailing yacht (12 m)', '세일링 요트 (12 m)', 12, 1.4],
  ];
  const DECK = { low: 0.92, mid: 1.0, high: 1.12 };
  const POS = { fwd: 1.5, mid: 1.0, aft: 1.25 };
  const HEAD = { any: 1.0, head: 1.0, beam: 1.1, follow: 0.8 };
  const SUS = { low: 0.4, avg: 1.0, high: 1.7, vhigh: 2.5 };
  const MON = ko ? ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LEVELS = [
    [10, L('Calm', '편안함'), '#15803d'], [25, L('Low', '낮음'), '#65a30d'], [45, L('Moderate', '보통'), '#d97706'],
    [65, L('High', '높음'), '#dc2626'], [101, L('Very high', '매우 높음'), '#7f1d1d']];
  const level = (q) => LEVELS.find((l) => q < l[0]);

  // fill selects
  $('sea').innerHTML = SEAS.map((s) => `<option value="${s[0]}">${ko ? s[2] : s[1]}</option>`).join('') +
    `<option value="own">${L('I have a forecast (type wave height)', '예보를 알고 있음 (파고 직접 입력)')}</option>`;
  $('month').innerHTML = MON.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
  $('ship').innerHTML = SHIPS.map((s) => `<option value="${s[0]}">${ko ? s[2] : s[1]}</option>`).join('');
  $('month').value = new Date().getMonth() + 1;
  $('ship').value = 'cruise';

  function waves(sea, m) {
    const s = SEAS.find((x) => x[0] === sea);
    // roughest around the turn of the year (N) or of mid-year (S). Climatology has a winter plateau, a summer plateau and
    // quick spring/autumn transitions (e.g. northern North Sea ~2.5 m in October), so the cosine is flattened at its ends.
    const peak = s[7] === 'S' ? 6.5 : 12.5, c = Math.cos(2 * Math.PI * (m - peak) / 12);
    const w = (1 + Math.sign(c) * Math.pow(Math.abs(c), 0.6)) / 2;
    const storm = s[8] && m >= s[8][0] && m <= s[8][1];
    return { hs: s[4] + (s[3] - s[4]) * w, tp: s[6] + (s[5] - s[6]) * w, storm, stormName: s[8] ? (ko ? s[10] : s[9]) : '', s };
  }
  // vomiting % and queasy % for a ship / cabin / sea state
  function risk(hs, tp, ship, deck, pos, head, sus, hours) {
    const len = ship[3], lam = 1.56 * tp * tp, x = lam / len;
    const resp = (x * x) / (x * x + 0.6) * (1 + 0.3 * Math.exp(-(((x - 1.1) / 0.35) ** 2)));
    const tm = 0.8 * tp, om = 2 * Math.PI / tm, fq = 1 / tm;
    const wf = fq < 0.08 ? fq / 0.08 : fq > 0.25 ? (0.25 / fq) ** 2 : 1; // ISO 2631 Wf, simplified
    const a = om * om * hs / 4 * resp * DECK[deck] * POS[pos] * HEAD[head] * ship[4] * wf;
    const t = Math.min(Math.max(hours, 0.25), 8) * 3600;
    const vom = Math.min(80, a * Math.sqrt(t) / 3 * SUS[sus]);
    const q = Math.min(97, 100 * (1 - Math.exp(-3 * vom / 100)));
    return { a, vom, q };
  }
  function read() {
    const sea = $('sea').value, m = +$('month').value, own = sea === 'own';
    $('ownbox').hidden = !own; $('monthbox').hidden = own;
    let w;
    if (own) w = { hs: num('hs') || 0, tp: num('tp') || Math.max(4, 3.6 * Math.sqrt(num('hs') || 1)), storm: false };
    else w = waves(sea, m);
    return { sea, m, own, w, ship: SHIPS.find((s) => s[0] === $('ship').value), deck: $('deck').value, pos: $('pos').value, head: $('head').value, sus: $('sus').value, hours: num('hours') || 0 };
  }

  // side view of a ship with 3×3 cabin zones coloured by risk; click a zone to choose that cabin
  const drawW = () => Math.max(320, Math.min(560, $('out').clientWidth || 560));
  function cabinMap(i) {
    const W = drawW(), H = 230, x0 = ko ? 62 : 52, x1 = W - 40, wl = 170, nar = W < 440;
    const cols = ['aft', 'mid', 'fwd'], rows = ['high', 'mid', 'low'];
    const zw = (x1 - x0 - (nar ? 36 : 60)) / 3, zh = 34, top = wl - 3 * zh - 12;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ss-map" role="img" aria-label="${L('Cabin risk map', '객실 위치별 위험도')}">`;
    let wv = `M0 ${wl + 6} Q 35 ${wl - 2} 70 ${wl + 6}`; for (let x = 140; x < W + 70; x += 70) wv += ` T ${x} ${wl + 6}`;
    g += `<path d="${wv} V ${H} H 0 Z" fill="#cfeef1"/>`;
    g += `<path d="M${x0} ${top - 6} H ${x1 - 40} L ${x1 + 20} ${top + 20} L ${x1 - 10} ${wl + 26} H ${x0 + 14} L ${x0} ${wl - 10} Z" fill="#fff" stroke="#0b2545" stroke-width="2"/>`;
    g += `<rect x="${x0 + 30}" y="${top - 30}" width="${zw * 1.6}" height="24" rx="4" fill="#fff" stroke="#0b2545" stroke-width="2"/><rect x="${x0 + 60}" y="${top - 52}" width="28" height="22" fill="#0e9aa7" stroke="#0b2545" stroke-width="2"/>`;
    g += `<line x1="0" y1="${wl}" x2="${W}" y2="${wl}" stroke="#0e9aa7" stroke-dasharray="5 4"/>`;
    let best = null;
    rows.forEach((d, r) => cols.forEach((p, c) => {
      const k = risk(i.w.hs, i.w.tp, i.ship, d, p, i.head, i.sus, i.hours), lv = level(k.q);
      if (!best || k.q < best.q) best = { q: k.q, d, p };
      const x = x0 + (nar ? 12 : 24) + c * zw, y = top + r * zh, me = d === i.deck && p === i.pos;
      g += `<g class="ss-zone" data-d="${d}" data-p="${p}" tabindex="0"><rect x="${x + 2}" y="${y + 2}" width="${zw - 4}" height="${zh - 4}" rx="5" fill="${lv[2]}" fill-opacity="${me ? 1 : 0.78}" stroke="${me ? '#0b2545' : '#fff'}" stroke-width="${me ? 3 : 1}"/>` +
        `<text x="${x + zw / 2}" y="${y + zh / 2 + 5}" text-anchor="middle" font-size="${nar ? 15 : 14}" font-weight="700" fill="#fff">${me ? '★ ' : ''}${f(k.q)}%</text></g>`;
    }));
    const zx = x0 + (nar ? 12 : 24), fs = 13;
    g += `<text x="${zx + zw / 2}" y="${wl + 46}" text-anchor="middle" font-size="${fs}" fill="#0b2545">${L('Aft', '선미')}</text>` +
      `<text x="${zx + zw * 1.5}" y="${wl + 46}" text-anchor="middle" font-size="${fs}" fill="#0b2545">${L('Midship', '중앙')}</text>` +
      `<text x="${zx + zw * 2.5}" y="${wl + 46}" text-anchor="middle" font-size="${fs}" fill="#0b2545">${L('Bow →', '선수 →')}</text>`;
    rows.forEach((d, r) => (g += `<text x="${x0 - 6}" y="${top + r * zh + zh / 2 + 4}" text-anchor="end" font-size="${fs}" fill="#475569">${{ high: L('High', '높은 층'), mid: L('Mid', '중간 층'), low: L('Low', '낮은 층') }[d]}</text>`));
    return { svg: g + '</svg>', best };
  }
  function monthChart(i) {
    const W = drawW(), nar = W < 440, top = 34, H = 186, base = 158, step = (W - 8) / 12, bw = Math.min(40, step * 0.78);
    const all = [];
    for (let m = 1; m <= 12; m++) { const w = waves(i.sea, m); all.push([w, risk(w.hs, w.tp, i.ship, i.deck, i.pos, i.head, i.sus, i.hours)]); }
    const sc = (base - top) / Math.max(20, ...all.map((a) => a[1].q));
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ss-months" role="img" aria-label="${L('Risk by month', '월별 위험도')}">`;
    g += `<line x1="4" x2="${W - 4}" y1="${base}" y2="${base}" stroke="#c5d1df"/>`;
    for (let m = 1; m <= 12; m++) {
      const [w, k] = all[m - 1], lv = level(k.q);
      const h = Math.max(3, k.q * sc), cx = 4 + (m - 0.5) * step, x = cx - bw / 2, me = m === i.m;
      g += `<g class="ss-mon" data-m="${m}" tabindex="0"><rect x="${cx - step / 2 + 1}" y="2" width="${step - 2}" height="${H - 4}" fill="${me ? '#e3f5f6' : 'transparent'}" rx="6"/>` +
        `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="3" fill="${lv[2]}"/>` +
        (w.storm ? `<text x="${cx}" y="${base - h - 22}" text-anchor="middle" font-size="12">🌀</text>` : '') +
        `<text x="${cx}" y="${base - h - 6}" text-anchor="middle" font-size="${nar ? 11 : 12}" font-weight="${me ? 700 : 600}" fill="#0b2545">${f(k.q)}${nar ? '' : '%'}</text>` +
        `<text x="${cx}" y="${base + 18}" text-anchor="middle" font-size="${nar ? 12 : 13}" font-weight="${me ? 700 : 400}" fill="#0b2545">${nar ? (ko ? m : MON[m - 1].slice(0, 1)) : MON[m - 1]}</text></g>`;
    }
    return g + '</svg>';
  }

  $('calc').onclick = () => {
    const i = read(), out = $('out');
    if (!(i.w.hs > 0)) { out.innerHTML = `<div class="msg">${L('Type the forecast wave height.', '예보 파고를 입력하세요.')}</div>`; return; }
    const k = risk(i.w.hs, i.w.tp, i.ship, i.deck, i.pos, i.head, i.sus, i.hours), lv = level(k.q);
    const map = cabinMap(i);
    let h = `<div class="ss-level" style="--lv:${lv[2]}"><b>${lv[1]}</b><span>${L('seasickness risk', '뱃멀미 위험')}</span></div>`;
    h += '<div class="grid kpis">' +
      stat(`${f(k.q)}%`, L('of people feel queasy', '속이 울렁거리는 사람 비율'), true) +
      stat(`${f(k.vom, k.vom < 10 ? 1 : 0)}%`, L('may actually be sick', '실제로 토할 수 있는 사람 비율')) +
      stat(`${f(i.w.hs, 1)} m · ${f(i.w.tp, 0)} s`, i.own ? L('your wave forecast', '입력한 파고·주기') : L('typical waves this month', '이달의 평균적인 파도')) +
      stat(`${f(k.a / 9.81 * 100, 1)}% g`, L('average up-and-down motion', '평균 상하 흔들림')) + '</div>';
    h += `<h3>${L('Which cabin is best? Tap a cabin to choose it', '어느 객실이 좋을까? 칸을 누르면 선택됩니다')}</h3>${map.svg}`;
    const pl = (d, p) => `${{ high: L('high deck', '높은 층'), mid: L('middle deck', '중간 층'), low: L('low deck', '낮은 층') }[d]}, ${{ fwd: L('forward', '선수 쪽'), mid: L('midship', '배 가운데'), aft: L('aft', '선미 쪽') }[p]}`;
    h += `<p class="hint">★ ${L('Your cabin', '내 객실')}: ${pl(i.deck, i.pos)} ${f(k.q)}% · ${L('Best', '가장 편한 곳')}: ${pl(map.best.d, map.best.p)} ${f(map.best.q)}%</p>`;
    if (!i.own) {
      h += `<h3>${L('Best month to go', '언제 가면 덜 흔들릴까')} <span class="hint">· ${ko ? i.w.s[2] : i.w.s[1]}</span></h3>${monthChart(i)}`;
      if (drawW() < 440) h += `<p class="hint ss-mnote">${L('% of people who feel queasy, by month (J = Jan … D = Dec).', '월별 울렁거리는 사람 비율(%)이에요. 숫자는 월이에요.')}</p>`;
      if (i.w.storm) h += `<div class="msg">🌀 ${MON[i.m - 1]}: ${i.w.stormName}. ${L('A passing storm can make the sea much rougher than this average, or change the itinerary. Check the forecast a few days before.', '지나가는 태풍·폭풍이 있으면 이 평균보다 훨씬 거칠어지거나 일정이 바뀔 수 있어요. 출발 며칠 전 예보를 꼭 확인하세요.')}</div>`;
    }
    // bigger ship comparison
    const cmp = SHIPS.map((s) => [s, risk(i.w.hs, i.w.tp, s, i.deck, 'mid', i.head, i.sus, i.hours).q]).sort((a, b) => a[1] - b[1]);
    h += `<h3>${L('Would a different ship help?', '다른 배라면 어떨까')}</h3><p class="hint ss-mnote">${L('Midship cabin on the same deck, calmest first.', '같은 층 배 가운데 객실 기준, 덜 흔들리는 순서예요.')}</p><div class="ss-bars">` + cmp.map(([s, q]) => {
      const lv2 = level(q);
      return `<div class="ss-bar${s === i.ship ? ' me' : ''}"><span>${s === i.ship ? '★ ' : ''}${ko ? s[2] : s[1]}${s === i.ship ? L(' (yours)', ' (내 배)') : ''}</span><i style="width:${Math.max(2, q)}%;background:${lv2[2]}"></i><b>${f(q)}%</b></div>`;
    }).join('') + '</div>';
    const tips = k.q < 10 ? L('Most people will be fine. If you are very sensitive, keep remedies handy anyway.', '대부분 괜찮아요. 아주 예민하다면 멀미약 정도만 챙기세요.')
      : k.q < 45 ? L('Take a seasickness remedy before you board (not after you feel sick), pick a midship cabin, look at the horizon and get fresh air on deck.', '멀미약은 승선 전에 미리 드세요(울렁거린 뒤엔 효과가 약해요). 배 가운데 낮은 객실을 고르고, 수평선을 보며 갑판에서 바람을 쐬세요.')
        : L('Rough for most people. Consider a bigger ship, a calmer month or a sheltered route, take remedies before boarding and lie down midship on a low deck with eyes closed if it gets bad.', '대부분에게 힘든 바다예요. 더 큰 배, 잔잔한 달, 내해 항로를 고려하고, 멀미약은 승선 전에 드세요. 심해지면 배 가운데 낮은 층에서 눈을 감고 누워 있는 게 가장 편해요.');
    h += `<p class="hint">💡 ${tips} ${L('Most people adapt after 2-3 days at sea.', '보통 바다에서 2~3일 지나면 몸이 적응해요.')}</p>`;
    out.innerHTML = h;
    out.querySelectorAll('.ss-zone').forEach((z) => {
      const pick = () => { $('deck').value = z.dataset.d; $('pos').value = z.dataset.p; $('calc').click(); };
      z.addEventListener('click', pick); z.addEventListener('keydown', (e) => { if (e.key === 'Enter') pick(); });
    });
    out.querySelectorAll('.ss-mon').forEach((z) => {
      const pick = () => { $('month').value = z.dataset.m; $('calc').click(); };
      z.addEventListener('click', pick); z.addEventListener('keydown', (e) => { if (e.key === 'Enter') pick(); });
    });
    st.save();
  };
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    const [sea, month, ship, deck, pos, hours] = b.dataset.preset.split(',');
    Object.entries({ sea, month, ship, deck, pos, hours }).forEach(([id, v]) => ($(id).value = v));
    $('calc').click();
  }));
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => { if (Math.abs(window.innerWidth - lastW) < 40) return; lastW = window.innerWidth; clearTimeout(window.ssT); window.ssT = setTimeout(() => $('calc').click(), 150); });
  const st = NT.state($('form'));
  st.load();
  NT.share($('share'));
  $('calc').click();
})();
