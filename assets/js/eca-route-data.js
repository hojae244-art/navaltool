/* NavalTool ECA route engine: port/waypoint graph, great-circle routing, land masks.
   Port coordinates and ECA outlines are approximate and for planning only. */
const R_NM = 3440.065;
const rad = (d) => d * Math.PI / 180;
const deg = (r) => r * 180 / Math.PI;
function dist(a, b) {
  const dLa = rad(b[1] - a[1]);
  const dLo = rad(b[0] - a[0]);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLo / 2) ** 2;
  return 2 * R_NM * Math.asin(Math.min(1, Math.sqrt(h)));
}
function gcPoint(a, b, f) {
  const [lo1, la1] = [rad(a[0]), rad(a[1])];
  const [lo2, la2] = [rad(b[0]), rad(b[1])];
  const d = dist(a, b) / R_NM;
  if (d < 1e-9) return a;
  const A = Math.sin((1 - f) * d) / Math.sin(d);
  const B = Math.sin(f * d) / Math.sin(d);
  const x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2);
  const y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2);
  const z = A * Math.sin(la1) + B * Math.sin(la2);
  return [deg(Math.atan2(y, x)), deg(Math.atan2(z, Math.hypot(x, y)))];
}
function inPoly(p, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)
      c = !c;
  }
  return c;
}

