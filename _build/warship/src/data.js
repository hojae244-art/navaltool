// Generic, fictional equipment catalogue for a concept-stage warship builder.
// Values are rounded, typical public orders of magnitude for each class of system, not data for any specific product.
// w: weight (t), kw: electrical demand (kW), crew: operators, len: deck length used (m), h: height of centre of gravity above its base (m)

export const ITEMS = {
  none: { en: 'Empty', ko: '비움', w: 0, kw: 0, crew: 0, len: 0, h: 0 },
  // guns
  gun127: { en: 'Main gun, 127 mm class', ko: '주포 127 mm급', w: 38, kw: 60, crew: 4, len: 9, h: 2.0, kind: 'gun', cal: 127 },
  gun76: { en: 'Gun, 76 mm class', ko: '함포 76 mm급', w: 8, kw: 30, crew: 3, len: 6, h: 1.6, kind: 'gun', cal: 76 },
  gun57: { en: 'Gun, 57 mm class', ko: '함포 57 mm급', w: 7, kw: 25, crew: 2, len: 5, h: 1.4, kind: 'gun', cal: 57 },
  gun40: { en: 'Gun, 40 mm class', ko: '함포 40 mm급', w: 3.5, kw: 12, crew: 2, len: 4, h: 1.1, kind: 'gun', cal: 40 },
  rws30: { en: 'Remote weapon station, 30 mm', ko: '원격 무장, 30 mm', w: 1.5, kw: 6, crew: 1, len: 2.5, h: 0.8, kind: 'rws' },
  rws12: { en: 'Remote weapon station, 12.7 mm', ko: '원격 무장, 12.7 mm', w: 0.4, kw: 2, crew: 0, len: 1.5, h: 0.5, kind: 'rws', small: true },
  ciws: { en: 'Close-in weapon system', ko: '근접 방어 무기', w: 6, kw: 40, crew: 1, len: 4, h: 1.6, kind: 'ciws' },
  ram: { en: 'Short-range SAM launcher', ko: '단거리 대공 미사일 발사대', w: 6, kw: 20, crew: 1, len: 4, h: 1.5, kind: 'sam' },
  // missiles
  vls16: { en: 'Vertical launcher, 16 cells', ko: '수직 발사대 16셀', w: 45, kw: 40, crew: 2, len: 6, h: -1.5, kind: 'vls', cells: 16 },
  vls32: { en: 'Vertical launcher, 32 cells', ko: '수직 발사대 32셀', w: 90, kw: 70, crew: 3, len: 10, h: -1.5, kind: 'vls', cells: 32 },
  vls64: { en: 'Vertical launcher, 64 cells', ko: '수직 발사대 64셀', w: 180, kw: 120, crew: 4, len: 18, h: -1.5, kind: 'vls', cells: 64 },
  vls48: { en: 'Vertical launcher, 48 cells', ko: '수직 발사대 48셀', w: 135, kw: 95, crew: 3, len: 14, h: -1.5, kind: 'vls', cells: 48 },
  vls80: { en: 'Vertical launcher, 80 cells', ko: '수직 발사대 80셀', w: 225, kw: 150, crew: 5, len: 22, h: -1.5, kind: 'vls', cells: 80 },
  ssm4: { en: 'Anti-ship missiles, 4 canisters', ko: '대함 미사일 4발', w: 7, kw: 8, crew: 0, len: 6, h: 1.2, kind: 'ssm', n: 4 },
  ssm8: { en: 'Anti-ship missiles, 8 canisters', ko: '대함 미사일 8발', w: 14, kw: 12, crew: 1, len: 7, h: 1.2, kind: 'ssm', n: 8 },
  // sensors
  radar2d: { en: 'Rotating search radar', ko: '회전식 탐색 레이더', w: 4, kw: 60, crew: 2, len: 0, h: 1.2, kind: 'radar' },
  aesa: { en: 'Fixed 4-face AESA radar', ko: '고정식 4면 AESA 레이더', w: 28, kw: 650, crew: 6, len: 0, h: 2.5, kind: 'aesa' },
  spy: { en: '4 radar faces on the deckhouse + tripod mast', ko: '상부구조 4면 레이더 + 삼각 마스트', w: 60, kw: 900, crew: 12, len: 0, h: 1.5, kind: 'spy' },
  navrad: { en: 'Navigation radar only', ko: '항해 레이더만', w: 0.4, kw: 4, crew: 0, len: 0, h: 0.6, kind: 'nav', small: true },
  eoir: { en: 'Electro-optical director', ko: '전자광학 추적 장비', w: 0.6, kw: 3, crew: 1, len: 1.5, h: 0.6, kind: 'eoir', small: true },
  sonarH: { en: 'Hull-mounted sonar', ko: '선체 고정 소나', w: 22, kw: 110, crew: 3, len: 0, h: 0, kind: 'sonar' },
  sonarT: { en: 'Towed array sonar', ko: '예인 소나', w: 26, kw: 90, crew: 3, len: 6, h: 0.8, kind: 'towed' },
  sonarHT: { en: 'Hull + towed sonar', ko: '선체 + 예인 소나', w: 48, kw: 200, crew: 5, len: 6, h: 0.5, kind: 'sonarboth' },
  // aviation and boats
  heli: { en: 'Helicopter deck + hangar', ko: '헬기 갑판 + 격납고', w: 130, kw: 80, crew: 18, len: 34, h: 3.0, kind: 'heli' },
  helideck: { en: 'Helicopter deck only', ko: '헬기 갑판만', w: 40, kw: 20, crew: 4, len: 20, h: 0.5, kind: 'helideck' },
  uav: { en: 'UAV deck + small hangar', ko: '무인기 갑판 + 소형 격납고', w: 25, kw: 25, crew: 4, len: 14, h: 1.8, kind: 'uav' },
  rhib: { en: 'Boats (RHIB) ×2', ko: '고속 단정 ×2', w: 7, kw: 10, crew: 0, len: 9, h: 2.0, kind: 'rhib' },
  tt3: { en: 'Torpedo tubes ×2 triple', ko: '어뢰 발사관 3연장 ×2', w: 5, kw: 6, crew: 1, len: 3, h: 0.8, kind: 'tt' },
  decoy: { en: 'Decoy launchers ×4', ko: '기만체 발사대 ×4', w: 2, kw: 3, crew: 0, len: 2, h: 0.5, kind: 'decoy' },
  bay: { en: 'Mission bay (2 containers)', ko: '임무 모듈 공간 (컨테이너 2개)', w: 40, kw: 50, crew: 4, len: 14, h: 1.3, kind: 'bay' }
};

