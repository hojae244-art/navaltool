/* Boat propeller calculator: theoretical speed = rpm / gear ratio × pitch, slip, wide-open-throttle
   rpm check and pitch change (rule of thumb: 1 inch of pitch ≈ 150-200 rpm at WOT). */
(function () {
  const { ko, $, num, f, stat } = NT;
  const L = (en, k) => (ko ? k : en);
  const SPD = { mph: [1056, 'mph'], kn: [1215.2, 'kn'], kmh: [656.2, 'km/h'] }; // speed = rpm × pitch(in) / k
  const RPM_PER_INCH = 175;
  const slipBand = (s) => s < 0 ? [L('Check your numbers: slip below 0% usually means GPS speed, rpm or gear ratio is off.', '숫자를 확인하세요: 슬립이 0% 미만이면 GPS 속력, rpm, 기어비 중 하나가 틀린 경우가 많아요.'), '#b45309']
    : s < 10 ? [L('Excellent: typical of light, fast boats with a well matched prop.', '아주 좋음: 가볍고 빠른 보트에 잘 맞는 프로펠러 수준이에요.'), '#15803d']
      : s < 15 ? [L('Good: normal for most runabouts and bass boats.', '좋음: 대부분의 소형 보트에서 정상 범위예요.'), '#15803d']
        : s < 25 ? [L('Fair: normal for heavy boats, pontoons and cruisers; high for a light boat.', '보통: 무거운 보트, 폰툰, 크루저라면 정상이고 가벼운 보트라면 높은 편이에요.'), '#d97706']
          : [L('High: a heavy load, a damaged or wrong prop, ventilation, or a displacement hull.', '높음: 과적, 손상되었거나 맞지 않는 프로펠러, 공기 흡입, 또는 배수량형 선체일 수 있어요.'), '#c62828'];

  function gauge(rpm, lo, hi) {
    const max = Math.max(hi * 1.15, rpm * 1.05), W = 520, H = 92, x0 = 20, x1 = 500;
    const X = (r) => x0 + (x1 - x0) * Math.min(1, Math.max(0, r / max));
    const ok = rpm >= lo && rpm <= hi, col = ok ? '#15803d' : '#c62828';
    return `<svg viewBox="0 0 ${W} ${H}" class="pc-gauge" role="img" aria-label="RPM">
      <rect x="${x0}" y="34" width="${x1 - x0}" height="16" rx="8" fill="#e6ecf3"/>
      <rect x="${X(lo)}" y="34" width="${X(hi) - X(lo)}" height="16" fill="#86efac"/>
      <text x="${(X(lo) + X(hi)) / 2}" y="68" text-anchor="middle" font-size="12" fill="#15803d">${L('recommended WOT range', '권장 최대 rpm 범위')} ${f(lo)}–${f(hi)}</text>
      <path d="M${X(rpm)} 28 l-7 -12 h14 z" fill="${col}"/><line x1="${X(rpm)}" y1="30" x2="${X(rpm)}" y2="54" stroke="${col}" stroke-width="3"/>
      <text x="${X(rpm)}" y="12" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${f(rpm)} rpm</text>
      <text x="${x0}" y="86" font-size="11" fill="#64748b">0</text><text x="${x1}" y="86" text-anchor="end" font-size="11" fill="#64748b">${f(max)}</text></svg>`;
  }
  // a propeller seen from the side, advancing one pitch per turn; the actual advance is shorter by the slip
  function advance(theo, act, unit, slip) {
    const W = 520, H = 120, x0 = 30, len = 440, a = len * Math.min(1, Math.max(0, act / theo));
    let coil = '';
    for (let i = 0; i <= 40; i++) { const x = x0 + len * i / 40, y = 46 + 18 * Math.sin(i / 40 * Math.PI * 8); coil += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    return `<svg viewBox="0 0 ${W} ${H}" class="pc-adv" role="img" aria-label="${L('Slip', '슬립')}">
      <path d="${coil}" fill="none" stroke="#9fb3c8" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="${x0}" y="78" width="${len}" height="12" rx="6" fill="#dbe4ee"/>
      <rect x="${x0}" y="78" width="${a}" height="12" rx="6" fill="#0e9aa7"/>
      <text x="${x0 + len}" y="106" text-anchor="end" font-size="12" fill="#475569">${L('in theory', '이론')} ${f(theo, 1)} ${unit}</text>
      <text x="${x0 + Math.max(a, 90)}" y="72" text-anchor="end" font-size="12" font-weight="700" fill="#0b7f8a">${L('actual', '실제')} ${f(act, 1)} ${unit}</text>
      <text x="${x0 + (a + len) / 2}" y="${a > len - 50 ? 106 : 72}" text-anchor="middle" font-size="12" fill="#c62828">${a > len - 50 ? '' : L('slip', '슬립') + ' ' + f(slip, 0) + '%'}</text>
      <g transform="translate(${x0 + a} 84)"><ellipse rx="5" ry="16" fill="#0b2545"/><ellipse rx="12" ry="4" fill="#13315c" transform="rotate(35)"/></g></svg>`;
  }

  $('calc').onclick = () => {
    const rpm = num('rpm'), gr = num('gear') || 1, pitch = num('pitch'), spd = num('speed'), u = $('unit').value;
    const lo = num('lo'), hi = num('hi'), out = $('out');
    if (!(rpm > 0 && pitch > 0)) { out.innerHTML = `<div class="msg">${L('Enter engine rpm and propeller pitch.', '엔진 rpm과 프로펠러 피치를 입력하세요.')}</div>`; return; }
    const k = SPD[u][0], un = SPD[u][1];
    const theo = rpm / gr * pitch / k;
    let h = '';
    const slip = spd > 0 ? (1 - spd / theo) * 100 : NaN;
    h += '<div class="grid kpis">' +
      (spd > 0 ? stat(`${f(slip, 1)}%`, L('propeller slip', '프로펠러 슬립'), true) : '') +
      stat(`${f(theo, 1)} ${un}`, L('speed with zero slip', '슬립 0%일 때 속력'), !(spd > 0)) +
      stat(`${f(rpm / gr)} rpm`, L('propeller shaft rpm', '프로펠러 회전수')) +
      '</div>';
    if (spd > 0) {
      const b = slipBand(slip);
      h += `<div class="pc-note" style="--c:${b[1]}">${b[0]}</div>` + advance(theo, spd, un, slip);
    }
    if (lo > 0 && hi > lo) {
      h += `<h3>${L('Wide-open throttle check', '최대 스로틀(WOT) 점검')}</h3>` + gauge(rpm, lo, hi);
      const mid = (lo + hi) / 2, dp = Math.round((rpm - mid) / RPM_PER_INCH);
      const msg = rpm > hi ? L(`The engine over-revs. Try about <b>${f(pitch + Math.max(1, dp))}"</b> pitch (${dp > 1 ? dp + ' inches' : '1 inch'} more). Each inch of pitch lowers WOT rpm by about 150-200.`, `엔진이 과회전해요. 피치를 약 <b>${f(pitch + Math.max(1, dp))}인치</b>(${Math.max(1, dp)}인치 더 크게)로 바꿔 보세요. 피치 1인치마다 최대 rpm이 약 150~200 줄어요.`)
        : rpm < lo ? L(`The engine can't reach its rated rpm, which strains it and wastes power. Try about <b>${f(pitch + Math.min(-1, dp))}"</b> pitch (${Math.abs(Math.min(-1, dp))} inch less).`, `엔진이 정격 rpm에 못 미쳐 무리가 가고 힘을 다 못 써요. 피치를 약 <b>${f(pitch + Math.min(-1, dp))}인치</b>(${Math.abs(Math.min(-1, dp))}인치 작게)로 바꿔 보세요.`)
          : L('The prop suits this load: wide-open rpm is inside the maker\'s range. If you often carry more people or gear, aim for the upper half.', '이 적재 상태에 맞는 프로펠러예요. 최대 rpm이 제조사 범위 안에 있어요. 사람이나 짐을 자주 더 싣는다면 범위 위쪽 절반을 노리세요.');
      h += `<p class="${rpm > hi || rpm < lo ? 'msg' : 'hint'}">${msg}</p>`;
      // pitch table
      let rows = '';
      for (let d = Math.min(-3, dp - 2); d <= Math.max(3, dp + 2); d++) {
        const p = pitch + d; if (p <= 0) continue;
        const r = rpm - d * RPM_PER_INCH, s = r / gr * p / k * (spd > 0 ? spd / theo : 0.88), ok = r >= lo && r <= hi;
        rows += `<tr${d === 0 ? ' class="best"' : ''}><td>${f(p)}"</td><td class="num" style="color:${ok ? '#15803d' : '#c62828'}">${f(r)}</td><td class="num">${f(s, 1)}</td><td>${ok ? '✓' : r > hi ? L('over-revs', '과회전') : L('lugs', '저회전')}</td></tr>`;
      }
      h += `<h3>${L('If you change the pitch', '피치를 바꾸면')}</h3><div class="tablewrap"><table><tr><th>${L('Pitch', '피치')}</th><th class="num">${L('WOT rpm', '최대 rpm')}</th><th class="num">${L('Top speed', '최고 속력')} (${un})</th><th></th></tr>${rows}</table></div>`;
      h += `<p class="hint">${L('Estimates using about 175 rpm per inch of pitch and the same slip. Aluminium and stainless props, cupping and blade count also change rpm by 100-300.', '피치 1인치당 약 175 rpm, 같은 슬립을 가정한 추정이에요. 알루미늄·스테인리스 재질, 커핑, 날개 수에 따라서도 rpm이 100~300 달라져요.')}</p>`;
    }
    out.innerHTML = h;
    st.save();
  };
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    const [rpm, gear, pitch, speed, unit, lo, hi] = b.dataset.preset.split(',');
    Object.entries({ rpm, gear, pitch, speed, unit, lo, hi }).forEach(([id, v]) => ($(id).value = v));
    $('calc').click();
  }));
  const st = NT.state($('form'));
  st.load();
  NT.share($('share'));
  $('calc').click();
})();