const PORTS = {
  // Korea / Japan / Taiwan / China
  PUS: { ko: "부산", en: "Busan", c: [129.08, 35.1] },
  INC: { ko: "인천", en: "Incheon", c: [126.6, 37.45] },
  KWY: { ko: "광양", en: "Gwangyang", c: [127.75, 34.9] },
  KHH: { ko: "가오슝", en: "Kaohsiung", c: [120.28, 22.6] },
  TPE: { ko: "타이베이항(지룽)", en: "Keelung", c: [121.74, 25.13] },
  SHA: { ko: "상하이", en: "Shanghai", c: [121.8, 31.35] },
  NGB: { ko: "닝보-저우산", en: "Ningbo-Zhoushan", c: [121.85, 29.9] },
  SZX: { ko: "선전", en: "Shenzhen", c: [113.9, 22.5] },
  HKG: { ko: "홍콩", en: "Hong Kong", c: [114.2, 22.3] },
  GZH: { ko: "광저우", en: "Guangzhou", c: [113.5, 22.9] },
  QIN: { ko: "칭다오", en: "Qingdao", c: [120.3, 36.1] },
  TIA: { ko: "톈진", en: "Tianjin", c: [117.7, 38.9] },
  DAL: { ko: "다롄", en: "Dalian", c: [121.65, 38.93] },
  XMN: { ko: "샤먼", en: "Xiamen", c: [118.1, 24.45] },
  TYO: { ko: "도쿄", en: "Tokyo", c: [139.77, 35.6] },
  YOK: { ko: "요코하마", en: "Yokohama", c: [139.65, 35.45] },
  NGO: { ko: "나고야", en: "Nagoya", c: [136.88, 35.05] },
  OSA: { ko: "오사카", en: "Osaka", c: [135.43, 34.65] },
  KOB: { ko: "고베", en: "Kobe", c: [135.18, 34.68] },
  // SE Asia / South Asia
  SIN: { ko: "싱가포르", en: "Singapore", c: [103.85, 1.26] },
  PKG: { ko: "포트클랑", en: "Port Klang", c: [101.4, 3] },
  TPP: { ko: "탄중펠레파스", en: "Tanjung Pelepas", c: [103.55, 1.36] },
  LCH: { ko: "램차방", en: "Laem Chabang", c: [100.88, 13.08] },
  SGN: { ko: "호치민", en: "Ho Chi Minh", c: [106.75, 10.75] },
  HPH: { ko: "하이퐁", en: "Haiphong", c: [106.68, 20.87] },
  MNL: { ko: "마닐라", en: "Manila", c: [120.95, 14.58] },
  JKT: { ko: "자카르타(탄중프리옥)", en: "Jakarta (Tg Priok)", c: [106.88, -6.1] },
  SUB: { ko: "수라바야", en: "Surabaya", c: [112.73, -7.2] },
  BOM: { ko: "뭄바이", en: "Mumbai (JNPT)", c: [72.95, 18.95] },
  CHE: { ko: "첸나이", en: "Chennai", c: [80.3, 13.1] },
  KOL: { ko: "콜카타", en: "Kolkata", c: [88.3, 22.55] },
  CMB: { ko: "콜롬보", en: "Colombo", c: [79.85, 6.95] },
  KHI: { ko: "카라치", en: "Karachi", c: [67, 24.85] },
  CGP: { ko: "치타공", en: "Chittagong", c: [91.83, 22.3] },
  // Middle East / Gulf
  JEA: { ko: "제벨알리", en: "Jebel Ali", c: [55.03, 25.01] },
  HMD: { ko: "하마드", en: "Hamad", c: [51.6, 25.03] },
  DMM: { ko: "담맘", en: "Dammam", c: [50.2, 26.5] },
  JED: { ko: "제다", en: "Jeddah", c: [39.17, 21.48] },
  SLL: { ko: "살랄라", en: "Salalah", c: [54, 16.95] },
  SOH: { ko: "소하르", en: "Sohar", c: [56.6, 24.47] },
  BND: { ko: "반다르아바스", en: "Bandar Abbas", c: [56.28, 27.15] },
  KWI: { ko: "쿠웨이트", en: "Kuwait", c: [48.15, 29.35] },
  // Mediterranean / Black Sea approach
  PIR: { ko: "피레우스", en: "Piraeus", c: [23.63, 37.95] },
  IST: { ko: "이스탄불(암바를리)", en: "Istanbul (Ambarli)", c: [28.68, 40.97] },
  ALX: { ko: "알렉산드리아", en: "Alexandria", c: [29.9, 31.2] },
  ASH: { ko: "아슈도드", en: "Ashdod", c: [34.65, 31.8] },
  MER: { ko: "메르신", en: "Mersin", c: [34.63, 36.8] },
  GOA: { ko: "제노바", en: "Genoa", c: [8.93, 44.4] },
  GIT: { ko: "젤라 이오니오(지오이아 타우로)", en: "Gioia Tauro", c: [15.9, 38.45] },
  BCN: { ko: "바르셀로나", en: "Barcelona", c: [2.17, 41.35] },
  VLC: { ko: "발렌시아", en: "Valencia", c: [-0.32, 39.44] },
  ALG: { ko: "알헤시라스", en: "Algeciras", c: [-5.44, 36.13] },
  MRS: { ko: "마르세유", en: "Marseille (Fos)", c: [4.85, 43.42] },
  TNG: { ko: "탕헤르메드", en: "Tangier Med", c: [-5.5, 35.88] },
  // NW Europe / Baltic
  RTM: { ko: "로테르담", en: "Rotterdam", c: [4.1, 51.95] },
  ANR: { ko: "앤트워프", en: "Antwerp", c: [4.35, 51.3] },
  HAM: { ko: "함부르크", en: "Hamburg", c: [9.95, 53.53] },
  BRV: { ko: "브레머하펜", en: "Bremerhaven", c: [8.58, 53.55] },
  LEH: { ko: "르아브르", en: "Le Havre", c: [0.1, 49.48] },
  SOU: { ko: "사우샘프턴", en: "Southampton", c: [-1.4, 50.9] },
  FXT: { ko: "펠릭스토우", en: "Felixstowe", c: [1.32, 51.96] },
  DUB: { ko: "더블린", en: "Dublin", c: [-6.2, 53.35] },
  GDN: { ko: "그단스크", en: "Gdansk", c: [18.65, 54.4] },
  GOT: { ko: "예테보리", en: "Gothenburg", c: [11.9, 57.7] },
  OSL: { ko: "오슬로", en: "Oslo", c: [10.75, 59.9] },
  SPB: { ko: "상트페테르부르크", en: "St Petersburg", c: [29.9, 59.9] },
  // Africa
  DUR: { ko: "더반", en: "Durban", c: [31.03, -29.87] },
  CPT: { ko: "케이프타운", en: "Cape Town", c: [18.43, -33.9] },
  LOS: { ko: "라고스", en: "Lagos", c: [3.38, 6.45] },
  MSA: { ko: "몸바사", en: "Mombasa", c: [39.65, -4.05] },
  DAR: { ko: "다르에스살람", en: "Dar es Salaam", c: [39.28, -6.82] },
  // North America — Pacific
  LAX: { ko: "로스앤젤레스", en: "Los Angeles", c: [-118.26, 33.73] },
  LGB: { ko: "롱비치", en: "Long Beach", c: [-118.2, 33.75] },
  OAK: { ko: "오클랜드", en: "Oakland", c: [-122.32, 37.8] },
  SEA: { ko: "시애틀", en: "Seattle", c: [-122.35, 47.58] },
  TAC: { ko: "타코마", en: "Tacoma", c: [-122.44, 47.28] },
  VAN: { ko: "밴쿠버", en: "Vancouver (BC)", c: [-123.1, 49.28] },
  PRU: { ko: "프린스루퍼트", en: "Prince Rupert", c: [-130.32, 54.32] },
  MZN: { ko: "만사니요(멕시코)", en: "Manzanillo (MX)", c: [-104.32, 19.05] },
  // North America — Atlantic / Gulf
  NYNJ: { ko: "뉴욕/뉴저지", en: "New York / NJ", c: [-74.08, 40.63] },
  SAV: { ko: "서배너", en: "Savannah", c: [-80.9, 32.08] },
  CHS: { ko: "찰스턴", en: "Charleston", c: [-79.92, 32.78] },
  NFK: { ko: "노퍽", en: "Norfolk", c: [-76.3, 36.85] },
  MIA: { ko: "마이애미", en: "Miami", c: [-80.15, 25.77] },
  HOU: { ko: "휴스턴", en: "Houston", c: [-95.15, 29.7] },
  NOL: { ko: "뉴올리언스", en: "New Orleans", c: [-90.05, 29.95] },
  MOB: { ko: "모빌", en: "Mobile", c: [-88.03, 30.7] },
  HAL: { ko: "핼리팩스", en: "Halifax", c: [-63.57, 44.65] },
  GOH: { ko: "누크(그린란드)", en: "Nuuk (Greenland)", c: [-51.72, 64.18] },
  // Central / South America
  BLB: { ko: "발보아(파나마태평양)", en: "Balboa (PA)", c: [-79.57, 8.95] },
  MIT: { ko: "만사니요(파나마대서양,콜론)", en: "Colon (PA)", c: [-79.9, 9.36] },
  CTG: { ko: "카르타헤나", en: "Cartagena (CO)", c: [-75.55, 10.4] },
  SSA: { ko: "산투스", en: "Santos", c: [-46.33, -23.98] },
  RIO: { ko: "리우데자네이루", en: "Rio de Janeiro", c: [-43.18, -22.9] },
  BUE: { ko: "부에노스아이레스", en: "Buenos Aires", c: [-58.37, -34.6] },
  VAP: { ko: "발파라이소", en: "Valparaiso", c: [-71.63, -33.03] },
  CAL: { ko: "칼라오(리마)", en: "Callao", c: [-77.13, -12.05] },
  GYE: { ko: "과야킬", en: "Guayaquil", c: [-79.9, -2.2] },
  // Oceania
  SYD: { ko: "시드니", en: "Sydney", c: [151.2, -33.87] },
  MEL: { ko: "멜버른", en: "Melbourne", c: [144.93, -37.83] },
  BNE: { ko: "브리즈번", en: "Brisbane", c: [153.17, -27.4] },
  FRE: { ko: "프리맨틀", en: "Fremantle", c: [115.75, -32.05] },
  AKL: { ko: "오클랜드(NZ)", en: "Auckland", c: [174.77, -36.84] },
  // Additional China / NE Asia
  YTN: { ko: "옌타이", en: "Yantai", c: [121.4, 37.55] },
  RZH: { ko: "롄윈강", en: "Lianyungang", c: [119.4, 34.75] },
  FZH: { ko: "푸저우", en: "Fuzhou", c: [119.45, 26.05] },
  NPT: { ko: "니가타", en: "Niigata", c: [139.05, 37.95] },
  HKD: { ko: "하카타(후쿠오카)", en: "Hakata (Fukuoka)", c: [130.4, 33.6] },
  // Additional SE/S Asia
  DAN: { ko: "다낭", en: "Da Nang", c: [108.22, 16.1] },
  PNH: { ko: "프놈펜(시아누크빌)", en: "Sihanoukville", c: [103.5, 10.6] },
  YGN: { ko: "양곤", en: "Yangon", c: [96.2, 16.75] },
  COK: { ko: "코친", en: "Cochin", c: [76.25, 9.95] },
  VIZ: { ko: "비샤카파트남", en: "Visakhapatnam", c: [83.3, 17.68] },
  // Additional ME
  ADE: { ko: "아덴", en: "Aden", c: [45.03, 12.78] },
  DJB: { ko: "지부티", en: "Djibouti", c: [43.15, 11.6] },
  DOH: { ko: "도하", en: "Doha", c: [51.53, 25.29] },
  ABD: { ko: "아부다비(칼리파)", en: "Khalifa Port", c: [54.65, 24.8] },
  BSR: { ko: "바스라(움카스르)", en: "Umm Qasr", c: [47.97, 30.03] },
  // Additional Med/Europe
  NAP: { ko: "나폴리", en: "Naples", c: [14.27, 40.83] },
  LIV: { ko: "리보르노", en: "Livorno", c: [10.3, 43.55] },
  CSK: { ko: "코스트안차 (콘스탄차)", en: "Constanta", c: [28.65, 44.17] },
  RJK: { ko: "리예카", en: "Rijeka", c: [14.44, 45.32] },
  LIS: { ko: "리스본", en: "Lisbon", c: [-9.13, 38.7] },
  BIL: { ko: "빌바오", en: "Bilbao", c: [-3.05, 43.35] },
  ZEE: { ko: "제브뤼헤", en: "Zeebrugge", c: [3.2, 51.35] },
  AMS: { ko: "암스테르담", en: "Amsterdam", c: [4.85, 52.4] },
  KLA: { ko: "클라이페다", en: "Klaipeda", c: [21.1, 55.7] },
  RIG: { ko: "리가", en: "Riga", c: [24.05, 56.95] },
  HEL: { ko: "헬싱키", en: "Helsinki", c: [24.95, 60.15] },
  // Additional Africa
  ABJ: { ko: "아비장", en: "Abidjan", c: [-4.02, 5.25] },
  TEM: { ko: "테마", en: "Tema", c: [0, 5.62] },
  DKR: { ko: "다카르", en: "Dakar", c: [-17.43, 14.68] },
  ALG2: { ko: "알제", en: "Algiers", c: [3.07, 36.78] },
  PSD: { ko: "포트사이드", en: "Port Said", c: [32.3, 31.27] },
  // Additional NA
  JAX: { ko: "잭슨빌", en: "Jacksonville", c: [-81.63, 30.4] },
  PEV: { ko: "필라델피아", en: "Philadelphia", c: [-75.13, 39.9] },
  BAL: { ko: "볼티모어", en: "Baltimore", c: [-76.58, 39.27] },
  BOS: { ko: "보스턴", en: "Boston", c: [-71.03, 42.35] },
  MTR: { ko: "몬트리올", en: "Montreal", c: [-73.55, 45.5] },
  // Additional Central/South America
  VER: { ko: "베라크루스", en: "Veracruz", c: [-96.13, 19.2] },
  KGN: { ko: "킹스턴(자메이카)", en: "Kingston (JM)", c: [-76.8, 17.97] },
  PTP: { ko: "포인트라피에르(트리니다드)", en: "Point Lisas (TT)", c: [-61.5, 10.4] },
  ITJ: { ko: "이타자이", en: "Itajai", c: [-48.66, -26.9] },
  MTV: { ko: "몬테비데오", en: "Montevideo", c: [-56.2, -34.9] },
  // Additional Oceania
  ADL: { ko: "애들레이드", en: "Adelaide", c: [138.5, -34.78] },
  TAU: { ko: "타우랑가", en: "Tauranga", c: [176.17, -37.65] },
  LAE: { ko: "레이(파푸아뉴기니)", en: "Lae (PNG)", c: [147, -6.73] },
  SUV: { ko: "수바(피지)", en: "Suva", c: [178.44, -18.13] }
};
const GATES = {
  KOR_STR: [129.4, 34.2],
  ECS: [124.5, 28.5],
  JP_S: [139.5, 33],
  NPAC: [180, 43],
  PAC_MID: [170, 18],
  LUZON: [121, 20.8],
  SCS: [112, 12],
  SG_STR: [104.2, 1.2],
  MAL_NW: [97.5, 6],
  IND_S: [78, 4],
  ARAB: [65, 18],
  SOCOTRA: [54, 12],
  OMAN: [60.3, 22.2],
  HORMUZ: [56.4, 26.5],
  GULF: [52, 26.5],
  BAB: [43.3, 12.6],
  RED_S: [38.5, 20],
  SUEZ_S: [32.55, 29.9],
  SUEZ: [32.3, 31.3],
  MED_E: [28, 33.5],
  MED_C: [16, 36.5],
  GIB: [-5.6, 35.95],
  ATL_IB: [-9.5, 38],
  BISCAY: [-6, 46.5],
  USH: [-5.5, 48.5],
  DOVER: [1.5, 50.9],
  NSEA: [3.5, 52.5],
  GBIGHT: [7, 54],
  NATL_E: [-25, 47],
  NATL_W: [-60, 42],
  HATT: [-75, 34.5],
  FLA: [-79.5, 26.5],
  CARIB: [-75, 15],
  PAN_A: [-79, 9.7],
  PAN_P: [-79.6, 8.5],
  MEX_P: [-105, 18],
  SOCAL: [-118.5, 32.6],
  CAPE: [19, -35.5],
  MOZ: [40, -25],
  ATL_S: [0, -25],
  ATL_TROP: [-18, 0],
  // additional regional waypoints for expanded port coverage
  BALTIC_ENT: [12.7, 55.9],
  BENGAL: [88, 15],
  WAFR: [-8, 3],
  SATL_BR: [-35, -22],
  PAC_SAM: [-78, -15],
  GULF_US: [-89, 27.5],
  AUS_E: [155, -28],
  AUS_S: [138, -40],
  TASMAN: [165, -38],
  BLACK_S: [29.1, 41],
  EMED_L: [33.5, 33.5],
  JAVA_S: [110, -6.5],
  LABRADOR: [-52, 56],
  DAVIS: [-54, 63],
  ANDAMAN: [95, 8],
  SOPAC: [175, -15],
  NZ_N: [178, -37]
};
const GATE_LABEL = {
  SUEZ: "수에즈 운하",
  SUEZ_S: "수에즈 남단",
  PAN_A: "파나마 운하",
  PAN_P: "파나마 태평양측",
  GIB: "지브롤터",
  BAB: "밥엘만데브",
  HORMUZ: "호르무즈",
  SG_STR: "싱가포르 해협",
  MAL_NW: "말라카 북서",
  DOVER: "도버 해협",
  CAPE: "희망봉",
  KOR_STR: "대한해협",
  LUZON: "루손 해협",
  NPAC: "북태평양",
  USH: "우샹트"
};
const GATE_LABEL_EN = {
  SUEZ: "Suez Canal",
  SUEZ_S: "Suez (south)",
  PAN_A: "Panama Canal (Atlantic)",
  PAN_P: "Panama Canal (Pacific)",
  GIB: "Strait of Gibraltar",
  BAB: "Bab-el-Mandeb",
  HORMUZ: "Strait of Hormuz",
  SG_STR: "Singapore Strait",
  MAL_NW: "Malacca Strait (NW)",
  DOVER: "Strait of Dover",
  CAPE: "Cape of Good Hope",
  KOR_STR: "Korea Strait",
  LUZON: "Luzon Strait",
  NPAC: "North Pacific",
  USH: "Ushant"
};

