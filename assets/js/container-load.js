/* NavalTool Container Load Calculator: CBM, weight, number of containers and a 3D loading plan.
   Loading heuristic: wall building with free spaces. Biggest cargo first, block by block from the front wall to the door;
   each block picks the orientation / row count that leaves the most room for more units, smaller items fill the gaps. */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  // Typical ISO container inside dimensions (m) and max payload (kg). Values vary by maker and carrier.
  const BOX = {
    '20GP': { en: "20' standard", ko: "20' 일반", L: 5.898, W: 2.352, H: 2.393, pay: 28200, door: [2.343, 2.280] },
    '40GP': { en: "40' standard", ko: "40' 일반", L: 12.032, W: 2.352, H: 2.393, pay: 26700, door: [2.343, 2.280] },
    '40HC': { en: "40' high cube", ko: "40' 하이큐브", L: 12.032, W: 2.352, H: 2.698, pay: 26500, door: [2.343, 2.585] },
    '45HC': { en: "45' high cube", ko: "45' 하이큐브", L: 13.556, W: 2.352, H: 2.698, pay: 27700, door: [2.343, 2.585] },
    '20RF': { en: "20' reefer", ko: "20' 냉동", L: 5.444, W: 2.294, H: 2.276, pay: 27400, door: [2.29, 2.26] },
    '40RH': { en: "40' reefer high cube", ko: "40' 냉동 하이큐브", L: 11.583, W: 2.294, H: 2.554, pay: 29000, door: [2.29, 2.56] },
  };
  const PRESETS = {
    box: { en: 'Carton box', ko: '종이 상자', d: [60, 40, 40], w: 15 },
    eur: { en: 'EUR pallet 120×80', ko: '유로 팔레트 120×80', d: [120, 80, 150], w: 500, up: true },
    eur2: { en: 'Half EUR pallet 80×60', ko: '하프 유로 팔레트 80×60', d: [80, 60, 120], w: 250, up: true },
    us: { en: 'US pallet 48×40 in', ko: '미국 팔레트 48×40 in', d: [121.9, 101.6, 150], w: 500, up: true },
    kr: { en: 'KR/JP pallet 110×110', ko: '한국 표준 팔레트 110×110', d: [110, 110, 150], w: 500, up: true },
    drum: { en: '200 L drum (as box)', ko: '200 L 드럼 (상자로 계산)', d: [59, 59, 88], w: 220, up: true },
  };
  const COLORS = ['#0e9aa7', '#f4b942', '#1d4e89', '#e4572e', '#76b041', '#9b5de5', '#ff8fab', '#5c6b73'];
  const T = {
    en: { name: 'Item', l: 'Length', w: 'Width', h: 'Height', kg: 'Weight / unit', qty: 'Qty', stack: 'Stackable', up: 'This side up',
      cbm: 'Total volume', wt: 'Total weight', need: 'Containers needed', loaded: 'Loaded', notFit: 'Did not fit', util: 'Volume used',
      wutil: 'Payload used', ldm: 'Length used', cont: 'Container', quick: 'Quick estimate for all container types', byVol: 'by volume (85% fill)', byWt: 'by weight',
      tooBig: 'Too large for this container', over: 'Over max payload', cog: 'Cargo centre of gravity', fromFront: 'from front wall',
      cogWarn: 'Cargo is concentrated at one end. Spread the weight or block and brace it; check your carrier\'s rules.', units: 'units',
      empty: 'Add at least one item with dimensions and quantity.', add: 'Add', remove: 'Remove', of: 'of', door: 'door',
      typical: 'Inside dimensions and payloads are typical values. Check the actual container and carrier limits.',
      utilT: 'Utilisation per container', vol: 'Volume', wgt: 'Weight', pract: 'typical practical fill ≈ 85%', limit: 'limit',
      utilH: 'Bars show how full each container is by volume and by weight. 100% is the inside volume or the max payload; in practice about 85% of the volume can be filled.',
      cmpT: 'Which containers are best?', opt: 'Option', boxes: 'Containers', teu: 'TEU', vfill: 'Volume fill', wfill: 'Weight fill', left: 'Not loaded', all20: "All 20'", all40: "All 40'", all40h: "All 40' HC", all45: "All 45' HC", mix: 'Mix', yours: 'Your choice', bestL: 'Best',
      cmpH: 'Each option is packed with the same method as the 3D plan. "Best" loads all cargo in the fewest containers, then the smallest ones. Freight rates and 45\' availability vary; check with your forwarder. Tap a row to view that option in 3D.',
      fillBar: 'Average volume fill', quickS: 'Quick estimate by volume and weight only',
      feu: "A 45' counts as 2.25 TEU in port and terminal statistics, but is usually priced like one 40' (FEU), often with a surcharge.",
      heavy20: (t) => `Heavy 20' load: ${t} t of cargo plus about 2.2 t tare. ISO rates a 20' at 30.48 t gross, but road weight limits in many countries cap what a truck may carry well below that. Check with your haulier before loading.`,
      doorW: (n, d) => `${n} may not pass the door opening (about ${d} m wide × high) in any allowed orientation, even if it fits inside.` },
    ko: { name: '품목', l: '길이', w: '폭', h: '높이', kg: '개당 무게', qty: '수량', stack: '적층 가능', up: '세워서만',
      cbm: '총 부피', wt: '총 무게', need: '필요한 컨테이너', loaded: '적재', notFit: '적재 불가', util: '부피 사용률',
      wutil: '적재중량 사용률', ldm: '사용 길이', cont: '컨테이너', quick: '컨테이너 종류별 간단 추정', byVol: '부피 기준 (85% 적재)', byWt: '무게 기준',
      tooBig: '이 컨테이너에 비해 너무 큼', over: '최대 적재중량 초과', cog: '화물 무게중심', fromFront: '앞벽에서',
      cogWarn: '화물 무게가 한쪽에 몰려 있습니다. 무게를 분산하거나 고박하고 선사 규정을 확인하세요.', units: '개',
      empty: '치수와 수량이 있는 품목을 하나 이상 넣으세요.', add: '추가', remove: '삭제', of: '/', door: '문',
      typical: '내부 치수와 적재중량은 대표값입니다. 실제 컨테이너와 선사 제한을 확인하세요.',
      utilT: '컨테이너별 사용률', vol: '부피', wgt: '무게', pract: '실무 적재 한계 ≈ 85%', limit: '한계',
      utilH: '컨테이너마다 부피와 무게가 얼마나 찼는지 보여 줘요. 100%는 내부 부피나 최대 적재중량이고, 실제로는 부피의 85% 정도까지 채울 수 있어요.',
      cmpT: '어떤 컨테이너가 가장 좋을까요?', opt: '선택지', boxes: '컨테이너 수', teu: 'TEU', vfill: '부피 적재율', wfill: '무게 적재율', left: '적재 불가', all20: "모두 20'", all40: "모두 40'", all40h: "모두 40' 하이큐브", all45: "모두 45' 하이큐브", mix: '혼합', yours: '현재 선택', bestL: '추천',
      cmpH: '모든 선택지를 3D 계획과 같은 방법으로 적재했어요. "추천"은 화물을 모두 싣는 것 중 컨테이너 수가 가장 적고, 같으면 더 작은 쪽이에요. 운임과 45\' 컨테이너 수급은 다르니 포워더에게 확인하세요. 행을 누르면 그 선택지를 3D로 볼 수 있어요.',
      fillBar: '평균 부피 적재율', quickS: '부피·무게만으로 본 간단 추정',
      feu: "45'는 항만·터미널 통계에서 2.25 TEU로 세지만, 운임은 보통 40'(FEU) 한 대 기준에 할증을 붙여 매겨요.",
      heavy20: (t) => `무거운 20' 적재: 화물 ${t}톤에 자체 무게 약 2.2톤이 더해져요. ISO 기준 20' 최대 총중량은 30.48톤이지만, 많은 나라의 도로 중량 제한은 이보다 훨씬 낮아요. 적입 전에 육상 운송사에 확인하세요.`,
      doorW: (n, d) => `${n}은(는) 내부에는 들어가도, 허용된 어떤 방향으로도 문 개구부(약 ${d} m, 폭 × 높이)를 통과하지 못할 수 있어요.` },
  }[LANG];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f0 = (x) => Math.round(x).toLocaleString('en-US');
  const f1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const f2 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const imp = () => $('units').value === 'in';
  const LEN = () => (imp() ? 2.54 : 1); // to cm
  const WT = () => (imp() ? 0.45359237 : 1); // to kg

  $('ctype').innerHTML = Object.entries(BOX).map(([k, b]) => `<option value="${k}">${b[LANG]}</option>`).join('') + `<option value="custom">${LANG === 'ko' ? '직접 입력' : 'Custom'}</option>`;
  $('ctype').value = '40HC';
  $('preset').innerHTML = `<option value="">${LANG === 'ko' ? '+ 품목 추가…' : '+ Add item…'}</option>` + Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p[LANG]}</option>`).join('');

  let rowN = 0;
  function addRow(p) {
    p = p || {};
    const c = COLORS[rowN++ % COLORS.length], k = LEN(), q = WT();
    const tr = document.createElement('tr');
    const d = (p.d || [60, 40, 40]).map((x) => +(x / k).toFixed(1));
    tr.innerHTML = `<td><span class="sw" style="background:${c}"></span><input class="nm" value="${esc(p.name || (LANG === 'ko' ? '품목 ' : 'Item ') + rowN)}"></td>
      <td><input type="number" step="0.1" min="0" value="${d[0]}"></td><td><input type="number" step="0.1" min="0" value="${d[1]}"></td><td><input type="number" step="0.1" min="0" value="${d[2]}"></td>
      <td><input type="number" step="0.1" min="0" value="${+((p.w || 15) / q).toFixed(1)}"></td><td><input type="number" step="1" min="0" value="${p.qty || 100}"></td>
      <td class="c"><input type="checkbox" ${p.stack === false ? '' : 'checked'}></td><td class="c"><input type="checkbox" ${p.up ? 'checked' : ''}></td>
      <td><button type="button" class="ghost x" aria-label="${T.remove}">×</button></td>`;
    tr.dataset.color = c;
    tr.querySelector('.x').onclick = () => { tr.remove(); calc(); };
    $('items').appendChild(tr);
  }
  $('preset').addEventListener('change', () => {
    const p = PRESETS[$('preset').value]; if (!p) return;
    addRow({ d: p.d, w: p.w, up: p.up, qty: p.up ? 10 : 50, name: p[LANG] }); $('preset').value = ''; calc();
  });
  $('units').addEventListener('change', () => {
    const toIn = imp(), fL = toIn ? 1 / 2.54 : 2.54, fW = toIn ? 1 / 0.45359237 : 0.45359237;
    [...$('items').children].forEach((tr) => { const i = tr.querySelectorAll('input[type=number]'); [0, 1, 2].forEach((j) => { i[j].value = +(i[j].value * fL).toFixed(1); }); i[3].value = +(i[3].value * fW).toFixed(1); });
    document.querySelectorAll('.u-len').forEach((e) => { e.textContent = toIn ? 'in' : 'cm'; });
    document.querySelectorAll('.u-wt').forEach((e) => { e.textContent = toIn ? 'lb' : 'kg'; });
    calc();
  });

  function readItems() {
    const k = LEN() / 100, q = WT();
    return [...$('items').children].map((tr) => {
      const i = tr.querySelectorAll('input');
      return { name: i[0].value, l: +i[1].value * k, w: +i[2].value * k, h: +i[3].value * k, kg: +i[4].value * q, qty: Math.floor(+i[5].value), stack: i[6].checked, up: i[7].checked, color: tr.dataset.color };
    }).filter((it) => it.l > 0 && it.w > 0 && it.h > 0 && it.qty > 0);
  }
  function container() {
    if ($('ctype').value !== 'custom') return BOX[$('ctype').value];
    const k = LEN() / 100;
    return { en: 'Custom', ko: '직접 입력', L: +$('cl').value * k, W: +$('cw').value * k, H: +$('ch').value * k, pay: +$('cpay').value * WT() };
  }
  $('ctype').addEventListener('change', () => { $('customBox').hidden = $('ctype').value !== 'custom'; calc(); });

  // orientations [depth along the container, across, height]; upright cargo may only turn about the vertical axis
  function options(it) {
    const o = it.up ? [[it.l, it.w, it.h], [it.w, it.l, it.h]]
      : [[it.l, it.w, it.h], [it.w, it.l, it.h], [it.l, it.h, it.w], [it.h, it.l, it.w], [it.w, it.h, it.l], [it.h, it.w, it.l]];
    const seen = new Set();
    return o.filter((v) => { const k = v.map((x) => x.toFixed(4)).join(); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  const orients = (it) => options(it);
  /* Packing heuristic (wall building with free spaces, guillotine cuts):
     take the free space nearest the front wall, put the largest cargo type that fits into it as a block
     (columns along the length, rows across, stacked if allowed), choosing the orientation and row count that leave
     room for the same item turned 90° beside it (e.g. EUR pallets 120 along + 120 across = 11 in a 20').
     The space left in front of, beside and (for stackable cargo) on top of the block becomes new free space,
     so smaller items fill gaps left by bigger ones. Nothing is placed on top of non-stackable items. */
  const EPS = 1e-6;
  function sideCap(it, L, W, H) {
    let m = 0;
    for (const [d, a, b] of options(it)) {
      if (d > L + EPS || a > W + EPS || b > H + EPS) continue;
      m = Math.max(m, Math.floor((L + EPS) / d) * Math.floor((W + EPS) / a) * (it.stack ? Math.floor((H + EPS) / b) : 1));
    }
    return m;
  }
  function bestBlock(it, S, n) {
    let best = null;
    for (const [d, a, b] of options(it)) {
      if (d > S.l + EPS || a > S.w + EPS || b > S.h + EPS) continue;
      const nxM = Math.floor((S.l + EPS) / d), nyM = Math.floor((S.w + EPS) / a), nz = it.stack ? Math.floor((S.h + EPS) / b) : 1;
      for (let ny = nyM; ny >= 1; ny--) {
        // units in this block + what the same item could still fit beside it, in front of it and on top of it
        const cap = nxM * ny * nz + sideCap(it, nxM * d, S.w - ny * a, S.h) + sideCap(it, S.l - nxM * d, S.w, S.h) +
          (it.stack ? sideCap(it, nxM * d, ny * a, S.h - nz * b) : 0);
        const m = Math.min(n, nxM * ny * nz), per = ny * nz;
        const bl = Math.max(1, Math.ceil(m / per)) * d, waste = bl * ny * a * nz * b - m * d * a * b;
        const sc = Math.min(cap, n);
        if (!best || sc > best.sc || (sc === best.sc && (waste < best.waste - 1e-9 || (waste < best.waste + 1e-9 && bl < best.bl - 1e-9)))) best = { sc, waste, bl, d, a, b, ny, nz, nxM };
      }
    }
    return best;
  }
  function pack(items, C, multi) {
    const conts = [];
    const left = items.map((it) => ({ ...it, left: it.qty, placed: 0 }));
    left.sort((a, b) => b.l * b.w * b.h - a.l * a.w * a.h);
    while (left.some((it) => it.left > 0)) {
      const cur = { x: 0, boxes: [], kg: 0, vol: 0 };
      const spaces = [{ x: 0, y: 0, z: 0, l: C.L, w: C.W, h: C.H }];
      let guard = 0;
      while (spaces.length && guard++ < 5000) {
        spaces.sort((p, q) => p.x - q.x || p.z - q.z || p.y - q.y);
        const S = spaces.shift();
        let pick = null;
        for (const it of left) {
          if (it.left <= 0) continue;
          const byWt = it.kg > 0 && C.pay > 0 ? Math.floor((C.pay - cur.kg) / it.kg + 1e-9) : Infinity;
          const n = Math.min(it.left, byWt); if (n <= 0) continue;
          const bb = bestBlock(it, S, n);
          if (bb) { pick = { it, bb, n }; break; }
        }
        if (!pick) continue;
        const { it, bb, n } = pick, per = bb.ny * bb.nz;
        let m = Math.min(n, bb.nxM * per), nx, ny = bb.ny, nz = bb.nz;
        if (m >= per) { nx = Math.floor(m / per); m = nx * per; }
        else { nx = 1; ny = Math.min(ny, m); nz = Math.ceil(m / ny); }
        for (let i = 0; i < m; i++) {
          const sx = Math.floor(i / (ny * nz)), r = i % (ny * nz), sz = Math.floor(r / ny), sy = r % ny;
          cur.boxes.push({ x: S.x + sx * bb.d, y: S.y + sy * bb.a, z: S.z + sz * bb.b, l: bb.d, w: bb.a, h: bb.b, c: it.color, name: it.name, kg: it.kg });
        }
        const BL = nx * bb.d, BW = ny * bb.a, BH = nz * bb.b;
        cur.kg += m * it.kg; cur.vol += m * it.l * it.w * it.h; it.left -= m; it.placed += m;
        cur.x = Math.max(cur.x, S.x + BL);
        const add = (q) => { if (q.l > 0.05 && q.w > 0.05 && q.h > 0.05) spaces.push(q); };
        add({ x: S.x + BL, y: S.y, z: S.z, l: S.l - BL, w: S.w, h: S.h });
        add({ x: S.x, y: S.y + BW, z: S.z, l: BL, w: S.w - BW, h: S.h });
        if (it.stack) add({ x: S.x, y: S.y, z: S.z + BH, l: BL, w: BW, h: S.h - BH });
      }
      if (!cur.boxes.length) break; // nothing left fits an empty container
      conts.push(cur);
      if (!multi) break;
    }
    if (!conts.length) conts.push({ x: 0, boxes: [], kg: 0, vol: 0 });
    return { conts, items: left };
  }

  // ---------- 3D view (SVG, simple projection with painter's algorithm) ----------
  let az = -35;
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = (v) => Math.max(0, Math.min(255, Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f)));
    return `rgb(${m(r)},${m(g)},${m(b)})`;
  }
  function view3D(C, boxes) {
    const a = az * Math.PI / 180, el = 28 * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(el), se = Math.sin(el);
    // screen x, screen y (down), nearness to the viewer (larger = nearer)
    const P = (x, y, z) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [X, -(z * ce - Y * se), Y * ce + z * se]; };
    const V = [sa * ce, ca * ce, se]; // direction towards the viewer in container axes
    const pts = [];
    const corners = (x, y, z, l, w, h) => [[x, y, z], [x + l, y, z], [x + l, y + w, z], [x, y + w, z], [x, y, z + h], [x + l, y, z + h], [x + l, y + w, z + h], [x, y + w, z + h]].map((p) => P(...p));
    const FACES = [ // [corner indices, outward normal]
      [[0, 1, 2, 3], [0, 0, -1]], [[4, 5, 6, 7], [0, 0, 1]], [[0, 3, 7, 4], [-1, 0, 0]], [[1, 2, 6, 5], [1, 0, 0]], [[0, 1, 5, 4], [0, -1, 0]], [[3, 2, 6, 7], [0, 1, 0]]];
    const facing = (nrm) => nrm[0] * V[0] + nrm[1] * V[1] + nrm[2] * V[2];
    const path = (q, fill, stroke, sw, extra) => `<path d="M${q.map((v) => v[0].toFixed(3) + ' ' + v[1].toFixed(3)).join('L')}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra || ''}/>`;
    const c = corners(0, 0, 0, C.L, C.W, C.H); c.forEach((p) => pts.push(p));
    let s = '';
    // far walls and floor (faces turned away from the viewer) behind the cargo
    FACES.forEach(([f, nrm]) => { if (facing(nrm) < 0) s += path(f.map((i) => c[i]), nrm[2] ? '#eef2f6' : '#f5f7fa', '#9fb0c3', 0.012); });
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    FACES.forEach(([f, nrm]) => { if (facing(nrm) < 0) for (let k = 0; k < 4; k++) { const i = f[k], j = f[(k + 1) % 4]; if (FACES.filter(([g, n2]) => facing(n2) < 0 && g.includes(i) && g.includes(j)).length === 2) s += `<line x1="${c[i][0]}" y1="${c[i][1]}" x2="${c[j][0]}" y2="${c[j][1]}" stroke="#0b2545" stroke-width="0.016" opacity=".7"/>`; } });
    // boxes: order so that a box that may hide another is drawn after it. Two non-overlapping boxes are separated
    // along some axis; the one on the viewer's side of that axis cannot be hidden by the other.
    const B = boxes.map((b) => {
      const v = corners(b.x, b.y, b.z, b.l, b.w, b.h), xs = v.map((p) => p[0]), ys = v.map((p) => p[1]);
      return { b, v, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), near: P(b.x + b.l / 2, b.y + b.w / 2, b.z + b.h / 2)[2] };
    });
    let order;
    if (B.length <= 2500) {
      const lo = (q, k) => [q.b.x, q.b.y, q.b.z][k], hi = (q, k) => [q.b.x + q.b.l, q.b.y + q.b.w, q.b.z + q.b.h][k];
      const behind = B.map(() => []); // behind[i] = boxes that must be drawn before i
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const p = B[i], q = B[j];
        if (p.x1 <= q.x0 || q.x1 <= p.x0 || p.y1 <= q.y0 || q.y1 <= p.y0) continue; // no overlap on screen
        for (let k = 0; k < 3; k++) {
          if (hi(p, k) <= lo(q, k) + 1e-6) { if (V[k] >= 0) behind[j].push(i); else behind[i].push(j); break; }
          if (hi(q, k) <= lo(p, k) + 1e-6) { if (V[k] >= 0) behind[i].push(j); else behind[j].push(i); break; }
        }
      }
      order = []; const st = new Uint8Array(B.length);
      const visit = (i) => { if (st[i]) return; st[i] = 1; behind[i].forEach(visit); order.push(i); };
      B.map((q, i) => i).sort((i, j) => B[i].near - B[j].near).forEach(visit);
    } else order = B.map((q, i) => i).sort((i, j) => B[i].near - B[j].near);
    order.forEach((i) => {
      const { b, v } = B[i];
      FACES.forEach(([f, nrm]) => {
        const k = facing(nrm); if (k <= 0) return;
        s += path(f.map((j) => v[j]), shade(b.c, nrm[2] ? 1.15 : nrm[0] ? 0.85 : 1.0), 'rgba(11,37,69,.35)', 0.012, ' stroke-linejoin="round"');
      });
    });
    // container edges: back edges were drawn behind the cargo; the outline is drawn solid and the near (open) edges faint and dashed on top
    const farF = FACES.filter(([, nrm]) => facing(nrm) < 0).map(([f]) => f);
    const nFar = (i, j) => farF.filter((f) => f.includes(i) && f.includes(j)).length; // 2 = back edge, 1 = outline, 0 = near edge
    const ln = (i, j) => `<line x1="${c[i][0]}" y1="${c[i][1]}" x2="${c[j][0]}" y2="${c[j][1]}" stroke="#0b2545" stroke-width="0.02"/>`;
    E.forEach(([i, j]) => { if (nFar(i, j) === 1) s += ln(i, j); });
    E.forEach(([i, j]) => { if (!nFar(i, j)) s += `<line x1="${c[i][0]}" y1="${c[i][1]}" x2="${c[j][0]}" y2="${c[j][1]}" stroke="#0b2545" stroke-width="0.016" stroke-dasharray="0.08 0.06" opacity=".45"/>`; });
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = 0.3;
    const dl = P(C.L, C.W / 2, 0);
    s += `<text x="${dl[0]}" y="${dl[1] + 0.35}" font-size="0.28" fill="#5a6a80" text-anchor="middle" stroke="#fff" stroke-width="0.07" paint-order="stroke">${T.door}</text>`;
    return `<svg viewBox="${x0 - pad} ${y0 - pad} ${x1 - x0 + 2 * pad} ${y1 - y0 + 2 * pad + 0.3}" style="width:100%;max-height:420px;display:block">${s}</svg>`;
  }

  let last = null, shown = 0;
  function render() {
    if (!last) return;
    const { C, res } = last, k = res.conts[shown];
    $('viz').innerHTML = view3D(C, k.boxes);
    $('vizLabel').textContent = `${T.cont} ${shown + 1} ${T.of} ${res.conts.length}`;
    if ($('clUtil')) utilChart($('clUtil'), res, C);
    $('prevC').disabled = shown === 0; $('nextC').disabled = shown >= res.conts.length - 1;
  }
  $('rotL').onclick = () => { az -= 30; render(); };
  $('rotR').onclick = () => { az += 30; render(); };
  $('prevC').onclick = () => { shown = Math.max(0, shown - 1); render(); };
  $('nextC').onclick = () => { if (last) shown = Math.min(last.res.conts.length - 1, shown + 1); render(); };

  // ---------- utilisation chart ----------
  function utilChart(el, res, C) {
    const vC = C.L * C.W * C.H, rows = res.conts.map((k) => [k.vol / vC * 100, C.pay > 0 ? k.kg / C.pay * 100 : 0]);
    const W = Math.round(Math.max(320, Math.min(760, el.clientWidth || 560))), lw = 44, r = 40, rh = 30, top = 26, n = rows.length, H = top + n * rh + 24;
    const xMax = Math.max(100, ...rows.flat()) , pw = W - lw - r, X = (v) => lw + v / xMax * pw;
    const COLV = window.NTChart ? NTChart.C[0] : '#257de0', COLW = window.NTChart ? NTChart.C[1] : '#f47230';
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ntc" role="img" aria-label="${T.utilT}">`;
    [0, 25, 50, 75, 100].forEach((v) => (g += `<line x1="${X(v)}" x2="${X(v)}" y1="${top - 4}" y2="${top + n * rh}" stroke="#e6ecf3"/><text x="${X(v)}" y="${top + n * rh + 15}" text-anchor="middle" font-size="11" fill="#5b6b7f">${v}%</text>`));
    rows.forEach(([v, w], i) => {
      const y = top + i * rh;
      const hl = i === shown;
      g += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" font-size="12" fill="#0b2545"${hl ? ' font-weight="700"' : ''}>#${i + 1}</text>`;
      g += `<rect x="${lw}" y="${y + 4}" width="${Math.max(1, X(v) - lw)}" height="10" rx="2" fill="${COLV}"><title>${T.vol}: ${f0(v)}%</title></rect>`;
      g += `<rect x="${lw}" y="${y + 15}" width="${Math.max(1, X(w) - lw)}" height="10" rx="2" fill="${COLW}"><title>${T.wgt}: ${f0(w)}%</title></rect>`;
      g += `<text x="${Math.min(X(Math.max(v, w)) + 5, W - r + 4)}" y="${y + rh / 2 + 4}" font-size="11" fill="#5b6b7f">${f0(v)}% · ${f0(w)}%</text>`;
    });
    g += `<line x1="${X(85)}" x2="${X(85)}" y1="${top - 4}" y2="${top + n * rh}" stroke="#0b2545" stroke-dasharray="4 3" opacity=".6"/><text x="${X(85) - 4}" y="${top - 9}" text-anchor="end" font-size="11" fill="#0b2545">${T.pract}</text>`;
    g += `<line x1="${X(100)}" x2="${X(100)}" y1="${top - 4}" y2="${top + n * rh}" stroke="#c62828" stroke-width="1.4"/><text x="${X(100) + 4}" y="${top - 9}" font-size="11" fill="#0b2545">${T.limit}</text></svg>`;
    el.innerHTML = g + `<div class="ntc-legend"><span><i style="background:${COLV}"></i>${T.vol}</span><span><i style="background:${COLW}"></i>${T.wgt}</span></div>`;
  }
  // ---------- compare container options (same packing method) ----------
  const TEU = { '20GP': 1, '40GP': 2, '40HC': 2, '45HC': 2.25 }, SHORT = { '20GP': "20'", '40GP': "40'", '40HC': "40' HC", '45HC': "45' HC" };
  function compare(items, totV, totW) {
    const run = (key) => { const b = BOX[key], r = pack(items, b, true); return { r, b, left: r.items.reduce((a, it) => a + it.left, 0) }; };
    const mk = (name, short, desc, parts, key) => {
      const cap = parts.reduce((a, [b, n]) => a + n * b.L * b.W * b.H, 0), pay = parts.reduce((a, [b, n]) => a + n * b.pay, 0);
      const n = parts.reduce((a, p) => a + p[1], 0), teu = parts.reduce((a, [b, nn, k]) => a + nn * (TEU[k] || 0), 0);
      const placedV = parts.reduce((a, p) => a + p[3].v, 0), placedW = parts.reduce((a, p) => a + p[3].w, 0);
      return { name, short, desc, n, teu, vf: cap ? placedV / cap : 0, wf: pay ? placedW / pay : 0, key, cap };
    };
    const sum = (conts) => ({ v: conts.reduce((a, k) => a + k.vol, 0), w: conts.reduce((a, k) => a + k.kg, 0) });
    const out = [];
    [['20GP', T.all20], ['40GP', T.all40], ['40HC', T.all40h], ['45HC', T.all45]].forEach(([k, nm]) => {
      const x = run(k), n = x.r.conts.length;
      const o = mk(nm, BOX[k][LANG], `${n} × ${BOX[k][LANG]}`, [[x.b, n, k, sum(x.r.conts)]], k);
      o.left = x.left; o.lab = `${n} × ${SHORT[k]}`; out.push(o);
    });
    // mix: big boxes, and the cargo of the last big box moved into one 20'
    let bestMix = null;
    ['40HC', '40GP'].forEach((k) => {
      const x = run(k), n = x.r.conts.length; if (n < 2 || x.left) return;
      const lastK = x.r.conts[n - 1], cnt = {};
      lastK.boxes.forEach((b) => (cnt[b.name + '|' + b.c] = (cnt[b.name + '|' + b.c] || 0) + 1));
      const sub = items.map((it) => ({ ...it, qty: cnt[it.name + '|' + it.color] || 0 })).filter((it) => it.qty > 0);
      const y = pack(sub, BOX['20GP'], false);
      if (y.items.some((it) => it.left > 0)) return;
      const o = mk(T.mix, `${BOX[k][LANG]} + 20'`, `${n - 1} × ${BOX[k][LANG]} + 1 × ${BOX['20GP'][LANG]}`, [[x.b, n - 1, k, sum(x.r.conts.slice(0, -1))], [BOX['20GP'], 1, '20GP', sum(y.conts)]]);
      o.left = 0; o.lab = `${n - 1} × ${SHORT[k]} + 1 × 20'`;
      if (!bestMix || o.cap < bestMix.cap) bestMix = o;
    });
    if (bestMix) out.push(bestMix);
    const cur = $('ctype').value;
    if (!TEU[cur]) {
      const C = container(), x = pack(items, C, $('multi').checked), n = x.conts.length;
      const o = mk(T.yours, C[LANG], `${n} × ${C[LANG]}`, [[C, n, cur, sum(x.conts)]], cur); o.left = x.items.reduce((a, it) => a + it.left, 0); o.teu = 0; o.lab = `${n} × ${C[LANG]}`; out.push(o);
    }
    out.forEach((o) => (o.yours = o.key === cur));
    const rank = out.filter((o) => !o.left && (TEU[o.key] !== undefined || o.name === T.mix)).sort((a, b) => a.n - b.n || a.cap - b.cap);
    if (rank[0]) rank[0].best = true;
    return out;
  }

  const stat = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  function calc() {
    const items = readItems(), C = container(), out = $('out');
    if (!items.length || !(C.L > 0 && C.W > 0 && C.H > 0)) { out.innerHTML = `<p class="msg">${T.empty}</p>`; $('viz').innerHTML = ''; last = null; return; }
    const multi = $('multi').checked, res = pack(items, C, multi);
    const totV = items.reduce((a, it) => a + it.l * it.w * it.h * it.qty, 0), totW = items.reduce((a, it) => a + it.kg * it.qty, 0);
    const placed = res.items.reduce((a, it) => a + it.placed, 0), all = items.reduce((a, it) => a + it.qty, 0);
    const vC = C.L * C.W * C.H, wl = imp() ? ['lb', 1 / 0.45359237] : ['kg', 1];
    let h = `<div class="grid kpis">${stat(f2(totV) + ' m³', T.cbm)}${stat(f0(totW * wl[1]) + ' ' + wl[0], T.wt)}${stat(res.conts.length + ' × ' + esc(C[LANG]), T.need, true)}${stat(f0(placed) + ' / ' + f0(all), T.loaded)}</div>`;
    const bad = res.items.filter((it) => it.left > 0);
    if (bad.length) h += `<p class="msg">${T.notFit}: ${bad.map((it) => `${esc(it.name)} × ${f0(it.left)}`).join(', ')}${orients(it0(bad)).every(([l, w, hh]) => l > C.L || w > C.W || hh > C.H) ? ' (' + T.tooBig + ')' : ''}</p>`;
    h += `<div class="tablewrap"><table class="cl-res"><tr><th>${T.cont}</th><th class="num">${T.loaded}</th><th class="num">${T.util}</th><th class="num">${T.wutil}</th><th class="num">${T.ldm}</th><th class="num">${T.cog}</th></tr>` +
      res.conts.map((k, i) => {
        const cog = k.kg ? k.boxes.reduce((a, b) => a + b.kg * (b.x + b.l / 2), 0) / k.kg : 0, off = Math.abs(cog - C.L / 2) / C.L;
        return `<tr><td>#${i + 1}</td><td class="num">${f0(k.boxes.length)} ${T.units}</td><td class="num">${f0(k.vol / vC * 100)}%</td><td class="num">${f0(k.kg / C.pay * 100)}%</td><td class="num">${f2(k.x)} m</td><td class="num">${f2(cog)} m ${T.fromFront}${off > 0.15 && k.kg > C.pay * 0.3 ? ' ⚠️' : ''}</td></tr>`;
      }).join('') + '</table></div>';
    if (C.L < 7 && C.L > 4) { const mx = Math.max(...res.conts.map((k) => k.kg)); if (mx > 18000) h += `<p class="msg">⚠️ ${T.heavy20(f1(mx / 1000))}</p>`; }
    if (C.door) items.forEach((it) => { if (orients(it).every(([, a, b]) => a > C.door[0] + 1e-6 || b > C.door[1] + 1e-6) && orients(it).some(([d, a, b]) => d <= C.L && a <= C.W && b <= C.H)) h += `<p class="msg">${T.doorW(esc(it.name), f2(C.door[0]) + ' × ' + f2(C.door[1]))}</p>`; });
    if (res.conts.some((k) => k.kg > C.pay * 0.3 && Math.abs(k.boxes.reduce((a, b) => a + b.kg * (b.x + b.l / 2), 0) / k.kg - C.L / 2) / C.L > 0.15)) h += `<p class="hint">⚠️ ${T.cogWarn}</p>`;
    // utilisation per container (custom SVG: volume and weight % vs limits)
    h += `<h3>${T.utilT}</h3><div id="clUtil"></div><p class="hint">${T.utilH}</p>`;
    // comparison of container options
    const opts = compare(items, totV, totW);
    h += `<h3>${T.cmpT}</h3><div id="clCmp"></div><div class="tablewrap"><table class="cl-cmp"><tr><th>${T.opt}</th><th class="num">${T.boxes}</th><th class="num">${T.teu}</th><th class="num">${T.vfill}</th><th class="num">${T.wfill}</th><th class="num">${T.left}</th></tr>` +
      opts.map((o, i) => `<tr data-i="${i}"${o.best ? ' class="best"' : ''}${o.key ? ' style="cursor:pointer"' : ''}><td>${esc(o.name)}${o.best ? ` <span class="cl-tag">${T.bestL}</span>` : ''}${o.yours ? ` <span class="cl-tag cl-you">${T.yours}</span>` : ''}<br><small class="hint">${esc(o.desc)}</small></td><td class="num">${o.n}</td><td class="num">${o.teu ? o.teu.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '–'}</td><td class="num">${f0(o.vf * 100)}%</td><td class="num">${f0(o.wf * 100)}%</td><td class="num">${o.left ? f0(o.left) + ' ' + T.units : '–'}</td></tr>`).join('') + '</table></div>';
    h += `<p class="hint">${T.cmpH} ${T.feu}</p>`;
    h += `<details class="adv"><summary>${T.quickS}</summary><div class="body"><div class="tablewrap"><table><tr><th>${T.cont}</th><th class="num">m³</th><th class="num">${T.byVol}</th><th class="num">${T.byWt}</th></tr>` +
      Object.entries(BOX).map(([key, b]) => { const v = b.L * b.W * b.H; return `<tr${key === $('ctype').value ? ' class="best"' : ''}><td>${b[LANG]}</td><td class="num">${f1(v)}</td><td class="num">${Math.max(1, Math.ceil(totV / (v * 0.85)))}</td><td class="num">${Math.max(1, Math.ceil(totW / b.pay))}</td></tr>`; }).join('') + '</table></div></div></details>';
    h += `<p class="hint">${T.typical}</p>`;
    out.innerHTML = h;
    if (window.NTChart) NTChart.bars($('clCmp'), { items: opts.map((o) => ({ label: o.lab, value: o.vf * 100, color: o.best ? NTChart.C[2] : NTChart.C[0], hl: o.best || o.yours, note: o.left ? `${T.left}: ${f0(o.left)} ${T.units}` : '' })), max: 100, fmt: (v) => f0(v), unit: '%' });
    out.querySelectorAll('.cl-cmp tr[data-i]').forEach((tr) => { const o = opts[+tr.dataset.i]; if (o.key) tr.onclick = () => { $('ctype').value = o.key; $('customBox').hidden = true; shown = 0; calc(); $('viz').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }; });
    last = { C, res }; shown = Math.min(shown, res.conts.length - 1); render();
    writeHash();
  }
  const it0 = (a) => a[0];

  // URL state (compact)
  function writeHash() {
    const rows = [...$('items').children].map((tr) => [...tr.querySelectorAll('input')].map((i) => (i.type === 'checkbox' ? (i.checked ? 1 : 0) : encodeURIComponent(i.value))).join(','));
    history.replaceState(null, '', '#c=' + $('ctype').value + '&u=' + $('units').value + '&m=' + ($('multi').checked ? 1 : 0) + '&i=' + rows.join('|'));
  }
  (function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.get('u') === 'in') { $('units').value = 'in'; document.querySelectorAll('.u-len').forEach((e) => { e.textContent = 'in'; }); document.querySelectorAll('.u-wt').forEach((e) => { e.textContent = 'lb'; }); }
    if (q.get('c') && (BOX[q.get('c')] || q.get('c') === 'custom')) $('ctype').value = q.get('c');
    if (q.get('m') === '0') $('multi').checked = false;
    const rows = (q.get('i') || '').split('|').filter(Boolean);
    if (rows.length) {
      rows.forEach((r) => {
        const v = r.split(',').map(decodeURIComponent); addRow();
        const ins = $('items').lastChild.querySelectorAll('input');
        ins.forEach((inp, j) => { if (inp.type === 'checkbox') inp.checked = v[j] === '1'; else if (v[j] !== undefined) inp.value = v[j]; });
      });
    } else {
      addRow({ name: LANG === 'ko' ? '상자 A' : 'Carton A', d: [60, 40, 40], w: 15, qty: 300 });
      addRow({ name: LANG === 'ko' ? '팔레트 B' : 'Pallet B', d: [120, 80, 140], w: 450, qty: 10, up: true, stack: false });
    }
  })();
  $('form').addEventListener('input', () => { clearTimeout(calc.t); calc.t = setTimeout(calc, 300); });
  $('form').addEventListener('change', () => { clearTimeout(calc.t); calc.t = setTimeout(calc, 50); });
  $('calc').onclick = calc;
  $('share').onclick = () => { writeHash(); navigator.clipboard.writeText(location.href).then(() => { $('share').textContent = LANG === 'ko' ? '링크를 복사했습니다' : 'Link copied'; }); };
  $('print').onclick = () => window.print();
  calc();
})();
