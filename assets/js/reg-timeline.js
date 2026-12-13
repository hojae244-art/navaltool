/* Shipping regulation timeline: which rules apply to my ship, when, and roughly what the EU carbon rules cost.
   Dates checked December 2026 (see sources on each item). Costs are rough estimates. */
(function () {
  const { ko, $, f } = NT;
  const D = (typeof NAVALTOOL_DATA !== 'undefined' && NAVALTOOL_DATA) || { ets: { euaEur: 75, eurUsd: 1.08, phaseIn: { 2024: 0.4, 2025: 0.7, 2026: 1 } } };
  const CII_T = ['bulk', 'tanker', 'gas', 'container', 'general', 'roro', 'ropax', 'cruise'];
  const CARGO_PAX = ['container', 'bulk', 'tanker', 'gas', 'ropax', 'cruise', 'roro', 'general', 'other'];
  // cat: co2 = carbon & fuel, air = air pollution / ECAs, safe = safety, env = other environment & recycling
  const R = [
    { id: 'ets', cat: 'co2', d: '2024-01-01', gt: [5000], types: CARGO_PAX, need: 'eu', phases: [['2024-01-01', '40%'], ['2025-01-01', '70%'], ['2026-01-01', '100%']], dl: [['09-30', 'Surrender EU allowances for last year', '지난해 배출권 제출']],
      en: ['EU ETS for shipping', 'Ships of 5,000 GT and above pay for CO2 on voyages to, from and within the EU/EEA: 100% of intra-EU voyages and berth time, 50% of voyages in or out. Allowances phase in: 40% of 2024 emissions, 70% of 2025, 100% from 2026.', 'Agree who pays in the charter party (BIMCO ETS clause), open a registry account and budget for allowances.'],
      ko: ['해운 EU 배출권거래제(ETS)', '5,000 GT 이상 선박은 EU/EEA 항해의 CO2 배출권을 내야 해요. 역내 항해와 정박은 100%, 역외 출입 항해는 50%. 2024년 배출의 40%, 2025년 70%, 2026년부터 100%.', '용선 계약에 비용 부담 조항(BIMCO ETS 조항)을 넣고, 등록부 계좌를 열고, 배출권 예산을 잡으세요.'], src: 'https://climate.ec.europa.eu/eu-action/transport-decarbonisation/reducing-emissions-shipping-sector_en', tool: 'eca-route-planner/' },
    { id: 'ets-ghg', cat: 'co2', d: '2026-01-01', gt: [5000], types: CARGO_PAX, need: 'eu',
      en: ['EU ETS adds methane and nitrous oxide', 'From 2026 emissions, methane (CH4) and nitrous oxide (N2O) count too. This matters most for LNG-fuelled ships because of methane slip.', 'Check the monitoring plan covers CH4 and N2O; LNG ships should know their engine slip factor.'],
      ko: ['EU ETS에 메탄·아산화질소 추가', '2026년 배출분부터 메탄(CH4)과 아산화질소(N2O)도 포함돼요. 메탄 슬립이 있는 LNG 추진선에 특히 중요해요.', '모니터링 계획에 CH4와 N2O가 들어 있는지 확인하세요. LNG 선박은 엔진 슬립 값을 알아 두세요.'], src: 'https://climate.ec.europa.eu/eu-action/transport-decarbonisation/reducing-emissions-shipping-sector_en' },
    { id: 'ets-off', cat: 'co2', d: '2027-01-01', gt: [5000], types: ['offshore'], need: 'eu',
      en: ['EU ETS covers offshore ships', 'Offshore ships of 5,000 GT and above join the EU ETS from the 2027 emissions year (they report under EU MRV from 2025).', 'Set up monitoring now so 2027 emissions can be verified and surrendered in 2028.'],
      ko: ['해양작업선도 EU ETS 대상', '5,000 GT 이상 해양작업선(오프쇼어)은 2027년 배출분부터 EU ETS에 들어가요(2025년부터 EU MRV 보고).', '2027년 배출을 검증받아 2028년에 제출할 수 있게 지금 모니터링을 준비하세요.'], src: 'https://climate.ec.europa.eu/eu-action/transport-decarbonisation/reducing-emissions-shipping-sector_en' },
    { id: 'mrv', cat: 'co2', d: '2025-01-01', gt: [400, 5000], types: ['general', 'offshore'], need: 'eu', dl: [['01-31', 'Submit EU MRV emissions report', 'EU MRV 배출 보고서 제출']],
      en: ['EU MRV for smaller general cargo and offshore ships', 'General cargo and offshore ships of 400-5,000 GT must monitor and report CO2, CH4 and N2O on EU voyages from 2025. The EU will decide later whether they join the ETS.', 'Get a monitoring plan approved by a verifier and collect fuel data per voyage.'],
      ko: ['소형 일반화물선·해양작업선 EU MRV', '400~5,000 GT 일반화물선과 해양작업선은 2025년부터 EU 항해의 CO2, CH4, N2O를 측정·보고해야 해요. ETS 편입 여부는 EU가 나중에 결정해요.', '검증기관의 모니터링 계획 승인을 받고 항해별 연료 기록을 모으세요.'], src: 'https://climate.ec.europa.eu/eu-action/transport-decarbonisation/reducing-emissions-shipping-sector_en' },
    { id: 'fueleu', cat: 'co2', d: '2025-01-01', gt: [5000], types: CARGO_PAX, need: 'eu', phases: [['2025-01-01', '−2%'], ['2030-01-01', '−6%'], ['2035-01-01', '−14.5%'], ['2040-01-01', '−31%'], ['2045-01-01', '−62%'], ['2050-01-01', '−80%']],
      dl: [['01-31', 'Submit FuelEU report for last year', '지난해 FuelEU 보고서 제출'], ['06-30', 'Hold the FuelEU Document of Compliance', 'FuelEU 적합증서 보유']],
      en: ['FuelEU Maritime', 'Limits the well-to-wake greenhouse gas intensity of energy used on EU voyages: 2% below the 2020 baseline (91.16 g CO2e/MJ) in 2025-2029, 6% from 2030, 14.5% from 2035, up to 80% by 2050. A deficit costs €2,400 per tonne of VLSFO-equivalent energy, or can be covered by pooling or banking.', 'Plan biofuel blends or pooling for 2030, when the cut triples. Put FuelEU cost sharing in charter parties.'],
      ko: ['FuelEU Maritime', 'EU 항해에 쓰는 에너지의 전과정(Well-to-Wake) 온실가스 집약도를 제한해요. 2020년 기준(91.16 gCO2e/MJ)보다 2025~2029년 2%, 2030년 6%, 2035년 14.5%, 2050년 80% 낮춰야 해요. 부족분은 VLSFO 환산 톤당 2,400유로 벌금이고, 풀링이나 이월로 메울 수 있어요.', '감축 폭이 세 배가 되는 2030년에 대비해 바이오 연료 혼합이나 풀링을 계획하세요. 용선 계약에 비용 분담을 넣으세요.'], src: 'https://transport.ec.europa.eu/transport-modes/maritime/decarbonising-maritime-transport-fueleu-maritime_en' },
    { id: 'ops', cat: 'co2', d: '2030-01-01', gt: [5000], types: ['container', 'cruise', 'ropax'], need: 'eu',
      en: ['Shore power at berth (FuelEU OPS)', 'Container and passenger ships must plug into shore power (or use zero-emission technology) at berth for 2 hours or more in EU core ports from 2030, and in all ports with shore power from 2035.', 'Check whether a shore power connection retrofit is due before 2030.'],
      ko: ['정박 중 육상 전원 사용 의무', '컨테이너선과 여객선은 2030년부터 EU 주요 항만에서 2시간 이상 정박할 때 육상 전원(OPS)이나 무배출 기술을 써야 해요. 2035년부터는 육상 전원이 있는 모든 항만.', '2030년 전에 육상 전원 연결 개조가 필요한지 확인하세요.'], src: 'https://transport.ec.europa.eu/transport-modes/maritime/decarbonising-maritime-transport-fueleu-maritime_en' },
    { id: 'cii', cat: 'co2', d: '2023-01-01', gt: [5000], types: CII_T, phases: [['2023-01-01', '−5%'], ['2024-01-01', '−7%'], ['2025-01-01', '−9%'], ['2026-01-01', '−11%'], ['2027-01-01', '−13.6%'], ['2028-01-01', '−16.3%'], ['2029-01-01', '−18.9%'], ['2030-01-01', '−21.5%']], dl: [['03-31', 'Report last year\'s fuel data (IMO DCS) to the flag', '지난해 연료 자료(IMO DCS) 기국 보고']],
      en: ['CII carbon intensity rating', 'Every year the ship gets an A-E rating from its fuel and distance. The required level tightens each year (reduction factor 11% for 2026, 21.5% by 2030). Three years of D, or one E, needs a corrective plan in the SEEMP.', 'Run your numbers in the CII calculator and see which year you slip to D.'],
      ko: ['CII 탄소집약도 등급', '해마다 연료와 항해 거리로 A~E 등급을 받아요. 기준은 매년 강화돼요(2026년 감축률 11%, 2030년 21.5%). D 3년 연속이나 E 한 번이면 SEEMP에 개선 계획을 넣어야 해요.', 'CII 계산기로 몇 년에 D로 떨어지는지 확인하세요.'], src: 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/EEXI-CII-FAQ.aspx', tool: 'cii-calculator/' },
    { id: 'eexi', cat: 'co2', d: '2023-01-01', gt: [400], types: CII_T,
      en: ['EEXI technical efficiency', 'Existing ships of 400 GT and above had to meet an attained EEXI from their first annual survey in 2023, usually by engine power limitation.', 'Keep the EEXI technical file and the power limitation records ready for surveys.'],
      ko: ['EEXI 기존선 에너지효율지수', '400 GT 이상 기존선은 2023년 첫 정기검사부터 EEXI 기준을 맞춰야 했어요. 보통 엔진 출력 제한(EPL)으로 맞춰요.', 'EEXI 기술 파일과 출력 제한 기록을 검사에 대비해 갖춰 두세요.'], src: 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/EEXI-CII-FAQ.aspx' },
    { id: 'nzf', cat: 'co2', d: '2029-01-01', est: true, pending: true, gt: [5000], types: null,
      en: ['IMO Net-Zero Framework (not yet adopted)', 'A global fuel standard and greenhouse gas pricing for ships of 5,000 GT and above. It was approved in 2025 but adoption was postponed in October 2025 and again at MEPC 85 in December 2026; adoption is now aimed at October 2027, so it could apply around 2029-2030 at the earliest.', 'Watch the October 2027 IMO meetings; plan fuel strategy assuming some global carbon cost by the 2030s.'],
      ko: ['IMO 넷제로 프레임워크 (미채택)', '5,000 GT 이상 선박에 세계 연료 기준과 온실가스 가격을 매기는 제도예요. 2025년에 승인됐지만 2025년 10월과 2026년 12월 MEPC 85에서 채택이 미뤄졌고, 2027년 10월 채택을 목표로 해요. 빨라야 2029~2030년쯤 적용돼요.', '2027년 10월 IMO 회의를 지켜보고, 2030년대에는 세계 탄소 비용이 생긴다고 보고 연료 전략을 세우세요.'], src: 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/Cutting-GHG-emissions.aspx' },
    { id: 'med', cat: 'air', d: '2025-05-01', gt: [0], types: null, need: 'eu',
      en: ['Mediterranean Sea SOx ECA', 'Fuel sulphur limit of 0.10% (or a scrubber) in the whole Mediterranean from 1 May 2025. No NOx Tier III requirement here.', 'Plan MGO/ULSFO bunkers and changeover points for Med calls.'],
      ko: ['지중해 황산화물 배출규제해역(ECA)', '2025년 5월 1일부터 지중해 전체에서 연료 황 함량 0.10%(또는 스크러버). 질소산화물 Tier III 요구는 없어요.', '지중해 기항 때 MGO/ULSFO 급유와 연료 전환 지점을 계획하세요.'], src: 'https://www.imo.org/en/OurWork/Environment/Pages/Emission-Control-Areas-(ECAs)-designated-under-regulation-13-of-MARPOL-Annex-VI-(NOx-emission-control).aspx', tool: 'eca-route-planner/' },
    { id: 'arcECA', cat: 'air', d: '2027-03-01', gt: [0], types: null, need: 'arc',
      en: ['Canadian Arctic and Norwegian Sea ECAs', 'The 0.10% sulphur limit applies from 1 March 2027. NOx Tier III applies to ships constructed from 1 January 2025 (Canadian Arctic) or 1 March 2026 (Norwegian Sea).', 'Check engine NOx tier for newbuilds and add the new areas to voyage planning.'],
      ko: ['캐나다 북극·노르웨이해 ECA', '2027년 3월 1일부터 황 함량 0.10% 적용. 질소산화물 Tier III는 2025년 1월 1일(캐나다 북극) 또는 2026년 3월 1일(노르웨이해) 이후 건조선에 적용돼요.', '신조선 엔진 NOx 등급을 확인하고 항해 계획에 새 해역을 넣으세요.'], src: 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MEPC-83rd-session.aspx', guide: 'eca-2027' },
    { id: 'neaECA', cat: 'air', d: '2028-09-01', gt: [0], types: null, need: 'eu',
      en: ['North-East Atlantic ECA', 'The Atlantic coasts of Portugal, Spain, France, the UK, Ireland, Iceland and Greenland become an ECA: 0.10% sulphur from 1 September 2028; NOx Tier III for ships with a building contract from 1 January 2027 (or keel laid from 1 July 2027).', 'Newbuild contracts signed in 2027 or later for European trade should specify Tier III engines.'],
      ko: ['북동대서양 ECA', '포르투갈, 스페인, 프랑스, 영국, 아일랜드, 아이슬란드, 그린란드 대서양 연안이 ECA가 돼요. 2028년 9월 1일부터 황 0.10%, 2027년 1월 1일 이후 건조 계약(또는 2027년 7월 1일 이후 기공) 선박은 NOx Tier III.', '2027년 이후 유럽 항로용 신조 계약에는 Tier III 엔진을 넣으세요.'], src: 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MEPC-84th-session.aspx', guide: 'eca-2027' },
    { id: 'arcHFO', cat: 'air', d: '2024-07-01', end: '2029-07-01', gt: [0], types: null, need: 'arc',
      en: ['Arctic heavy fuel oil ban', 'Use and carriage of heavy fuel oil as fuel is banned in Arctic waters from 1 July 2024. Ships with protected fuel tanks and Arctic-state flag ships may use waivers until 1 July 2029.', 'Plan distillate or low-viscosity fuels for Arctic voyages; waivers end in 2029.'],
      ko: ['북극해 중유 사용 금지', '2024년 7월 1일부터 북극 해역에서 연료용 중유 사용·운반이 금지돼요. 연료 탱크가 보호된 선박과 북극 국가 선박은 2029년 7월 1일까지 예외가 가능해요.', '북극 항해에는 경유나 저점도 연료를 계획하세요. 예외는 2029년에 끝나요.'], src: 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MEPC-76th-session.aspx' },
    { id: 'hkc', cat: 'env', d: '2025-06-26', gt: [500], types: null, phases: [['2025-06-26', 'New ships|신조선'], ['2030-06-26', 'Existing ships|기존선']],
      en: ['Hong Kong Ship Recycling Convention', 'In force from 26 June 2025. Ships of 500 GT and above need an Inventory of Hazardous Materials (IHM); existing ships have until 26 June 2030. Ships may only be recycled at authorised yards.', 'Order an IHM survey for existing ships well before 2030; keep it updated after refits.'],
      ko: ['홍콩 선박재활용협약', '2025년 6월 26일 발효. 500 GT 이상 선박은 유해물질목록(IHM)이 필요하고, 기존선은 2030년 6월 26일까지 갖춰야 해요. 해체는 승인된 야드에서만.', '기존선은 2030년 전에 IHM 조사를 넉넉히 맡기고, 개조 후에는 갱신하세요.'], src: 'https://www.imo.org/en/OurWork/Environment/Pages/Ship-Recycling.aspx' },
    { id: 'bwm', cat: 'env', d: '2024-09-08', gt: [0], types: null,
      en: ['Ballast water D-2 standard for all ships', 'Since 8 September 2024 every ship under the Ballast Water Management Convention must meet the D-2 discharge standard, normally with an approved treatment system.', 'Keep the treatment system working and the record book complete; port state checks are common.'],
      ko: ['평형수 D-2 기준 전 선박 적용', '2024년 9월 8일부터 평형수관리협약 대상 선박은 모두 D-2 배출 기준을 지켜야 해요. 보통 승인된 처리 장치로 맞춰요.', '처리 장치를 정상 운전하고 기록부를 빠짐없이 쓰세요. 항만국 점검이 잦아요.'], src: 'https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx' },
    { id: 'lift', cat: 'safe', d: '2026-01-01', gt: [0], types: null,
      en: ['SOLAS lifting appliances and anchor-handling winches', 'New SOLAS rule II-1/3-13 from 1 January 2026: cranes, lifting appliances and anchor-handling winches need design approval, testing, marking and regular inspection. Existing ships comply by the first survey after that date.', 'Check certificates, load tests and the inspection plan for all cranes and winches.'],
      ko: ['SOLAS 양하 장치·앵커 핸들링 윈치', '2026년 1월 1일부터 SOLAS II-1/3-13 적용. 크레인, 양하 장치, 앵커 핸들링 윈치의 설계 승인, 시험, 표시, 정기 점검이 필요해요. 기존선은 그 뒤 첫 검사까지.', '모든 크레인·윈치의 증서, 하중 시험, 점검 계획을 확인하세요.'], src: 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MSC-107th-session.aspx' },
    { id: 'lostbox', cat: 'safe', d: '2026-01-01', gt: [0], types: ['container'],
      en: ['Reporting lost containers', 'From 1 January 2026 the master must report containers lost or seen drifting to nearby ships, the coastal state and the flag state (SOLAS V/31 and V/32).', 'Add the report to the bridge procedures and drill it.'],
      ko: ['유실 컨테이너 보고 의무', '2026년 1월 1일부터 선장은 유실되거나 떠다니는 컨테이너를 주변 선박, 연안국, 기국에 보고해야 해요(SOLAS V/31, V/32).', '선교 절차서에 보고 절차를 넣고 훈련하세요.'], src: 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MSC-108th-session.aspx' },
    { id: 'cyber', cat: 'safe', d: '2024-07-01', gt: [0], types: null, built: '2024-07-01',
      en: ['Cyber resilience for newbuilds (IACS UR E26/E27)', 'Ships contracted for construction on or after 1 July 2024 must meet class rules on cyber resilience of the ship and its onboard systems.', 'For newbuilds, plan network segregation and the cyber asset inventory with the yard and class.'],
      ko: ['신조선 사이버 복원력(IACS UR E26/E27)', '2024년 7월 1일 이후 건조 계약 선박은 선박과 탑재 시스템의 사이버 복원력 선급 규칙을 지켜야 해요.', '신조선은 조선소·선급과 네트워크 분리, 사이버 자산 목록을 계획하세요.'], src: 'https://iacs.org.uk/' },
  ];
  window.NT_REGS = R; // shared with Port Week Ahead
  if (!document.getElementById('rtForm')) return;
  const CAT = { co2: ['#257de0', 'Carbon & fuel', '탄소·연료'], air: ['#f47230', 'Air & ECAs', '대기·배출규제해역'], env: ['#6a4ce2', 'Ballast & recycling', '평형수·재활용'], safe: ['#00b894', 'Safety', '안전'] };
  const T = ko ? {
    applies: '내 배에 적용되는 규제', next: '다음 기한', cost: (y) => `${y}년 EU 탄소 비용(추정)`, inD: (n) => (n === 0 ? '오늘' : `${n}일 뒤`), all: '전체 보기', mine: '내 배만',
    pending: '미채택', est: '추정', done: '시행 중', soon: '곧 시행', no: '해당 없음', why: { gt: 'GT 범위 밖', type: '선종 해당 없음', eu: 'EU 기항 없음', arc: '북극·노르웨이해 운항 없음', built: '건조 계약일 이전' },
    what: '무엇', act: '할 일', src: '출처', open: '계산기 열기 →', guide: '해설 글 →', today: '오늘', costT: '연도별 EU 탄소 비용 추정', ets: 'EU ETS', fe: 'FuelEU 벌금(화석 연료만 쓸 때)', yl: '유로', none: '조건에 맞는 규제가 없어요.', find: '규제 찾기: ETS, 황, 평형수…', noCost: 'EU 기항이 없거나 5,000 GT 미만이라 EU 탄소 비용이 없어요.', dlName: (s) => s,
  } : {
    applies: 'Rules that apply to your ship', next: 'Next deadline', cost: (y) => `EU carbon cost in ${y} (est.)`, inD: (n) => (n === 0 ? 'today' : `in ${n} days`), all: 'Show all', mine: 'My ship only',
    pending: 'not adopted', est: 'estimate', done: 'in force', soon: 'coming', no: 'does not apply', why: { gt: 'outside GT range', type: 'not this ship type', eu: 'no EU calls', arc: 'no Arctic/Norwegian Sea trade', built: 'contracted before the date' },
    what: 'What', act: 'What to do', src: 'Source', open: 'Open the calculator →', guide: 'Read the guide →', today: 'Today', costT: 'EU carbon cost per year (estimate)', ets: 'EU ETS', fe: 'FuelEU penalty (fossil fuel only)', yl: 'EUR', none: 'No rule matches.', find: 'Find a rule: ETS, sulphur, ballast…', noCost: 'No EU carbon cost: no EU calls or below 5,000 GT.', dlName: (s) => s,
  };
  const P = document.querySelector('script[src*="reg-timeline.js"]').src.replace(/assets\/js\/reg-timeline\.js.*$/, '') + (ko ? 'ko/' : '');
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fd = (d) => d.toLocaleDateString(NT.loc, { year: 'numeric', month: 'short', day: 'numeric' });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = (r) => (ko ? r.ko : r.en);
  let showAll = false, pick = null;

  function ship() {
    return { type: $('rtType').value, gt: +$('rtGt').value || 0, built: $('rtBuilt').value, eu: $('rtEu').checked, arc: $('rtArc').checked,
      fuel: +$('rtFuel').value || 0, share: Math.min(100, Math.max(0, +$('rtShare').value || 0)) / 100 };
  }
  function why(r, s) {
    if (s.gt < r.gt[0] || (r.gt[1] && s.gt >= r.gt[1])) return T.why.gt;
    if (r.types && !r.types.includes(s.type)) return T.why.type;
    if (r.need === 'eu' && !s.eu) return T.why.eu;
    if (r.need === 'arc' && !s.arc) return T.why.arc;
    if (r.built && s.built && s.built < r.built.slice(0, 4)) return T.why.built;
    return '';
  }
  // rough yearly EU carbon cost: ETS on CO2 (3.114 t/t fuel) + FuelEU deficit for fossil fuel oil (~91 g CO2e/MJ well-to-wake)
  const TGT = (y) => 91.16 * (1 - (y >= 2050 ? 0.8 : y >= 2045 ? 0.62 : y >= 2040 ? 0.31 : y >= 2035 ? 0.145 : y >= 2030 ? 0.06 : 0.02));
  function costs(s, y) {
    if (!s.eu || s.gt < 5000 || !s.fuel) return null;
    const fuelEU = s.fuel * s.share;
    const etsOK = s.type !== 'offshore' || y >= 2027;
    const ph = y < 2024 ? 0 : (D.ets.phaseIn[y] ?? 1);
    const ets = etsOK ? fuelEU * 3.114 * ph * D.ets.euaEur : 0;
    const ghg = 91.0, fe = s.type === 'offshore' ? 0 : y >= 2025 ? Math.max(0, (ghg - TGT(y)) / ghg) * fuelEU * 2400 : 0;
    return { ets, fe };
  }
  function deadlines(rules) {
    const out = [];
    rules.forEach((r) => {
      const d0 = pd(r.d);
      if (d0 >= today) out.push({ d: d0, r, t: L(r)[0] });
      (r.phases || []).forEach(([d, lab]) => { const x = pd(d); if (x > today && d !== r.d) out.push({ d: x, r, t: `${L(r)[0]}: ${lab.split('|')[ko ? 1 : 0] || lab}` }); });
      (r.dl || []).forEach(([md, en, kn]) => {
        for (let y = today.getFullYear(); y <= today.getFullYear() + 1; y++) { const x = pd(`${y}-${md}`); if (x >= today && x >= d0) out.push({ d: x, r, t: ko ? kn : en, annual: true }); }
      });
    });
    return out.sort((a, b) => a.d - b.d);
  }
  const Y0 = 2023, Y1 = 2036;
  const X = (d) => ((d.getFullYear() + d.getMonth() / 12 + (d.getDate() - 1) / 365 - Y0) / (Y1 - Y0)) * 100;

  function calc() {
    const s = ship(), q = ($('rtFind').value || '').trim().toLowerCase();
    const rows = R.map((r) => ({ r, w: why(r, s) }));
    const mine = rows.filter((x) => !x.w).map((x) => x.r);
    // tiles
    const dls = deadlines(mine), nx = dls[0];
    const cy = Math.max(today.getFullYear(), 2025) + (today.getMonth() >= 10 ? 1 : 0);
    const c = costs(s, cy);
    $('rtSum').innerHTML = NT.stat(mine.length + ' / ' + R.length, T.applies) +
      NT.stat(nx ? `${esc(nx.t)}<small class="ph-sub">${fd(nx.d)} · ${T.inD(Math.round((nx.d - today) / 864e5))}</small>` : '–', T.next) +
      NT.stat(c ? '€' + f((c.ets + c.fe) / 1e3, 0) + 'k' + `<small class="ph-sub">ETS €${f(c.ets / 1e3, 0)}k + FuelEU €${f(c.fe / 1e3, 0)}k</small>` : '€0', T.cost(cy), true);
    // timeline
    const list = rows.filter((x) => (showAll || !x.w) && (!q || (L(x.r).join(' ') + ' ' + x.r.id).toLowerCase().includes(q)))
      .sort((a, b) => pd(a.r.d) - pd(b.r.d));
    let h = '<div class="rt-axis"><span class="rt-lab"></span><span class="rt-track">';
    for (let y = Y0; y < Y1; y++) h += `<i style="left:${X(new Date(y, 0, 1))}%">${(y % 2 === 1 || y === Y0) ? "'" + String(y).slice(2) : ''}</i>`;
    h += `<b class="rt-now" style="left:${X(today)}%">${T.today}</b></span></div>`;
    list.forEach(({ r, w }) => {
      const st = pd(r.d), en = r.end ? pd(r.end) : new Date(Y1, 0, 1), col = CAT[r.cat][0];
      const state = r.pending ? T.pending : st <= today ? T.done : T.soon;
      const tw = Math.max(200, $('rtLine').clientWidth - (innerWidth > 900 ? 210 : 0)), gap = 46 / tw * 100;
      let lastX = -99;  // label a step only when there is room; always draw the tick
      const ticks = (r.phases || []).filter(([d]) => pd(d) < new Date(Y1, 0, 1)).map(([d, lab], i, a) => {
        const x = X(pd(d)), room = x - lastX >= gap; if (room) lastX = x;
        lab = lab.split('|')[ko ? 1 : 0] || lab;
        return `<em style="left:${x}%" title="${esc(lab)}"${room ? '' : ' class="nl"'}>${room ? esc(lab) : ''}</em>`;
      }).join('');
      h += `<button type="button" class="rt-row${w ? ' off' : ''}${pick === r.id ? ' sel' : ''}" data-id="${r.id}"><span class="rt-lab"><span class="dot" style="background:${col}"></span>${esc(L(r)[0])}` +
        `<small>${fd(st)} · ${w ? T.no + ': ' + w : state}${r.est ? ' · ' + T.est : ''}</small></span>` +
        `<span class="rt-track"><i class="rt-bar${r.pending ? ' pend' : ''}" style="left:${X(st)}%;width:${Math.max(1.2, X(en) - X(st))}%;--c:${col}"></i>${ticks}<b class="rt-now" style="left:${X(today)}%"></b></span></button>`;
    });
    $('rtLine').innerHTML = list.length ? h : `<div class="msg">${T.none}</div>`;
    $('rtLeg').innerHTML = Object.values(CAT).map((c) => `<em><span style="background:${c[0]}"></span>${ko ? c[2] : c[1]}</em>`).join('') + `<em><span class="pend"></span>${T.pending}</em>`;
    $('rtAll').textContent = showAll ? T.mine : T.all;
    // detail
    const sel = R.find((r) => r.id === pick) || (list[0] && list.find((x) => !x.w) || list[0] || {}).r;
    if (sel) {
      const w = why(sel, s), t = L(sel);
      $('rtDet').innerHTML = `<h3><span class="dot" style="background:${CAT[sel.cat][0]}"></span>${esc(t[0])}</h3><p class="rt-meta">${fd(pd(sel.d))}${sel.end ? ' – ' + fd(pd(sel.end)) : ''} · ${w ? `<span class="ph-tag we">${T.no}: ${w}</span>` : `<span class="ph-tag ok">${ko ? '내 배 적용' : 'Applies to your ship'}</span>`}${sel.pending ? ` <span class="ph-tag ho">${T.pending}</span>` : ''}</p>` +
        `<p><b>${T.what}.</b> ${esc(t[1])}</p><p><b>${T.act}.</b> ${esc(t[2])}</p><p class="small">${T.src}: <a href="${sel.src}" rel="nofollow noopener" target="_blank">${esc(sel.src.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>` +
        (sel.tool ? ` · <a href="${P}${sel.tool}">${T.open}</a>` : '') + (sel.guide ? ` · <a href="${P}guides/${sel.guide}/">${T.guide}</a>` : '') + '</p>';
    } else $('rtDet').innerHTML = '';
    // upcoming deadlines list
    $('rtDl').innerHTML = dls.slice(0, 8).map((x) => `<li><b>${fd(x.d)}</b> <span class="dot" style="background:${CAT[x.r.cat][0]}"></span>${esc(x.t)} <span class="hint">· ${T.inD(Math.round((x.d - today) / 864e5))}</span></li>`).join('') || `<li class="hint">–</li>`;
    // cost chart
    const yrs = []; for (let y = 2024; y <= 2035; y++) yrs.push(y);
    const cs = yrs.map((y) => costs(s, y));
    if (cs[0] || cs.some(Boolean)) {
      $('rtCostBox').hidden = false; $('rtNoCost').hidden = true;
      NTChart.cols($('rtCost'), { cats: yrs.map(String), yLabel: T.yl, fmt: (v) => (v >= 1e6 ? f(v / 1e6, 1) + 'M' : f(v / 1e3, 0) + 'k'), height: 230,
        series: [{ name: T.ets, color: '#257de0', values: cs.map((x) => (x ? x.ets : 0)) }, { name: T.fe, color: '#f47230', values: cs.map((x) => (x ? x.fe : 0)) }] });
    } else { $('rtCostBox').hidden = true; $('rtNoCost').hidden = false; }
    st.save({ all: showAll ? 1 : 0, pick: pick || '' });
  }

  $('rtLine').addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) { pick = b.dataset.id; calc(); if (innerWidth < 1100) $('rtDet').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } });
  $('rtAll').addEventListener('click', () => { showAll = !showAll; calc(); });
  $('rtIcs').addEventListener('click', () => {
    const s = ship(), mine = R.filter((r) => !why(r, s)), dls = deadlines(mine);
    const st0 = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', d8 = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    let o = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//Regulation Timeline//EN\r\nX-WR-CALNAME:Ship regulation deadlines\r\n';
    dls.forEach((x, i) => { const e = new Date(x.d.getTime() + 864e5); o += `BEGIN:VEVENT\r\nUID:rt-${x.r.id}-${d8(x.d)}-${i}@navaltool.com\r\nDTSTAMP:${st0}\r\nDTSTART;VALUE=DATE:${d8(x.d)}\r\nDTEND;VALUE=DATE:${d8(e)}\r\nSUMMARY:${x.t.replace(/[,;]/g, ' ')}\r\nEND:VEVENT\r\n`; });
    o += 'END:VCALENDAR\r\n';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o], { type: 'text/calendar' })); a.download = 'ship-regulation-deadlines.ics';
    document.body.appendChild(a); a.click(); a.remove();
  });
  document.querySelectorAll('[data-rtp]').forEach((b) => b.addEventListener('click', () => {
    const [t, gt, by, eu, arc, fu, sh] = b.dataset.rtp.split(',');
    $('rtType').value = t; $('rtGt').value = gt; $('rtBuilt').value = by; $('rtEu').checked = eu === '1'; $('rtArc').checked = arc === '1'; $('rtFuel').value = fu; $('rtShare').value = sh; pick = null; calc();
  }));
  document.querySelectorAll('#rtCostBox .small').forEach((e) => { e.textContent = e.textContent.replace('{EUA}', D.ets.euaEur); });
  const st = NT.state($('rtForm'));
  if (st.load()) { const p = new URLSearchParams(location.hash.slice(1)); showAll = p.get('all') === '1'; pick = p.get('pick') || null; }
  $('rtForm').addEventListener('input', () => calc());
  $('rtForm').addEventListener('change', () => calc());
  NT.share($('share'));
  calc();
})();