const NODES = { ...GATES };
Object.entries(PORTS).forEach(([k, v]) => NODES[k] = v.c);
const EDGES = [
  ["PUS", "KOR_STR"],
  ["KHH", "ECS"],
  ["ECS", "KOR_STR"],
  ["KOR_STR", "JP_S"],
  ["JP_S", "NPAC"],
  ["NPAC", "SOCAL"],
  ["SOCAL", "LAX"],
  ["SOCAL", "LGB"],
  ["LAX", "LGB"],
  ["SOCAL", "MEX_P"],
  ["MEX_P", "PAN_P"],
  ["KHH", "LUZON"],
  ["LUZON", "SCS"],
  ["SCS", "SGN"],
  ["SCS", "SG_STR"],
  ["SG_STR", "SIN"],
  ["SG_STR", "MAL_NW"],
  ["MAL_NW", "IND_S"],
  ["IND_S", "BOM"],
  ["BOM", "ARAB"],
  ["ARAB", "OMAN"],
  ["BOM", "SOCOTRA"],
  ["IND_S", "SOCOTRA"],
  ["SOCOTRA", "OMAN"],
  ["SOCOTRA", "BAB"],
  ["OMAN", "HORMUZ"],
  ["HORMUZ", "JEA"],
  ["JEA", "GULF"],
  ["GULF", "HMD"],
  ["HMD", "DMM"],
  ["BAB", "RED_S"],
  ["RED_S", "SUEZ_S"],
  ["SUEZ_S", "SUEZ"],
  ["SUEZ", "MED_E"],
  ["MED_E", "MED_C"],
  ["MED_C", "GIB"],
  ["GIB", "ATL_IB"],
  ["ATL_IB", "BISCAY"],
  ["BISCAY", "USH"],
  ["USH", "DOVER"],
  ["DOVER", "NSEA"],
  ["NSEA", "RTM"],
  ["NSEA", "ANR"],
  ["RTM", "ANR"],
  ["NSEA", "GBIGHT"],
  ["GBIGHT", "HAM"],
  ["USH", "NATL_E"],
  ["ATL_IB", "NATL_E"],
  ["NATL_E", "NATL_W"],
  ["NATL_W", "NYNJ"],
  ["NATL_W", "HATT"],
  ["HATT", "NYNJ"],
  ["HATT", "CHS"],
  ["CHS", "SAV"],
  ["SAV", "FLA"],
  ["FLA", "CARIB"],
  ["CARIB", "PAN_A"],
  ["PAN_A", "PAN_P"],
  ["LUZON", "PAC_MID"],
  ["PAC_MID", "PAN_P"],
  ["NPAC", "PAC_MID"],
  ["PAC_MID", "MEX_P"],
  ["PAC_MID", "SOCAL"],
  ["IND_S", "MOZ"],
  ["MOZ", "CAPE"],
  ["CAPE", "ATL_S"],
  ["ATL_S", "ATL_TROP"],
  ["ATL_TROP", "ATL_IB"],
  ["ATL_TROP", "NATL_E"],
  // wiring for additional regional gateway nodes
  ["BALTIC_ENT", "NSEA"],
  ["BALTIC_ENT", "GBIGHT"],
  ["BENGAL", "IND_S"],
  ["BENGAL", "ANDAMAN"],
  ["ANDAMAN", "MAL_NW"],
  ["WAFR", "ATL_TROP"],
  ["SATL_BR", "ATL_TROP"],
  ["SATL_BR", "ATL_S"],
  ["PAC_SAM", "PAN_P"],
  ["PAC_SAM", "PAC_MID"],
  ["GULF_US", "FLA"],
  ["GULF_US", "CARIB"],
  ["AUS_E", "AUS_S"],
  ["AUS_E", "TASMAN"],
  ["AUS_E", "JAVA_S"],
  ["AUS_S", "JAVA_S"],
  ["TASMAN", "NZ_N"],
  ["TASMAN", "SOPAC"],
  ["SOPAC", "PAC_MID"],
  ["NZ_N", "SOPAC"],
  ["BLACK_S", "MED_E"],
  ["BLACK_S", "MED_C"],
  ["EMED_L", "MED_E"],
  ["EMED_L", "SUEZ"],
  ["LABRADOR", "NATL_W"],
  ["LABRADOR", "HAL"],
  ["LABRADOR", "DAVIS"],
  ["DAVIS", "NATL_E"],
  ["JAVA_S", "SG_STR"]
];

