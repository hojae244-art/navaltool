/* Container tracking finder: owner prefix -> shipping line, ISO 6346 check digit, one-tap link to the line's own tracker,
   several numbers at once, recent searches, and the destination's public holidays around the ETA.
   We do not fetch any carrier data: the visitor tracks on the carrier's own site. */
(function () {
  const ko = document.documentElement.lang === 'ko', $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const HROOT = $('ctWrap').dataset.hroot;

  // line id -> [name, Korean name, tracking page, deep link template with {n} or '', B/L or booking prefixes]
  const LINES = {
    msc: ['MSC', 'MSC', 'https://www.msc.com/en/track-a-shipment', 'https://www.msc.com/en/track-a-shipment?agencyPath=msc&trackingNumber={n}', ['MEDU']],
    maersk: ['Maersk', '머스크', 'https://www.maersk.com/tracking/', 'https://www.maersk.com/tracking/{n}', ['MAEU']],
    cma: ['CMA CGM', 'CMA CGM', 'https://www.cma-cgm.com/ebusiness/tracking', 'https://www.cma-cgm.com/ebusiness/tracking/search?SearchBy=Container&Reference={n}', []],
    apl: ['APL (CMA CGM group)', 'APL (CMA CGM 그룹)', 'https://www.apl.com/ebusiness/tracking', '', []],
    anl: ['ANL (CMA CGM group)', 'ANL (CMA CGM 그룹)', 'https://www.anl.com.au/ebusiness/tracking', '', []],
    cosco: ['COSCO Shipping', 'COSCO', 'https://elines.coscoshipping.com/ebusiness/cargoTracking', '', ['COSU']],
    oocl: ['OOCL', 'OOCL', 'https://www.oocl.com/eng/ourservices/eservices/cargotracking/Pages/cargotracking.aspx', '', ['OOLU']],
    hapag: ['Hapag-Lloyd', '하파그로이드', 'https://www.hapag-lloyd.com/en/online-business/track/track-by-container-solution.html', 'https://www.hapag-lloyd.com/en/online-business/track/track-by-container-solution.html?container={n}', ['HLCU']],
    one: ['ONE (Ocean Network Express)', 'ONE (오션 네트워크 익스프레스)', 'https://ecomm.one-line.com/one-ecom/manage-shipment/cargo-tracking', '', ['ONEY']],
    evergreen: ['Evergreen', '에버그린', 'https://ct.shipmentlink.com/servlet/TDB1_CargoTracking.do', '', ['EGLV']],
    hmm: ['HMM', 'HMM', 'https://www.hmm21.com/e-service/general/trackNTrace/TrackNTrace.do', '', ['HDMU']],
    yangming: ['Yang Ming', '양밍', 'https://www.yangming.com/e-service/track_trace/track_trace_cargo_tracking.aspx', '', ['YMLU']],
    zim: ['ZIM', 'ZIM', 'https://www.zim.com/tools/track-a-shipment', 'https://www.zim.com/tools/track-a-shipment?consnumber={n}', ['ZIMU']],
    wanhai: ['Wan Hai Lines', '완하이', 'https://www.wanhai.com/views/cargoTrack/CargoTrack.xhtml', '', ['WHLC']],
    pil: ['PIL (Pacific International Lines)', 'PIL', 'https://www.pilship.com/digital-solutions/', '', ['PCIU']],
    sm: ['SM Line', 'SM상선', 'https://esvc.smlines.com/smline/CUP_HOM_3301.do', '', ['SMLM']],
    kmtc: ['KMTC', '고려해운', 'https://www.ekmtc.com/', '', ['KMTC']],
    sinokor: ['Sinokor', '장금상선', 'https://ebiz.sinokor.co.kr/', '', ['SNKO']],
    matson: ['Matson', '맷슨', 'https://www.matson.com/shipment-tracking.html', '', ['MATS']],
    seaboard: ['Seaboard Marine', '시보드 마린', 'https://www.seaboardmarine.com/tracking/', '', ['SMLU']],
    crowley: ['Crowley', '크롤리', 'https://www.crowley.com/logistics/resources/shipment-tracking/', '', []]
  };
  // container owner prefix -> line id. Leasing companies own many boxes; then the line is on your B/L.
  const PFX = {
    MSCU: 'msc', MEDU: 'msc', MSDU: 'msc', MSMU: 'msc',
    MAEU: 'maersk', MSKU: 'maersk', MRKU: 'maersk', MRSU: 'maersk', SEAU: 'maersk', SUDU: 'maersk', MCAU: 'maersk', MNBU: 'maersk', PONU: 'maersk',
    CMAU: 'cma', CGMU: 'cma', ECMU: 'cma', APHU: 'apl', APLU: 'apl', APZU: 'apl', ANNU: 'anl',
    CSNU: 'cosco', CBHU: 'cosco', CCLU: 'cosco', CSLU: 'cosco', OOLU: 'oocl', OOCU: 'oocl',
    HLCU: 'hapag', HLXU: 'hapag', HLBU: 'hapag', UACU: 'hapag', UASU: 'hapag',
    ONEU: 'one', NYKU: 'one', MOLU: 'one', MOAU: 'one', KKFU: 'one', KKLU: 'one',
    EGHU: 'evergreen', EISU: 'evergreen', EMCU: 'evergreen', EGSU: 'evergreen', HMCU: 'evergreen',
    HDMU: 'hmm', HMMU: 'hmm', YMLU: 'yangming', YMMU: 'yangming', ZIMU: 'zim', ZCSU: 'zim',
    WHLU: 'wanhai', WHSU: 'wanhai', PCIU: 'pil', SMCU: 'sm', KMTU: 'kmtc', SKLU: 'sinokor', SKHU: 'sinokor',
    MATU: 'matson', SMLU: 'seaboard', CMCU: 'crowley'
  };
  // common container leasing companies (box owner, not the carrier)
  const LEASE = { TCNU: 'Triton', TCLU: 'Textainer', TEMU: 'Textainer', TGHU: 'Textainer', TRHU: 'Textainer', TTNU: 'Triton', TRLU: 'Triton', CAIU: 'CAI / Triton', GESU: 'SeaCube / GESeaco', SEGU: 'SeaCube', FCIU: 'Florens', FSCU: 'Florens', BMOU: 'Beacon', BEAU: 'Beacon', DRYU: 'Dong Fang', CXDU: 'CAI', TLLU: 'Touax' };

  const T = ko ? {
    ok: '번호 형식 맞음', bad: (d) => `마지막 숫자가 ${d}여야 맞아요. 오타일 수 있어요.`, len: '컨테이너 번호는 영문 4자 + 숫자 7자예요 (예: MSCU1234565).',
    track: '추적하기', copied: '번호를 복사했어요. 선사 페이지에 붙여 넣으세요.', open: '선사 페이지 열기', unknown: '이 접두어의 선사를 아직 몰라요. 선하증권(B/L)에 적힌 선사 사이트에서 조회하세요.',
    lease: (n) => `${n} 소유의 임대 컨테이너예요. 실제 운송 선사는 선하증권(B/L)에 적혀 있어요.`, bl: 'B/L·부킹 번호로 보여요', recent: '최근 조회', clear: '지우기',
    deep: '번호가 입력된 채로 열려요', copy: '열면서 번호를 복사해요', group: (n) => `${n}개`, eta: '도착 예정 앞뒤 공휴일', none: '이 기간에 공휴일이 없어요. 주말만 확인하세요.',
    wk: '주말', holi: '공휴일', cal: '전체 달력 보기', pick: '나라나 항구를 고르세요', lap: (n) => `ETA 앞뒤 ${n}일`
  } : {
    ok: 'Valid number', bad: (d) => `Check digit should be ${d}. There may be a typo.`, len: 'A container number is 4 letters + 7 digits (e.g. MSCU1234565).',
    track: 'Track', copied: 'Number copied. Paste it on the carrier page.', open: 'Open carrier page', unknown: 'We do not know this prefix yet. Track it on the carrier named on your bill of lading.',
    lease: (n) => `A leased box owned by ${n}. The carrier is the one on your bill of lading.`, bl: 'Looks like a B/L or booking number', recent: 'Recent', clear: 'Clear',
    deep: 'Opens with the number filled in', copy: 'Copies the number as it opens', group: (n) => `${n}`, eta: 'Holidays around your ETA', none: 'No public holidays in this window. Only weekends apply.',
    wk: 'weekend', holi: 'holiday', cal: 'Open the full calendar', pick: 'Pick a country or port', lap: (n) => `ETA ± ${n} days`
  };

  const V = {};
  // ISO 6346 letter values skip multiples of 11: A=10, B=12 ... K=21, L=23 ... U=32, V=34 ... Z=38
  (function () { let v = 10; 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c) => { if (v % 11 === 0) v++; V[c] = v; v++; }); })();
  const check = (s) => { let t = 0; for (let i = 0; i < 10; i++) { const ch = s[i]; t += (/\d/.test(ch) ? +ch : V[ch]) * Math.pow(2, i); } return (t % 11) % 10; };

  function parse(raw) {
    const s = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!s) return null;
    const m = s.match(/^([A-Z]{3}[UJZ])(\d{6})(\d)$/);
    if (m) {
      const p = m[1], d = check(s), line = PFX[p] || '', lease = LEASE[p];
      return { s, kind: 'box', p, valid: d === +m[3], d, line, lease };
    }
    const b = Object.entries(LINES).find(([, L]) => L[4].some((x) => s.startsWith(x)));
    if (b && s.length >= 8) return { s, kind: 'bl', line: b[0] };
    if (/^[A-Z]{4}\d{0,7}$/.test(s) && s.length < 11) return { s, kind: 'short', p: s.slice(0, 4), line: PFX[s.slice(0, 4)] || '', lease: LEASE[s.slice(0, 4)] };
    return { s, kind: 'other' };
  }

  function linkFor(r) {
    const L = LINES[r.line]; if (!L) return '';
    const url = L[3] ? L[3].replace('{n}', encodeURIComponent(r.s)) : L[2];
    return `<a class="btn ct-go" href="${esc(url)}" target="_blank" rel="noopener" data-n="${esc(r.s)}" data-deep="${L[3] ? 1 : 0}">${T.track}: ${esc(ko ? L[1] : L[0])} ↗</a><span class="hint">${L[3] ? T.deep : T.copy}</span>`;
  }
  function row(r) {
    let st = '', body = '';
    if (r.kind === 'box') {
      st = r.valid ? `<span class="ct-ok">✓ ${T.ok}</span>` : `<span class="ct-bad">⚠ ${T.bad(r.d)}</span>`;
      if (r.line) body = linkFor(r); else if (r.lease) body = `<span class="hint">${T.lease(esc(r.lease))}</span>`; else body = `<span class="hint">${T.unknown}</span>`;
    } else if (r.kind === 'bl') { st = `<span class="ct-ok">${T.bl}</span>`; body = linkFor(r); }
    else if (r.kind === 'short') { st = `<span class="ct-bad">${T.len}</span>`; body = r.line ? linkFor({ ...r, s: r.s }) : ''; }
    else { st = `<span class="ct-bad">${T.len}</span>`; }
    const nm = r.line ? (ko ? LINES[r.line][1] : LINES[r.line][0]) : (r.lease ? r.lease : '');
    return `<div class="ct-row"><div class="ct-num"><b>${esc(r.s.replace(/^([A-Z]{4})(\d{6})(\d)$/, '$1 $2 $3'))}</b>${nm ? `<span>${esc(nm)}</span>` : ''}</div><div class="ct-st">${st}</div><div class="ct-act">${body}</div></div>`;
  }

  const KEY = 'nt-ct-recent';
  const getRecent = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  function remember(list) { const r = [...new Set([...list, ...getRecent()])].slice(0, 8); try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} showRecent(); }
  function showRecent() {
    const r = getRecent(), el = $('ctRecent');
    el.innerHTML = r.length ? `<span class="hint">${T.recent}:</span> ` + r.map((n) => `<button type="button" data-n="${esc(n)}">${esc(n)}</button>`).join('') + ` <button type="button" class="linkish" data-clear="1">${T.clear}</button>` : '';
  }

  function run(save) {
    const parts = $('ctIn').value.split(/[\s,;]+/).map(parse).filter(Boolean).slice(0, 50);
    const out = $('ctOut');
    if (!parts.length) { out.innerHTML = ''; history.replaceState(null, '', location.pathname); return; }
    // group by line so several numbers from one carrier sit together
    parts.sort((a, b) => (a.line || 'zz').localeCompare(b.line || 'zz'));
    let h = '';
    if (parts.length > 1) {
      const by = {}; parts.forEach((r) => { const k = r.line ? (ko ? LINES[r.line][1] : LINES[r.line][0]) : (ko ? '기타' : 'Other'); by[k] = (by[k] || 0) + 1; });
      h += `<div class="ct-sum">${Object.entries(by).map(([k, n]) => `<span><b>${esc(k)}</b> ${T.group(n)}</span>`).join('')}</div>`;
    }
    out.innerHTML = h + parts.map(row).join('');
    history.replaceState(null, '', '#n=' + encodeURIComponent(parts.map((r) => r.s).join(',')));
    if (save) remember(parts.filter((r) => r.kind === 'box' || r.kind === 'bl').map((r) => r.s));
  }

  let t; $('ctIn').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => run(false), 250); });
  $('ctForm').addEventListener('submit', (e) => { e.preventDefault(); run(true); if (innerWidth < 900) $('ctOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('ctOut').addEventListener('click', (e) => {
    const a = e.target.closest('.ct-go'); if (!a) return;
    try { navigator.clipboard.writeText(a.dataset.n); } catch (err) {}
    remember([a.dataset.n]);
    if (a.dataset.deep !== '1') { const m = $('ctMsg'); m.textContent = T.copied; setTimeout(() => (m.textContent = ''), 4000); }
    if (window.gtag) gtag('event', 'track_click', { carrier: a.textContent.split(':')[1] || '' });
  });
  $('ctRecent').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.clear) { localStorage.removeItem(KEY); showRecent(); return; }
    $('ctIn').value = b.dataset.n; run(false);
  });
  document.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => { $('ctIn').value = b.dataset.ex; run(false); }));

  /* ---------- destination holidays around the ETA ---------- */
  let NAMES = null, PORTS = [], sel = null;
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9\uac00-\ud7a3 ]+/g, ' ').trim();
  const getJ = (f) => fetch(HROOT + f).then((r) => r.json());
  const flag = (cc) => String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0)));
  function loadIdx() {
    if (NAMES) return Promise.resolve();
    return Promise.all([getJ(`names-${ko ? 'ko' : 'en'}.json`), getJ('search.json')]).then(([n, sx]) => {
      NAMES = n; PORTS = sx.ports.map(([en, c, kn]) => ({ t: norm(en + ' ' + kn), c, label: ko ? kn : en }));
      for (const c in n) PORTS.push({ t: norm(n[c][0] + ' ' + n[c][3] + ' ' + c + ' ' + (sx.alias[c] || '')), c, label: n[c][0], country: 1 });
    });
  }
  const dq = $('ctDest'), sg = $('ctSugg');
  dq.addEventListener('focus', loadIdx);
  dq.addEventListener('input', () => loadIdx().then(() => {
    const q = norm(dq.value); if (!q) { sg.hidden = true; return; }
    const hits = PORTS.filter((p) => p.t.includes(q)).sort((a, b) => (b.t.startsWith(q) - a.t.startsWith(q)) || (b.country || 0) - (a.country || 0)).slice(0, 7);
    sg.innerHTML = hits.map((p) => `<button type="button" data-c="${p.c}">${flag(p.c)} ${esc(p.label)}${p.country ? '' : ` <span class="hint">${esc(NAMES[p.c][0])}</span>`}</button>`).join('') || `<div class="hint" style="padding:8px">${T.pick}</div>`;
    sg.hidden = false;
  }));
  sg.addEventListener('click', (e) => { const b = e.target.closest('button[data-c]'); if (!b) return; sel = b.dataset.c; dq.value = b.textContent.trim(); sg.hidden = true; hol(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.ct-dest')) sg.hidden = true; });
  $('ctEta').addEventListener('change', hol);

  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function hol() {
    const el = $('ctHol'); if (!sel || !$('ctEta').value) { el.innerHTML = ''; return; }
    const eta = pd($('ctEta').value), W = 10;
    getJ(sel.toLowerCase() + '.json').then((j) => {
      const H = {}; Object.values(j.years).flat().forEach(([d, n]) => (H[d] = (H[d] ? H[d] + ', ' : '') + n));
      const wk = j.weekend || [0, 6]; let cells = '', list = [];
      const start = new Date(eta.getFullYear(), eta.getMonth(), eta.getDate() - W);
      for (let i = 0; i <= 2 * W; i++) {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), k = iso(d), h = H[k], w = wk.includes(d.getDay()), isE = i === W;
        if (h) list.push(`<li><b>${d.toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</b> ${esc(h)}</li>`);
        cells += `<div class="ct-d${h ? ' h' : w ? ' w' : ''}${isE ? ' e' : ''}" title="${esc(h || (w ? T.wk : ''))}"><i>${d.toLocaleDateString(ko ? 'ko-KR' : 'en-GB', { weekday: 'narrow' })}</i>${d.getDate()}${isE ? '<em>ETA</em>' : ''}</div>`;
      }
      const url = `${$('ctWrap').dataset.cal}#c=${sel}&from=${iso(start)}&d=30`;
      el.innerHTML = `<h3>${flag(sel)} ${T.eta} <span class="hint">${T.lap(W)}</span></h3><div class="ct-cal">${cells}</div>`
        + `<p class="ct-leg"><span class="ct-d h"></span>${T.holi} <span class="ct-d w"></span>${T.wk}</p>`
        + (list.length ? `<ul class="ct-hl">${list.join('')}</ul>` : `<p class="hint">${T.none}</p>`)
        + `<a class="linkish" href="${url}">${T.cal} →</a>`;
    }).catch(() => (el.innerHTML = ''));
  }
  const today = new Date(); $('ctEta').value = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14));

  showRecent();
  const m = location.hash.match(/n=([^&]+)/); if (m) { $('ctIn').value = decodeURIComponent(m[1]).split(',').join('\n'); run(false); }
})();
