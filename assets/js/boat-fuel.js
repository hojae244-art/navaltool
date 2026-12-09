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
    slr: '속장비 (V/√L)', over: '선체 속도를 넘었어요. 배수량형 선체는 여기서 속력은 거의 늘지 않고 연료만 급격히 늘어요.',
    note: '추정값입니다. 실제 연료량은 선체 오염, 적재, 파도, 프로펠러에 따라 20~30% 달라질 수 있습니다. 엔진 제조사 연료 곡선이나 실측값이 있으면 고급 설정에 넣으세요.',
    ecoDot: '적정 순항', recC: '적정 순항: {r}% RPM, 약 {k} kn (속장비 {s}), {e}. 배수량형 선체에서 속력과 연료의 균형이 좋은, 선체 속도보다 여유 있는 속도예요.', recP: '활주 중 가장 경제적: {r}% RPM, 약 {k} kn, {e}.', lowNote: '더 낮은 RPM일수록 해리당 연료는 줄지만 그만큼 느려져요.', hump: '활주 진입 구간', explain: '예비 포함 항속 거리({r} nm)는 연료 {p}%를 남기고 편도로 갈 수 있는 거리예요. 3분의 1 규칙 반경({t} nm)은 나갔다가 탱크의 1/3을 남기고 돌아올 수 있는 거리예요.', tripLeft: '도착 시 남는 연료', notEnough: '연료가 부족합니다. 예비량까지 쓰게 됩니다.',
    chEco: '스로틀별 연비 (추정)', chSpd: '스로틀별 속력 (추정)', xRpm: 'RPM (최대 대비 %)', you: '순항', bestDot: '최고 연비', bestPDot: '활주 최고 연비',
    youBest: '순항 = 최고 연비', hullLine: '선체 속도', spdLine: '속력', scaled: '곡선은 추정값이고, 연료 소모는 실측값에 맞춰 보정했어요. 순항 점은 입력한 값이에요.',
    tankPic: '연료 한 탱크로 갈 수 있는 거리 (3분의 1 규칙)', out: '갈 때', back: '돌아올 때', resv: '예비',
    turn: '항구에서 {d} 해리 지점에서 돌아오세요.', tripMark: '이번 항해', tripUse: '이번 항해에 탱크의 {p}%를 써요.', showTbl: '스로틀별 표 보기'
  } : {
    fill: 'Enter waterline length, weight and horsepower.', hull: 'Hull speed', burn: 'Fuel burn', range: 'Range',
    eff: 'Economy', trip: 'Trip fuel', cost: 'Fuel cost', est: 'estimated', given: 'your value', regime: { d: 'displacement', s: 'semi-planing', p: 'planing' },
    tbl: 'Estimate by throttle', rpm: 'RPM (of max)', pw: 'Power', spd: 'Speed', fph: 'Fuel / hour', npg: 'Economy', rng: 'Range',
    thirds: 'Rule-of-thirds radius', thirdsNote: '1/3 out, 1/3 back, 1/3 reserve', reserve: 'Range with reserve',
    slr: 'Speed-length ratio', over: 'You are above hull speed. On a displacement hull, speed barely rises here while fuel burn climbs steeply.',
    note: 'Estimates only. Real burn varies 20-30% with hull fouling, load, sea state and propeller. If you know your engine maker\'s fuel curve or a measured burn, enter it under More options.',
    ecoDot: 'Sensible cruise', recC: 'Sensible cruise: {r}% RPM, about {k} kn (speed-length ratio {s}), {e}. A good balance of speed and fuel for a displacement hull, comfortably below hull speed.', recP: 'Best economy on plane: {r}% RPM, about {k} kn, {e}.', lowNote: 'Lower RPM uses even less fuel per mile, but you go slower.', hump: 'Getting on plane', explain: 'Range with reserve ({r} nm) is how far you can go one way and still keep {p}% of the fuel. The rule-of-thirds radius ({t} nm) is how far out you can go and come back with a third of the tank left.', tripLeft: 'Fuel left on arrival', notEnough: 'Not enough fuel: you would dip into the reserve.',
    chEco: 'Fuel economy by throttle (estimate)', chSpd: 'Speed by throttle (estimate)', xRpm: 'RPM (% of max)', you: 'Cruise', bestDot: 'Most economical', bestPDot: 'Best on plane',
    youBest: 'Cruise = most economical', hullLine: 'Hull speed', spdLine: 'Speed', scaled: 'Curves are estimates, with fuel burn scaled to your measured value; the cruise dot shows your own numbers.',
    tankPic: 'How far one tank goes (rule of thirds)', out: 'Out', back: 'Back', resv: 'Reserve',
    turn: 'Turn back {d} nm from harbour.', tripMark: 'Your trip', tripUse: 'This trip uses {p}% of the tank.', showTbl: 'Show throttle table'
  };
  // [lb per hp·h, lb per US gal]
  const ENG = { g4: [0.50, 6.1], g2: [0.55, 6.1], d: [0.40, 7.1] };
  const C = { d: 0, s: 0, p: 150, f: 190 }, ECO_SLR = 1.15;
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
  // Smooth speed model (no hard caps, no jumps):
  //  - displacement-type speed from Gerr, softly saturated: SLR_eff = x / (1 + (x/S)^4)^(1/4), S = hull's practical limit;
  //  - planing hulls blend from that speed to Crouch's planing speed while Crouch SLR goes 2.0 -> 3.2 ("getting on plane").
  const SMAX = { d: 1.5, s: 2.6, p: 2.2, f: 2.2 }, soft = (x, S) => x / Math.pow(1 + Math.pow(x / S, 4), 0.25);
  function model(i, pFrac) {
    const lbhp = i.w / (i.hp * pFrac), sqrtL = Math.sqrt(i.lwl);
    const kD = soft(10.665 / Math.cbrt(lbhp), SMAX[i.hull]) * sqrtL;
    if (i.hull !== 'p' && i.hull !== 'f') return { kn: kD, w: 0 };
    const plan = C[i.hull] / Math.sqrt(lbhp) / 1.15078, t = Math.min(1, Math.max(0, (plan / sqrtL - 2.0) / 1.2)), w = t * t * (3 - 2 * t);
    return { kn: (1 - w) * kD + w * Math.max(kD, plan), w };
  }
  const speedAt = (i, pFrac) => model(i, pFrac).kn;
  // specific consumption rises at part load (more for gasoline than diesel)
  const flow = (i, pFrac) => { const e = ENG[i.eng], pen = 1 + (i.eng === 'd' ? 0.5 : 0.8) * Math.pow(1 - pFrac, 3); return i.hp * pFrac * e[0] * pen / e[1]; };

  $('calc').onclick = () => {
    labels();
    const i = read(), m = U(), out = $('out');
    if (!(i.lwl > 0 && i.w > 0 && i.hp > 0)) { out.innerHTML = `<div class="msg">${T.fill}</div>`; return; }
    const vol = (g) => (m ? g / 0.264172 : g), vu = m ? 'L' : 'gal', ecoU = m ? 'nm/L' : 'nm/gal';
    const hullKn = 1.34 * Math.sqrt(i.lwl), sq = Math.sqrt(i.lwl);
    const pf = Math.min(1, Math.max(0.05, i.rpm ** 3));
    const kn = i.kn || speedAt(i, pf), gph = i.gph || flow(i, pf);
    const npg = kn / gph, usable = i.tank * (1 - i.res), rng = usable * npg, thirds = i.tank / 3 * npg;
    const slr = kn / sq, reg = slr < 1.5 ? 'd' : slr < 2.5 ? 's' : 'p';
    const eco = (e) => (m ? e * 0.264172 : e);
    let h = '<div class="grid kpis">' +
      stat(f(rng) + ' nm', `${T.reserve} (${f(i.res * 100)}%)`, true) +
      stat(f(vol(gph), 1) + ' ' + (m ? 'L/h' : 'gal/h'), `${T.burn} · ${i.gph ? T.given : T.est}`) +
      stat(f(kn, 1) + ' kn', `${T.spd} · ${i.kn ? T.given : T.est} · ${T.regime[reg]}`) +
      stat(f(eco(npg), 2) + ' ' + ecoU, T.eff) +
      stat(f(hullKn, 1) + ' kn', T.hull) +
      stat(f(thirds) + ' nm', `${T.thirds} · ${T.thirdsNote}`) + '</div>';
    h += `<p class="hint bf-expl">${T.explain.replace('{r}', f(rng)).replace('{p}', f(i.res * 100)).replace('{t}', f(thirds))}</p>`;
    if (i.dist > 0) {
      const need = i.dist / npg, left = i.tank - need;
      h += '<div class="grid kpis" style="margin-top:10px">' + stat(f(vol(need), 1) + ' ' + vu, T.trip) +
        (i.price ? stat(f(vol(need) * i.price, 0), T.cost) : '') + stat(f(vol(left), 1) + ' ' + vu, T.tripLeft) + '</div>';
      if (left < i.tank * i.res) h += `<div class="msg" style="margin-top:10px">⚠️ ${T.notEnough}</div>`;
    }
    if (i.hull === 'd' && slr > 1.34 * 1.02) h += `<div class="msg" style="margin-top:10px">${T.over}</div>`;
    // throttle curve: fuel flow is scaled through the user's measured burn; speed stays estimated, the cruise dot shows the user's own values
    const kG = i.gph ? i.gph / flow(i, pf) : 1;
    const pt = (r) => { const p = r ** 3, md = model(i, p), g = flow(i, p) * kG; return [r, p, md.kn, g, md.kn / g, md.w]; };
    const k0 = Math.max(1, Math.min(8, Math.floor(i.rpm * 20 + 1e-9))), rLo = k0 / 20;
    const fine = [];
    for (let r = rLo; r <= 1.0001; r += 0.01) fine.push(pt(Math.min(1, r)));
    // recommended point: planing hulls -> best economy once fully on plane; displacement/semi -> sensible cruise at SLR ~1.15
    const planing = i.hull === 'p' || i.hull === 'f';
    let rec = null, recKind = '';
    if (planing) fine.forEach((L) => { if (L[5] > 0.98 && (!rec || L[4] > rec[4])) rec = L; });
    if (rec) recKind = 'p';
    else {
      const tgt = ECO_SLR;
      fine.forEach((L) => { if (!rec || Math.abs(L[2] / sq - tgt) < Math.abs(rec[2] / sq - tgt)) rec = L; });
      recKind = 'c';
    }
    const recR = Math.round(rec[0] * 100);
    // hump zone (planing hulls): where the blend is between displacement and planing speed
    const hump = fine.filter((L) => L[5] > 0.02 && L[5] < 0.98);
    let rows = '';
    for (let k = k0; k <= 20; k++) {
      const [r, p, s, g, e] = pt(k / 20), isRec = Math.abs(r * 100 - recR) < 2.5;
      rows += `<tr${isRec ? ' class="best"' : ''}><td>${f(r * 100)}%${isRec ? ' ★' : ''}</td><td class="num">${f(p * 100)}%</td><td class="num">${f(s, 1)}</td><td class="num">${f(vol(g), 1)}</td><td class="num">${f(eco(e), 2)}</td><td class="num">${f(usable * e)}</td></tr>`;
    }
    const cr = Math.min(1, Math.max(0.05, i.rpm)) * 100;
    const recLab = recKind === 'p' ? T.bestPDot : T.ecoDot;
    const youOnRec = Math.abs(cr - recR) < 1.5 && !i.kn && !i.gph;
    const dots = [{ x: recR, y: eco(rec[4]), label: youOnRec ? T.you + ' = ' + recLab : Math.abs(cr - recR) < 9 ? '' : recLab, color: NTChart.C[2] }];
    if (!youOnRec) {
      dots.push({ x: cr, y: eco(npg), label: T.you, color: '#0b2545' });
      if (Math.abs(cr - recR) < 25) dots[eco(npg) < eco(rec[4]) ? 1 : 0].pos = 'below';
    }
    const xb = hump.length > 1 ? [{ x0: hump[0][0] * 100, x1: hump[hump.length - 1][0] * 100, color: '#f47230', label: T.hump }] : [];
    h += `<h3 class="bf-h">${T.chEco}</h3><div id="bf-eco"></div>`;
    h += `<p class="bf-key"><span><i style="background:#0b2545"></i>${T.you}: ${f(cr)}% RPM · ${f(eco(npg), 2)} ${ecoU}</span><span><i style="background:${NTChart.C[2]}"></i>${recLab}: ${f(recR)}% RPM · ${f(eco(rec[4]), 2)} ${ecoU}</span></p>`;
    h += `<h3 class="bf-h">${T.chSpd}</h3><div id="bf-spd"></div>`;
    // range picture: one tank split into thirds, with the trip marked
    const third = thirds, tripPct = i.dist > 0 ? i.dist / npg / i.tank * 100 : 0;
    h += `<h3 class="bf-h">${T.tankPic}</h3><div class="bf-tank">` +
      `<div class="bf-seg" style="background:${NTChart.C[0]}"></div><div class="bf-seg" style="background:${NTChart.C[2]}"></div><div class="bf-seg bf-res"></div>` +
      (tripPct > 0 ? `<div class="bf-trip" title="${T.tripMark}" style="left:${Math.min(100, tripPct)}%"></div>` : '') + '</div>' +
      `<div class="bf-tlab"><span><b>${T.out}</b> ${f(third)} nm</span><span><b>${T.back}</b> ${f(third)} nm</span><span><b>${T.resv}</b> ${f(third)} nm · ${f(vol(i.tank / 3), 0)} ${vu}</span></div>` +
      `<p class="hint bf-turn">${T.turn.replace('{d}', f(third))}${tripPct > 0 ? ' ' + T.tripUse.replace('{p}', f(tripPct)) + (tripPct > 100 ? ' ⚠️' : '') : ''}</p>`;
    const tblOpen = !!document.querySelector('#out details.bf-tbl[open]');
    h += `<details class="adv bf-tbl"${tblOpen ? ' open' : ''}><summary>${T.showTbl}</summary><div class="body"><div class="tablewrap"><table><tr><th>${T.rpm}</th><th class="num">${T.pw}</th><th class="num">${T.spd} (kn)</th><th class="num">${T.fph} (${m ? 'L/h' : 'gal/h'})</th><th class="num">${T.npg} (${ecoU})</th><th class="num">${T.rng} (nm)</th></tr>${rows}</table></div></div></details>`;
    const recTxt = (recKind === 'p' ? T.recP : T.recC).replace('{r}', f(recR)).replace('{k}', f(rec[2], 1)).replace('{e}', f(eco(rec[4]), 2) + ' ' + ecoU).replace('{s}', f(ECO_SLR, 2));
    h += `<p class="hint">★ ${recTxt} ${T.lowNote} ${i.kn || i.gph ? T.scaled + ' ' : ''}${T.note}</p>`;
    out.innerHTML = h;
    const pctF = (v) => f(v) + '%', narrow = out.clientWidth < 480;
    const ecoMax = Math.max(...fine.map((L) => eco(L[4])));
    NTChart.line($('bf-eco'), { series: [{ name: T.npg, points: fine.map((L) => [L[0] * 100, eco(L[4])]), area: true }], xLabel: T.xRpm, yLabel: ecoU, xFmt: pctF, yFmt: (v) => f(v, ecoMax < 10 ? 1 : 0), dots, xbands: xb, height: narrow ? 300 : 230, xMin: rLo * 100, xMax: 100, title: T.chEco });
    const hullPts = [[rLo * 100, hullKn], [100, hullKn]];
    const sDots = [{ x: cr, y: kn, label: T.you + ' ' + f(kn, 1) + ' kn', color: '#0b2545' }];
    if (!youOnRec && Math.abs(cr - recR) >= 6) {
      sDots.push({ x: recR, y: rec[2], label: f(rec[2], 1) + ' kn', color: NTChart.C[2] });
      sDots[rec[2] < kn ? 1 : 0].pos = 'below';
    }
    NTChart.line($('bf-spd'), { series: [{ name: T.spdLine + ' (kn)', points: fine.map((L) => [L[0] * 100, L[2]]) }, { name: T.hullLine + ' ' + f(hullKn, 1) + ' kn', points: hullPts, dash: true, color: '#8a99ab' }], xLabel: T.xRpm, yLabel: 'kn', xFmt: pctF, yFmt: (v) => f(v), dots: sDots, xbands: xb, height: narrow ? 280 : 210, xMin: rLo * 100, xMax: 100, title: T.chSpd });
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
