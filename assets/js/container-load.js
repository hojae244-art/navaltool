/* NavalTool Container Load Calculator: CBM, weight, number of containers and a 3D loading plan.
   Loading heuristic: cargo types are loaded one after another as walls from the front wall to the door,
   choosing for each type the orientation that fits the most units per metre of container length. */
(function () {
  const LANG = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  // Typical ISO container inside dimensions (m) and max payload (kg). Values vary by maker and carrier.
  const BOX = {
    '20GP': { en: "20' standard", ko: "20' 일반", L: 5.898, W: 2.352, H: 2.393, pay: 28200, door: [2.343, 2.280] },
    '40GP': { en: "40' standard", ko: "40' 일반", L: 12.032, W: 2.352, H: 2.393, pay: 26700, door: [2.343, 2.280] },
    '40HC': { en: "40' high cube", ko: "40' 하이큐브", L: 12.032, W: 2.352, H: 2.698, pay: 26500, door: [2.343, 2.585] },
    '45HC': { en: "45' high cube", ko: "45' 하이큐브", L: 13.556, W: 2.352, H: 2.698, pay: 27700, door: [2.343, 2.585] },
    '20RF': { en: "20' reefer", ko: "20' 냉동", L: 5.444, W: 2.294, H: 2.276, pay: 27400, door: [2.294, 2.276] },
    '40RH': { en: "40' reefer high cube", ko: "40' 냉동 하이큐브", L: 11.583, W: 2.294, H: 2.554, pay: 29000, door: [2.294, 2.554] },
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
      typical: 'Inside dimensions and payloads are typical values. Check the actual container and carrier limits.' },
    ko: { name: '품목', l: '길이', w: '폭', h: '높이', kg: '개당 무게', qty: '수량', stack: '적층 가능', up: '세워서만',
      cbm: '총 부피', wt: '총 무게', need: '필요한 컨테이너', loaded: '적재', notFit: '적재 불가', util: '부피 사용률',
      wutil: '적재중량 사용률', ldm: '사용 길이', cont: '컨테이너', quick: '컨테이너 종류별 간단 추정', byVol: '부피 기준 (85% 적재)', byWt: '무게 기준',
      tooBig: '이 컨테이너에 비해 너무 큼', over: '최대 적재중량 초과', cog: '화물 무게중심', fromFront: '앞벽에서',
      cogWarn: '화물 무게가 한쪽에 몰려 있습니다. 무게를 분산하거나 고박하고 선사 규정을 확인하세요.', units: '개',
      empty: '치수와 수량이 있는 품목을 하나 이상 넣으세요.', add: '추가', remove: '삭제', of: '/', door: '문',
      typical: '내부 치수와 적재중량은 대표값입니다. 실제 컨테이너와 선사 제한을 확인하세요.' },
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

  // Cross-section pattern for one wall: a grid of (w x h) plus a strip of the rotated item (h x w) where it fits.
  function pattern(W, H, a, b, rot, stack) {
    const grid = (x0, y0, ww, hh, w, h, maxZ) => {
      const out = [], ny = Math.floor((ww + 1e-6) / w), nz = Math.min(maxZ, Math.floor((hh + 1e-6) / h));
      for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) out.push({ y: x0 + y * w, z: y0 + z * h, w, h });
      return { out, ny, nz };
    };
    const maxZ = stack ? 99 : 1, cands = [];
    const dirs = rot ? [[a, b], [b, a]] : [[a, b]];
    for (const [w, h] of dirs) {
      const g = grid(0, 0, W, H, w, h, maxZ);
      if (!g.out.length) continue;
      cands.push(g.out);
      if (rot) {
        // strip beside the grid (full height) with the other orientation
        const side = grid(g.ny * w, 0, W - g.ny * w, stack ? H : Math.max(h, w), h, w, maxZ);
        cands.push(g.out.concat(side.out));
        // strip above the grid (full width), stackable cargo only
        if (stack) { const top = grid(0, g.nz * h, W, H - g.nz * h, h, w, maxZ); cands.push(g.out.concat(top.out)); }
      }
    }
    if (!cands.length) return null;
    return cands.reduce((m, c) => (c.length > m.length ? c : m)).sort((p, q) => p.z - q.z || p.y - q.y);
  }
  // orientations: depth along container length, then the cross-section
  function options(it) {
    const o = [[it.l, it.w, it.h, true], [it.w, it.l, it.h, true]];
    if (!it.up) o.push([it.h, it.l, it.w, false], [it.h, it.w, it.l, false]);
    return o; // [depth, crossA, crossB(height), heightIsFixed]
  }
  const orients = (it) => options(it).map(([d, a, b]) => [d, a, b]);
  function pack(items, C, multi) {
    const conts = []; let cur = null;
    const newC = () => { cur = { x: 0, boxes: [], kg: 0, vol: 0 }; conts.push(cur); };
    newC();
    const left = items.map((it) => ({ ...it, left: it.qty, placed: 0 }));
    left.sort((a, b) => b.l * b.w * b.h - a.l * a.w * a.h);
    for (const it of left) {
      let best = null;
      for (const [d, a, b] of options(it)) {
        if (d > C.L + 1e-6) continue;
        const pat = pattern(C.W, C.H, a, b, !it.up, it.stack);
        if (!pat) continue;
        const perM = pat.length / d;
        if (!best || perM > best.perM + 1e-9) best = { d, pat, perM };
      }
      if (!best) continue; // never fits
      let guard = 0;
      while (it.left > 0 && guard++ < 500) {
        const per = best.pat.length, slices = Math.floor((C.L - cur.x + 1e-6) / best.d);
        const byWt = it.kg > 0 ? Math.floor((C.pay - cur.kg) / it.kg) : Infinity;
        const n = Math.min(it.left, slices * per, byWt);
        if (n <= 0) { if (multi && cur.boxes.length) { newC(); continue; } break; }
        for (let i = 0; i < n; i++) {
          const s = Math.floor(i / per), q = best.pat[i % per];
          cur.boxes.push({ x: cur.x + s * best.d, y: q.y, z: q.z, l: best.d, w: q.w, h: q.h, c: it.color, name: it.name, kg: it.kg });
        }
        cur.x += Math.ceil(n / per) * best.d; cur.kg += n * it.kg; cur.vol += n * it.l * it.w * it.h;
        it.left -= n; it.placed += n;
        if (it.left > 0) { if (multi) newC(); else break; }
      }
    }
    if (!conts[conts.length - 1].boxes.length && conts.length > 1) conts.pop();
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
    const P = (x, y, z) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [X, -(z * ce - Y * se), Y * ce + z * se]; };
    const dirX = -sa * ce, dirY = ca * ce; // visibility helpers (camera looks along +Y' rotated)
    const pts = []; const polys = [];
    const quad = (q, fill, stroke, depth, extra) => { polys.push({ q, fill, stroke, depth, extra }); q.forEach((p) => pts.push(p)); };
    // container floor and walls
    const c = [[0, 0, 0], [C.L, 0, 0], [C.L, C.W, 0], [0, C.W, 0], [0, 0, C.H], [C.L, 0, C.H], [C.L, C.W, C.H], [0, C.W, C.H]].map((p) => P(...p));
    polys.push({ q: [c[0], c[1], c[2], c[3]], fill: '#eef2f6', stroke: '#9fb0c3', depth: -1e9 });
    c.forEach((p) => pts.push(p));
    boxes.forEach((b) => {
      const v = [[b.x, b.y, b.z], [b.x + b.l, b.y, b.z], [b.x + b.l, b.y + b.w, b.z], [b.x, b.y + b.w, b.z], [b.x, b.y, b.z + b.h], [b.x + b.l, b.y, b.z + b.h], [b.x + b.l, b.y + b.w, b.z + b.h], [b.x, b.y + b.w, b.z + b.h]].map((p) => P(...p));
      const cx = b.x + b.l / 2, cy = b.y + b.w / 2, cz = b.z + b.h / 2, depth = P(cx, cy, cz)[2];
      const faces = [[[4, 5, 6, 7], 1.15]];
      faces.push(sa > 0 ? [[1, 2, 6, 5], 0.85] : [[0, 3, 7, 4], 0.85]);
      faces.push(ca > 0 ? [[0, 1, 5, 4], 1.0] : [[3, 2, 6, 7], 1.0]);
      faces.forEach(([f, k]) => polys.push({ q: f.map((i) => v[i]), fill: shade(b.c, k), stroke: 'rgba(11,37,69,.35)', depth }));
    });
    polys.sort((p, q) => q.depth - p.depth);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = 0.3;
    let s = polys.map((p) => `<path d="M${p.q.map((v) => v[0].toFixed(3) + ' ' + v[1].toFixed(3)).join('L')}Z" fill="${p.fill}" stroke="${p.stroke}" stroke-width="0.012"/>`).join('');
    // container outline (top edges + door frame)
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    s += e.map(([i, j]) => `<line x1="${c[i][0]}" y1="${c[i][1]}" x2="${c[j][0]}" y2="${c[j][1]}" stroke="#0b2545" stroke-width="0.02" stroke-dasharray="${[1, 2, 5, 6].includes(i) && [1, 2, 5, 6].includes(j) ? '0.08 0.06' : ''}"/>`).join('');
    const dl = P(C.L, C.W / 2, 0);
    s += `<text x="${dl[0]}" y="${dl[1] + 0.35}" font-size="0.28" fill="#5a6a80" text-anchor="middle">${T.door}</text>`;
    return `<svg viewBox="${x0 - pad} ${y0 - pad} ${x1 - x0 + 2 * pad} ${y1 - y0 + 2 * pad + 0.3}" style="width:100%;max-height:420px;display:block">${s}</svg>`;
  }

  let last = null, shown = 0;
  function render() {
    if (!last) return;
    const { C, res } = last, k = res.conts[shown];
    $('viz').innerHTML = view3D(C, k.boxes);
    $('vizLabel').textContent = `${T.cont} ${shown + 1} ${T.of} ${res.conts.length}`;
    $('prevC').disabled = shown === 0; $('nextC').disabled = shown >= res.conts.length - 1;
  }
  $('rotL').onclick = () => { az -= 30; render(); };
  $('rotR').onclick = () => { az += 30; render(); };
  $('prevC').onclick = () => { shown = Math.max(0, shown - 1); render(); };
  $('nextC').onclick = () => { if (last) shown = Math.min(last.res.conts.length - 1, shown + 1); render(); };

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
    h += `<div class="tablewrap"><table><tr><th>${T.cont}</th><th class="num">${T.loaded}</th><th class="num">${T.util}</th><th class="num">${T.wutil}</th><th class="num">${T.ldm}</th><th class="num">${T.cog}</th></tr>` +
      res.conts.map((k, i) => {
        const cog = k.kg ? k.boxes.reduce((a, b) => a + b.kg * (b.x + b.l / 2), 0) / k.kg : 0, off = Math.abs(cog - C.L / 2) / C.L;
        return `<tr><td>#${i + 1}</td><td class="num">${f0(k.boxes.length)} ${T.units}</td><td class="num">${f0(k.vol / vC * 100)}%</td><td class="num">${f0(k.kg / C.pay * 100)}%</td><td class="num">${f2(k.x)} m</td><td class="num">${f2(cog)} m ${T.fromFront}${off > 0.15 && k.kg > C.pay * 0.3 ? ' ⚠️' : ''}</td></tr>`;
      }).join('') + '</table></div>';
    if (res.conts.some((k) => k.kg > C.pay * 0.3 && Math.abs(k.boxes.reduce((a, b) => a + b.kg * (b.x + b.l / 2), 0) / k.kg - C.L / 2) / C.L > 0.15)) h += `<p class="hint">⚠️ ${T.cogWarn}</p>`;
    // quick estimate for all types
    h += `<h3>${T.quick}</h3><div class="tablewrap"><table><tr><th>${T.cont}</th><th class="num">m³</th><th class="num">${T.byVol}</th><th class="num">${T.byWt}</th></tr>` +
      Object.entries(BOX).map(([key, b]) => { const v = b.L * b.W * b.H; return `<tr${key === $('ctype').value ? ' class="best"' : ''}><td>${b[LANG]}</td><td class="num">${f1(v)}</td><td class="num">${Math.max(1, Math.ceil(totV / (v * 0.85)))}</td><td class="num">${Math.max(1, Math.ceil(totW / b.pay))}</td></tr>`; }).join('') + '</table></div>';
    h += `<p class="hint">${T.typical}</p>`;
    out.innerHTML = h;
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