const LAND = [
  [[-168, 66], [-160, 71], [-140, 70], [-125, 70], [-110, 68], [-95, 68], [-85, 70], [-80, 73], [-65, 66], [-60, 55], [-55, 52], [-65, 45], [-70, 42], [-74, 40], [-76, 35], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-95, 29], [-97, 26], [-95, 18], [-92, 15], [-84, 10], [-79, 9], [-83, 15], [-88, 21], [-97, 22], [-105, 20], [-110, 24], [-114, 28], [-117, 32], [-122, 37], [-124, 44], [-124, 48], [-130, 54], [-140, 60], [-150, 59], [-160, 55], [-165, 60]],
  [[-45, 60], [-20, 70], [-20, 78], [-35, 83], [-60, 80], [-55, 70], [-50, 64]],
  [[-79, 9], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-44, -2], [-38, -5], [-35, -8], [-39, -13], [-41, -22], [-48, -25], [-53, -34], [-57, -38], [-62, -40], [-65, -45], [-68, -50], [-70, -55], [-75, -52], [-73, -45], [-73, -37], [-71, -30], [-70, -20], [-76, -14], [-81, -6], [-80, -2], [-78, 1], [-77, 6]],
  [[-6, 36], [-9, 39], [-9, 43], [-2, 43], [-1, 46], [-4, 48], [0, 49], [2, 51], [4, 53], [8, 54], [8, 57], [11, 58], [5, 62], [11, 64], [14, 68], [20, 70], [30, 70], [40, 68], [55, 70], [70, 73], [80, 74], [90, 76], [105, 77], [115, 73], [130, 72], [140, 72], [160, 70], [170, 68], [180, 66], [180, 62], [170, 60], [163, 58], [155, 55], [140, 55], [135, 45], [130, 42], [128, 35], [122, 30], [120, 24], [110, 21], [105, 10], [107, 10], [103, 1], [98, 8], [92, 21], [88, 22], [80, 15], [77, 8], [72, 20], [66, 25], [58, 23], [50, 28], [48, 30], [56, 27], [60, 25], [50, 12], [43, 12], [39, 20], [34, 28], [32, 31], [35, 36], [30, 36], [26, 37], [20, 40], [16, 38], [12, 45], [3, 43], [-3, 36]],
  [[-6, 36], [3, 37], [10, 37], [20, 32], [25, 32], [32, 31], [35, 28], [39, 15], [43, 12], [51, 12], [48, 5], [41, -2], [40, -10], [35, -18], [33, -26], [28, -33], [20, -35], [18, -32], [13, -23], [12, -16], [9, -1], [5, 4], [-4, 5], [-13, 9], [-17, 15], [-17, 21], [-13, 28], [-10, 31]],
  [[114, -22], [114, -35], [129, -32], [138, -35], [146, -39], [150, -37], [153, -28], [146, -19], [142, -11], [135, -12], [130, -11], [125, -14], [117, -21]],
  [[130, 33], [135, 34], [140, 36], [142, 40], [141, 45], [145, 44], [140, 38], [137, 37], [132, 35]],
  [[-5, 50], [-3, 51], [1, 51], [0, 53], [-1, 54], [-2, 56], [-4, 58], [-5, 57], [-6, 55], [-5, 53]],
  [[-10, 52], [-6, 52], [-6, 54], [-8, 55], [-10, 54]],
  [[-24, 65], [-14, 66], [-14, 64], [-22, 64]],
  [[44, -12], [50, -15], [47, -25], [44, -20]],
  [[-85, 22], [-80, 23], [-74, 20], [-77, 20], [-83, 21]],
  [[95, 5], [98, 3], [106, -6], [103, -5], [97, 1]],
  [[109, 2], [117, 4], [119, -3], [110, -3]]
];
const ORIGINAL_PORT_KEYS = ["PUS", "KHH", "SIN", "SGN", "BOM", "JEA", "HMD", "DMM", "RTM", "ANR", "HAM", "LAX", "LGB", "NYNJ", "SAV", "CHS"];
function crossesLandLong(a, b) {
  const d = dist(a, b);
  if (d < 600) return false;
  const steps = Math.min(50, Math.max(10, Math.round(d / 60)));
  let onLand = 0;
  for (let s = 1; s < steps; s++) {
    const p = gcPoint(a, b, s / steps);
    for (const poly of LAND) if (inPoly(p, poly)) {
      onLand++;
      break;
    }
  }
  return onLand / steps > 0.12;
}
const BACKBONE = { ...GATES };
ORIGINAL_PORT_KEYS.forEach((k) => BACKBONE[k] = PORTS[k].c);
const PACIFIC_AMERICAS = new Set(["MZN", "PAC_SAM", "CAL", "VAP", "GYE", "PAN_P", "MEX_P", "SOCAL", "LAX", "LGB", "OAK", "SEA", "TAC", "VAN", "PRU"]);
const ATLANTIC_GULF_AMERICAS = new Set(["FLA", "GULF_US", "CARIB", "NYNJ", "SAV", "CHS", "HATT", "NATL_W", "NFK", "MIA", "HOU", "NOL", "MOB", "HAL", "MIT", "CTG", "SSA", "RIO", "BUE", "MTV", "JAX", "PEV", "BAL", "BOS", "VER", "KGN", "PTP", "ITJ"]);
function crossesIsthmus(aKey, bKey) {
  return PACIFIC_AMERICAS.has(aKey) && ATLANTIC_GULF_AMERICAS.has(bKey) || PACIFIC_AMERICAS.has(bKey) && ATLANTIC_GULF_AMERICAS.has(aKey);
}
const GREENLAND_SIDE = new Set(["GOH"]);
const FAR_ATLANTIC = new Set(["ATL_IB", "ATL_TROP", "GIB", "BISCAY", "USH", "MED_C", "MED_E", "WAFR", "SATL_BR", "ATL_S"]);
function crossesGreenlandGap(aKey, bKey) {
  return GREENLAND_SIDE.has(aKey) && FAR_ATLANTIC.has(bKey) || GREENLAND_SIDE.has(bKey) && FAR_ATLANTIC.has(aKey);
}
const MED_SIDE = new Set(["GOA", "GIT", "BCN", "VLC", "MRS", "NAP", "LIV", "CSK", "RJK", "PIR", "IST", "ALX", "ASH", "MER", "ALG2", "PSD", "BLACK_S", "EMED_L", "MED_E", "MED_C", "SUEZ", "SUEZ_S", "ALG", "TNG"]);
const NWEUR_SIDE = new Set(["RTM", "ANR", "HAM", "BRV", "LEH", "SOU", "FXT", "DUB", "GDN", "GOT", "OSL", "SPB", "ZEE", "AMS", "KLA", "RIG", "HEL", "NSEA", "GBIGHT", "DOVER", "BALTIC_ENT", "USH", "BISCAY", "BIL"]);
function crossesEurope(aKey, bKey) {
  return MED_SIDE.has(aKey) && NWEUR_SIDE.has(bKey) || MED_SIDE.has(bKey) && NWEUR_SIDE.has(aKey);
}
function blockedLink(aKey, bKey) {
  return crossesIsthmus(aKey, bKey) || crossesEurope(aKey, bKey) || crossesGreenlandGap(aKey, bKey);
}
// Hand-checked attachments of each port to nearby ocean waypoints (avoids routing over land).
const PORT_LINKS = {"INC": "KOR_STR ECS", "KWY": "KOR_STR PUS", "TPE": "ECS KHH", "SHA": "ECS", "NGB": "ECS", "SZX": "KHH LUZON SCS", "HKG": "KHH LUZON SCS", "GZH": "KHH LUZON SCS", "QIN": "KOR_STR ECS", "TIA": "KOR_STR ECS", "DAL": "KOR_STR ECS", "XMN": "KHH ECS", "TYO": "JP_S NPAC", "YOK": "JP_S NPAC", "NGO": "JP_S NPAC", "OSA": "JP_S KOR_STR", "KOB": "JP_S KOR_STR", "PKG": "SG_STR MAL_NW", "TPP": "SG_STR SIN", "LCH": "SCS", "HPH": "SCS", "MNL": "LUZON SCS", "JKT": "JAVA_S SG_STR", "SUB": "JAVA_S", "CHE": "BENGAL IND_S", "KOL": "BENGAL", "CMB": "IND_S", "KHI": "ARAB OMAN", "CGP": "BENGAL", "JED": "RED_S", "SLL": "SOCOTRA OMAN", "SOH": "OMAN HORMUZ", "BND": "HORMUZ", "KWI": "GULF DMM", "PIR": "MED_E BLACK_S", "IST": "BLACK_S", "ALX": "MED_E EMED_L", "ASH": "EMED_L", "MER": "EMED_L MED_E", "GOA": "MED_C", "GIT": "MED_C", "BCN": "MED_C GIB", "VLC": "GIB MED_C", "ALG": "GIB", "MRS": "MED_C GIB", "TNG": "GIB", "BRV": "GBIGHT", "LEH": "DOVER", "SOU": "DOVER USH", "FXT": "DOVER NSEA", "DUB": "USH", "GDN": "BALTIC_ENT", "GOT": "BALTIC_ENT NSEA", "OSL": "BALTIC_ENT NSEA", "SPB": "BALTIC_ENT", "DUR": "MOZ", "CPT": "CAPE ATL_S", "LOS": "WAFR", "MSA": "SOCOTRA IND_S MOZ", "DAR": "MOZ SOCOTRA IND_S", "OAK": "SOCAL NPAC PAC_MID", "SEA": "NPAC", "TAC": "NPAC", "VAN": "NPAC", "PRU": "NPAC", "MZN": "MEX_P", "NFK": "HATT", "MIA": "FLA", "HOU": "GULF_US", "NOL": "GULF_US", "MOB": "GULF_US", "HAL": "NATL_W LABRADOR", "GOH": "DAVIS LABRADOR", "BLB": "PAN_P", "MIT": "PAN_A", "CTG": "PAN_A CARIB", "SSA": "SATL_BR", "RIO": "SATL_BR", "BUE": "ATL_S SATL_BR", "VAP": "PAC_SAM", "CAL": "PAC_SAM", "GYE": "PAN_P PAC_SAM", "SYD": "AUS_E TASMAN", "MEL": "AUS_S TASMAN", "BNE": "AUS_E", "FRE": "AUS_S JAVA_S IND_S", "AKL": "NZ_N", "YTN": "KOR_STR ECS", "RZH": "ECS KOR_STR", "FZH": "ECS KHH", "NPT": "KOR_STR", "HKD": "KOR_STR", "DAN": "SCS", "PNH": "SCS", "YGN": "ANDAMAN BENGAL", "COK": "IND_S ARAB", "VIZ": "BENGAL", "ADE": "BAB SOCOTRA", "DJB": "BAB", "DOH": "GULF", "ABD": "GULF HORMUZ", "BSR": "GULF", "NAP": "MED_C", "LIV": "MED_C", "CSK": "BLACK_S", "RJK": "MED_C MED_E", "LIS": "ATL_IB", "BIL": "BISCAY", "ZEE": "NSEA DOVER", "AMS": "NSEA", "KLA": "BALTIC_ENT", "RIG": "BALTIC_ENT", "HEL": "BALTIC_ENT", "ABJ": "WAFR", "TEM": "WAFR", "DKR": "ATL_TROP NATL_E", "ALG2": "MED_C GIB", "PSD": "SUEZ", "JAX": "SAV FLA", "PEV": "HATT NYNJ", "BAL": "HATT", "BOS": "NATL_W NYNJ", "MTR": "NATL_W LABRADOR", "VER": "GULF_US", "KGN": "CARIB PAN_A", "PTP": "CARIB", "ITJ": "SATL_BR", "MTV": "ATL_S SATL_BR", "ADL": "AUS_S", "TAU": "NZ_N SOPAC", "LAE": "AUS_E SOPAC", "SUV": "SOPAC"};
const AUTO_EDGES = [];
Object.entries(PORTS).forEach(([key, port]) => {
  if (ORIGINAL_PORT_KEYS.includes(key)) return;
  const links = (PORT_LINKS[key] || "").split(" ").filter((k) => NODES[k]);
  if (links.length) { links.forEach((l) => AUTO_EDGES.push([key, l])); return; }
  const near = Object.entries(BACKBONE).map(([bk, bc]) => ({ bk, d: dist(port.c, bc) })).filter((c) => !blockedLink(key, c.bk)).sort((x, y) => x.d - y.d);
  AUTO_EDGES.push([key, near[0].bk]);
});
const ALL_EDGES = [...EDGES, ...AUTO_EDGES];

