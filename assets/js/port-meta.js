/* NavalTool port facts shared by the port pages, Port Week Ahead and route cards.
   PORT_META[key] = [country code, IANA time zone, region]. Keys match PORTS in eca-route-data.js.
   SEASONS are long-term climate patterns (not forecasts), checked against WMO / NOAA / national met office
   season descriptions in December 2026. m = months it usually happens, pk = peak months, p = port keys affected. */
const PORT_META = {
  PUS: ['KR', 'Asia/Seoul', 'ea'], INC: ['KR', 'Asia/Seoul', 'ea'], KWY: ['KR', 'Asia/Seoul', 'ea'],
  KHH: ['TW', 'Asia/Taipei', 'ea'], TPE: ['TW', 'Asia/Taipei', 'ea'],
  SHA: ['CN', 'Asia/Shanghai', 'ea'], NGB: ['CN', 'Asia/Shanghai', 'ea'], SZX: ['CN', 'Asia/Shanghai', 'ea'], GZH: ['CN', 'Asia/Shanghai', 'ea'],
  QIN: ['CN', 'Asia/Shanghai', 'ea'], TIA: ['CN', 'Asia/Shanghai', 'ea'], DAL: ['CN', 'Asia/Shanghai', 'ea'], XMN: ['CN', 'Asia/Shanghai', 'ea'],
  YTN: ['CN', 'Asia/Shanghai', 'ea'], RZH: ['CN', 'Asia/Shanghai', 'ea'], FZH: ['CN', 'Asia/Shanghai', 'ea'],
  HKG: ['HK', 'Asia/Hong_Kong', 'ea'],
  TYO: ['JP', 'Asia/Tokyo', 'ea'], YOK: ['JP', 'Asia/Tokyo', 'ea'], NGO: ['JP', 'Asia/Tokyo', 'ea'], OSA: ['JP', 'Asia/Tokyo', 'ea'],
  KOB: ['JP', 'Asia/Tokyo', 'ea'], NPT: ['JP', 'Asia/Tokyo', 'ea'], HKD: ['JP', 'Asia/Tokyo', 'ea'],
  SIN: ['SG', 'Asia/Singapore', 'sea'], PKG: ['MY', 'Asia/Kuala_Lumpur', 'sea'], TPP: ['MY', 'Asia/Kuala_Lumpur', 'sea'],
  LCH: ['TH', 'Asia/Bangkok', 'sea'], SGN: ['VN', 'Asia/Ho_Chi_Minh', 'sea'], HPH: ['VN', 'Asia/Ho_Chi_Minh', 'sea'], DAN: ['VN', 'Asia/Ho_Chi_Minh', 'sea'],
  MNL: ['PH', 'Asia/Manila', 'sea'], JKT: ['ID', 'Asia/Jakarta', 'sea'], SUB: ['ID', 'Asia/Jakarta', 'sea'],
  PNH: ['KH', 'Asia/Phnom_Penh', 'sea'], YGN: ['MM', 'Asia/Yangon', 'sea'],
  BOM: ['IN', 'Asia/Kolkata', 'sa'], CHE: ['IN', 'Asia/Kolkata', 'sa'], KOL: ['IN', 'Asia/Kolkata', 'sa'], COK: ['IN', 'Asia/Kolkata', 'sa'], VIZ: ['IN', 'Asia/Kolkata', 'sa'],
  CMB: ['LK', 'Asia/Colombo', 'sa'], KHI: ['PK', 'Asia/Karachi', 'sa'], CGP: ['BD', 'Asia/Dhaka', 'sa'],
  JEA: ['AE', 'Asia/Dubai', 'me'], ABD: ['AE', 'Asia/Dubai', 'me'], HMD: ['QA', 'Asia/Qatar', 'me'], DOH: ['QA', 'Asia/Qatar', 'me'],
  DMM: ['SA', 'Asia/Riyadh', 'me'], JED: ['SA', 'Asia/Riyadh', 'me'], SLL: ['OM', 'Asia/Muscat', 'me'], SOH: ['OM', 'Asia/Muscat', 'me'],
  BND: ['IR', 'Asia/Tehran', 'me'], KWI: ['KW', 'Asia/Kuwait', 'me'], BSR: ['IQ', 'Asia/Baghdad', 'me'], ADE: ['YE', 'Asia/Aden', 'me'],
  ASH: ['IL', 'Asia/Jerusalem', 'me'], ALX: ['EG', 'Africa/Cairo', 'me'], PSD: ['EG', 'Africa/Cairo', 'me'],
  PIR: ['GR', 'Europe/Athens', 'eu'], IST: ['TR', 'Europe/Istanbul', 'eu'], MER: ['TR', 'Europe/Istanbul', 'eu'],
  GOA: ['IT', 'Europe/Rome', 'eu'], GIT: ['IT', 'Europe/Rome', 'eu'], NAP: ['IT', 'Europe/Rome', 'eu'], LIV: ['IT', 'Europe/Rome', 'eu'],
  BCN: ['ES', 'Europe/Madrid', 'eu'], VLC: ['ES', 'Europe/Madrid', 'eu'], ALG: ['ES', 'Europe/Madrid', 'eu'], BIL: ['ES', 'Europe/Madrid', 'eu'],
  MRS: ['FR', 'Europe/Paris', 'eu'], LEH: ['FR', 'Europe/Paris', 'eu'], LIS: ['PT', 'Europe/Lisbon', 'eu'],
  RTM: ['NL', 'Europe/Amsterdam', 'eu'], AMS: ['NL', 'Europe/Amsterdam', 'eu'], ANR: ['BE', 'Europe/Brussels', 'eu'], ZEE: ['BE', 'Europe/Brussels', 'eu'],
  HAM: ['DE', 'Europe/Berlin', 'eu'], BRV: ['DE', 'Europe/Berlin', 'eu'], SOU: ['GB', 'Europe/London', 'eu'], FXT: ['GB', 'Europe/London', 'eu'],
  DUB: ['IE', 'Europe/Dublin', 'eu'], GDN: ['PL', 'Europe/Warsaw', 'eu'], GOT: ['SE', 'Europe/Stockholm', 'eu'], OSL: ['NO', 'Europe/Oslo', 'eu'],
  SPB: ['RU', 'Europe/Moscow', 'eu'], CSK: ['RO', 'Europe/Bucharest', 'eu'], RJK: ['HR', 'Europe/Zagreb', 'eu'],
  KLA: ['LT', 'Europe/Vilnius', 'eu'], RIG: ['LV', 'Europe/Riga', 'eu'], HEL: ['FI', 'Europe/Helsinki', 'eu'],
  TNG: ['MA', 'Africa/Casablanca', 'af'], ALG2: ['DZ', 'Africa/Algiers', 'af'], DUR: ['ZA', 'Africa/Johannesburg', 'af'], CPT: ['ZA', 'Africa/Johannesburg', 'af'],
  LOS: ['NG', 'Africa/Lagos', 'af'], MSA: ['KE', 'Africa/Nairobi', 'af'], DAR: ['TZ', 'Africa/Dar_es_Salaam', 'af'], DJB: ['DJ', 'Africa/Djibouti', 'af'],
  ABJ: ['CI', 'Africa/Abidjan', 'af'], TEM: ['GH', 'Africa/Accra', 'af'], DKR: ['SN', 'Africa/Dakar', 'af'],
  LAX: ['US', 'America/Los_Angeles', 'na'], LGB: ['US', 'America/Los_Angeles', 'na'], OAK: ['US', 'America/Los_Angeles', 'na'],
  SEA: ['US', 'America/Los_Angeles', 'na'], TAC: ['US', 'America/Los_Angeles', 'na'],
  VAN: ['CA', 'America/Vancouver', 'na'], PRU: ['CA', 'America/Vancouver', 'na'], HAL: ['CA', 'America/Halifax', 'na'], MTR: ['CA', 'America/Toronto', 'na'],
  NYNJ: ['US', 'America/New_York', 'na'], SAV: ['US', 'America/New_York', 'na'], CHS: ['US', 'America/New_York', 'na'], NFK: ['US', 'America/New_York', 'na'],
  MIA: ['US', 'America/New_York', 'na'], JAX: ['US', 'America/New_York', 'na'], PEV: ['US', 'America/New_York', 'na'], BAL: ['US', 'America/New_York', 'na'],
  BOS: ['US', 'America/New_York', 'na'], HOU: ['US', 'America/Chicago', 'na'], NOL: ['US', 'America/Chicago', 'na'], MOB: ['US', 'America/Chicago', 'na'],
  GOH: ['GL', 'America/Nuuk', 'na'],
  MZN: ['MX', 'America/Mexico_City', 'la'], VER: ['MX', 'America/Mexico_City', 'la'], BLB: ['PA', 'America/Panama', 'la'], MIT: ['PA', 'America/Panama', 'la'],
  CTG: ['CO', 'America/Bogota', 'la'], KGN: ['JM', 'America/Jamaica', 'la'], PTP: ['TT', 'America/Port_of_Spain', 'la'],
  SSA: ['BR', 'America/Sao_Paulo', 'la'], RIO: ['BR', 'America/Sao_Paulo', 'la'], ITJ: ['BR', 'America/Sao_Paulo', 'la'],
  BUE: ['AR', 'America/Argentina/Buenos_Aires', 'la'], MTV: ['UY', 'America/Montevideo', 'la'], VAP: ['CL', 'America/Santiago', 'la'],
  CAL: ['PE', 'America/Lima', 'la'], GYE: ['EC', 'America/Guayaquil', 'la'],
  SYD: ['AU', 'Australia/Sydney', 'oc'], MEL: ['AU', 'Australia/Melbourne', 'oc'], BNE: ['AU', 'Australia/Brisbane', 'oc'], FRE: ['AU', 'Australia/Perth', 'oc'],
  ADL: ['AU', 'Australia/Adelaide', 'oc'], AKL: ['NZ', 'Pacific/Auckland', 'oc'], TAU: ['NZ', 'Pacific/Auckland', 'oc'],
  LAE: ['PG', 'Pacific/Port_Moresby', 'oc'], SUV: ['FJ', 'Pacific/Fiji', 'oc'],
};
const PORT_REGIONS = {
  ea: ['East Asia', '동아시아'], sea: ['South-East Asia', '동남아시아'], sa: ['South Asia', '남아시아'], me: ['Middle East & Red Sea', '중동·홍해'],
  eu: ['Europe & Mediterranean', '유럽·지중해'], af: ['Africa', '아프리카'], na: ['North America', '북미'], la: ['Latin America', '중남미'], oc: ['Oceania', '오세아니아'],
};
const SEASONS = [
  { id: 'typhoon', m: [5, 6, 7, 8, 9, 10, 11], pk: [7, 8, 9, 10], icon: '🌀',
    p: ['PUS', 'INC', 'KWY', 'KHH', 'TPE', 'SHA', 'NGB', 'SZX', 'HKG', 'GZH', 'XMN', 'FZH', 'TYO', 'YOK', 'NGO', 'OSA', 'KOB', 'HKD', 'MNL', 'HPH', 'DAN', 'QIN'],
    en: ['Typhoon season (NW Pacific)', 'Typhoons can close ports for 1-3 days and push ships out to anchorages or open sea. Signal No. 8 in Hong Kong and typhoon alerts in China, Taiwan, Japan and Korea stop cargo work.'],
    ko: ['태풍 시즌 (북서태평양)', '태풍이 오면 항구가 1~3일 닫히고 배는 묘박지나 먼바다로 피항해요. 홍콩 8호 신호, 중국·대만·일본·한국 태풍 경보 때는 하역이 멈춰요.'] },
  { id: 'nemonsoon', m: [11, 12, 1, 2, 3], pk: [12, 1], icon: '🌊', p: ['HPH', 'DAN', 'SGN', 'MNL', 'HKG', 'KHH', 'XMN', 'SZX', 'GZH'],
    en: ['NE monsoon (South China Sea)', 'Steady strong north-east winds and short steep seas in the South China Sea and Taiwan Strait. Expect slower passages and rolling for small ships.'],
    ko: ['북동 몬순 (남중국해)', '남중국해와 대만해협에 강한 북동풍과 짧고 가파른 파도가 이어져요. 항해 속도가 떨어지고 작은 배는 롤링이 커요.'] },
  { id: 'fog', m: [3, 4, 5, 6, 7], pk: [5, 6, 7], icon: '🌫️', p: ['INC', 'QIN', 'DAL', 'TIA', 'YTN', 'RZH', 'SHA', 'PUS'],
    en: ['Sea fog season (Yellow Sea)', 'Warm air over the cold Yellow Sea brings thick fog in spring and early summer. Pilotage and berthing are often suspended for hours at Incheon, Qingdao and Dalian.'],
    ko: ['해무 시즌 (서해·황해)', '봄부터 초여름까지 차가운 바다 위로 따뜻한 공기가 지나며 짙은 안개가 껴요. 인천, 칭다오, 다롄에서는 도선과 접안이 몇 시간씩 멈추곤 해요.'] },
  { id: 'bohai', m: [12, 1, 2], pk: [1, 2], icon: '🧊', p: ['TIA', 'DAL', 'YTN'],
    en: ['Sea ice (Bohai Sea)', 'Thin sea ice forms in the Bohai and Liaodong bays in cold winters. Big ships usually keep moving, but small craft and some berths are affected.'],
    ko: ['결빙 (보하이만)', '추운 겨울에는 보하이만과 랴오둥만에 얇은 얼음이 생겨요. 큰 배는 대체로 다니지만 작은 배와 일부 선석은 영향을 받아요.'] },
  { id: 'swmonsoon', m: [6, 7, 8, 9], pk: [7, 8], icon: '🌧️', p: ['BOM', 'COK', 'CMB', 'KHI', 'SLL', 'CHE', 'VIZ', 'CGP', 'YGN'],
    en: ['SW monsoon (Arabian Sea & Bay of Bengal)', 'Heavy swell and rain. Some west-coast Indian ports limit operations, Salalah sees rough seas, and passages across the Arabian Sea slow down.'],
    ko: ['남서 몬순 (아라비아해·벵골만)', '높은 너울과 큰비가 와요. 인도 서해안 일부 항구는 작업을 줄이고, 살랄라는 바다가 거칠며 아라비아해 횡단이 느려져요.'] },
  { id: 'nio', m: [4, 5, 6, 10, 11, 12], pk: [5, 11], icon: '🌀', p: ['BOM', 'CHE', 'KOL', 'VIZ', 'CGP', 'YGN', 'KHI', 'SLL', 'SOH', 'CMB'],
    en: ['Cyclone season (North Indian Ocean)', 'Cyclones in the Arabian Sea and Bay of Bengal peak before and after the monsoon (May and November). Ports issue closure warnings a day or two ahead.'],
    ko: ['사이클론 시즌 (북인도양)', '아라비아해와 벵골만 사이클론은 몬순 전후(5월, 11월)에 가장 많아요. 항구는 하루이틀 전에 폐쇄 경보를 내요.'] },
  { id: 'shamal', m: [5, 6, 7, 11, 12, 1, 2, 3], pk: [6, 7], icon: '💨', p: ['JEA', 'ABD', 'HMD', 'DOH', 'DMM', 'KWI', 'BSR', 'BND'],
    en: ['Shamal winds (Persian Gulf)', 'Strong north-westerly winds with dust and poor visibility, steady for days in early summer and in short bursts in winter. Can stop pilotage and lightering.'],
    ko: ['샤말 바람 (페르시아만)', '먼지를 동반한 강한 북서풍으로 시야가 나빠져요. 초여름에는 며칠씩, 겨울에는 짧게 불어요. 도선과 해상 환적이 멈출 수 있어요.'] },
  { id: 'hurricane', m: [6, 7, 8, 9, 10, 11], pk: [8, 9, 10], icon: '🌀', p: ['HOU', 'NOL', 'MOB', 'MIA', 'JAX', 'SAV', 'CHS', 'NFK', 'VER', 'KGN', 'CTG', 'MIT', 'PTP', 'NYNJ', 'HAL'],
    en: ['Atlantic hurricane season', 'US Gulf and East Coast ports, Mexico and the Caribbean close under hurricane conditions (US Coast Guard port condition Zulu). Peak is August to October.'],
    ko: ['대서양 허리케인 시즌', '미국 멕시코만·동부 항구, 멕시코, 카리브해 항구는 허리케인이 오면 닫혀요(미 해안경비대 항만 상태 Zulu). 8~10월이 절정이에요.'] },
  { id: 'epac', m: [5, 6, 7, 8, 9, 10, 11], pk: [8, 9], icon: '🌀', p: ['MZN', 'BLB'],
    en: ['Hurricane season (Eastern Pacific)', 'Hurricanes form off Mexico\'s Pacific coast. Manzanillo can close for a day or two at a time.'],
    ko: ['허리케인 시즌 (동태평양)', '멕시코 태평양 연안에서 허리케인이 생겨요. 만사니요 항은 한 번에 하루이틀 닫히기도 해요.'] },
  { id: 'spac', m: [11, 12, 1, 2, 3, 4], pk: [1, 2, 3], icon: '🌀', p: ['BNE', 'SUV', 'LAE', 'FRE', 'AKL', 'TAU'],
    en: ['Cyclone season (South Pacific & Australia)', 'Tropical cyclones around northern Australia, Fiji and Papua New Guinea; their remnants can reach Brisbane and New Zealand.'],
    ko: ['사이클론 시즌 (남태평양·호주)', '호주 북부, 피지, 파푸아뉴기니 주변에 열대 사이클론이 생겨요. 남은 세력이 브리즈번과 뉴질랜드까지 오기도 해요.'] },
  { id: 'nwinter', m: [11, 12, 1, 2, 3], pk: [12, 1, 2], icon: '🌬️', p: ['RTM', 'ANR', 'HAM', 'BRV', 'LEH', 'SOU', 'FXT', 'DUB', 'ZEE', 'AMS', 'GOT', 'OSL', 'GDN', 'BIL', 'HAL', 'BOS', 'NYNJ', 'GOH'],
    en: ['Winter storms (North Atlantic & North Sea)', 'Deep lows bring gales and closed pilot stations. Container terminals in northern Europe often stop cranes in winds above about 20 m/s.'],
    ko: ['겨울 폭풍 (북대서양·북해)', '깊은 저기압이 강풍을 몰고 와 도선 기지가 문을 닫아요. 북유럽 컨테이너 터미널은 바람이 약 20 m/s를 넘으면 크레인을 멈추곤 해요.'] },
  { id: 'ice', m: [12, 1, 2, 3, 4], pk: [2, 3], icon: '🧊', p: ['HEL', 'SPB', 'RIG', 'KLA', 'GDN', 'MTR', 'GOH'],
    en: ['Ice season (Baltic, St Lawrence, Greenland)', 'Ice-class and traffic restrictions apply in the northern Baltic and the Gulf of Finland, and icebreaker escort may be needed. Montreal relies on ice-breaking on the St Lawrence.'],
    ko: ['결빙 시즌 (발트해·세인트로렌스·그린란드)', '발트해 북부와 핀란드만에는 내빙 등급과 통항 제한이 걸리고 쇄빙선 호송이 필요할 수 있어요. 몬트리올은 세인트로렌스강 쇄빙에 기대요.'] },
  { id: 'cape', m: [5, 6, 7, 8, 9], pk: [6, 7, 8], icon: '🌊', p: ['CPT', 'DUR'],
    en: ['Winter swell (Cape of Good Hope)', 'Southern winter lows bring big swell and rogue waves on the Agulhas current. Cape Town and Durban often close for wind; ships rounding the Cape should allow extra days.'],
    ko: ['겨울 너울 (희망봉)', '남반구 겨울 저기압이 큰 너울을 몰고 오고 아굴라스 해류에서는 이상 파랑이 생겨요. 케이프타운과 더반은 바람으로 자주 닫히고, 희망봉을 도는 배는 여유 일수를 잡아야 해요.'] },
];
/* Route risks: where each seasonal hazard happens at sea (boxes [west, south, east, north] in degrees; east may pass 180
   for boxes across the date line), two open-sea seasons with no port of their own, and security areas that apply all year.
   Security notes summarise the situation in December 2026; they change fast, so pages point to UKMTO, JMIC and insurers. */
