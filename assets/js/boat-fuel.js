/* Boat fuel, range and hull speed. Public rules of thumb: hull speed 1.34·√LWL(ft),
   displacement speed SLR = 10.665/(lb/shp)^(1/3) (Gerr), planing speed V(mph) = C/√(lb/shp) (Crouch),
   fuel flow = power × BSFC / fuel density, propeller law power ∝ rpm³. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const T = ko ? {
    fill: '수선 길이, 무게, 마력을 입력하세요.', hull: '선체 속도 (Hull speed)', burn: '시간당 연료', range: '항속 거리',
    eff: '연비', trip: '이번 항해 연료', cost: '연료비', est: '추정', given: '입력값', regime: { d: '배수량 항주', s: '반활주', p: '활주' },
    tbl: '스로틀별 추정', rpm: 'RPM (최대 대비)', pw: '출력', spd: '속력', fph: '연료/시간', npg: '연비', rng: '항속 거리',
    thirds: '3분의 1 규칙 행동 반경', thirdsNote: '갈 때 1/3, 돌아올 때 1/3, 예비 1/3', reserve: '예비 포함 항속 거리',
    slr: '속장비 (V/√L)', over: '현재 속력이 선체 속도보다 높습니다. 배수량형 선체라면 연료가 급격히 늘어납니다.',
    note: '추정값입니다. 실제 연료량은 선체 오염, 적재, 파도, 프로펠러에 따라 20~30% 달라질 수 있습니다. 엔진 제조사 연료 곡선이나 실측값이 있으면 고급 설정에 넣으세요.',
    best: '가장 경제적인 스로틀', bestP: '활주 중 가장 경제적', tripLeft: '도착 시 남는 연료', notEnough: '연료가 부족합니다. 예비량까지 쓰게 됩니다.'
  } : {
    fill: 'Enter waterline length, weight and horsepower.', hull: 'Hull speed', burn: 'Fuel burn', range: 'Range',
    eff: 'Economy', trip: 'Trip fuel', cost: 'Fuel cost', est: 'estimated', given: 'your value', regime: { d: 'displacement', s: 'semi-planing', p: 'planing' },
    tbl: 'Estimate by throttle', rpm: 'RPM (of max)', pw: 'Power', spd: 'Speed', fph: 'Fuel / hour', npg: 'Economy', rng: 'Range',
    thirds: 'Rule-of-thirds radius', thirdsNote: '1/3 out, 1/3 back, 1/3 reserve', reserve: 'Range with reserve',
    slr: 'Speed-length ratio', over: 'Your speed is above hull speed. On a displacement hull, fuel burn rises steeply here.',
    note: 'Estimates only. Real burn varies 20-30% with hull fouling, load, sea state and propeller. If you know your engine maker\'s fuel curve or a measured burn, enter it under More options.',
    best: 'Most economical throttle', bestP: 'best on plane', tripLeft: 'Fuel left on arrival', notEnough: 'Not enough fuel: you would dip into the reserve.'
  };
  // [lb per hp·h, lb per US gal]
  const ENG = { g4: [0.50, 6.1], g2: [0.55, 6.1], d: [0.40, 7.1] };
  const C = { d: 0, s: 0, p: 150, f: 190 };
  const U = () => $('units').value === 'm';

  function labels() {
    const m = U();
    document.querySelectorAll('.u-len').forEach((e) => (e.textContent = m ? 'm' : 'ft'));
    document.querySelectorAll('.u-wt').forEach((e) => (e.textContent = m ? 'kg' : 'lb'));
    document.querySelectorAll('.u-pw').forEach((e) => (e.textContent = m ? 'kW' : 'hp'));
    document.querySelectorAll('.u-vol').forEach((e) => (e.textContent = m ? 'L' : 'US gal'));
    document.querySelectorAll('.u-fph').forEach((e) => (e.textContent = m ? 'L/h' : 'gal/h'));
  }
  // convert form values to ft, lb, hp, gal
  function read() {
    const m = U();
    return {
      lwl: num('lwl') * (m ? 3.28084 : 1), w: num('wt') * (m ? 2.20462 : 1), hp: num('hp') * (m ? 1.34102 : 1),
      tank: num('tank') * (m ? 0.264172 : 1), dist: num('dist') || 0, price: num('price') || 0, rpm: num('rpm') / 100,
      eng: $('eng').value, hull: $('hull').value, res: (num('res') || 0) / 100,
      gph: num('gph') > 0 ? num('gph') * (m ? 0.264172 : 1) : 0, kn: num('kn') > 0 ? num('kn') : 0
    };
  }
  function speedAt(i, pFrac) {
    const shp = i.hp * pFrac, lbhp = i.w / shp, sqrtL = Math.sqrt(i.lwl);
    let slr = 10.665 / Math.cbrt(lbhp);
    const cap = { d: 1.4, s: 2.5, p: 2.5, f: 2.5 }[i.hull];
    let kn = Math.min(slr, cap) * sqrtL;
    if (i.hull === 'p' || i.hull === 'f') { const plan = C[i.hull] / Math.sqrt(lbhp) / 1.15078; if (plan / sqrtL > 2.5) kn = Math.max(kn, plan); }
    return kn;
  }
  // specific consumption rises at part load (more for gasoline than diesel)
  const flow = (i, pFrac) => { const e = ENG[i.eng], pen = 1 + (i.eng === 'd' ? 0.5 : 0.8) * Math.pow(1 - pFrac, 3); return i.hp * pFrac * e[0] * pen / e[1]; };

  $('calc').onclick = () => {
    labels();
    const i = read(), m = U(), out = $('out');
    if (!(i.lwl > 0 && i.w > 0 && i.hp > 0)) { out.innerHTML = `<div class="msg">${T.fill}</div>`; return; }
    const vol = (g) => (m ? g / 0.264172 : g), vu = m ? 'L' : 'gal', ecoU = m ? 'nm/L' : 'nm/gal';
    const hullKn = 1.34 * Math.sqrt(i.lwl);
    const pf = Math.min(1, Math.max(0.05, i.rpm ** 3));
    const kn = i.kn || speedAt(i, pf), gph = i.gph || flow(i, pf);
    const npg = kn / gph, usable = i.tank * (1 - i.res), rng = usable * npg, thirds = i.tank / 3 * npg;
    const slr = kn / Math.sqrt(i.lwl), reg = slr < 1.5 ? 'd' : slr < 2.5 ? 's' : 'p';
    let h = '<div class="grid kpis">' +
      stat(f(rng) + ' nm', `${T.reserve} (${f(i.res * 100)}%)`, true) +
      stat(f(vol(gph), 1) + ' ' + (m ? 'L/h' : 'gal/h'), `${T.burn} · ${i.gph ? T.given : T.est}`) +
      stat(f(kn, 1) + ' kn', `${T.spd} · ${i.kn ? T.given : T.est} · ${T.regime[reg]}`) +
      stat(f(m ? npg * 0.264172 : npg, 2) + ' ' + ecoU, T.eff) +
      stat(f(hullKn, 1) + ' kn', T.hull) +
      stat(f(thirds) + ' nm', `${T.thirds} · ${T.thirdsNote}`) + '</div>';
    if (i.dist > 0) {
      const need = i.dist / npg, left = i.tank - need;
      h += '<div class="grid kpis" style="margin-top:10px">' + stat(f(vol(need), 1) + ' ' + vu, T.trip) +
        (i.price ? stat(f(vol(need) * i.price, 0), T.cost) : '') + stat(f(vol(left), 1) + ' ' + vu, T.tripLeft) + '</div>';
      if (left < i.tank * i.res) h += `<div class="msg" style="margin-top:10px">⚠️ ${T.notEnough}</div>`;
    }
    if (reg !== 'p' && i.hull === 'd' && kn > hullKn * 1.02) h += `<div class="msg" style="margin-top:10px">${T.over}</div>`;
    // throttle table
    let rows = '', best = null, bestP = null; const list = [], sq = Math.sqrt(i.lwl);
    for (let r = 0.4; r <= 1.0001; r += 0.05) {
      const p = r ** 3, s = speedAt(i, p), g = flow(i, p) * (i.gph ? i.gph / flow(i, pf) : 1), e = s / g;
      list.push([r, p, s, g, e]); const L = list[list.length - 1]; if (!best || e > best[4]) best = L; if (s / sq > 2.5 && (!bestP || e > bestP[4])) bestP = L;
    }
    list.forEach(([r, p, s, g, e]) => {
      rows += `<tr${r === best[0] || (bestP && r === bestP[0]) ? ' class="best"' : ''}><td>${f(r * 100)}%</td><td class="num">${f(p * 100)}%</td><td class="num">${f(s, 1)}</td><td class="num">${f(vol(g), 1)}</td><td class="num">${f(m ? e * 0.264172 : e, 2)}</td><td class="num">${f(usable * e)}</td></tr>`;
    });
    h += `<h3>${T.tbl}</h3><div class="tablewrap"><table><tr><th>${T.rpm}</th><th class="num">${T.pw}</th><th class="num">${T.spd} (kn)</th><th class="num">${T.fph} (${m ? 'L/h' : 'gal/h'})</th><th class="num">${T.npg} (${ecoU})</th><th class="num">${T.rng} (nm)</th></tr>${rows}</table></div>`;
    h += `<p class="hint">★ ${T.best}: ${f(best[0] * 100)}% RPM${bestP && bestP !== best ? ` · ${T.bestP}: ${f(bestP[0] * 100)}% RPM (${f(bestP[2], 1)} kn)` : ''}. ${T.note}</p>`;
    out.innerHTML = h;
    st.save();
  };
  // unit switch converts the numbers already typed
  let prevM = U();
  $('units').addEventListener('change', () => {
    const m = U(); if (m === prevM) return;
    const k = { lwl: 3.28084, wt: 2.20462, hp: 1.34102, tank: 1 / 0.264172, gph: 1 / 0.264172 };
    for (const id in k) { const v = num(id); if (v > 0) { const nv = m ? v / k[id] : v * k[id]; $(id).value = +nv.toFixed(id === 'lwl' ? 2 : 1); } }
    prevM = m;
  });
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    const [u, lwl, wt, hp, eng, hull, tank, rpm] = b.dataset.preset.split(',');
    $('units').value = u; prevM = U();
    Object.entries({ lwl, wt, hp, tank, rpm }).forEach(([k, v]) => ($(k).value = v));
    $('eng').value = eng; $('hull').value = hull; $('gph').value = ''; $('kn').value = '';
    $('calc').click();
  }));
  const st = NT.state($('form'));
  st.load(); prevM = U();
  NT.share($('share'));
  $('calc').click();
})();