// Points of a network link, following the sea (window.SEA_LANES from sea-lanes.js; straight great circle without it).
function edgePts(a, b) {
  const L = window.SEA_LANES || {}, k = a < b ? a + "|" + b : b + "|" + a, v = L[k];
  if (!v) return [NODES[a], NODES[b]];
  const mid = a < b ? v : v.slice().reverse();
  return [NODES[a], ...mid, NODES[b]];
}
const EDGE_NM = {};
function edgeLen(a, b) {
  const k = a < b ? a + "|" + b : b + "|" + a;
  if (EDGE_NM[k] === void 0 || /^C[m\d]/.test(a) || /^C[m\d]/.test(b)) {
    const p = edgePts(a, b); let d = 0;
    for (let i = 0; i < p.length - 1; i++) d += dist(p[i], p[i + 1]);
    EDGE_NM[k] = d;
  }
  return EDGE_NM[k];
}
function findRoute(from, to, via) {
  const banned = new Set();
  if (via === "panama" || via === "cape") ["SUEZ", "SUEZ_S", "RED_S", "MED_E"].forEach((x) => banned.add(x));
  if (via === "suez" || via === "cape") ["PAN_A", "PAN_P"].forEach((x) => banned.add(x));
  const adj = {};
  for (const [a, b] of ALL_EDGES) {
    if (banned.has(a) || banned.has(b)) continue;
    (adj[a] = adj[a] || []).push(b);
    (adj[b] = adj[b] || []).push(a);
  }
  const D = { [from]: 0 };
  const prev = {};
  const seen = new Set();
  for (; ; ) {
    let u = null, best = Infinity;
    for (const k in D) if (!seen.has(k) && D[k] < best) {
      best = D[k];
      u = k;
    }
    if (u === null || u === to) break;
    seen.add(u);
    if (u !== from && PORTS[u] && !ORIGINAL_PORT_KEYS.includes(u)) continue; // ports are not through-nodes
    for (const v of adj[u] || []) {
      const nd = D[u] + edgeLen(u, v);
      if (D[v] === void 0 || nd < D[v]) {
        D[v] = nd;
        prev[v] = u;
      }
    }
  }
  if (D[to] === void 0) return null;
  const path = [to];
  let c = to;
  while (c !== from) {
    c = prev[c];
    path.unshift(c);
  }
  return { path, nm: D[to] };
}