const SEA_ZONES = {
  typhoon: [[105, 5, 160, 35]], nemonsoon: [[105, 5, 122, 24]], fog: [[119, 31, 127, 40]], bohai: [[117, 37, 122.5, 41]],
  swmonsoon: [[50, 5, 95, 22]], nio: [[50, 5, 100, 24]], shamal: [[47, 23, 57, 30.5]], hurricane: [[-98, 10, -50, 38]],
  epac: [[-120, 8, -85, 23]], spac: [[140, -30, 185, -8], [105, -25, 130, -10]], nwinter: [[-60, 40, 10, 63]],
  ice: [[17, 58, 31, 66], [-70, 45, -55, 52]], cape: [[10, -42, 35, -31]], npwinter: [[145, 35, 235, 58]], sio: [[40, -30, 100, -5]],
};
const OPEN_SEASONS = [
  { id: 'npwinter', m: [10, 11, 12, 1, 2, 3], pk: [12, 1, 2], icon: '🌬️', p: [],
    en: ['Winter storms (North Pacific)', 'Great-circle routes between Asia and North America meet deep Aleutian lows with very high seas. Many ships take a more southerly route in winter, adding a day or more.'],
    ko: ['겨울 폭풍 (북태평양)', '아시아와 북미 사이 대권 항로는 깊은 알류샨 저기압과 아주 높은 파도를 만나요. 겨울에는 남쪽으로 돌아가는 배가 많고, 하루 이상 더 걸려요.'] },
  { id: 'sio', m: [11, 12, 1, 2, 3, 4], pk: [1, 2, 3], icon: '🌀', p: [],
    en: ['Cyclone season (South Indian Ocean)', 'Tropical cyclones near Madagascar, Mauritius, Réunion and north-west Australia. Ships rounding the Cape or heading to Australia may need to change course.'],
    ko: ['사이클론 시즌 (남인도양)', '마다가스카르, 모리셔스, 레위니옹, 호주 북서부 주변에 열대 사이클론이 생겨요. 희망봉을 돌거나 호주로 가는 배는 항로를 바꿔야 할 수 있어요.'] },
];
const SEC_RISKS = [
  { id: 'redsea', icon: '⚠️', z: [[32, 12.3, 44, 30]],
    en: ['Red Sea and Bab-el-Mandeb', 'After two years of Houthi attacks, container lines started returning in late 2026 and expect a full return in early 2027. Still a Joint War Committee listed area: war-risk cover, the charterer\'s and owner\'s agreement and the latest UKMTO and JMIC advice are needed.'],
    ko: ['홍해·바브엘만데브', '2년간 후티 반군 공격 뒤 2026년 말부터 컨테이너 선사가 돌아오기 시작했고 2027년 초 완전 복귀를 예상해요. 여전히 JWC 위험 지역이라 전쟁 위험 보험, 선주·용선자 합의, 최신 UKMTO·JMIC 안내가 필요해요.'] },
  { id: 'aden', icon: '⚠️', z: [[43, 10, 60, 16], [45, -5, 65, 10]],
    en: ['Gulf of Aden and Somali Basin', 'Somali piracy came back in 2023-2025. Follow BMP Maritime Security, report to UKMTO and keep a watch for small boats; armed guards are common.'],
    ko: ['아덴만·소말리아 해역', '2023~2025년에 소말리아 해적이 다시 나타났어요. BMP 해양 보안 지침을 따르고 UKMTO에 보고하며 소형 보트를 경계해야 해요. 무장 경비원을 태우는 경우가 많아요.'] },
  { id: 'hormuz', icon: '⚠️', z: [[48, 23, 58.5, 30.5]],
    en: ['Persian Gulf and Strait of Hormuz', 'War-risk premiums rose sharply in the 2026 crisis and the area is still listed. Check the latest JMIC advisory and your insurer\'s terms before fixing.'],
    ko: ['페르시아만·호르무즈 해협', '2026년 위기 때 전쟁 위험 보험료가 크게 올랐고 지금도 위험 지역이에요. 계약 전에 최신 JMIC 안내와 보험 조건을 확인하세요.'] },
  { id: 'guinea', icon: '⚠️', z: [[-10, -6, 12, 7]],
    en: ['Gulf of Guinea', 'Armed robbery and crew kidnapping, mostly off Nigeria. Attacks have fallen since 2021, but it is still the main kidnap area. Follow BMP West Africa.'],
    ko: ['기니만', '나이지리아 앞바다를 중심으로 무장 강도와 선원 납치가 있어요. 2021년 이후 줄었지만 여전히 납치가 가장 많은 해역이에요. BMP 서아프리카 지침을 따르세요.'] },
  { id: 'sgstrait', icon: '🔦', z: [[103.4, 1.0, 104.6, 1.5]],
    en: ['Singapore Strait', 'Frequent petty theft from slow-moving ships at night (ReCAAP reports), rarely violent. Keep deck lighting and an anti-boarding watch.'],
    ko: ['싱가포르 해협', '밤에 느리게 지나는 배에서 좀도둑 사건이 잦아요(ReCAAP 보고). 폭력은 드물지만 갑판 조명과 승선 방지 당직을 유지하세요.'] },
  { id: 'blacksea', icon: '⚠️', z: [[27.5, 41, 42, 47]],
    en: ['Black Sea', 'War risk from the Russia-Ukraine war, including drifting mines in the north-west. A listed area with high war-risk premiums.'],
    ko: ['흑해', '러시아-우크라이나 전쟁에 따른 전쟁 위험과 북서부의 표류 기뢰가 있어요. 위험 지역이고 전쟁 위험 보험료가 높아요.'] },
];
/* Which hazards a route meets: pts = [[lon, lat], ...] in order. Returns [{r, i0, i1}] with the first and last
   point index inside each area (r is the SEASONS / OPEN_SEASONS / SEC_RISKS entry, r.sec true for security). */
