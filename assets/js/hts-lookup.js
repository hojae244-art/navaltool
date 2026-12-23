/* HTS code lookup and US arrival cost estimate.
   Data: the Harmonized Tariff Schedule of the United States, published by the U.S. International Trade Commission
   (a U.S. Government work, not subject to copyright in the United States). _build/make-hts.py fetches the current
   edition in GitHub Actions and writes assets/data/hts.json; this script only reads that file.
   Fees: Merchandise Processing Fee 0.3464% (19 CFR 24.23(b)(1)), minimum and maximum for fiscal year 2027 from
   CBP Dec. 26-14; Harbor Maintenance Fee 0.125% on ocean cargo (19 CFR 24.24); informal entry up to $2,500 (19 CFR 143.21).
   The estimate is the base duty and these two fees only. Additional duties (chapter 99), antidumping and countervailing
   duties, quotas and excise taxes are NOT calculated, and the page says so next to every result. */
(function () {
  const { ko, $, f } = NT;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FEE = { mpf: 0.003464, mpfMin: 34.58, mpfMax: 670.86, inf: 2.77, infManual: 8.30, infCbp: 12.45, hmf: 0.00125, informal: 2500, fy: 2027 };

  // Special program symbols as listed in the "Special" rate column. Third item: MPF is waived for originating goods (19 CFR 24.23(c)).
  const PROG = {
    A: ['Generalized System of Preferences (GSP)', '일반특혜관세(GSP)'], 'A*': ['GSP, some countries excluded', '일반특혜관세(GSP), 일부 국가 제외'], 'A+': ['GSP for least-developed countries', '최빈개도국 일반특혜관세(GSP)'],
    AU: ['Australia free trade agreement', '미국·호주 FTA', 1], B: ['Automotive Products Trade Act', '자동차제품무역법'], BH: ['Bahrain free trade agreement', '미국·바레인 FTA', 1],
    C: ['Agreement on Trade in Civil Aircraft', '민간항공기 교역 협정'], CL: ['Chile free trade agreement', '미국·칠레 FTA', 1], CO: ['Colombia trade promotion agreement', '미국·콜롬비아 무역촉진협정', 1],
    D: ['African Growth and Opportunity Act (AGOA)', '아프리카 성장기회법(AGOA)'], E: ['Caribbean Basin Economic Recovery Act', '카리브해 연안 경제부흥법'], 'E*': ['Caribbean Basin Economic Recovery Act, some countries excluded', '카리브해 연안 경제부흥법, 일부 국가 제외'],
    IL: ['Israel free trade area', '미국·이스라엘 자유무역지대', 1], J: ['Andean Trade Preference Act', '안데스 무역특혜법'], 'J*': ['Andean Trade Preference Act, some countries excluded', '안데스 무역특혜법, 일부 국가 제외'], 'J+': ['Andean Trade Promotion and Drug Eradication Act', '안데스 무역촉진·마약퇴치법'],
    JO: ['Jordan free trade area', '미국·요르단 자유무역지대'], JP: ['United States-Japan Trade Agreement', '미·일 무역협정'], K: ['Agreement on Trade in Pharmaceutical Products', '의약품 교역 협정'],
    KR: ['Korea free trade agreement (KORUS)', '한미 FTA', 1], L: ['Uruguay Round concessions on intermediate chemicals for dyes', '염료 중간체 화학품 양허(우루과이라운드)'], MA: ['Morocco free trade agreement', '미국·모로코 FTA'],
    N: ['West Bank, Gaza Strip and qualifying industrial zones', '서안·가자 지구와 지정 산업지대'], NP: ['Nepal preference program', '네팔 특혜 프로그램'], OM: ['Oman free trade agreement', '미국·오만 FTA', 1],
    P: ['Dominican Republic-Central America free trade agreement (CAFTA-DR)', '중미·도미니카공화국 FTA(CAFTA-DR)', 1], 'P+': ['CAFTA-DR, plus', '중미·도미니카공화국 FTA(CAFTA-DR) 플러스', 1], PA: ['Panama trade promotion agreement', '미국·파나마 무역촉진협정', 1],
    PE: ['Peru trade promotion agreement', '미국·페루 무역촉진협정', 1], R: ['Caribbean Basin Trade Partnership Act', '카리브해 연안 무역동반자법'], S: ['United States-Mexico-Canada Agreement (USMCA)', '미국·멕시코·캐나다 협정(USMCA)', 1], 'S+': ['USMCA, plus', '미국·멕시코·캐나다 협정(USMCA) 플러스', 1],
    SG: ['Singapore free trade agreement', '미국·싱가포르 FTA', 1], W: ['Puerto Rico and the Caribbean Basin', '푸에르토리코·카리브해 연안'], Z: ['Freely Associated States', '자유연합국']
  };
  const progName = (c) => (PROG[c] ? PROG[c][ko ? 1 : 0] : c);

  // Units a specific (per-quantity) duty can use, with the label shown beside the quantity box.
  const UNIT = { kg: ['kg', 'kg', 'kg'], liter: ['liters', '리터', 'liter'], bbl: ['barrels', '배럴', 'barrel'], t: ['metric tons', '톤(t)', 'metric ton'], m2: ['m²', 'm²', 'm²'], m3: ['m³', 'm³', 'm³'], doz: ['dozens', '다스(12개)', 'dozen'], gross: ['gross (144 pieces)', '그로스(144개)', 'gross'], k: ['thousands', '천 개', 'thousand'], head: ['head', '마리', 'head'], pr: ['pairs', '켤레', 'pair'], each: ['pieces', '개', 'piece'], pfl: ['proof liters', '프루프 리터', 'proof liter'], ckg: ['clean kg', '클린 kg', 'clean kg'] };
  const UNIT_KEY = { kg: 'kg', liter: 'liter', bbl: 'bbl', t: 't', m2: 'm2', m3: 'm3', 'doz.': 'doz', gross: 'gross', 1000: 'k', thousand: 'k', head: 'head', 'pr.': 'pr', 'pf.liter': 'pfl', 'pf. liter': 'pfl', 'clean kg': 'ckg' };
  const NUM = '(\\d+(?:\\.\\d+)?)(?: (\\d+)\\/(\\d+))?';
  const num = (a, n, d) => parseFloat(a) + (n ? n / d : 0);
  const RE_ADV = new RegExp('^' + NUM + '%$'), RE_SPEC = new RegExp('^(?:' + NUM + '¢|\\$' + NUM + ')\\s*(?:\\/\\s*(.+)| (each))$');
  /* Read a rate such as "Free", "6.8%", "46.3¢/kg + 14.9%" or "$1.75 each". Returns null for every form that needs more than
     a value and one quantity (watches taxed by part, "on drained weight", "see note 1" and so on): those are shown as text only. */
  function parseRate(s) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!s) return null;
    if (/^free$/i.test(s)) return { adv: 0, spec: [], unit: '' };
    const out = { adv: 0, spec: [], unit: '' };
    for (let p of s.split('+')) {
      p = p.trim(); let m;
      if ((m = RE_ADV.exec(p))) { out.adv += num(m[1], m[2], m[3]); continue; }
      if (!(m = RE_SPEC.exec(p))) return null;
      const usd = m[1] !== undefined ? num(m[1], m[2], m[3]) / 100 : num(m[4], m[5], m[6]);
      const u = m[8] ? 'each' : UNIT_KEY[m[7].trim().toLowerCase()];
      if (!u || (out.unit && out.unit !== u)) return null;
      out.unit = u; out.spec.push(usd);
    }
    return out;
  }
  // "Free (A+,AU,KR) 5.5% (JP)" -> [{rate:'Free', codes:[...]}, {rate:'5.5%', codes:['JP']}]
  function parseSpecial(s) {
    const out = []; const re = /\s*([^()]*?)\s*\(([^)]*)\)/g; let m;
    while ((m = re.exec(String(s || '')))) out.push({ rate: m[1].trim(), codes: m[2].split(',').map((x) => x.trim()).filter(Boolean) });
    return out;
  }

  // ---------- search words ----------
  // Everyday words -> the words the official text uses. The schedule is written in formal English ("footwear", "automatic data processing machines").
  const ALIAS = {
    phone: ['smartphone', 'telephone'], phones: ['smartphone', 'telephone'], cellphone: ['smartphone', 'telephones for cellular'], mobile: ['smartphone', 'telephones for cellular'], iphone: ['smartphone'], smartphone: ['smartphone'],
    laptop: ['portable automatic data processing'], notebook: ['portable automatic data processing', 'notebooks'], computer: ['automatic data processing'], pc: ['automatic data processing'], tablet: ['portable automatic data processing', 'tablets'],
    tv: ['reception apparatus for television', 'television'], monitor: ['monitors'], shoe: ['footwear', 'shoe'], shoes: ['footwear', 'shoe'], sneaker: ['footwear', 'athletic'], sneakers: ['footwear', 'athletic'], boot: ['footwear', 'boot'], boots: ['footwear', 'boot'],
    tshirt: ['t-shirts'], 'tshirts': ['t-shirts'], tee: ['t-shirts'], jeans: ['denim'], sofa: ['seats', 'upholstered'], couch: ['seats', 'upholstered'], chair: ['seats', 'chair'], chairs: ['seats', 'chair'],
    fridge: ['refrigerator'], aircon: ['air conditioning'], bike: ['bicycle'], bikes: ['bicycle'], ebike: ['electric motor for propulsion', 'auxiliary motor'], car: ['motor cars', 'motor vehicles'], cars: ['motor cars', 'motor vehicles'], ecar: ['only electric motor'], ev: ['only electric motor'], truck: ['motor vehicles for the transport of goods'], trucks: ['motor vehicles for the transport of goods'],
    battery: ['batteries', 'accumulator'], batteries: ['batteries', 'accumulator'], solar: ['photovoltaic', 'solar'], tyre: ['tire'], tyres: ['tire'], aluminium: ['aluminum'], drone: ['unmanned aircraft'], drones: ['unmanned aircraft'],
    earbuds: ['headphones'], earphones: ['headphones'], headset: ['headphones'], glasses: ['spectacles', 'glasses'], sunglasses: ['sunglasses'], makeup: ['make-up'], cosmetics: ['make-up', 'beauty'], clothes: ['garments', 'apparel'], clothing: ['garments', 'apparel'],
    boat: ['yachts', 'boats', 'vessels'], boats: ['yachts', 'boats', 'vessels'], ship: ['ships', 'vessels'], ships: ['ships', 'vessels'], bag: ['handbags', 'bags'], bags: ['handbags', 'bags'], backpack: ['backpacks'], suitcase: ['suitcases'], luggage: ['suitcases', 'travel'],
    light: ['luminaires', 'lamps'], lights: ['luminaires', 'lamps'], lamp: ['luminaires', 'lamps'], led: ['light-emitting diode'], toy: ['toys'], game: ['games'], sweater: ['sweaters'], hoodie: ['sweatshirts'], jacket: ['jackets', 'anoraks'], coat: ['overcoats', 'coats'],
    pants: ['trousers'], underwear: ['underpants', 'briefs'], bra: ['brassieres'], socks: ['socks', 'hosiery'], diaper: ['diapers'], diapers: ['diapers'], vitamin: ['vitamins'], medicine: ['medicaments'], drug: ['medicaments'], drugs: ['medicaments'],
    cable: ['cables', 'insulated'], charger: ['static converters'], speaker: ['loudspeakers'], speakers: ['loudspeakers'], microwave: ['microwave'], vacuum: ['vacuum cleaners'], washer: ['washing machines'], dryer: ['drying machines', 'dryers'],
    container: ['containers'], pallet: ['pallets'], steel: ['steel'], wood: ['wood'], lumber: ['wood sawn'], plywood: ['plywood'], paper: ['paper'], cup: ['cups', 'drinking'], mug: ['mugs'], ramen: ['pasta', 'noodles'], noodles: ['pasta', 'noodles'], seaweed: ['seaweeds'], ginseng: ['ginseng']
  };
  const PHRASE = [['t shirt', 'tshirt'], ['t-shirt', 'tshirt'], ['air conditioner', 'aircon'], ['air conditioning', 'aircon'], ['e bike', 'ebike'], ['e-bike', 'ebike'], ['electric bike', 'ebike'], ['electric bicycle', 'ebike'], ['cell phone', 'cellphone'], ['mobile phone', 'cellphone'], ['electric car', 'ecar'], ['electric cars', 'ecar'], ['electric vehicle', 'ecar'], ['electric vehicles', 'ecar'], ['solar panel', 'solar'], ['solar panels', 'solar'], ['make up', 'makeup'], ['washing machine', 'washer']];
  // Korean -> official English words, for the goods people look up most. The schedule itself has no Korean text.
  const KO = {
    스마트폰: ['smartphone'], 휴대폰: ['smartphone', 'telephones for cellular'], 핸드폰: ['smartphone', 'telephones for cellular'], 전화기: ['telephone'], 노트북: ['portable automatic data processing'], 컴퓨터: ['automatic data processing'], 태블릿: ['portable automatic data processing', 'tablets'],
    텔레비전: ['reception apparatus for television', 'television'], 티비: ['reception apparatus for television', 'television'], 모니터: ['monitors'], 냉장고: ['refrigerator'], 세탁기: ['washing machines'], 에어컨: ['air conditioning'], 청소기: ['vacuum cleaners'], 전자레인지: ['microwave'], 이어폰: ['headphones'], 헤드폰: ['headphones'], 스피커: ['loudspeakers'], 카메라: ['cameras'], 드론: ['unmanned aircraft'],
    배터리: ['batteries', 'accumulator'], 축전지: ['accumulator'], 리튬: ['lithium'], 태양광: ['photovoltaic', 'solar'], 반도체: ['semiconductor'], 충전기: ['static converters'], 전선: ['cables', 'insulated'], 케이블: ['cables', 'insulated'],
    자전거: ['bicycle'], 자동차: ['motor cars', 'motor vehicles'], 승용차: ['motor cars'], 전기차: ['only electric motor'], 트럭: ['motor vehicles for the transport of goods'], 오토바이: ['motorcycles'], 타이어: ['tire'], 부품: ['parts'], 선박: ['vessels'], 요트: ['yachts'], 보트: ['yachts', 'boats'],
    신발: ['footwear'], 운동화: ['footwear', 'athletic'], 구두: ['footwear'], 부츠: ['footwear', 'boot'], 의류: ['garments', 'apparel'], 옷: ['garments', 'apparel'], 티셔츠: ['t-shirts'], 셔츠: ['shirts'], 바지: ['trousers'], 청바지: ['denim'], 스웨터: ['sweaters'], 재킷: ['jackets', 'anoraks'], 코트: ['overcoats', 'coats'], 양말: ['socks', 'hosiery'], 속옷: ['underpants', 'briefs'], 모자: ['hats', 'headgear'], 장갑: ['gloves'],
    가방: ['handbags', 'bags'], 핸드백: ['handbags'], 배낭: ['backpacks'], 여행가방: ['suitcases'], 시계: ['watches'], 안경: ['spectacles'], 선글라스: ['sunglasses'], 화장품: ['make-up', 'beauty'], 마스크팩: ['beauty'], 향수: ['perfumes'], 비누: ['soap'], 샴푸: ['shampoos'],
    가구: ['furniture'], 소파: ['seats', 'upholstered'], 의자: ['seats', 'chair'], 침대: ['beds', 'mattress'], 매트리스: ['mattress'], 책상: ['desks', 'furniture'], 조명: ['luminaires', 'lamps'], 장난감: ['toys'], 인형: ['dolls'], 게임기: ['video game consoles'],
    커피: ['coffee'], 차: ['tea'], 와인: ['wine'], 맥주: ['beer'], 소주: ['spirits', 'liqueurs'], 김: ['seaweeds'], 라면: ['pasta', 'noodles'], 인삼: ['ginseng'], 과자: ['confectionery', 'pastry'], 쌀: ['rice'], 소고기: ['bovine'], 돼지고기: ['swine'], 닭고기: ['chickens'], 수산물: ['fish'], 생선: ['fish'], 새우: ['shrimps'],
    철강: ['steel'], 강판: ['flat-rolled'], 알루미늄: ['aluminum'], 구리: ['copper'], 플라스틱: ['plastics'], 고무: ['rubber'], 목재: ['wood'], 합판: ['plywood'], 종이: ['paper'], 유리: ['glass'], 도자기: ['ceramic'], 컨테이너: ['containers'], 팔레트: ['pallets'], 기계: ['machines', 'machinery'], 펌프: ['pumps'], 밸브: ['valves'], 베어링: ['bearings'], 모터: ['motors'], 의약품: ['medicaments'], 비타민: ['vitamins'], 기저귀: ['diapers'], 면: ['cotton'], 가죽: ['leather']
  };
  const CH = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...String(s)].map((c) => { const n = c.charCodeAt(0) - 0xac00; return n >= 0 && n < 11172 ? CH[Math.floor(n / 588)] : c; }).join('');
  const isCho = (s) => /^[ㄱ-ㅎ]+$/.test(s), hasKo = (s) => /[ㄱ-ㅎ가-힣]/.test(s);
  const STOP = { of: 1, the: 1, a: 1, an: 1, and: 1, or: 1, for: 1, in: 1, with: 1, to: 1, on: 1, hts: 1, hs: 1, code: 1, codes: 1, tariff: 1, duty: 1 };
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function stem(w) {
    if (w.length <= 3) return w;
    if (/ies$/.test(w)) return w.slice(0, -3);
    if (/(ses|xes|ches|shes)$/.test(w)) return w.slice(0, -2);
    if (/s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  /* Turn the query into groups of alternative words. Every group must be found, in the line itself or in the headings above it. */
  function plan(q) {
    let s = String(q).toLowerCase().normalize('NFC').replace(/[’']/g, '').trim();
    PHRASE.forEach(([a, b]) => { s = s.split(a).join(b); });
    const groups = [], codes = [], unknown = [], used = [];
    s.split(/[\s,;/]+/).filter(Boolean).forEach((w) => {
      if (/^[\d.]+$/.test(w) && w.replace(/\D/g, '').length >= 2) { codes.push(w.replace(/\D/g, '')); return; }
      if (hasKo(w)) {
        const keys = Object.keys(KO); let hit = keys.filter((k) => k === w);
        if (!hit.length) hit = isCho(w) ? keys.filter((k) => cho(k).startsWith(w)) : keys.filter((k) => k.startsWith(w) || (w.length > k.length && k.length > 1 && w.startsWith(k)));
        hit = hit.slice(0, 6);
        if (!hit.length) { unknown.push(w); return; }
        const alts = []; hit.forEach((k) => KO[k].forEach((a) => { if (alts.indexOf(a) < 0) alts.push(a); }));
        groups.push(alts); used.push(hit.join(', ') + ' → ' + alts.join(', ')); return;
      }
      w = w.replace(/[^a-z0-9-]/g, ''); if (!w || STOP[w]) return;
      const a = ALIAS[w] || ALIAS[stem(w)];
      if (a) { groups.push(a.slice()); if (a.join() !== w) used.push(w + ' → ' + a.join(', ')); } else groups.push([stem(w)]);
    });
    return { groups, codes, unknown, used };
  }

  // ---------- data ----------
  let D = null, R = [], PAR = null, OWN = [], CD = [], BYCODE = {};
  function index(d) {
    D = d; R = d.rows; const n = R.length; PAR = new Int32Array(n); OWN = new Array(n); CD = new Array(n); BYCODE = {};
    const st = [];
    for (let i = 0; i < n; i++) {
      const r = R[i], ind = r[1] | 0;
      let pk = ind - 1; while (pk >= 0 && st[pk] === undefined) pk--;
      PAR[i] = pk >= 0 ? st[pk] : -1;
      st[ind] = i; st.length = ind + 1;
      OWN[i] = String(r[2] || '').toLowerCase();
      CD[i] = r[0] ? r[0].replace(/\D/g, '') : (PAR[i] >= 0 ? CD[PAR[i]] : '');
      if (r[0]) BYCODE[r[0]] = i;
    }
  }
  const code = (i) => R[i][0] || '', desc = (i) => String(R[i][2] || '').replace(/:\s*$/, '');
  const gen = (i) => R[i][3] || '', spc = (i) => R[i][4] || '', col2 = (i) => R[i][5] || '', units = (i) => R[i][6] || '', notes = (i) => R[i][7] || '';
  // The row that carries the duty rate for row i: the row itself or the nearest line above it.
  function rateRow(i) { for (let k = i; k >= 0; k = PAR[k]) if (gen(k)) return k; return -1; }
  function chain(i) { const a = []; for (let k = PAR[i]; k >= 0; k = PAR[k]) a.unshift(k); return a; }
  function kids(i) { const a = []; for (let k = i + 1; k < R.length && R[k][1] > R[i][1]; k++) a.push(k); return a; }
  function root(i) { let k = i; while (PAR[k] >= 0) k = PAR[k]; return k; }

  function search(q, limit) {
    const p = plan(q), out = { plan: p, hits: [], total: 0 };
    if (!D || p.unknown.length || (!p.groups.length && !p.codes.length)) return out;
    const n = R.length, g = p.groups, G = g.length, all = (1 << G) - 1;
    const pre = g.map((a) => new RegExp('(?:^|[^a-z0-9])(?:' + a.map(reEsc).join('|') + ')')), prim = g.map((a) => new RegExp('(?:^|[^a-z0-9])' + reEsc(a[0]))), exa = g.map((a) => new RegExp('(?:^|[^a-z0-9])(?:' + a.map(reEsc).join('|') + ')(?:e?s)?(?![a-z0-9])'));
    const mask = new Int32Array(n), res = [];
    for (let i = 0; i < n; i++) {
      if (p.codes.length && !p.codes.every((c) => CD[i].startsWith(c))) { mask[i] = 0; continue; }
      if (!G) { if (R[i][0]) res.push([0, i]); continue; }
      const o = OWN[i]; let own = 0, sc = 0, first = -1;
      for (let k = 0; k < G; k++) {
        const m = pre[k].exec(o);
        if (m) { own |= 1 << k; sc += (exa[k].test(o) ? 6 : 3) + (g[k].length > 1 && prim[k].test(o) ? 1.5 : 0); if (first < 0) first = m.index; }
      }
      const up = PAR[i] >= 0 ? mask[PAR[i]] : 0; mask[i] = own | up;
      if (!own || mask[i] !== all) continue;
      for (let k = 0; k < G; k++) if (!(own & (1 << k))) sc += 1;
      if (R[i][0]) sc += 2;
      if (own === all && R[i][1] === 0) sc += 4;
      sc -= 0.3 * R[i][1];
      if (/^other\b/.test(o)) sc -= 3;
      if (first >= 0 && first < 25) sc += 1.5;
      sc += 4 * Math.min(1, (8 * G) / Math.max(8, o.length));
      res.push([sc, i]);
    }
    if (G) res.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    out.total = res.length; out.hits = res.slice(0, limit || 40).map((x) => x[1]);
    return out;
  }

  // ---------- estimate ----------
  function estimate(o) { // o: {rate (parsed), value, qty, mode, exempt}
    const v = Math.max(0, o.value || 0), r = o.rate; if (!r) return null;
    const needQty = r.spec.length > 0, q = Math.max(0, o.qty || 0);
    const duty = v * r.adv / 100 + (needQty ? r.spec.reduce((a, b) => a + b, 0) * q : 0);
    const informal = v > 0 && v <= FEE.informal;
    const mpf = !v || o.exempt ? 0 : informal ? FEE.inf : Math.min(FEE.mpfMax, Math.max(FEE.mpfMin, v * FEE.mpf));
    const hmf = o.mode === 'sea' && !informal ? v * FEE.hmf : 0;
    return { duty, mpf, hmf, total: duty + mpf + hmf, informal, needQty, qtyMissing: needQty && !q };
  }

  // ---------- text ----------
  const T = ko ? {
    loading: '미국 관세율표를 불러오는 중이에요…', loadErr: '관세율표를 불러오지 못했어요.', retry: '다시 시도',
    ed: (t, s, fd) => `자료: 미국 국제무역위원회(USITC) ${t} (${s}부터 적용). ${fd}에 공식 사이트와 마지막으로 맞춰 봤어요. 품목 설명은 공식 영어 원문 그대로예요.`, stale: '공식 사이트와 맞춰 본 지 3주가 넘었어요. 그 사이 개정됐을 수 있으니 공식 사이트에서 꼭 확인하세요.',
    try: '이런 걸 찾아 보세요', recent: '최근 본 코드', none: '맞는 품목이 없어요. 낱말을 줄이거나 다른 말로 바꿔 보세요. 공식 품명은 격식 있는 영어라서, 예를 들어 shoes는 footwear, laptop은 portable automatic data processing machines로 실려 있어요.',
    noKo: (w) => `"${w}"는 한국어 사전에 없어요. 공식 품명이 영어라서 한국어는 자주 찾는 품목 ${Object.keys(KO).length}개만 지원해요. 영어 낱말로 찾아 보세요.`,
    count: (a, b) => (b > a ? `${f(b)}개 중 위 ${a}개를 보여 드려요. 낱말을 더하면 좁혀져요.` : `${f(b)}개 찾았어요.`), read: '이렇게 읽었어요', back: (n) => `← 검색 결과 ${f(n)}개로`, pickHint: '품목이나 코드를 검색해서 고르면 세율과 도착 비용이 여기 나와요.',
    chapter: '류', gen: '기본 세율', genSub: '대부분의 나라 (일반)', kr: '한국산 (한미 FTA)', krNo: '한미 FTA 특혜 없음', krNoSub: '기본 세율이 적용돼요', col2: '2열 세율', col2Sub: '정상 교역 관계가 없는 나라', free: '무관세', unit: '수량 단위',
    from: (c) => `세율은 위 단계인 ${c}에서 정해져요.`, noRate: (n) => `이 단계는 묶음 이름이라 세율이 없어요. 아래 ${f(n)}개 줄 가운데 하나를 고르세요.`, under: '이 코드 아래 줄', whole: (c) => `${c} 전체 보기`, more: (n) => `처음 ${n}개만 보여 드려요.`,
    spec: '특혜 세율 (원산지 요건을 충족할 때)', specNone: '이 품목에는 특혜 세율이 없어요.', specNote: '표에 있다고 지금 적용된다는 뜻은 아니에요. 프로그램이 중단됐거나 나라별 조건이 다를 수 있어요.', fn: '관세율표의 각주', ch99: '이 줄이 가리키는 추가 규정 (계산에 넣지 않았어요)', ch99Rate: '규정에 적힌 세율',
    official: '미국 국제무역위원회 공식 사이트에서 이 코드 보기', estH: '도착 비용 어림 계산', val: '물품 가격 (미국 달러)', qty: (u) => `수량 (${u})`, mode: '운송 수단', sea: '해상', air: '항공', land: '육상 (트럭·철도)', basis: '적용 세율',
    bGen: '기본 세율 (일반)', bCol2: '2열 세율', duty: '기본 관세', mpf: '물품 처리 수수료(MPF)', hmf: '항만 유지 수수료(HMF)', total: '기본 관세와 수수료 (추가 관세 제외)', eff: (p) => `물품 가격의 ${p}%`, valSeg: '물품 가격',
    cantCalc: (r) => `이 세율(${r})은 가격과 수량만으로 계산할 수 없는 형태라 금액을 내지 않았어요. 위 세율 문구를 그대로 확인하세요.`, qtyAsk: (u) => `이 세율은 수량에도 붙어요. 수량(${u})을 넣으면 관세가 계산돼요.`,
    lDuty: (a, v, d) => `기본 관세: ${a} × ${v} = ${d}`, lDutyS: (a, q, d) => `수량분: ${a} × ${q} = ${d}`, lMpf: (v, m) => `물품 처리 수수료: 0.3464% × ${v} = ${m} (최소 $${FEE.mpfMin}, 최대 $${FEE.mpfMax} 적용)`,
    lMpfInf: `2,500달러 이하 화물은 보통 간이 통관이라 물품 처리 수수료가 건당 $${FEE.inf}(전자 신고)이고, 수기 신고는 $${FEE.infManual.toFixed(2)}, 세관이 서류를 작성하면 $${FEE.infCbp}예요. 항만 유지 수수료는 붙지 않아요.`,
    lProg: '특혜 세율은 물품이 그 협정의 원산지 기준을 충족하고 수입자가 특혜를 신청할 때만 적용돼요.', lMpfEx: (n) => `${n} 원산지 물품은 물품 처리 수수료가 면제돼요.`, lHmf: (v, h) => `항만 유지 수수료: 0.125% × ${v} = ${h} (해상 화물만)`, lHmfNo: '항만 유지 수수료는 해상 화물에만 붙어요.',
    warnH: '이 금액에 들어 있지 않은 것', warn: '추가 관세(관세율표 99류: 무역확장법 232조, 통상법 301조, 나라별·한시 관세), 반덤핑·상계관세, 할당 초과 세율, 연방 소비세, 관세사·운송·항만 비용은 계산하지 않았어요. 품목과 수출국에 따라 이 추가 관세가 기본 관세보다 훨씬 클 수 있어요. 견적을 내기 전에 미국 세관(CBP)과 국제무역위원회 공지를 확인하거나 관세사에게 물어보세요.',
    copy: '링크 복사', cbm: '몇 컨테이너가 필요한지 계산하기', dim: '컨테이너 규격 보기', other: '기타'
  } : {
    loading: 'Loading the US tariff schedule…', loadErr: 'The tariff schedule could not be loaded.', retry: 'Try again',
    ed: (t, s, fd) => `Data: U.S. International Trade Commission, ${t} (in force from ${s}). Last checked against the official site on ${fd}.`, stale: 'This copy was last checked more than three weeks ago. The schedule may have been revised since, so confirm on the official site.',
    try: 'Try one of these', recent: 'Recently viewed', none: 'No matching line. Use fewer words or another word. The official text is formal English: shoes are listed as footwear, a laptop as a portable automatic data processing machine.',
    noKo: (w) => `"${w}" is not in the Korean word list. Try the English word.`,
    count: (a, b) => (b > a ? `Showing the best ${a} of ${f(b)}. Add a word to narrow it down.` : `${f(b)} found.`), read: 'Searched as', back: (n) => `← Back to ${f(n)} results`, pickHint: 'Search for a product or a code and pick a line to see its duty rate and arrival cost here.',
    chapter: 'Chapter', gen: 'General rate', genSub: 'most countries', kr: 'From Korea (KORUS)', krNo: 'No Korea FTA rate', krNoSub: 'the general rate applies', col2: 'Column 2 rate', col2Sub: 'countries without normal trade relations', free: 'Free', unit: 'Unit of quantity',
    from: (c) => `The rate is set one level up, at ${c}.`, noRate: (n) => `This level is a group name and has no rate of its own. Pick one of the ${f(n)} lines below.`, under: 'Lines under this code', whole: (c) => `Show all of ${c}`, more: (n) => `Showing the first ${n} lines.`,
    spec: 'Special rates (if the goods meet the rules of origin)', specNone: 'This line has no special rates.', specNote: 'A program listed here is not necessarily in effect today: programs lapse, and conditions differ by country.', fn: 'Footnotes in the schedule', ch99: 'Additional provisions this line points to (not included in the estimate)', ch99Rate: 'rate in the provision',
    official: 'Open this code on the official USITC site', estH: 'Arrival cost estimate', val: 'Customs value (US$)', qty: (u) => `Quantity (${u})`, mode: 'Arrives by', sea: 'Ocean', air: 'Air', land: 'Land (truck, rail)', basis: 'Rate to apply',
    bGen: 'General rate', bCol2: 'Column 2 rate', duty: 'Base duty', mpf: 'Merchandise Processing Fee', hmf: 'Harbor Maintenance Fee', total: 'Base duty and fees, before additional duties', eff: (p) => `${p}% of the value`, valSeg: 'Value of the goods',
    cantCalc: (r) => `This rate (${r}) cannot be worked out from a value and one quantity, so no amount is shown. Read the rate text above as written.`, qtyAsk: (u) => `Part of this rate is charged per quantity. Enter the quantity (${u}) to see the duty.`,
    lDuty: (a, v, d) => `Base duty: ${a} × ${v} = ${d}`, lDutyS: (a, q, d) => `Per quantity: ${a} × ${q} = ${d}`, lMpf: (v, m) => `Merchandise Processing Fee: 0.3464% × ${v} = ${m} (minimum $${FEE.mpfMin}, maximum $${FEE.mpfMax})`,
    lMpfInf: `Shipments worth $2,500 or less can usually be entered informally: the Merchandise Processing Fee is a flat $${FEE.inf} for an automated entry ($${FEE.infManual.toFixed(2)} manual, $${FEE.infCbp} if CBP prepares it) and there is no Harbor Maintenance Fee.`,
    lProg: 'A special rate applies only if the goods meet the rules of origin of that program and the importer claims it.', lMpfEx: (n) => `No Merchandise Processing Fee on originating goods under the ${n}.`, lHmf: (v, h) => `Harbor Maintenance Fee: 0.125% × ${v} = ${h} (ocean cargo only)`, lHmfNo: 'The Harbor Maintenance Fee applies to ocean cargo only.',
    warnH: 'What this estimate leaves out', warn: 'Additional duties under chapter 99 of the schedule (Section 232, Section 301, country-specific and other temporary tariffs), antidumping and countervailing duties, over-quota rates, federal excise tax, and broker, carrier and port charges are not calculated. For many goods and countries these additional duties are far larger than the base duty. Check the current CBP and USITC notices, or ask a licensed customs broker, before you price a shipment.',
    copy: 'Copy link', cbm: 'Work out how many containers you need', dim: 'See container sizes', other: 'Other'
  };
  const money = (x) => '$' + f(x, 2);
  const rateTxt = (s) => (/^free$/i.test(s) ? T.free : s);
  const rv = (s) => { const t = esc(rateTxt(s)); return t.length > 16 ? `<i class="hs-long">${t}</i>` : t; };
  const EX = [['8517.13.00.00', 'Smartphones', '스마트폰'], ['8712.00.15', 'Bicycles', '자전거'], ['6109.10.00', 'Cotton T-shirts', '면 티셔츠'], ['9401.61', 'Upholstered seats', '소파·의자'], ['8507.60.00', 'Lithium-ion batteries', '리튬이온 배터리'], ['0901.21.00', 'Roasted coffee', '볶은 커피'], ['3304.99.50.00', 'Skin care, make-up', '화장품'], ['8703.80.00', 'Electric cars', '전기차']];

  // ---------- state ----------
  const S = { q: '', sel: -1, act: 0, hits: [], total: 0, v: 10000, qty: 0, m: 'sea', b: 'gen' };
  const stateCode = (i) => { for (let k = i; k >= 0; k = PAR[k]) if (code(k)) return code(k); return ''; };
  function saveHash() {
    const p = new URLSearchParams();
    if (S.sel >= 0) p.set('c', stateCode(S.sel));
    if (S.q) p.set('q', S.q);
    if (S.sel >= 0) { p.set('v', S.v); if (S.qty) p.set('n', S.qty); p.set('m', S.m); if (S.b !== 'gen') p.set('b', S.b); }
    history.replaceState(null, '', p.toString() ? '#' + p.toString() : location.pathname + location.search);
  }
  function loadHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.has('q')) S.q = p.get('q');
    if (p.has('v') && isFinite(+p.get('v'))) S.v = +p.get('v');
    if (p.has('n') && isFinite(+p.get('n'))) S.qty = +p.get('n');
    if (/^(sea|air|land)$/.test(p.get('m') || '')) S.m = p.get('m');
    if (p.has('b')) S.b = p.get('b');
    return p.get('c') || '';
  }
  function recent(add) {
    let a = []; try { a = JSON.parse(localStorage.getItem('nt_hts_recent') || '[]'); } catch (e) { a = []; }
    if (add) { a = [add].concat(a.filter((x) => x !== add)).slice(0, 6); try { localStorage.setItem('nt_hts_recent', JSON.stringify(a)); } catch (e) { /* private mode */ } }
    return a.filter((c) => BYCODE[c] !== undefined);
  }

  // ---------- render: list ----------
  const short = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
  function pathTxt(i) { return chain(i).map((k) => short(desc(k), 70)).join(' › '); }
  function item(i, k) {
    const r = rateRow(i), c = code(i);
    return `<button type="button" class="hs-item${k === S.act ? ' on' : ''}${i === S.sel ? ' cur' : ''}" role="option" data-i="${i}" id="hsI${k}"><span class="hs-ic">${c ? `<b>${esc(c)}</b>` : `<b class="hs-nc">${esc(stateCode(i))}</b>`}${r >= 0 ? `<em>${esc(rateTxt(gen(r)))}</em>` : ''}</span><span class="hs-id">${esc(short(desc(i), 150))}</span>${PAR[i] >= 0 ? `<small>${esc(short(pathTxt(i), 170))}</small>` : ''}</button>`;
  }
  function chipsHtml() {
    const ex = EX.filter((e) => BYCODE[e[0]] !== undefined).map((e) => `<button type="button" data-c="${e[0]}">${esc(e[ko ? 2 : 1])}</button>`).join('');
    const rc = recent().map((c) => `<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    return `<p class="hs-cap">${T.try}</p><div class="chips hs-chips">${ex}</div>${rc ? `<p class="hs-cap">${T.recent}</p><div class="chips hs-chips">${rc}</div>` : ''}`;
  }
  function renderList() {
    const box = $('hsList'), inp = $('hsQ');
    if (!D) { box.innerHTML = `<p class="hint">${T.loading}</p>`; return; }
    if (!S.q.trim()) { S.hits = []; S.total = 0; box.innerHTML = chipsHtml(); inp.setAttribute('aria-expanded', 'false'); return; }
    const r = search(S.q, 40); S.hits = r.hits; S.total = r.total; if (S.act >= S.hits.length) S.act = 0;
    let h = '';
    if (r.plan.used.length) h += `<p class="hs-read">${T.read}: ${esc(r.plan.used.join(' · '))}</p>`;
    if (r.plan.unknown.length) h += `<p class="hs-none">${esc(T.noKo(r.plan.unknown.join(', ')))}</p>`;
    else if (!S.hits.length) h += `<p class="hs-none">${T.none}</p>`;
    else h += `<div class="hs-items" role="listbox" id="hsItems">${S.hits.map(item).join('')}</div><p class="hint hs-count">${T.count(S.hits.length, S.total)}</p>`;
    box.innerHTML = h; inp.setAttribute('aria-expanded', S.hits.length ? 'true' : 'false');
    inp.setAttribute('aria-activedescendant', S.hits.length ? 'hsI' + S.act : '');
  }
  function moveAct(d) {
    if (!S.hits.length) return;
    S.act = (S.act + d + S.hits.length) % S.hits.length;
    document.querySelectorAll('#hsItems .hs-item').forEach((b, k) => b.classList.toggle('on', k === S.act));
    const el = $('hsI' + S.act); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    $('hsQ').setAttribute('aria-activedescendant', 'hsI' + S.act);
  }

  // ---------- render: detail ----------
  function crumbs(i) {
    const c2 = CD[i].slice(0, 2);
    return `<nav class="hs-crumb" aria-label="${ko ? '분류 단계' : 'Classification path'}"><span>${ko ? `${+c2}${T.chapter}` : `${T.chapter} ${+c2}`}</span>` + chain(i).map((k) => `<button type="button" class="linklike" data-i="${k}">${code(k) ? `<b>${esc(code(k))}</b> ` : ''}${esc(short(desc(k), 90))}</button>`).join('') + '</nav>';
  }
  function tree(i) {
    const ks = kids(i); if (!ks.length) return '';
    const base = R[i][1] + 1, cap = 150;
    const rows = ks.slice(0, cap).map((k) => `<button type="button" class="hs-tr" data-i="${k}" style="--d:${Math.min(6, R[k][1] - base)}"><span class="hs-tc">${esc(code(k))}</span><span class="hs-td">${esc(desc(k))}</span><span class="hs-trr${gen(k) ? '' : ' u'}">${gen(k) ? esc(rateTxt(gen(k))) : esc(units(k))}</span></button>`).join('');
    return `<h3 class="hs-h3">${T.under} <span class="hint">(${f(ks.length)})</span></h3><div class="hs-tree">${rows}</div>${ks.length > cap ? `<p class="hint">${T.more(cap)}</p>` : ''}`;
  }
  function specHtml(rr) {
    const g = parseSpecial(spc(rr));
    if (!g.length) return `<p class="hint">${T.specNone}</p>`;
    return '<ul class="hs-spec">' + g.map((x) => `<li><b>${esc(rateTxt(x.rate))}</b> ${x.codes.map((c) => `<span class="hs-pg${c === 'KR' ? ' kr' : ''}" title="${esc(progName(c))}">${esc(c)}</span>`).join('')}<div class="hs-pn">${x.codes.map((c) => `<span><i>${esc(c)}</i> ${esc(progName(c))}</span>`).join('')}</div></li>`).join('') + `</ul><p class="hint">${T.specNote}</p>`;
  }
  function notesHtml(i) {
    const seen = {}, txt = [], refs = [];
    for (let k = i; k >= 0; k = PAR[k]) { const s = notes(k); if (s && !seen[s]) { seen[s] = 1; txt.push(s); (s.match(/99\d\d\.\d\d\.\d\d/g) || []).forEach((c) => { if (D.ch99[c] && refs.indexOf(c) < 0) refs.push(c); }); } }
    if (!txt.length) return '';
    let h = `<h3 class="hs-h3">${T.fn}</h3><ul class="hs-fn">${txt.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
    if (refs.length) h += `<div class="hs-ch99"><b>${T.ch99}</b>${refs.map((c) => `<p><span class="hs-tc">${esc(c)}</span> ${esc(D.ch99[c][0])}${D.ch99[c][1] ? ` <i>(${T.ch99Rate}: ${esc(D.ch99[c][1])})</i>` : ''}</p>`).join('')}</div>`;
    return h;
  }
  function basisOpts(rr) {
    const o = [['gen', `${T.bGen}: ${rateTxt(gen(rr))}`]];
    parseSpecial(spc(rr)).forEach((g) => g.codes.forEach((c) => o.push(['p:' + c, `${progName(c)} (${c}): ${rateTxt(g.rate)}`])));
    o.sort((a, b) => (a[0] === 'gen' ? -1 : b[0] === 'gen' ? 1 : a[0] === 'p:KR' ? -1 : b[0] === 'p:KR' ? 1 : 0));
    if (col2(rr)) o.push(['col2', `${T.bCol2}: ${rateTxt(col2(rr))}`]);
    return o;
  }
  function basisRate(rr) {
    if (S.b === 'col2' && col2(rr)) return { txt: col2(rr), code: '' };
    if (S.b.indexOf('p:') === 0) { const c = S.b.slice(2), g = parseSpecial(spc(rr)).find((x) => x.codes.indexOf(c) >= 0); if (g) return { txt: g.rate, code: c }; }
    S.b = 'gen'; return { txt: gen(rr), code: '' };
  }
  function estHtml(rr) {
    const b = basisRate(rr), rate = parseRate(b.txt), exempt = !!(b.code && PROG[b.code] && PROG[b.code][2]);
    const ukey = rate && rate.unit, ulab = ukey ? UNIT[ukey][ko ? 1 : 0] : '';
    let h = `<h3 class="hs-h3">${T.estH}</h3><div class="hs-in"><div><label for="hsV">${T.val}</label><input id="hsV" type="number" min="0" step="1" inputmode="decimal" value="${S.v || ''}"></div>`;
    h += `<div${ukey ? '' : ' hidden'}><label for="hsN">${T.qty(esc(ulab))}</label><input id="hsN" type="number" min="0" step="any" inputmode="decimal" value="${S.qty || ''}"></div>`;
    h += `<div><label for="hsM">${T.mode}</label><select id="hsM">${['sea', 'air', 'land'].map((m) => `<option value="${m}"${S.m === m ? ' selected' : ''}>${T[m]}</option>`).join('')}</select></div>`;
    h += `<div class="hs-wide"><label for="hsB">${T.basis}</label><select id="hsB">${basisOpts(rr).map((o) => `<option value="${esc(o[0])}"${S.b === o[0] ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></div></div>`;
    h += '<div id="hsEst">' + estOut(rr) + '</div>';
    return h;
  }
  function estOut(rr) {
    const b = basisRate(rr), rate = parseRate(b.txt), exempt = !!(b.code && PROG[b.code] && PROG[b.code][2]);
    const warn = `<div class="hs-warn"><b>${T.warnH}</b><p>${T.warn}</p></div>`;
    if (!rate) return `<p class="hs-none">${esc(T.cantCalc(b.txt))}</p>` + warn;
    const e = estimate({ rate, value: S.v, qty: S.qty, mode: S.m, exempt }), ulab = rate.unit ? UNIT[rate.unit][ko ? 1 : 0] : '';
    const v = money(S.v || 0), pct = S.v ? f((e.total / S.v) * 100, 2) : '–';
    let h = `<div class="grid hs-tiles">${NT.stat(e.qtyMissing ? '–' : money(e.duty), T.duty)}${NT.stat(money(e.mpf), T.mpf)}${NT.stat(money(e.hmf), T.hmf)}${NT.stat(e.qtyMissing ? '–' : money(e.total), `${T.total}${S.v && !e.qtyMissing ? ' · ' + T.eff(pct) : ''}`, 1)}</div>`;
    if (S.v > 0 && !e.qtyMissing) {
      const tot = S.v + e.total, seg = [[T.valSeg, S.v, '#c9d6e3'], [T.duty, e.duty, '#1d4e89'], [T.mpf, e.mpf, '#0e9aa7'], [T.hmf, e.hmf, '#c2410c']].filter((s) => s[1] > 0);
      h += `<div class="hs-bar" role="img" aria-label="${esc(seg.map((s) => s[0] + ' ' + money(s[1])).join(', '))}">${seg.map((s) => `<span style="flex:${(s[1] / tot).toFixed(5)} 0 3px;background:${s[2]}"></span>`).join('')}</div><div class="hs-leg">${seg.map((s) => `<span><i style="background:${s[2]}"></i>${esc(s[0])} <b>${money(s[1])}</b></span>`).join('')}</div>`;
    }
    const L = [];
    if (e.qtyMissing) L.push(T.qtyAsk(ulab));
    if (rate.adv) L.push(T.lDuty(rate.adv + '%', v, money(S.v * rate.adv / 100)));
    if (rate.spec.length && !e.qtyMissing) { const a = rate.spec.reduce((x, y) => x + y, 0); L.push(T.lDutyS('$' + (+a.toFixed(6)) + (ko ? '/' + ulab : ' per ' + UNIT[rate.unit][2]), f(S.qty, 2).replace(/[.,]00$/, '') + (ko ? '' : ' ' + ulab), money(a * S.qty))); }
    if (b.code) L.push(T.lProg);
    if (exempt) L.push(T.lMpfEx(progName(b.code)));
    else if (e.informal) L.push(T.lMpfInf);
    else if (S.v > 0) L.push(T.lMpf(v, money(e.mpf)));
    if (!e.informal && S.v > 0) L.push(S.m === 'sea' ? T.lHmf(v, money(e.hmf)) : T.lHmfNo);
    h += `<ul class="hs-lines">${L.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` + warn;
    return h;
  }
  function renderDetail() {
    const box = $('hsOut'), name = $('hsName'), i = S.sel;
    document.body.classList.toggle('hs-picked', i >= 0);
    if (!D) { name.textContent = ko ? 'HTS 코드' : 'HTS code'; box.innerHTML = `<p class="hint">${T.loading}</p>`; return; }
    if (i < 0) { name.textContent = ko ? 'HTS 코드와 세율' : 'HTS code and duty rate'; box.innerHTML = `<p class="hint">${T.pickHint}</p>` + edLine(); return; }
    const rr = rateRow(i), c = code(i) || stateCode(i);
    name.innerHTML = `<span class="hs-code">${esc(c)}</span>`;
    let h = (S.hits.length ? `<button type="button" class="linklike hs-back" id="hsBack">${T.back(S.total)}</button>` : '') + crumbs(i) + `<p class="hs-desc">${esc(desc(i))}</p>`;
    if (rr >= 0) {
      const g = parseSpecial(spc(rr)), kr = g.find((x) => x.codes.indexOf('KR') >= 0);
      h += `<div class="grid hs-rates">${NT.stat(rv(gen(rr)), `${T.gen} · ${T.genSub}`, 1)}${kr ? NT.stat(rv(kr.rate), T.kr) : /^free$/i.test(gen(rr)) ? '' : NT.stat(T.krNo, T.krNoSub)}${col2(rr) ? NT.stat(rv(col2(rr)), `${T.col2} · ${T.col2Sub}`) : ''}</div>`;
      const u = units(i) || units(rr) || (kids(i).map(units).filter(Boolean)[0] || '');
      h += `<p class="hs-meta">${rr !== i ? esc(T.from(code(rr))) + ' ' : ''}${u ? `${T.unit}: <b>${esc(u)}</b>` : ''}</p>`;
      h += estHtml(rr);
      h += `<details class="adv hs-more"><summary>${T.spec}</summary><div class="body">${specHtml(rr)}</div></details>`;
      h += notesHtml(i);
    } else h += `<p class="hs-say">${T.noRate(kids(i).length)}</p>`;
    h += tree(i);
    const rt = root(i);
    if (rt !== i) h += `<p><button type="button" class="linklike" data-i="${rt}">${esc(T.whole(code(rt) || desc(rt)))}</button></p>`;
    h += `<p class="hs-links"><a href="https://hts.usitc.gov/search?query=${encodeURIComponent(c)}" target="_blank" rel="noopener">${T.official} ↗</a><br><a href="../container-load/">${T.cbm}</a> · <a href="../container-dimensions/">${T.dim}</a></p>` + edLine();
    box.innerHTML = h;
  }
  function edLine() {
    if (!D) return '';
    const rel = D.release || {}, when = D.checked || D.fetched || '', age = (Date.now() - Date.parse(when)) / 864e5;
    return `<p class="hint hs-ed">${esc(T.ed(rel.title || '', rel.start || '', when))}</p>${age > 21 ? `<p class="hs-none">${T.stale}</p>` : ''}`;
  }

  // ---------- actions ----------
  function pick(i, scroll) {
    S.sel = i; if (code(i)) recent(code(i));
    renderDetail(); saveHash();
    document.querySelectorAll('#hsItems .hs-item').forEach((b) => b.classList.toggle('cur', +b.dataset.i === i));
    if (scroll) { const el = $('hsCard'); if (el && el.scrollIntoView && window.innerWidth < 1100) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  }
  function setQ(q, keep) { S.q = q; S.act = 0; if (!keep) { S.sel = -1; renderDetail(); } renderList(); saveHash(); }
  function wire() {
    const inp = $('hsQ'); let t = 0;
    inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => setQ(inp.value), 110); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveAct(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); moveAct(-1); } else if (e.key === 'Enter') { e.preventDefault(); clearTimeout(t); if (inp.value !== S.q) setQ(inp.value); if (S.hits.length) pick(S.hits[S.act], true); } else if (e.key === 'Escape') { inp.value = ''; setQ(''); }
    });
    $('hsList').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i) { S.act = S.hits.indexOf(+b.dataset.i); pick(+b.dataset.i, true); } else if (b.dataset.c && BYCODE[b.dataset.c] !== undefined) pick(BYCODE[b.dataset.c], true);
    });
    $('hsOut').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'hsBack') { S.sel = -1; renderDetail(); saveHash(); const q = $('hsQ'); if (q.scrollIntoView) q.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      if (b.dataset.i) { pick(+b.dataset.i, false); const el = $('hsCard'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' }); }
    });
    const upd = (e) => {
      const id = e.target.id; if (!/^hs[VNMB]$/.test(id)) return;
      if (id === 'hsV') S.v = Math.max(0, parseFloat(e.target.value) || 0);
      if (id === 'hsN') S.qty = Math.max(0, parseFloat(e.target.value) || 0);
      if (id === 'hsM') S.m = e.target.value;
      if (id === 'hsB') { S.b = e.target.value; renderDetail(); saveHash(); const s = $('hsB'); if (s) s.focus(); return; }
      const rr = rateRow(S.sel); if (rr >= 0) $('hsEst').innerHTML = estOut(rr); saveHash();
    };
    $('hsOut').addEventListener('input', upd); $('hsOut').addEventListener('change', upd);
    NT.share($('share'));
  }
  function start(d) {
    index(d);
    const c = loadHash(); $('hsQ').value = S.q;
    renderList();
    if (c && BYCODE[c] !== undefined) pick(BYCODE[c], false); else renderDetail();
  }
  function load() {
    const src = ((document.currentScript || {}).src || '').replace(/js\/hts-lookup\.js.*$/, 'data/hts.json') || '../assets/data/hts.json';
    // hts-check.json is rewritten on every refresh run, also when the schedule itself did not change
    const chk = () => fetch(src.replace('hts.json', 'hts-check.json')).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const go = () => Promise.all([fetch(src).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), chk()]).then((a) => { if (a[1] && a[1].checked) a[0].checked = a[1].checked; start(a[0]); }).catch(() => {
      $('hsList').innerHTML = `<p class="hs-none">${T.loadErr} <button type="button" class="ghost" id="hsRetry">${T.retry}</button></p>`;
      const b = $('hsRetry'); if (b) b.addEventListener('click', () => { renderList(); go(); });
    });
    go();
  }
  if ($('hsQ')) { wire(); renderList(); renderDetail(); load(); }
  window.__hts = { index, search, plan, parseRate, parseSpecial, estimate, rateRow, FEE, PROG, KO, ALIAS, EX, start, S };
})();