const mercY = (lat) => {
  const l = Math.max(-82, Math.min(82, lat));
  return deg(Math.log(Math.tan(Math.PI / 4 + rad(l) / 2)));
};
const wrapLon = (lon, lon0) => (lon - lon0 + 540) % 360 - 180;
function project(pt, lon0) {
  return [wrapLon(pt[0], lon0), -mercY(pt[1])];
}
function polyPath(pts, lon0, close) {
  let d = "";
  let prevX = null;
  pts.forEach((pt) => {
    const [x, y] = project(pt, lon0);
    if (prevX !== null && Math.abs(x - prevX) > 180) d += ` M ${x.toFixed(2)} ${y.toFixed(2)}`;
    else d += `${d ? " L" : "M"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    prevX = x;
  });
  return close ? d + " Z" : d;
}
function computeView(res) {
  if (!res) return null;
  const lons = res.samples.map((s) => s.p[0]);
  const mx = Math.atan2(
    lons.reduce((a, l) => a + Math.sin(rad(l)), 0),
    lons.reduce((a, l) => a + Math.cos(rad(l)), 0)
  );
  const lon0 = deg(mx);
  const xs = [], ys = [];
  res.samples.forEach((s) => {
    const [x, y] = project(s.p, lon0);
    xs.push(x);
    ys.push(y);
  });
  const pad = 14;
  let x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad;
  let y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
  const w = x1 - x0, h = y1 - y0;
  const target = 1.7;
  if (w / h < target) {
    const nw = h * target;
    const cx = (x0 + x1) / 2;
    x0 = cx - nw / 2;
    x1 = cx + nw / 2;
  } else {
    const nh = w / target;
    const cy = (y0 + y1) / 2;
    y0 = cy - nh / 2;
    y1 = cy + nh / 2;
  }
  return { lon0, vb: `${x0} ${y0} ${x1 - x0} ${y1 - y0}`, sc: (x1 - x0) / 100 };
}