function routeRisks(pts) {
  const inBox = (p, b) => { const la = p[1]; if (la < b[1] || la > b[3]) return false; const lo = p[0]; return (lo >= b[0] && lo <= b[2]) || (lo + 360 >= b[0] && lo + 360 <= b[2]); };
  const all = SEASONS.concat(OPEN_SEASONS).map((r) => ({ r, z: SEA_ZONES[r.id] || [] })).concat(SEC_RISKS.map((r) => ({ r: Object.assign({ sec: true }, r), z: r.z })));
  const out = [];
  all.forEach(({ r, z }) => {
    let i0 = -1, i1 = -1;
    pts.forEach((p, i) => { if (z.some((b) => inBox(p, b))) { if (i0 < 0) i0 = i; i1 = i; } });
    if (i0 >= 0) out.push({ r, i0, i1 });
  });
  return out.sort((a, b) => a.i0 - b.i0);
}
/* Korean names for the most common holidays (the data has English names only); the rest stay in English. */
const HKO = {
  "New Year's Day": '신정', 'New Year Holidays': '신년 연휴', "New Year's Eve": '12월 31일(섣달그믐)', 'Christmas Day': '크리스마스', 'Christmas Eve': '크리스마스이브',
  'Second Day of Christmas': '크리스마스 다음 날', "Saint Stephen's Day": '크리스마스 다음 날', 'Boxing Day': '박싱데이',
  'Eid al-Adha': '이드 알아드하(희생절)', 'Eid al-Fitr': '이드 알피트르(라마단 끝)', 'Day of Arafah': '아라파의 날', 'Islamic New Year': '이슬람 새해', 'Ashura': '아슈라',
  "Prophet's Birthday": '예언자 탄신일', "Prophet Muhammad's Birthday": '예언자 탄신일', "Isra' and Mi'raj": '이스라와 미라지',
  'Labor Day': '노동절', 'Labour Day': '노동절', 'May Day': '노동절', 'International Labor Day': '노동절', "Workers' Day": '노동절', "International Workers' Day": '노동절', 'National Labor Day': '노동절',
  'Good Friday': '성금요일', 'Maundy Thursday': '성목요일', 'Easter Sunday': '부활절', 'Easter': '부활절', 'Easter Monday': '부활절 월요일', 'Ascension Day': '예수 승천일',
  'Pentecost': '오순절', 'Pentecost Monday': '오순절 월요일', 'Whit Monday': '오순절 월요일', 'Corpus Christi': '성체 성혈 대축일', 'Assumption Day': '성모 승천일',
  "All Saints' Day": '만성절', "All Souls' Day": '위령의 날', 'Immaculate Conception': '성모 무염시태 대축일', 'Epiphany': '주현절',
  'Independence Day': '독립기념일', 'National Independence Day': '독립기념일', 'National Day': '국경일', 'Constitution Day': '헌법의 날', 'Republic Day': '공화국의 날',
  'Liberation Day': '해방의 날', 'Victory Day': '전승기념일', 'Revolution Day': '혁명기념일', 'Unity Day': '통합의 날', 'Freedom Day': '자유의 날', "Martyrs' Day": '순교자의 날',
  'Chinese New Year': '춘절(음력 설)', 'Chinese New Year (Spring Festival)': '춘절(음력 설)', "Chinese New Year's Eve": '춘절 전날', 'Lunar New Year': '음력 설',
  'Tomb-Sweeping Day': '청명절', 'Dragon Boat Festival': '단오절', 'Mid-Autumn Festival': '중추절', 'Vesak Day': '베삭(부처님 오신 날)', 'Diwali': '디왈리',
  'Songkran Festival': '송끄란(태국 새해)', 'Nowruz': '노루즈(페르시아 새해)', 'Nowruz Holiday': '노루즈 연휴', "Children's Day": '어린이날', "Mother's Day": '어머니날',
  'Midsummer Day': '하지 축일', 'Midsummer Eve': '하지 전야', 'Memorial Day': '메모리얼 데이', 'Thanksgiving': '추수감사절', 'Thanksgiving Day': '추수감사절',
  'Martin Luther King Jr. Day': '마틴 루서 킹 데이', "Washington's Birthday": '대통령의 날', 'Columbus Day': '콜럼버스의 날', 'Veterans Day': '재향군인의 날', 'Juneteenth National Independence Day': '준틴스',
  'Korean New Year': '설날', 'The day preceding Korean New Year': '설날 전날', 'The second day of Korean New Year': '설날 다음날', 'Independence Movement Day': '삼일절',
  "Buddha's Birthday": '부처님 오신 날', 'Chuseok': '추석', 'The day preceding Chuseok': '추석 전날', 'The second day of Chuseok': '추석 다음날',
  'National Foundation Day': '개천절', 'Hangul Day': '한글날',
};
const HKR = { 'Liberation Day': '광복절', 'Memorial Day': '현충일', "Children's Day": '어린이날' };
function holKo(n, cc) {
  let suf = '';
  n = n.replace(/ \(estimated\)$/, () => { suf += ' (추정)'; return ''; }).replace(/ \(observed\)$/, () => { suf += ' (대체)'; return ''; });
  if (/^Day off/.test(n)) return '대체 휴무일' + suf;
  if (/^(Alternative|Substitute) holiday/i.test(n)) return '대체공휴일' + suf;
  if (cc === 'KR' && HKR[n]) return HKR[n] + suf;
  if (HKO[n]) return HKO[n] + suf;
  const m = n.match(/^(.*) Holidays?$/); if (m && HKO[m[1]]) return HKO[m[1]] + ' 연휴' + suf;
  return n + suf;
}
if (typeof window !== 'undefined') Object.assign(window, { PORT_META, PORT_REGIONS, SEASONS, OPEN_SEASONS, SEC_RISKS, SEA_ZONES, routeRisks, holKo });
