/* Boat capacity: USCG rule of thumb persons = length × beam / 15 (monohulls under 20 ft), persons from a
   weight capacity per 33 CFR 183.41 ((W − motor − battery − fuel + 32) / 141), and a load check against
   the capacity plate. */
(function () {
  const { ko, $, num, f, stat } = NT;
  const L = (en, k) => (ko ? k : en);
  const M = () => $('units').value === 'm';
  const LB = 2.20462, FT = 3.28084;

  function labels() {
    const m = M();
    document.querySelectorAll('.u-len').forEach((e) => (e.textContent = m ? 'm' : 'ft'));
    document.querySelectorAll('.u-wt').forEach((e) => (e.textContent = m ? 'kg' : 'lb'));
    document.querySelectorAll('.u-vol').forEach((e) => (e.textContent = m ? 'L' : 'US gal'));
  }
  // top view of the boat with one seat per person allowed; filled seats are the people on board
  function boatView(allowed, aboard, over) {
    const W = 520, H = 210, cx = 250, cy = 105, len = 430, beam = 150;
    const n = Math.max(allowed, aboard, 1), cols = Math.ceil(n / 2);
    let g = `<svg viewBox="0 0 ${W} ${H}" class="bc-view" role="img" aria-label="${L('People on board', '탑승 인원')}">`;
    g += `<path d="M${cx - len / 2} ${cy - beam / 2} H ${cx + len / 2 - 90} Q ${cx + len / 2 + 30} ${cy} ${cx + len / 2 - 90} ${cy + beam / 2} H ${cx - len / 2} Z" fill="#fff" stroke="${over ? '#c62828' : '#0b2545'}" stroke-width="3"/>`;
    g += `<rect x="${cx - len / 2 - 26}" y="${cy - 16}" width="26" height="32" rx="5" fill="#475569"/>`;
    const sp = Math.min(70, (len - 130) / cols);
    for (let i = 0; i < n; i++) {
      const c = Math.floor(i / 2), r = i % 2, x = cx - len / 2 + 50 + c * sp, y = cy + (r ? 34 : -34);
      const person = i < aboard, extra = i >= allowed;
      const col = extra ? '#c62828' : '#0e9aa7';
      g += person
        ? `<g transform="translate(${x} ${y})"><circle r="15" fill="${col}"/><circle cy="-4" r="5" fill="#fff"/><path d="M-8 9 a8 7 0 0 1 16 0" fill="#fff"/></g>`
        : `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#9fb3c8" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
    return g + '</svg>';
  }
  function bar(load, cap) {
    const pct = cap > 0 ? load / cap : 0, col = pct > 1 ? '#c62828' : pct > 0.9 ? '#d97706' : '#15803d';
    return `<div class="bc-bar"><i style="width:${Math.min(100, pct * 100)}%;background:${col}"></i><span>${f(pct * 100)}%</span></div>`;
  }

  $('calc').onclick = () => {
    labels();
    const m = M(), w = (id) => (num(id) || 0) * (m ? LB : 1);
    const len = (num('len') || 0) * (m ? FT : 1), beam = (num('beam') || 0) * (m ? FT : 1);
    const plateP = num('platep'), plateW = w('platew');
    const adults = num('adults') || 0, kids = num('kids') || 0;
    const aw = w('aw') || 185, kw = w('kw') || 75;
    const motor = w('motor'), gear = w('gear'), fuel = (num('fuel') || 0) * (m ? 0.264172 : 1) * 6.1, batt = w('batt');
    const out = $('out'), U = (lb) => f(m ? lb / LB : lb) + (m ? ' kg' : ' lb');
    if (!(len > 0 && beam > 0) && !(plateP > 0) && !(plateW > 0)) { out.innerHTML = `<div class="msg">${L('Enter the boat length and beam, or the numbers on the capacity plate.', '보트 길이와 폭, 또는 정원표의 숫자를 입력하세요.')}</div>`; return; }
    const rule = len > 0 && beam > 0 ? Math.floor(len * beam / 15) : 0;
    const fromW = plateW > 0 ? Math.round((plateW - motor - batt - fuel + 32) / 141) : 0;
    const allowed = plateP > 0 ? plateP : fromW > 0 ? Math.min(fromW, rule || fromW) : rule;
    // which source set the limit
    const src = plateP > 0 ? 'plate' : fromW > 0 && rule > 0 ? (fromW === rule ? 'both' : fromW < rule ? 'weight' : 'rule') : fromW > 0 ? 'weight' : 'rule';
    const srcLab = { plate: L('capacity plate', '정원표 기준'), weight: L('from weight capacity (USCG formula)', '최대 적재량으로 계산 (USCG 공식)'), rule: L('rule of thumb L × B ÷ 15', '경험식 길이 × 폭 ÷ 15'), both: L('weight formula and L × B ÷ 15 agree', '적재량 공식과 길이 × 폭 ÷ 15가 같아요') }[src];
    const people = adults * aw + kids * kw, load = people + motor + gear + fuel + batt;
    const aboard = adults + kids;
    // children count as roughly half a seat by weight but every person needs a seat and a life jacket
    const overP = aboard > allowed, overW = plateW > 0 && load > plateW;
    let h = `<div class="bc-verdict ${overP || overW ? 'bad' : 'ok'}">${overP || overW ? '⚠️ ' + L('Overloaded', '정원·적재 초과') : '✓ ' + L('Within capacity', '정원·적재 이내')}</div>`;
    h += '<div class="grid kpis">' +
      stat(`${f(allowed)} ${L('people', '명')}`, srcLab, true) +
      stat(`${f(aboard)} ${L('people', '명')}`, L('on board', '탑승 예정')) +
      stat(U(load), L('total load', '총 적재 무게')) +
      (plateW > 0 ? stat(U(plateW - load), plateW - load >= 0 ? L('weight left', '남은 적재량') : L('over the limit', '초과 무게')) : '') + '</div>';
    if (!(plateP > 0) && fromW > 0 && rule > 0) h += `<p class="hint bc-both">${L(`Weight formula: <b>${fromW}</b> people · rule of thumb L × B ÷ 15: <b>${rule}</b> people. The lower number is used.`, `적재량 공식: <b>${fromW}</b>명 · 경험식 길이 × 폭 ÷ 15: <b>${rule}</b>명. 더 작은 값을 써요.`)}</p>`;
    h += boatView(allowed, aboard, overP || overW);
    if (plateW > 0) h += `<h3>${L('Weight used', '적재량 사용률')}</h3>` + bar(load, plateW);
    const parts = [[L('People', '사람'), people], [L('Motor', '엔진'), motor], [L('Fuel', '연료'), fuel], [L('Battery', '배터리'), batt], [L('Gear, cooler, anchor', '짐·아이스박스·앵커'), gear]].filter((x) => x[1] > 0);
    h += `<div class="tablewrap"><table>${parts.map(([n, v]) => `<tr><td>${n}</td><td class="num">${U(v)}</td></tr>`).join('')}<tr class="best"><td>${L('Total', '합계')}</td><td class="num">${U(load)}</td></tr></table></div>`;
    const notes = [];
    if (rule && plateP > 0 && Math.abs(rule - plateP) >= 2) notes.push(L(`The rule of thumb gives ${rule} people for this size; always go by the plate.`, `이 크기면 경험식으로는 ${rule}명이지만, 항상 정원표가 우선이에요.`));
    if (len >= 20) notes.push(L('Boats 20 ft and over usually have no capacity plate; the L × B ÷ 15 rule is only a rough guide for them.', '20피트(약 6 m) 이상 보트는 정원표가 없는 경우가 많고, 길이 × 폭 ÷ 15는 대략적인 참고값일 뿐이에요.'));
    if (overP) notes.push(L('Too many people: the boat sits lower, takes water over the sides more easily and can capsize when people move to one side.', '인원이 너무 많아요. 배가 깊이 잠기고 옆으로 물이 들어오기 쉬우며, 사람들이 한쪽으로 몰리면 전복될 수 있어요.'));
    if (plateW > 0 && aw > 141 && adults > 0) notes.push(L(`The USCG person count assumes ${m ? '64 kg' : '141 lb'} per person, an average that includes children. Your adults are ${U(aw)} each, so a boat full of adults can be over the weight limit even when the head count is fine: check the weight bar.`, `USCG 인원 계산은 1인당 ${m ? '64 kg' : '141 lb'}(어린이를 포함한 평균)을 가정해요. 성인을 1인당 ${U(aw)}으로 잡았으니, 인원 수는 괜찮아도 성인만 가득 타면 무게가 초과될 수 있어요. 적재량 막대를 확인하세요.`));
    if (overW && !overP) notes.push(L('Weight is over the limit even though the head count is fine: leave some gear or fuel ashore.', '인원은 괜찮지만 무게가 초과예요. 짐이나 연료를 일부 내려 두세요.'));
    notes.push(L('Rough water, a heavy swell or people standing up all reduce safe capacity. Everyone needs a life jacket that fits.', '파도가 높거나 사람들이 서 있으면 안전한 정원은 더 줄어요. 모두 몸에 맞는 구명조끼를 입으세요.'));
    h += `<ul class="hint">${notes.map((n) => `<li>${n}</li>`).join('')}</ul>`;
    out.innerHTML = h;
    st.save();
  };
  let prevM = M();
  $('units').addEventListener('change', () => {
    const m = M(); if (m === prevM) return;
    const k = { len: FT, beam: FT, platew: LB, aw: LB, kw: LB, motor: LB, gear: LB, batt: LB, fuel: 1 / 0.264172 };
    for (const id in k) { const v = num(id); if (v > 0) $(id).value = +(m ? v / k[id] : v * k[id]).toFixed(id === 'len' || id === 'beam' ? 1 : 0); }
    prevM = m;
  });
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    const [len, beam, platep, platew, motor, fuel] = b.dataset.preset.split(',');
    $('units').value = 'us'; prevM = false;
    Object.entries({ len, beam, platep, platew, motor, fuel }).forEach(([id, v]) => ($(id).value = v));
    $('aw').value = 185; $('kw').value = 75; $('batt').value = 50;
    $('calc').click();
  }));
  const st = NT.state($('form'));
  st.load(); prevM = M();
  NT.share($('share'));
  $('calc').click();
})();