// slots: where each item may go. 'x' is the fraction of length, filled in per design by the layout.
export const SLOTS = [
  { id: 'A', en: 'Fore deck (A)', ko: '앞갑판 (A)', opts: ['none', 'gun127', 'gun76', 'gun57', 'gun40', 'rws30', 'rws12', 'ram', 'vls16', 'vls32'] },
  { id: 'B', en: 'Raised deck before bridge (B)', ko: '함교 앞 상갑판 (B)', opts: ['none', 'vls16', 'vls32', 'vls48', 'vls64', 'ciws', 'ram', 'gun40', 'rws30', 'ssm4', 'ssm8'] },
  { id: 'BR', en: 'Bridge roof', ko: '함교 지붕', opts: ['none', 'eoir', 'ciws', 'rws30', 'rws12'] },
  { id: 'M', en: 'Mast', ko: '마스트', opts: ['navrad', 'radar2d', 'aesa', 'spy'] },
  { id: 'M1', en: 'Midships, forward', ko: '중앙부 앞', opts: ['none', 'ssm4', 'ssm8', 'vls16', 'vls32', 'ciws', 'ram', 'bay'] },
  { id: 'M2', en: 'Midships, aft', ko: '중앙부 뒤', opts: ['none', 'ssm4', 'ssm8', 'vls16', 'vls32', 'vls64', 'vls80', 'ram', 'bay'] },
  { id: 'SD', en: 'Ship sides', ko: '선측', opts: ['none', 'rhib', 'tt3', 'decoy'], multi: true },
  { id: 'H', en: 'Hangar roof', ko: '격납고 지붕', opts: ['none', 'ciws', 'ram', 'gun40', 'rws30'] },
  { id: 'AF', en: 'Aft deck', ko: '뒷갑판', opts: ['none', 'heli', 'helideck', 'uav', 'bay', 'gun76', 'gun57', 'rws30', 'vls16'] },
  { id: 'SN', en: 'Sonar', ko: '소나', opts: ['none', 'sonarH', 'sonarT', 'sonarHT'] }
];

// propulsion: t per MW (machinery group incl. shafting, gearboxes, auxiliaries), SFC g/kWh at cruise, propulsive efficiency
export const PROP = {
  codad: { en: 'Diesel (CODAD)', ko: '디젤 (CODAD)', tPerMW: 14, sfc: 205, eta: 0.62 },
  codag: { en: 'Diesel + gas turbine (CODAG)', ko: '디젤 + 가스터빈 (CODAG)', tPerMW: 9, sfc: 215, eta: 0.62 },
  cogag: { en: 'Gas turbines (COGAG)', ko: '가스터빈 (COGAG)', tPerMW: 7, sfc: 260, eta: 0.62 },
  iep: { en: 'Integrated electric', ko: '통합 전기 추진', tPerMW: 13, sfc: 210, eta: 0.6 },
  jet: { en: 'Diesel + waterjets', ko: '디젤 + 워터제트', tPerMW: 10, sfc: 210, eta: 0.62 },
  // older and larger plants for the big classes: oil-fired steam turbines and naval nuclear (no fuel oil)
  steam: { en: 'Steam turbines (oil-fired)', ko: '증기 터빈 (중유)', tPerMW: 22, sfc: 330, eta: 0.62 },
  nuclear: { en: 'Nuclear steam turbines', ko: '원자력 증기 터빈', tPerMW: 55, sfc: 0, eta: 0.62 }
};

// hull form families: section shape and plan parameters (see hull.js)
export const HULLS = {
  mono: { en: 'Monohull', ko: '단동선' },
  cat: { en: 'Catamaran', ko: '쌍동선' },
  tri: { en: 'Trimaran', ko: '삼동선' }
};

export const PAINTS = {
  haze: { en: 'Haze grey', ko: '헤이즈 그레이', hull: '#8e979f', deck: '#5b636b' },
  dark: { en: 'Dark grey', ko: '다크 그레이', hull: '#5f676e', deck: '#3d4349' },
  blue: { en: 'Blue grey', ko: '블루 그레이', hull: '#71808f', deck: '#4a5561' },
  light: { en: 'Light grey', ko: '라이트 그레이', hull: '#b5bcc2', deck: '#6b737a' },
  black: { en: 'Stealth black', ko: '스텔스 블랙', hull: '#2f3439', deck: '#25292d' }
};

// fictional starting designs
export const PRESETS = {
  usv: { en: 'Unmanned surface vessel', ko: '무인 수상정', hull: 'mono', L: 16, B: 4.4, D: 2.3, vmax: 35, vcr: 15, range: 600, prop: 'jet', crewless: true, paint: 'dark',
    eq: { A: 'rws12', BR: 'eoir', M: 'navrad', SD: [] } },
  patrol: { en: 'Coastal patrol boat', ko: '연안 경비정', hull: 'mono', L: 45, B: 8, D: 4.6, vmax: 30, vcr: 15, range: 1500, prop: 'jet', paint: 'haze',
    eq: { A: 'gun40', BR: 'eoir', M: 'radar2d', M2: 'rws12', SD: ['rhib'] } },
  corvette: { en: 'Corvette', ko: '초계함', hull: 'mono', L: 90, B: 12, D: 7.4, vmax: 28, vcr: 15, range: 4000, prop: 'codad', paint: 'haze',
    eq: { A: 'gun76', B: 'ram', BR: 'eoir', M: 'radar2d', M1: 'ssm8', SD: ['rhib', 'tt3', 'decoy'], AF: 'uav', SN: 'sonarH' } },
  frigate: { en: 'Frigate', ko: '호위함', hull: 'mono', L: 130, B: 16, D: 10, vmax: 28, vcr: 16, range: 4500, prop: 'codag', paint: 'haze',
    eq: { A: 'gun127', B: 'vls16', BR: 'eoir', M: 'aesa', M1: 'ssm8', SD: ['rhib', 'tt3', 'decoy'], H: 'ciws', AF: 'heli', SN: 'sonarHT' } },
  destroyer: { en: 'Destroyer', ko: '구축함', hull: 'mono', L: 165, B: 20, D: 12.5, vmax: 30, vcr: 18, range: 6000, prop: 'cogag', paint: 'blue',
    eq: { A: 'gun127', B: 'vls64', BR: 'ciws', M: 'aesa', M1: 'ssm8', M2: 'vls32', SD: ['rhib', 'tt3', 'decoy'], H: 'ciws', AF: 'heli', SN: 'sonarHT' } },
  trimaran: { en: 'Littoral trimaran', ko: '연안 전투 삼동선', hull: 'tri', L: 120, B: 30, D: 9, vmax: 40, vcr: 18, range: 3500, prop: 'jet', paint: 'light',
    eq: { A: 'gun57', BR: 'eoir', M: 'radar2d', M1: 'bay', H: 'ram', AF: 'heli', SD: ['rhib', 'decoy'] } },
  cat: { en: 'Fast attack catamaran', ko: '고속 쌍동 미사일정', hull: 'cat', L: 40, B: 12, D: 4.5, vmax: 38, vcr: 18, range: 1200, prop: 'jet', paint: 'black',
    eq: { A: 'gun57', BR: 'eoir', M: 'radar2d', M1: 'ssm4', SD: ['decoy'] } }
};
