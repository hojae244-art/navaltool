// Warship Builder: UI, state and wiring.
import * as THREE from 'three';
import { ITEMS, SLOTS, PROP, HULLS, PAINTS, PRESETS } from './data.js';
import { compute } from './calc.js';
import { buildShip, makeMaterials } from './models.js';
import { createScene } from './scene.js';
import { performance as perfOf, speedCurve, speedAtPower, standardTwin } from './perf.js';
import { findSizes } from './size.js';
import { MISSIONS, draft } from './quick.js';
import { CLASSES, classOf, designFor, refreshExtra, subCompute, kitOf, subPayload } from './classes.js';
import { sailing, weightChanges, BEAUFORT } from './sail.js';
import { defend, strike, plan, arms, THREATS, RAIDS, ENEMY } from './combat.js';
import { createLinesEditor, encodeLines, decodeLines } from './lines.js';
import { createFormEditor, encodeForm, decodeForm } from './formed.js';
import { CHALLENGES, judge, bests, saveBest } from './challenge.js';
import { svgSpeedPower, svgGZ } from './charts.js';

const ko = document.documentElement.lang === 'ko';
const L = (o) => (ko ? o.ko : o.en);
const $ = (id) => document.getElementById(id);
const loc = ko ? 'ko-KR' : 'en-US';
const f = (x, d = 0) => (isFinite(x) ? x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
const T = ko ? {
  disp: '만재 배수량', light: '경하 중량', draught: '흘수', power: '설치 출력', crew: '승조원', gm: '메타센터 높이 GM', fuel: '연료', endur: '항속 일수',
  fn: '프루드 수', cb: '방형계수', lwl: '수선 길이', cruise: '순항 출력', elec: '발전기', unmanned: '무인',
  checks: '점검 7개', wb: '중량 구성', groups: { struct: '선체 구조', outfit: '의장·보기', mach: '추진 기관', elec: '전기', equip: '무장·센서', special: '함종 특수 중량', accom: '거주', margin: '여유', fuel: '연료', other: '기타 재화' },
  ck: {
    sink: [(r) => `흘수 ${f(r.h.T, 2)} m, 갑판까지 여유가 충분합니다.`, (r) => `과적: 흘수 ${f(r.h.T, 2)} m가 갑판에 너무 가깝습니다. 선체를 키우거나 장비를 줄이세요.`],
    freeboard: [(r, c) => `건현 ${f(r.freeboard, 2)} m (최소 ${f(c.val, 2)} m)`, (r, c) => `건현 ${f(r.freeboard, 2)} m가 최소 ${f(c.val, 2)} m보다 낮습니다. 깊이(D)를 늘리세요.`],
    gm: [(r, c) => c.warn ? `GM ${f(r.GM, 2)} m: 너무 커서 횡동요가 빠르고 거칠 수 있습니다.` : `GM ${f(r.GM, 2)} m (최소 ${f(c.val, 2)} m)`, (r, c) => `GM ${f(r.GM, 2)} m가 최소 ${f(c.val, 2)} m보다 작습니다. 폭을 늘리거나 높은 곳의 장비를 줄이세요.`],
    power: [(r, c) => c.warn ? `출력 밀도 ${f(r.kwPerT, 1)} kW/t: 높음, 큰 기관실이 필요합니다.` : `출력 밀도 ${f(r.kwPerT, 1)} kW/t`, (r) => `출력 밀도 ${f(r.kwPerT, 1)} kW/t: 비현실적으로 높습니다. 최고 속력을 낮추세요.`],
    speed: [(r, c) => c.warn ? `프루드 수 ${f(r.Fn, 2)}: 저항 혹(hump) 구간이라 출력이 급증합니다.` : `프루드 수 ${f(r.Fn, 2)}`, (r) => `프루드 수 ${f(r.Fn, 2)}: 이 길이의 배수량형 단동선에는 너무 빠릅니다. 다동선이나 활주형이 필요합니다.`],
    aviation: [(r, c) => c.val && c.val !== 'none' ? '항공 시설 크기가 선체에 맞습니다.' : '항공 시설 없음', (r, c) => c.val === 'heli' ? '헬기 갑판과 격납고는 길이 90 m, 폭 12.5 m 이상이 필요합니다.' : c.val === 'helideck' ? '헬기 갑판은 길이 70 m 이상이 필요합니다.' : '무인기 갑판은 길이 38 m 이상이 필요합니다.'],
    fuel: [(r, c) => `연료가 배수량의 ${f(c.val * 100, 1)}%${c.warn ? ' (많은 편)' : ''}`, (r, c) => `연료가 배수량의 ${f(c.val * 100, 1)}%: 너무 많습니다. 항속 거리나 순항 속력을 줄이세요.`]
  },
  X: {
    space: [(r, c) => `갑판 공간: ${f(c.val.need)} m / 약 ${f(c.val.avail)} m 사용`, (r, c) => `갑판 공간 부족: 장비에 ${f(c.val.need)} m가 필요한데 약 ${f(c.val.avail)} m뿐입니다. 배를 늘리거나 장비를 줄이세요.`],
    layout: [() => '갑판 배치: 겹치는 장비 없음', (r, c) => `${c.val} 3D에서 끌어서 옮기거나 "자동 배치"를 누르세요.`],
    imo: [() => '큰 각도 복원성(GZ)이 IMO 기준 6개를 모두 만족합니다.', (r, c) => `큰 각도 복원성이 IMO 기준을 못 맞춥니다: ${c.val}. 폭이나 깊이를 늘리세요.`]
  },
  shortX: { space: '갑판 공간 부족', layout: '장비 겹침', imo: 'IMO 복원성 미달' },
  where: { house: '상부구조', hangar: '격납고', flight: '비행갑판', edge: '갑판 밖' },
  imoN: { a30: '0~30° 면적', a40: '0~40° 면적', a3040: '30~40° 면적', gz30: '30° 이상에서 GZ', amax: '최대 GZ 각도', gm: '초기 GM' },
  lnPlan: '수선 모양 (위에서)', lnPlanHint: '점을 위아래로 끌기', lnProf: '옆모습', lnProfHint: '선수 경사·선수 현호·선미 들림', lnBody: '정면 선도 (단면)', lnBodyHint: '점을 좌우로 끌기: 단면 비대도·플레어',
  fm: {
    Cp: '주형계수 Cp', CpTip: '배수 부피 ÷ (중앙단면 면적 × 수선 길이). 낮을수록 양 끝이 가늘어져 고속에 유리하지만 배수량이 줄어듭니다.',
    Cm: '중앙단면계수 Cm', CmTip: '중앙단면 면적 ÷ (폭 × 흘수). 클수록 빌지가 각지고 바닥이 평평해집니다.',
    lcb: '부심 위치 LCB', lcbTip: '수선 길이 중앙에서 부력 중심까지의 거리, 수선 길이의 %. 앞쪽이 +입니다. 고속선일수록 뒤쪽(−)이 유리합니다.',
    cwp: '수선면적계수 Cwp', cwpTip: '수선면 면적 ÷ (수선 길이 × 폭). 클수록 초기 복원성(BM)이 커집니다. 자동이면 단면적 곡선에 맞춰 정해집니다.',
    iE: '선수 입사각', iETip: '선수에서 설계 수선이 중심선과 이루는 반각. 자동이면 Holtrop의 추정식으로 정합니다.',
    wT: '트랜섬 폭 (수선, ×폭)', wTTip: '선미 끝 설계 수선의 폭을 최대 폭에 대한 비로 나타낸 값입니다.',
    tT: '트랜섬 잠김 (×흘수)', tTTip: '트랜섬 아래 끝이 수면 아래로 잠긴 깊이를 흘수에 대한 비로 나타낸 값입니다. 고속선일수록 큽니다.',
    flare: '플레어', auto: '자동', lock: '계수 유지 (점을 끌면 나머지가 맞춰 바뀜)',
    fit: '속력에 맞추기', clear: '끈 점 지우기', reset: '처음 값으로', csv: '오프셋 표 CSV', obj: '3D 선체 OBJ (라이노용)',
    pSac: '단면적 곡선', pSacHint: '점을 위아래로: 그 자리 부피', pPlanHint: '점을 위아래로: 수선 폭', pProfHint: '선수 경사·현호·트랜섬·선수 밑', pBodyHint: '점을 좌우로: 단면 비대도',
    dashed: '점선은 자동 선형', iEs: '입사각', colT: '목표', colD: '설계 수선', colL: '만재 흘수', Tcol: '흘수',
    cwpMiss: (v) => `이 Cp와 트랜섬으로는 Cwp를 정한 값으로 만들 수 없어 ${v}로 두었습니다. 입사각을 줄이거나 트랜섬 폭을 줄여 보세요.`,
    fitDone: (fn, cp, lcb) => `프루드 수 ${fn}에 맞춰 Cp ${cp}, LCB ${lcb}%로 바꿨습니다. 공개된 설계 지침의 일반적인 경향이라 출발점으로 쓰세요.`,
    limit: '계수를 지키면서 바꿀 수 있는 곳까지만 움직였어요. 더 바꾸려면 위의 Cp나 LCB를 직접 바꾸거나 "계수 유지"를 끄세요.',
    fairOk: '매끈함 점검: 수선 6개 모두 굴곡 없이 이어집니다.', fairBad: (w) => `매끈함 점검: ${w} 높이의 수선에 굴곡이 있습니다. 끈 점을 조금 되돌려 보세요.`
  },
  spStd2: '자동 선형', perfStd2: '자동 선형', legacy: '예전 방식',
  lnAft: '선미', lnFwd: '선수', lnStern: '선미', lnBow: '선수', lnAftSt: '선미 쪽 단면', lnFwdSt: '선수 쪽 단면',
  sp: '속력–마력 곡선', spYou: '내 함형', spStd: '표준 함형', spInst: '설치 출력', spAt: '속력', spNeed: '필요 출력', perfT: '기본 성능', perfStd: '표준 함형', perfYou: '내 함형',
  pf: { disp: '만재 배수량', T: '흘수', cb: '방형계수 Cb', cp: '주형계수 Cp', cm: '중앙단면계수 Cm', S: '침수 표면적', Pt: '최고 속력 필요 출력', vSame: '같은 엔진으로 낼 수 있는 속력', fuel: '항속에 필요한 연료', gm: 'GM', gz: '최대 GZ (각도)', roll: '횡동요 주기', imo: 'IMO 복원성', pass: '통과', fail: '미달' },
  gzT: '복원력 곡선 (GZ)', gzNote: '상부구조와 침수각은 넣지 않은 보수적 추정입니다. 군함은 해군별 기준을 따르며, 여기서는 IMO 2008 IS Code 일반 기준으로 비교합니다.', gzVan: '복원력 소실각',
  method: { holtrop: 'Holtrop–Mennen 저항 추정', blend: 'Holtrop–Mennen → 고속 경험식으로 이어 붙임', emp: '경험식 저항 추정 (다동선·고속)' },
  sz: { btn: '크기 찾기', run: '찾는 중…', none: '조건을 모두 만족하는 크기를 220 m 안에서 찾지 못했습니다. 속력이나 항속 거리를 낮추거나 장비를 줄여 보세요.', use: '이 크기로', slender: '날씬형', balanced: '균형형', stable: '안정형', uses: (d) => `기준: 최고 ${d.vmax}노트, 항속 ${f(d.range)} nm, 지금 고른 장비 (다른 탭에서 바꿀 수 있음)` },
  ch: { pick: '도전 과제를 고르세요', on: '도전 중', rules: '규칙', checks: '점검 모두 통과', score: '점수', best: '내 최고 기록', none: '기록 없음', save: '기록 저장', saved: '새 최고 기록 저장됨!', notBest: '기존 최고 기록이 더 좋습니다', share: '도전장 링크 복사', card: '점수 카드 PNG', quit: '도전 그만하기', invalid: '아직 규칙이나 점검을 못 맞췄습니다', copied: '링크 복사됨 ✓', shareText: (n, sc) => `NavalTool 함정 만들기 도전 "${n}"에서 ${sc}를 기록했어요. 이겨 보세요:` },
  dg: { tip: '3D 화면에서 장비를 끌어 앞뒤로 옮길 수 있습니다. 빨간 상자는 겹친 곳입니다.', auto: '자동 배치', sel: '선택한 장비', reset: '원래 자리', fwd: '앞으로', aft: '뒤로', done: '닫기' },
  note: '개념 설계 수준의 추정입니다. 실제 함정 설계나 특정 함정의 성능이 아닙니다.', photoOn: '사진 모드 끄기', photoOff: '사진 모드', saved: 'PNG 저장됨',
  slotsTitle: '무장·센서', sideHint: '여러 개 선택', short: { sink: '과적', freeboard: '건현 부족', gm: '복원성(GM) 부족', power: '출력 과다', speed: '속력 과다', aviation: '헬기 갑판 공간 부족', fuel: '연료 과다' }, k: { disp: '배수량', T: '흘수', P: '출력', allOk: '점검 7개 모두 통과. 결과 탭에서 자세히 보기' }
} : {
  disp: 'Full-load displacement', light: 'Lightship', draught: 'Draught', power: 'Installed power', crew: 'Crew', gm: 'Metacentric height GM', fuel: 'Fuel', endur: 'Endurance',
  fn: 'Froude number', cb: 'Block coefficient', lwl: 'Waterline length', cruise: 'Cruise power', elec: 'Generators', unmanned: 'Unmanned',
  checks: '7 checks', wb: 'Weight breakdown', groups: { struct: 'Hull structure', outfit: 'Outfit & systems', mach: 'Propulsion', elec: 'Electrical', equip: 'Weapons & sensors', special: 'Type-specific weight', accom: 'Accommodation', margin: 'Margin', fuel: 'Fuel', other: 'Other deadweight' },
  ck: {
    sink: [(r) => `Draught ${f(r.h.T, 2)} m leaves a safe margin to the deck.`, (r) => `Overloaded: draught ${f(r.h.T, 2)} m is too close to the deck. Make the hull bigger or remove equipment.`],
    freeboard: [(r, c) => `Freeboard ${f(r.freeboard, 2)} m (min. ${f(c.val, 2)} m)`, (r, c) => `Freeboard ${f(r.freeboard, 2)} m is below ${f(c.val, 2)} m. Increase the depth D.`],
    gm: [(r, c) => c.warn ? `GM ${f(r.GM, 2)} m: very stiff, rolling will be quick and violent.` : `GM ${f(r.GM, 2)} m (min. ${f(c.val, 2)} m)`, (r, c) => `GM ${f(r.GM, 2)} m is below ${f(c.val, 2)} m. Widen the hull or move weight lower.`],
    power: [(r, c) => c.warn ? `Power density ${f(r.kwPerT, 1)} kW/t: high, needs a big machinery space.` : `Power density ${f(r.kwPerT, 1)} kW/t`, (r) => `Power density ${f(r.kwPerT, 1)} kW/t is unrealistic. Lower the top speed.`],
    speed: [(r, c) => c.warn ? `Froude number ${f(r.Fn, 2)}: hump region, power climbs steeply.` : `Froude number ${f(r.Fn, 2)}`, (r) => `Froude number ${f(r.Fn, 2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],
    aviation: [(r, c) => c.val && c.val !== 'none' ? 'Aviation facilities fit the hull.' : 'No aviation facilities', (r, c) => c.val === 'heli' ? 'A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.' : c.val === 'helideck' ? 'A helicopter deck needs at least 70 m length.' : 'A UAV deck needs at least 38 m length.'],
    fuel: [(r, c) => `Fuel is ${f(c.val * 100, 1)}% of displacement${c.warn ? ' (on the heavy side)' : ''}`, (r, c) => `Fuel is ${f(c.val * 100, 1)}% of displacement, too much. Reduce range or cruise speed.`]
  },
  X: {
    space: [(r, c) => `Deck space: ${f(c.val.need)} of about ${f(c.val.avail)} m used`, (r, c) => `Not enough deck: the equipment needs ${f(c.val.need)} m but only about ${f(c.val.avail)} m is free. Lengthen the ship or remove items.`],
    layout: [() => 'Deck layout: nothing overlaps', (r, c) => `${c.val} Drag it on the 3D ship or press "Auto-arrange".`],
    imo: [() => 'Large-angle stability (GZ) meets all 6 IMO criteria.', (r, c) => `Large-angle stability fails the IMO criteria: ${c.val}. Add beam or depth.`]
  },
  shortX: { space: 'not enough deck', layout: 'items overlap', imo: 'fails IMO stability' },
  where: { house: 'the deckhouse', hangar: 'the hangar', flight: 'the flight deck', edge: 'the deck edge' },
  imoN: { a30: 'area 0–30°', a40: 'area 0–40°', a3040: 'area 30–40°', gz30: 'GZ at 30° or more', amax: 'angle of max. GZ', gm: 'initial GM' },
  lnPlan: 'Waterline (top view)', lnPlanHint: 'drag the dots up or down', lnProf: 'Profile (side view)', lnProfHint: 'bow rake, sheer, stern rise', lnBody: 'Body plan (sections)', lnBodyHint: 'drag sideways: section fullness and flare',
  fm: {
    Cp: 'Prismatic coefficient Cp', CpTip: 'Displaced volume ÷ (midship area × waterline length). Lower means finer ends, better at high speed, but less displacement.',
    Cm: 'Midship coefficient Cm', CmTip: 'Midship section area ÷ (beam × draught). Higher means a harder bilge and a flatter bottom.',
    lcb: 'Centre of buoyancy LCB', lcbTip: 'Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (−).',
    cwp: 'Waterplane coefficient Cwp', cwpTip: 'Waterplane area ÷ (waterline length × beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.',
    iE: 'Entrance half-angle', iETip: 'Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.',
    wT: 'Transom width (waterline, × beam)', wTTip: 'Width of the design waterline at the transom, as a fraction of the beam.',
    tT: 'Transom immersion (× draught)', tTTip: 'How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.',
    flare: 'Flare', auto: 'auto', lock: 'Keep coefficients (dragging a dot re-solves the rest)',
    fit: 'Fit to speed', clear: 'Clear dragged dots', reset: 'Start values', csv: 'Offset table CSV', obj: '3D hull OBJ (for Rhino)',
    pSac: 'Sectional-area curve', pSacHint: 'drag up or down: volume there', pPlanHint: 'drag up or down: waterline width', pProfHint: 'bow rake, sheer, transom, forefoot', pBodyHint: 'drag sideways: section fullness',
    dashed: 'dashed: automatic hull', iEs: 'Entrance', colT: 'Target', colD: 'Design WL', colL: 'Loaded', Tcol: 'Draught',
    cwpMiss: (v) => `This Cp and transom cannot reach the Cwp you set, so it is ${v}. Try a smaller entrance angle or a narrower transom.`,
    fitDone: (fn, cp, lcb) => `Set Cp ${cp} and LCB ${lcb}% for Froude number ${fn}. These follow general trends in published design guidance; use them as a starting point.`,
    limit: 'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',
    fairOk: 'Fairness check: all 6 waterlines run without a wiggle.', fairBad: (w) => `Fairness check: the waterline at ${w} wiggles. Move a dragged dot back a little.`
  },
  spStd2: 'Automatic hull', perfStd2: 'Automatic hull', legacy: 'older hull',
  lnAft: 'Stern', lnFwd: 'Bow', lnStern: 'Stern', lnBow: 'Bow', lnAftSt: 'aft sections', lnFwdSt: 'forward sections',
  sp: 'Speed–power curve', spYou: 'Your lines', spStd: 'Standard lines', spInst: 'Installed power', spAt: 'Speed', spNeed: 'Power needed', perfT: 'Basic performance', perfStd: 'Standard', perfYou: 'Your lines',
  pf: { disp: 'Full-load displacement', T: 'Draught', cb: 'Block coefficient Cb', cp: 'Prismatic coefficient Cp', cm: 'Midship coefficient Cm', S: 'Wetted surface', Pt: 'Power for top speed', vSame: 'Speed with the same engines', fuel: 'Fuel for the range', gm: 'GM', gz: 'Max. GZ (angle)', roll: 'Roll period', imo: 'IMO stability', pass: 'pass', fail: 'fail' },
  gzT: 'Righting-arm curve (GZ)', gzNote: 'Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.', gzVan: 'vanishing angle',
  method: { holtrop: 'Holtrop–Mennen resistance', blend: 'Holtrop–Mennen blended into a high-speed empirical model', emp: 'empirical resistance (multihull / high speed)' },
  sz: { btn: 'Find sizes', run: 'Searching…', none: 'No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.', use: 'Use this size', slender: 'Slender', balanced: 'Balanced', stable: 'Stable', uses: (d) => `Uses: top speed ${d.vmax} kn, range ${f(d.range)} nm and the equipment you picked (change them in the other tabs)` },
  ch: { pick: 'Pick a challenge', on: 'Challenge on', rules: 'Rules', checks: 'All design checks pass', score: 'Score', best: 'My best', none: 'no record yet', save: 'Save my score', saved: 'New best saved!', notBest: 'Your earlier best is better', share: 'Copy challenge link', card: 'Score card PNG', quit: 'Leave challenge', invalid: 'Rules or checks not met yet', copied: 'Link copied ✓', shareText: (n, sc) => `I scored ${sc} in the "${n}" challenge on NavalTool Warship Builder. Beat it:` },
  dg: { tip: 'Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.', auto: 'Auto-arrange', sel: 'Selected', reset: 'Standard spot', fwd: 'Forward', aft: 'Aft', done: 'Close' },
  note: 'Concept-stage estimate. Not the design or performance of any real ship.', photoOn: 'Exit photo mode', photoOff: 'Photo mode', saved: 'PNG saved',
  slotsTitle: 'Weapons & sensors', sideHint: 'pick any', short: { sink: 'overloaded', freeboard: 'low freeboard', gm: 'low stability (GM)', power: 'too much power', speed: 'too fast', aviation: 'no room for aviation', fuel: 'too much fuel' }, k: { disp: 'displacement', T: 'draught', P: 'power', allOk: 'All 7 checks pass. See Results for details' }
};

// ---------- state ----------
const MOVABLE = ['A', 'B', 'M1', 'M2', 'AF'];
let chal = null; // active challenge id
const FIELDS = ['hull', 'L', 'B', 'D', 'vmax', 'vcr', 'range', 'prop', 'paint', 'name', 'num'];
let d = JSON.parse(JSON.stringify(PRESETS.frigate));
d.name = ko ? '한바다' : 'Sea Guardian'; d.num = '151'; d.hv = 2;
// ids of the types and designs in links made before they were renamed
const OLD_IDS = { aegis: ['dd', { sejong: 'dda', burke: 'ddb' }], frigate: ['frigate', { daegu: 'ff' }], carrier: ['carrier', { nimitz: 'cva', ford: 'cvb' }], lhd: ['lhd', { dokdo: 'lha', wasp: 'lhb' }], sub: ['sub', { kss3: 'ss' }], bb: ['bb', { iowa: 'bba', yamato: 'bbb' }] };
function classAlias(cl, cv) { const o = OLD_IDS[cl]; if (o && o[1][cv]) return [o[0], o[1][cv]]; return [cl, cv]; }
function readHash() {
  if (location.hash.length < 3) return false;
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.has('p') && PRESETS[p.get('p')]) d = JSON.parse(JSON.stringify(PRESETS[p.get('p')]));
  // a ship type: start from its draft so the type's own weights and hull form come back too (older links used other ids)
  const [cl, cv] = classAlias(p.get('cls'), p.get('cv'));
  if (cl && CLASSES[cl] && CLASSES[cl].variants[cv]) {
    d = designFor(cl, cv);
    const K = CLASSES[cl].variants[cv].kit || {};
    (p.get('kt') || '').split('.').forEach((t) => { const [g, v] = t.split('-'); if (K[g] && K[g].opts[v]) d.kit[g] = v; });
  }
  // slot B is stored as sB (older links used B for both the beam and the slot: a number is the beam)
  FIELDS.forEach((k) => { if (!p.has(k)) return; const v = ['hull', 'prop', 'paint', 'name', 'num'].includes(k) ? p.get(k) : +p.get(k); if (typeof v === 'string' || isFinite(v)) d[k] = v; });
  d.crewless = p.get('u') === '1';
  if (!p.has('name')) d.name = ko ? '한바다' : 'Sea Guardian';
  if (!p.has('num')) d.num = '151';
  d.eq = {};
  const sk = (id) => (id === 'B' ? 'sB' : id);
  SLOTS.forEach((s) => { const k = p.has(sk(s.id)) ? sk(s.id) : s.id; if (p.has(k) && !(s.id === 'B' && k === 'B' && isFinite(+p.get(k)))) d.eq[s.id] = s.multi ? p.get(k).split('.').filter(Boolean) : p.get(k); });
  const ln = decodeLines(p.get('ln')); if (ln) d.lines = ln; else delete d.lines;
  // hv=2: generated hull form (hf = its parameters). Links saved before it existed have no hv and keep the older hull.
  d.hv = p.get('hv') === '2' ? 2 : 1;
  const hf = decodeForm(p.get('hf')); if (hf && d.hv === 2) d.form = hf; else if (!d.cls) delete d.form;
  if (d.hv === 2) delete d.lines;
  d.off = {};
  (p.get('o') || '').split('_').forEach((t) => { const m = t.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/); if (m && MOVABLE.includes(m[1])) d.off[m[1]] = +m[2]; });
  if (p.has('ch') && CHALLENGES[p.get('ch')]) chal = p.get('ch');
  return true;
}
function writeHash() {
  const p = new URLSearchParams();
  FIELDS.forEach((k) => p.set(k, d[k] ?? ''));
  if (d.crewless) p.set('u', '1');
  SLOTS.forEach((s) => { const v = d.eq[s.id]; if (v && (!Array.isArray(v) || v.length)) p.set(s.id === 'B' ? 'sB' : s.id, Array.isArray(v) ? v.join('.') : v); });
  if (d.hv === 2) { p.set('hv', '2'); if (d.form) p.set('hf', encodeForm(d.form)); } else if (d.lines) p.set('ln', encodeLines(d.lines));
  const o = Object.entries(d.off || {}).filter(([, v]) => Math.abs(v) > 0.05).map(([k, v]) => k + (Math.round(v * 10) / 10)).join('_');
  if (o) p.set('o', o);
  if (chal) p.set('ch', chal);
  if (d.cls) { p.set('cls', d.cls); p.set('cv', d.cv); const kt = Object.entries(d.kit || {}).map(([g, v]) => g + '-' + v).join('.'); if (kt) p.set('kt', kt); }
  history.replaceState(null, '', '#' + p.toString());
}

// ---------- form ----------
function fillSelect(el, obj) { el.innerHTML = Object.entries(obj).map(([k, v]) => `<option value="${k}">${L(v)}</option>`).join(''); }
fillSelect($('hull'), HULLS); fillSelect($('prop'), PROP); fillSelect($('paint'), PAINTS);
$('presets').innerHTML = Object.entries(PRESETS).map(([k, v]) => `<button type="button" data-p="${k}">${L(v)}</button>`).join('');
$('slots').innerHTML = SLOTS.map((s) => s.multi
  ? `<div class="wb-slot"><label>${L(s)} <span class="hint">· ${T.sideHint}</span></label><div class="wb-checks">${s.opts.filter((o) => o !== 'none').map((o) => `<label class="ck"><input type="checkbox" data-slot="${s.id}" value="${o}"> ${L(ITEMS[o])}</label>`).join('')}</div></div>`
  : `<div class="wb-slot"><label for="s_${s.id}">${L(s)}</label><select id="s_${s.id}" data-slot="${s.id}">${s.opts.map((o) => `<option value="${o}">${L(ITEMS[o])}</option>`).join('')}</select></div>`).join('');

const RANGES = { L: [12, 340, 1], B: [3, 45, 0.1], D: [1.5, 32, 0.1], vmax: [10, 50, 1], vcr: [6, 30, 1], range: [200, 10000, 100] };
function toForm() {
  FIELDS.forEach((k) => { const el = $(k); if (el) el.value = d[k] ?? ''; const o = $(k + 'Out'); if (o) o.textContent = f(+d[k], RANGES[k] && RANGES[k][2] < 1 ? 1 : 0); });
  $('crewless').checked = !!d.crewless;
  SLOTS.forEach((s) => {
    if (s.multi) document.querySelectorAll(`[data-slot="${s.id}"]`).forEach((c) => { c.checked = (d.eq[s.id] || []).includes(c.value); });
    else { const el = $('s_' + s.id); el.value = d.eq[s.id] || s.opts[0]; }
  });
  const hangar = $('s_H').closest('.wb-slot'); hangar.hidden = !['heli', 'uav'].includes(d.eq.AF);
}
function fromForm() {
  FIELDS.forEach((k) => { const el = $(k); if (!el) return; d[k] = ['hull', 'prop', 'paint', 'name', 'num'].includes(k) ? el.value : +el.value; const o = $(k + 'Out'); if (o) o.textContent = f(+d[k], RANGES[k] && RANGES[k][2] < 1 ? 1 : 0); });
  if (d.vcr > d.vmax) { d.vcr = d.vmax; $('vcr').value = d.vcr; }
  d.crewless = $('crewless').checked;
  d.eq = {};
  SLOTS.forEach((s) => {
    if (s.multi) d.eq[s.id] = [...document.querySelectorAll(`[data-slot="${s.id}"]:checked`)].map((c) => c.value);
    else d.eq[s.id] = $('s_' + s.id).value;
  });
  $('s_H').closest('.wb-slot').hidden = !['heli', 'uav'].includes(d.eq.AF);
}

// ---------- results ----------
const COLS = { struct: '#1d4e89', outfit: '#5b8fc7', mach: '#0e9aa7', elec: '#7cc6cc', equip: '#c2410c', special: '#7c3aed', accom: '#f4b942', margin: '#94a3b8', fuel: '#334155', other: '#cbd5e1' };
const slotName = (id) => { const sl = SLOTS.find((q) => q.id === id); return sl ? L(sl) : id; };
const ckText = (c, r) => (T.ck[c.id] || T.X[c.id])[c.ok ? 0 : 1](r, c);
const ckShort = (c) => T.short[c.id] || T.shortX[c.id];
let lastPerf = null, lastTwin = null, spCurves = null;
function perfBlock(r, P, twin) {
  const lab = { x: 'kn', y: 'MW', title: T.sp, inst: T.spInst + ' ' + f(r.Pinst / 1000, 1) + ' MW' };
  const vTop = Math.max(d.vmax * 1.2, d.vmax + 4);
  spCurves = [{ pts: speedCurve(d, r, vTop), cls: 'c-you' }];
  if (twin) spCurves.unshift({ pts: speedCurve(d, twin.r, vTop), cls: 'c-std' });
  const ch = svgSpeedPower(spCurves, { inst: r.Pinst, vcr: d.vcr, vmax: d.vmax }, lab);
  const stdName = d.hv === 2 ? T.spStd2 : T.spStd;
  let h = `<h3>${T.sp}</h3><div class="wb-legend">${twin ? `<span><i style="background:#94a3b8"></i>${stdName}</span>` : ''}<span><i style="background:#0e9aa7"></i>${T.spYou}</span><span><i style="background:#c2410c"></i>${T.spInst}</span></div>`;
  h += `<div class="wb-chartbox" id="spBox">${ch.svg}</div>`;
  h += `<label class="wb-read">${T.spAt} <b id="spV">${f(d.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(vTop)}" step="0.5" value="${d.vmax}"> <span id="spOut"></span></label>`;
  h += `<p class="hint">${T.method[r.rMax.method] || ''}</p>`;
  // performance table
  const row = (k, a, b) => `<tr><th>${k}</th>${twin ? `<td>${b}</td>` : ''}<td><b>${a}</b></td></tr>`;
  const t = twin;
  const ok = (st) => (st.imo.pass ? `<span class="wb-ok">✓ ${T.pf.pass}</span>` : `<span class="wb-bad">✕ ${T.pf.fail}</span>`);
  h += `<h3>${T.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${t ? `<th>${d.hv === 2 ? T.perfStd2 : T.perfStd}</th>` : ''}<th>${t ? T.perfYou : ''}</th></tr></thead><tbody>`;
  h += row(T.pf.disp, f(r.disp) + ' t', t && f(t.r.disp) + ' t');
  h += row(T.pf.T, f(r.h.T, 2) + ' m', t && f(t.r.h.T, 2) + ' m');
  h += row(T.pf.cb, f(P.coefs.Cb, 3), t && f(t.coefs.Cb, 3));
  h += row(T.pf.cp, f(P.coefs.Cp, 3), t && f(t.coefs.Cp, 3));
  h += row(T.pf.cm, f(P.coefs.Cm, 3), t && f(t.coefs.Cm, 3));
  h += row(T.pf.S, f(r.h.S) + ' m²', t && f(t.r.h.S) + ' m²');
  h += row(T.pf.Pt, f(r.Pinst / 1000, 1) + ' MW', t && f(t.r.Pinst / 1000, 1) + ' MW');
  if (t) h += row(T.pf.vSame, f(speedAtPower(d, r, t.r.Pinst), 1) + ' kn', f(d.vmax, 1) + ' kn');
  h += row(T.pf.fuel, f(r.fuel) + ' t', t && f(t.r.fuel) + ' t');
  h += row(T.pf.gm, f(r.GM, 2) + ' m', t && f(t.r.GM, 2) + ' m');
  h += row(T.pf.gz, `${f(P.st.imo.maxGz, 2)} m (${f(P.st.imo.maxDeg)}°)`, t && `${f(t.st.imo.maxGz, 2)} m (${f(t.st.imo.maxDeg)}°)`);
  h += row(T.pf.roll, f(P.roll, 1) + ' s', t && f(t.roll, 1) + ' s');
  h += row(T.pf.imo, ok(P.st), t && ok(t.st));
  h += '</tbody></table>';
  return h;
}
function gzBlock(r, P) {
  const imo = P.st.imo;
  let h = `<h3>${T.gzT} ${imo.pass ? '<span class="wb-ok">✓</span>' : '<span class="wb-bad">✕</span>'}</h3>`;
  h += `<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>`;
  h += `<div class="wb-chartbox">${svgGZ(P.st.gz, r.GM, imo, { x: '°', y: 'GZ m', title: T.gzT })}</div><ul class="wb-checklist wb-imo">`;
  imo.items.forEach((q) => { h += `<li class="${q.ok ? 'ok' : 'bad'}">${T.imoN[q.id]}: <b>${f(q.val, q.d)} ${q.unit}</b> (≥ ${f(q.min, q.d)})</li>`; });
  h += `</ul><p class="hint">${imo.vanish ? T.gzVan + ' ' + f(imo.vanish) + '° · ' : ''}${T.gzNote}</p>`;
  return h;
}
function showResults(r, P, twin) {
  const st = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  const n = r.checks.length;
  let h = '<div class="grid kpis">' + st(f(r.disp) + ' t', T.disp, true) + st(f(r.h.T, 2) + ' m', T.draught) + st(f(r.Pinst / 1000, 1) + ' MW', T.power) +
    st(d.crewless ? T.unmanned : f(r.crew), T.crew) + st(f(r.GM, 2) + ' m', T.gm) + st(f(r.fuel) + ' t', T.fuel) + '</div>';
  h += `<p class="hint" style="margin-top:8px">${T.light} ${f(r.light)} t · ${T.cb} ${f(r.Cb, 3)} · ${T.lwl} ${f(r.h.Lwl, 1)} m · ${T.fn} ${f(r.Fn, 2)} · ${T.cruise} ${f(r.Pcr / 1000, 2)} MW · ${T.elec} ${r.nGen} × ${f(r.genEach)} kW · ${T.endur} ${f(r.endurance, 1)}</p>`;
  const fails = r.checks.filter((c) => !c.ok).length;
  const ckTitle = ko ? `점검 ${n}개` : `${n} checks`;
  h += `<h3>${ckTitle} ${fails ? `<span class="wb-bad">✕ ${fails}</span>` : '<span class="wb-ok">✓</span>'}</h3><ul class="wb-checklist">`;
  r.checks.forEach((c) => { h += `<li class="${c.ok ? (c.warn ? 'warn' : 'ok') : 'bad'}">${ckText(c, r)}</li>`; });
  h += '</ul>';
  if (P) h += perfBlock(r, P, twin) + gzBlock(r, P);
  const G = { struct: r.W.struct, outfit: r.W.outfit, mach: r.W.mach, elec: r.W.elec, equip: r.W.equip, special: r.W.special || 0, accom: r.W.accom, margin: r.W.margin, fuel: r.dwt.fuel, other: r.dw - r.dwt.fuel };
  if (!G.special) delete G.special;
  const tot = Object.values(G).reduce((a, b) => a + b, 0);
  h += `<h3>${T.wb}</h3><div class="wb-bar">` + Object.entries(G).map(([k, v]) => `<span style="width:${(v / tot) * 100}%;background:${COLS[k]}" title="${T.groups[k]}: ${f(v)} t"></span>`).join('') + '</div>';
  h += '<div class="wb-legend">' + Object.entries(G).map(([k, v]) => `<span><i style="background:${COLS[k]}"></i>${T.groups[k]} <b>${f(v)} t</b></span>`).join('') + '</div>';
  h += `<p class="hint">${T.note}</p>`;
  $('out').innerHTML = h;
  wireSpeedReader(r, twin);
  // Always-visible summary above the tabs: key numbers and the first problem to fix.
  const bad = r.checks.find((c) => !c.ok);
  const kp = (v, l) => `<span><b>${v}</b>${l}</span>`;
  const allOk = ko ? `점검 ${n}개 모두 통과. 결과 탭에서 자세히 보기` : `All ${n} checks pass. See Results for details`;
  $('kpi').innerHTML = '<div class="wb-kpis">' + kp(f(r.disp) + ' t', T.k.disp) + kp(f(r.h.T, 2) + ' m', T.k.T) + kp(f(r.Pinst / 1000, 1) + ' MW', T.k.P) + kp(f(r.GM, 2) + ' m', 'GM') + '</div>' +
    (bad ? `<div class="wb-fix bad">✕ ${ckText(bad, r)}</div>` : `<div class="wb-fix ok">✓ ${allOk}</div>`);
  const okN = r.checks.filter((c) => c.ok).length;
  $('badge').innerHTML = `<b>${escapeHtml(d.name || '')}${d.num ? ' · ' + escapeHtml(d.num) : ''}</b><span>${f(r.disp)} t · ${f(d.L)} m · ${f(d.vmax)} kn · <em class="${okN === n ? 'ok' : 'bad'}">${okN === n ? '✓' : '✕'} ${okN}/${n}</em></span>` + (bad ? `<i class="wb-bfix">✕ ${ckShort(bad)}</i>` : '');
  showChallenge(r);
}
function wireSpeedReader(r, twin) {
  const rg = $('spR'); if (!rg || !spCurves) return;
  const box = $('spBox'), svg = box.querySelector('svg');
  const vmaxC = spCurves[0].pts[spCurves[0].pts.length - 1].v;
  const at = (pts, v) => { let i = 0; while (i < pts.length - 2 && pts[i + 1].v < v) i++; const a = pts[i], b = pts[i + 1]; return a.P + ((b.P - a.P) * (v - a.v)) / (b.v - a.v); };
  const upd = () => {
    const v = +rg.value; $('spV').textContent = f(v, 1);
    const you = at(spCurves[spCurves.length - 1].pts, v), std = twin ? at(spCurves[0].pts, v) : null;
    $('spOut').innerHTML = `${T.spNeed} <b>${f(you / 1000, 1)} MW</b>` + (std != null ? ` · ${d.hv === 2 ? T.spStd2 : T.spStd} ${f(std / 1000, 1)} MW` : '');
    const ch = svgSpeedPower(spCurves, { inst: r.Pinst, vcr: d.vcr, vmax: d.vmax }, { x: '', y: '', title: '', inst: '' });
    const dot = svg.querySelector('.c-dot'), dot2 = svg.querySelector('.c-dot2');
    dot.setAttribute('cx', ch.X(Math.min(v, vmaxC))); dot.setAttribute('cy', ch.Y(you / 1000));
    if (std != null) { dot2.setAttribute('cx', ch.X(Math.min(v, vmaxC))); dot2.setAttribute('cy', ch.Y(std / 1000)); }
  };
  rg.addEventListener('input', upd); upd();
}
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

// ---------- 3D ----------
const host = $('view');
let S3 = null, mats = null, matsKey = '', shipObj = null, lastR = null;
try { S3 = createScene(host, host.dataset.root || '../'); } catch (e) { host.classList.add('nogl'); }

function placeShip(r) {
  if (!S3) return null;
  if (matsKey !== d.paint) { mats = makeMaterials(d.paint, PAINTS); matsKey = d.paint; }
  shipObj = buildShip(d, r, mats);
  S3.setShip(shipObj, { L: d.L, B: d.B, D: d.D, T: r.h.T });
  if (selSlot) markSel();
  renderFx();
  return shipObj;
}
// short scenes on the ship: helicopter or drone take-off and landing, gun firing, missile launch, boat launch
const FXT = ko
  ? { title: '체험', heliUp: '헬기 이함', heliDown: '헬기 착함', droneUp: '드론 이륙', droneDown: '드론 착륙', gun: '함포 사격', vls: '미사일 발사', boat: '단정 진수', reset: '처음으로' }
  : { title: 'Try it', heliUp: 'Helicopter take-off', heliDown: 'Land helicopter', droneUp: 'Drone take-off', droneDown: 'Land drone', gun: 'Fire gun', vls: 'Launch missile', boat: 'Launch boat', reset: 'Reset' };
const fxBar = $('fxBar');
function renderFx() {
  if (!fxBar || !S3) return;
  const a = S3.fxAvail(), f = S3.fx, b = [];
  if (a.heli) b.push(['heli', a.drone ? (f.air ? FXT.droneDown : FXT.droneUp) : f.air ? FXT.heliDown : FXT.heliUp]);
  if (a.gun) b.push(['gun', FXT.gun]);
  if (a.vls) b.push(['vls', FXT.vls]);
  if (a.boat) b.push(['boat', FXT.boat, f.boatOut]);
  if (!b.length) { fxBar.hidden = true; fxBar.innerHTML = ''; return; }
  b.push(['reset', FXT.reset]);
  fxBar.hidden = false;
  fxBar.innerHTML = `<span>${FXT.title}</span>` + b.map(([k, t, off]) => `<button type="button" data-fx="${k}"${off ? ' disabled' : ''}>${t}</button>`).join('');
}
if (fxBar) fxBar.addEventListener('click', (e) => {
  const bt = e.target.closest('[data-fx]'); if (!bt || !S3) return;
  S3.play(bt.dataset.fx); renderFx();
  if (window.ntTrack) window.ntTrack('wb_fx_' + bt.dataset.fx);
});
function layoutCheck(r, ship) {
  r.checks = r.checks.filter((c) => c.id !== 'layout');
  if (!ship) return;
  const cf = ship.userData.conflicts || [];
  const what = (b) => (b.startsWith('item:') ? slotName(b.slice(5)) : T.where[b] || b);
  const msg = cf.length ? cf.slice(0, 1).map((c) => (ko ? `${slotName(c.slot)} ↔ ${c.bad.map(what).join(', ')} 겹침.` : `${slotName(c.slot)} clashes with ${c.bad.map(what).join(', ')}.`)).join(' ') : '';
  r.checks.push({ id: 'layout', ok: !cf.length, val: msg, warn: false });
}

let firstView = true;
function rebuild() {
  const K = classOf(d);
  if (K) refreshExtra(d);
  showTypeNote(K);
  if (K && K.v.type === 'sub') { rebuildSub(K); return; }
  const r = compute(d);
  lastR = r;
  d._T = r.h.T;
  // large-angle stability as a check, plus the performance card (and the standard-lines twin when lines are drawn)
  const P = perfOf(d, r);
  const bad = P.st.imo.items.filter((q) => !q.ok).map((q) => T.imoN[q.id]).join(', ');
  r.checks.push({ id: 'imo', ok: P.st.imo.pass, val: bad, warn: false });
  d._Td = r.Td;
  let twin = null;
  const edited = d.hv === 2 ? !!d.form : !!d.lines;
  if (edited) { const tr = standardTwin(d); twin = perfOf(Object.assign({}, d, { lines: undefined, form: undefined }), tr); }
  lastPerf = P; lastTwin = twin;
  const ship = placeShip(r);
  layoutCheck(r, ship);
  lastSail = sailing(d, r, { Pref: base ? base.r.Pinst : r.Pinst, bf: SB.bf, top: ship ? ship.userData.mastTop : d.D + 10, st: P.st });
  if (!base) base = { d: JSON.parse(JSON.stringify(d)), r, s: lastSail, wind: { bf: SB.bf, h: lastSail.heelWind } };
  renderKit(); renderSail(); renderFight();
  showResults(r, P, twin);
  writeHash();
  showHullEditor();
  if (d.hv === 2) { if (formEd) { formEd.draw(); formEd.setResult(r, P.coefs); } }
  else if (linesEd) { linesEd.draw(); linesEd.setCoefs(coefLine(P, twin)); }
  if (S3 && firstView) { S3.view('hero'); firstView = false; }
  renderClasses();
}
function coefLine(P, twin) {
  const c = P.coefs;
  const one = `Cb ${f(c.Cb, 3)} · Cp ${f(c.Cp, 3)} · Cm ${f(c.Cm, 3)} · ${ko ? '필요 출력' : 'power'} <b>${f(P.r.Pinst / 1000, 1)} MW</b>`;
  if (!twin) return one;
  const dp = (P.r.Pinst / twin.r.Pinst - 1) * 100;
  return one + ` <span class="${dp <= 0 ? 'wb-ok' : 'wb-bad'}">(${dp <= 0 ? '' : '+'}${f(dp, 1)}% ${ko ? '표준 대비' : 'vs standard'})</span>`;
}
let tm;
const schedule = () => { clearTimeout(tm); tm = setTimeout(rebuild, 120); };

$('form').addEventListener('input', (e) => { if (e.target.closest('#classes, #quick, #sizer, #chal, #lines, #hullform')) return; fromForm(); schedule(); });
$('form').addEventListener('change', (e) => {
  if (e.target.closest('#classes, #quick, #sizer, #chal, #lines, #hullform')) return;
  // another hull type is no longer the look-alike
  if (e.target.id === 'hull') { delete d.lines; delete d.form; if (d.cls) { delete d.cls; delete d.cv; delete d.extra; delete d.kStruct; } }
  fromForm(); schedule();
});
$('presets').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-p]'); if (!b) return;
  const keep = { name: d.name, num: d.num };
  d = JSON.parse(JSON.stringify(PRESETS[b.dataset.p])); Object.assign(d, keep); d.off = {}; d.hv = 2; if (!keep.num) d.num = '151';
  document.querySelectorAll('#presets button').forEach((x) => x.classList.toggle('on', x === b));
  base = null; toForm(); firstView = true; rebuild();
});

// ---------- hull lines ----------
let linesEd = null;
if ($('lines')) {
  linesEd = createLinesEditor($('lines'), () => d, (ln, end) => {
    d.lines = ln;
    if (end) { rebuild(); return; }
    // while dragging: redraw the 3D hull quickly with the last weights, full numbers when the finger lifts
    if (lastR && S3) { const r = compute(Object.assign({}, d, { _fast: true })); placeShip(r); }
  }, T);
}
// generated hull form (new designs) and the switch for links saved with the older hull
let formEd = null;
if ($('hullform')) {
  formEd = createFormEditor($('hullform'), {
    getD: () => d, T, f,
    onChange: (F, end) => {
      if (F) d.form = F; else delete d.form;
      if (end) { rebuild(); return; }
      if (lastR && S3) { const r = compute(Object.assign({}, d, { _fast: true })); placeShip(r); }
    }
  });
}
function showHullEditor() {
  const legacy = d.hv !== 2;
  if ($('hullform')) $('hullform').hidden = legacy;
  if ($('lines')) $('lines').hidden = !legacy;
  if ($('legacyNote')) $('legacyNote').hidden = !legacy;
  if ($('formHint')) $('formHint').hidden = legacy;
}
const rs = $('linesReset');
if (rs) rs.addEventListener('click', () => { delete d.lines; delete d.form; rebuild(); });
const tf = $('toForm');
if (tf) tf.addEventListener('click', () => { d.hv = 2; delete d.lines; delete d.form; rebuild(); });

// ---------- drag equipment on the 3D ship ----------
let selSlot = null, dragging = null;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function hitSlot(e) {
  const rc = S3.renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
  ray.setFromCamera(ndc, S3.camera);
  const hits = shipObj ? ray.intersectObject(shipObj, true) : [];
  const h = hits.find((q) => q.object.userData.slot && MOVABLE.includes(q.object.userData.slot));
  return h ? h.object.userData.slot : null;
}
function deckX(e, y) {
  const rc = S3.renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
  ray.setFromCamera(ndc, S3.camera);
  const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), pt = new THREE.Vector3();
  return ray.ray.intersectPlane(pl, pt) ? pt.x + d.L / 2 : null;
}
function markSel() {
  const box = $('sel'); if (!box) return;
  if (!selSlot || !shipObj || !(shipObj.userData.items || []).some((q) => q.slot === selSlot)) { box.hidden = true; selSlot = null; return; }
  const id = d.eq[selSlot]; box.hidden = false;
  box.querySelector('b').textContent = `${slotName(selSlot)} · ${L(ITEMS[id] || ITEMS.none)}`;
}
if (S3) {
  const cv = S3.renderer.domElement;
  cv.addEventListener('pointerdown', (e) => {
    const slot = hitSlot(e); if (!slot) return;
    const it = shipObj.userData.items.find((q) => q.slot === slot);
    const y = (it.z != null ? it.z : shipObj.userData.deckZ((it.a + it.b) / 2)) - (d._T || 0);
    const x0 = deckX(e, y); if (x0 == null) return;
    dragging = { slot, y, x0, off0: (d.off || {})[slot] || 0, moved: false, id: e.pointerId };
    selSlot = slot; markSel();
    S3.controls.enabled = false; cv.setPointerCapture(e.pointerId); e.preventDefault();
  });
  let raf = 0;
  cv.addEventListener('pointermove', (e) => {
    if (!dragging) { cv.style.cursor = hitSlot(e) ? 'move' : ''; return; }
    const x = deckX(e, dragging.y); if (x == null) return;
    d.off = d.off || {};
    d.off[dragging.slot] = Math.max(-d.L, Math.min(d.L, dragging.off0 + (x - dragging.x0)));
    dragging.moved = true;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; const sh = placeShip(lastR); layoutCheck(lastR, sh); });
  });
  const end = () => { if (!dragging) return; const mv = dragging.moved; dragging = null; S3.controls.enabled = true; if (mv) rebuild(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
}
const nudge = (dx) => { if (!selSlot) return; d.off = d.off || {}; d.off[selSlot] = ((d.off[selSlot] || 0) + dx); rebuild(); };
if ($('sel')) {
  $('selFwd').addEventListener('click', () => nudge(1));
  $('selAft').addEventListener('click', () => nudge(-1));
  $('selReset').addEventListener('click', () => { if (selSlot && d.off) delete d.off[selSlot]; rebuild(); });
  $('selClose').addEventListener('click', () => { selSlot = null; markSel(); });
}
const autoBtn = $('autoArr');
if (autoBtn) autoBtn.addEventListener('click', () => { d.off = {}; selSlot = null; markSel(); rebuild(); });

// ---------- find a size ----------
function sizerInfo() { const el = $('szInfo'); if (el) el.textContent = T.sz.uses(d); }
if ($('szGo')) {
  $('szGo').addEventListener('click', async () => {
    const btn = $('szGo'), out = $('szOut'); btn.disabled = true; btn.textContent = T.sz.run;
    out.innerHTML = '<div class="wb-prog"><i id="szBar"></i></div>';
    const base = JSON.parse(JSON.stringify(d)); delete base.off;
    const res = await findSizes(base, (p) => { const b = $('szBar'); if (b) b.style.width = Math.round(p * 100) + '%'; });
    btn.disabled = false; btn.textContent = T.sz.btn;
    if (!res.length) { out.innerHTML = `<p class="wb-bad">${T.sz.none}</p>`; return; }
    out.innerHTML = '<div class="wb-sizes">' + res.map((h, i) => `<div class="wb-size"><b>${T.sz[h.shape]}</b><span>${f(h.d.L)} × ${f(h.d.B, 1)} × ${f(h.d.D, 1)} m</span><span>${f(h.r.disp)} t · ${f(h.r.Pinst / 1000, 1)} MW · GM ${f(h.r.GM, 2)} m</span><button type="button" class="ghost" data-sz="${i}">${T.sz.use}</button></div>`).join('') + '</div>';
    out.querySelectorAll('[data-sz]').forEach((b) => b.addEventListener('click', () => {
      const h = res[+b.dataset.sz]; Object.assign(d, { L: h.d.L, B: h.d.B, D: h.d.D }); d.off = {};
      toForm(); firstView = true; rebuild();
      if (window.ntTrack) window.ntTrack('wb_size_use');
    }));
    if (window.ntTrack) window.ntTrack('wb_size_find');
  });
}

// ---------- start from a ship type: look-alikes of well-known real classes ----------
const CT = ko ? {
  title: '어떤 배를 만들까요?', pick: '모양 고르기',
  warn: '공개 자료를 참고해 만든 가상 초안이에요. 실제 설계 자료가 아니에요.',
  pub: '비슷한 실제 함정', calc: '이 도구 계산', ratio: (x) => `공개 값의 ${f(x * 100)}%`,
  big: '이 도구의 중량·저항 식은 호위함·구축함 크기에 맞춘 것이라, 이 함종의 값은 참고용이에요. 장갑·주포탑·함재기·항공유처럼 식에 없는 무게를 공개 자료 크기로 더했어요.',
  ddNote: '중량 식은 구축함 크기에서 맞춘 것이라 공개 값보다 10~20% 가볍게 나올 수 있어요.',
  sub: '잠수함은 수상함 저항·복원성 식을 쓰지 않아요. 선체를 회전체로 보고 부피로 배수량을, 잠항 마찰 저항으로 출력을 따로 계산해요.',
  fixed: '이 함종은 장비가 정해져 있어요. 선체 탭에서 길이·폭·깊이를 바꾸면 무게와 흘수가 따라 바뀌어요.',
  surf: '수상 배수량', subm: '수중 배수량', dia: '지름(폭)', len: '길이', vs: '잠항 최고 속력', pw: '잠항에 필요한 출력', ff: '형상 계수 k', cf: '마찰 계수 Cf',
  subNote: '수상 배수량은 예비 부력 11.7%(공개된 수상·수중 배수량의 차이)로 잡았어요. 출력은 선체와 함교탑·꼬리날개 30%를 더한 마찰 저항에서 나와요.',
  kn: '노트', full: '만재', light: '경하', std: '기준', mission: '임무로 직접 크기 찾기'
} : {
  title: 'What kind of ship?', pick: 'Pick a design',
  warn: 'A made-up draft based on public sources. It is not real design data.',
  pub: 'Similar real ships', calc: 'This tool', ratio: (x) => `${f(x * 100)}% of the published figure`,
  big: 'The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.',
  ddNote: 'The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.',
  sub: 'Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.',
  fixed: 'This type keeps its equipment. Change length, beam and depth on the Hull tab and the weight and draught follow.',
  surf: 'Surfaced', subm: 'Submerged', dia: 'Diameter (beam)', len: 'Length', vs: 'Top speed submerged', pw: 'Power needed submerged', ff: 'Form factor k', cf: 'Friction coefficient Cf',
  subNote: 'Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.',
  kn: 'kn', full: 'full load', light: 'light', std: 'standard', mission: 'Or size a ship for a mission'
};
let clsOpen = null, lastSub = null;
function renderClasses() {
  const el = $('classes'); if (!el) return;
  const K = classOf(d), open = (K && d.cls) || clsOpen;
  let h = `<p class="wb-qh">${CT.title}</p><div class="wb-qm wb-cm">` + Object.entries(CLASSES).map(([k, c]) => `<button type="button" data-cls="${k}" class="${open === k ? 'on' : ''}"><i>${c.icon}</i><b>${L(c)}</b><span>${ko ? c.kd : c.ed}</span></button>`).join('') + '</div>';
  if (open) h += `<p class="wb-qh">${CT.pick}</p><div class="chips">` + Object.entries(CLASSES[open].variants).map(([k, v]) => `<button type="button" data-cv="${open}/${k}" class="${K && d.cv === k ? 'on' : ''}">${L(v)}</button>`).join('') + '</div>';
  if (K) h += classInfo(K);
  el.innerHTML = h;
}
function classInfo(K) {
  const ref = K.v.ref, t = K.v.type, row = (a, b) => `<span><b>${a}</b> ${b}</span>`;
  let nums = '';
  if (t === 'sub') {
    const s = lastSub;
    nums = s ? row(CT.surf, `${f(s.surf)} t · ${CT.pub} ${f(ref.surf)} t`) + row(CT.subm, `${f(s.sub)} t · ${CT.pub} ${f(ref.sub)} t (${CT.ratio(s.sub / ref.sub)})`) : '';
  } else if (lastR) {
    nums = row(CT.calc, `${ko ? '만재 약 ' : 'about '}${f(lastR.disp)} t${ko ? '' : ' full load'} · ${f(d.L)} × ${f(d.B, 1)} m · ${ko ? '흘수' : 'draught'} ${f(lastR.h.T, 1)} m`) +
      row(CT.pub, `${CT.full} ${f(ref.full)} t${ref.light ? ` · ${CT.light} ${f(ref.light)} t` : ''}${ref.std ? ` · ${CT.std} ${f(ref.std)} t` : ''} · ${f(ref.L, 1)} × ${f(ref.B, 1)} m${ref.Bfd ? ` (${ko ? '비행갑판' : 'flight deck'} ${f(ref.Bfd, 1)} m)` : ''} · ${ko ? '흘수' : 'draught'} ${f(ref.T, 1)} m`) +
      `<span class="hint">${CT.ratio(lastR.disp / ref.full)}</span>`;
  }
  const note = t === 'sub' ? CT.sub : t === 'combatant' ? (K.c === CLASSES.dd ? CT.ddNote : '') : CT.big;
  return `<div class="wb-qres wb-cres"><p class="wb-cwarn">${CT.warn}</p><div class="wb-cnums">${nums}</div>${note ? `<p class="hint">${note}</p>` : ''}</div>`;
}
function showTypeNote(K) {
  const fixed = !!(K && K.v.type !== 'combatant'), n = $('typeNote');
  if (n) { n.hidden = !fixed; n.textContent = CT.fixed; }
  if ($('slots')) $('slots').hidden = fixed;
  if ($('autoArr')) $('autoArr').hidden = fixed;
  const sub = !!(K && K.v.type === 'sub');
  ['hullform', 'formHint', 'linesReset'].forEach((id) => { const e = $(id); if (e && sub) e.hidden = true; });
}
function rebuildSub(K) {
  const s = subCompute(d, K.v.ref); lastSub = s; lastR = null;
  // shown on the surface a little higher than the published draught, so that the casing and the tail read clearly
  placeShip(Object.assign({}, s, { h: { T: Math.min(s.T, 0.6 * d.B) } }));
  const st = (v, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${v}</b><span>${l}</span></div>`;
  let h = '<div class="grid kpis">' + st(f(s.sub) + ' t', CT.subm, true) + st(f(s.surf) + ' t', CT.surf) + st(f(d.L, 1) + ' m', CT.len) + st(f(d.B, 1) + ' m', CT.dia) + st(f(d.vmax) + ' ' + CT.kn, CT.vs) + st(f(s.P, 1) + ' MW', CT.pw) + '</div>';
  h += `<p class="hint" style="margin-top:8px">L/D ${f(s.LD, 1)} · ${CT.ff} ${f(s.k, 3)} · ${CT.cf} ${f(s.Cf * 1000, 2)}×10⁻³ · ${ko ? '젖은 면적' : 'wetted area'} ${f(s.S)} m²</p>`;
  h += `<p class="hint">${CT.subNote}</p><p class="hint">${CT.sub}</p>`;
  $('out').innerHTML = h;
  const kp = (v, l) => `<span><b>${v}</b>${l}</span>`;
  $('kpi').innerHTML = '<div class="wb-kpis">' + kp(f(s.sub) + ' t', ko ? '수중' : 'submerged') + kp(f(s.surf) + ' t', ko ? '수상' : 'surfaced') + kp(f(s.P, 1) + ' MW', ko ? '잠항 출력' : 'power') + kp(f(s.LD, 1), 'L/D') + '</div>' + `<div class="wb-fix ok">${CT.warn}</div>`;
  $('badge').innerHTML = `<b>${escapeHtml(d.name || '')}${d.num ? ' · ' + escapeHtml(d.num) : ''}</b><span>${f(s.sub)} t · ${f(d.L)} m · ${f(d.vmax)} kn</span>`;
  if (!base) base = { d: JSON.parse(JSON.stringify(d)), sub: s };
  renderKit(); renderSail(); renderFight();
  writeHash();
  if (S3 && firstView) { S3.view('hero'); firstView = false; }
  renderClasses();
}
if ($('classes')) $('classes').addEventListener('click', (e) => {
  const a = e.target.closest('button[data-cls]'), b = e.target.closest('button[data-cv]');
  if (a) { const k = a.dataset.cls; clsOpen = k; const first = Object.keys(CLASSES[k].variants)[0]; pickClass(k, first); return; }
  if (b) { const [c, v] = b.dataset.cv.split('/'); pickClass(c, v); }
});
function pickClass(c, v) {
  const keep = { name: d.name };
  d = designFor(c, v, keep); chal = null;
  document.querySelectorAll('#presets button').forEach((x) => x.classList.remove('on'));
  if (window.ntTrack) window.ntTrack('wb_class_' + v);
  base = null; toForm(); firstView = true; rebuild();
}

// ---------- equipment of the big types, and the sailing check ----------
const ST = ko ? {
  kitT: '이 함종의 장비', kitHint: '고르면 무게와 무게중심이 바뀌고, 3D와 항해 결과에 바로 반영돼요.',
  title: '바다에 나가 보면', intro: '처음 고른 초안과 지금 배를 같은 바다에서 비교해요. 장비나 크기를 바꾸면 무엇이 왜 달라졌는지 아래에 나와요.',
  wind: '옆바람', bfN: (n) => `보퍼트 ${n}`, vTop: '최고 속력', vTopS: '처음 기관 그대로', turn: '전타 선회 때 기울기', turnS: (v, td) => `${f(v, 0)}노트로 지름 약 ${f(td)} m 선회`,
  windH: '옆바람에 기울기', windS: (bf, v) => `보퍼트 ${bf}, 초속 ${f(v, 1)} m`, roll: '횡동요 주기', rollS: '한 번 좌우로 흔들리는 시간', gm: '메타센터 높이 GM', disp: '만재 배수량', draught: '흘수',
  cap: '뒤집혀요', base: '처음', now: '지금', why: '왜 달라졌나요', same: '처음 초안과 같아요. 장비 탭에서 장비를, 선체 탭에서 길이·폭을 바꿔 보세요.',
  wgt: (g, dw) => `${g} ${dw > 0 ? '+' : ''}${f(dw)} t`, kg: (dz) => `무게중심(KG)이 ${f(Math.abs(dz), 2)} m ${dz > 0 ? '높아졌어요. 높은 곳의 무게가 늘면 배가 더 잘 기울어요' : '낮아졌어요. 배가 덜 기울어요'}.`,
  bm: (db) => `폭과 선형이 바뀌어 복원 지레(KB+BM)가 ${f(Math.abs(db), 2)} m ${db > 0 ? '커졌어요. 폭이 넓을수록 BM은 폭의 제곱에 비례해 커져요' : '작아졌어요'}.`,
  eng: (dv, P) => `기관은 처음 그대로(${f(P / 1000, 1)} MW)라서 무거워지거나 저항이 늘면 그만큼 느려져요. 최고 속력 ${dv > 0 ? '+' : ''}${f(dv, 1)}노트.`,
  dims: (a, b) => `크기: ${a} → ${b}`,
  fixT: '크기 고쳐 보기', fixHint: '누르면 바로 적용돼요. 옆 숫자는 적용했을 때의 예상이에요.', fixes: { Bp: '폭 +1 m', Bm: '폭 −1 m', Lp: '길이 +5%', Lm: '길이 −5%', Dp: '깊이 +0.5 m' },
  prev: (gm, v, h) => `GM ${f(gm, 2)} m · ${f(v, 1)}노트 · 선회 ${h == null ? '뒤집힘' : f(h, 1) + '°'}`,
  show: '3D에서 보기', showTurn: '선회해 보기', showWind: '옆바람 맞기', showStop: '똑바로',
  scope: '선회 지름은 보통 군함처럼 길이의 4.5배, 선회 중 속력은 80%로 잡은 첫 추정이에요. 바람 기울기는 선체 옆면과 상부구조 넓이로 구해요. 단동 배수량형 수상함에 맞는 식이에요.',
  multi: '다동선은 이 식이 잘 맞지 않아 참고용이에요.', big: '항공모함·강습상륙함·전함은 식을 맞춘 크기보다 커서 참고용이에요.',
  subT: '잠항해 보면', subIntro: '잠수함은 수상함 기울기 식이 맞지 않아, 잠항 속력과 탑재 무게만 비교해요.',
  subV: '잠항 최고 속력', subP: '잠항에 필요한 출력', subPay: '탑재 무게 변화', subTrim: (m) => `보조 탱크로 맞출 수 있는 범위(약 ${f(m)} t) 안이에요.`,
  subOver: (dw, dl) => `탑재 무게가 ${f(dw)} t 늘어 보조 탱크로 맞추기 어려워요. 같은 지름이면 길이를 약 ${f(dl, 1)} m 늘려야 그만큼 부력이 생겨요.`,
  subFix: (dl) => `길이 +${f(dl, 1)} m`, subNote: '발사관 한 셀의 무게(구조 포함 약 25 t)는 공개 자료가 없어 추정한 값이에요. 배터리 용량이 공개되지 않아 잠항 시간은 계산하지 않아요.'
} : {
  kitT: 'Equipment of this type', kitHint: 'Each choice changes the weight and the centre of gravity, and shows at once in 3D and in the sailing results.',
  title: 'Out at sea', intro: 'Your ship against the draft you started from, in the same sea. Change equipment or size and the reasons show below.',
  wind: 'Beam wind', bfN: (n) => `Beaufort ${n}`, vTop: 'Top speed', vTopS: 'with the original engine', turn: 'Heel in a hard turn', turnS: (v, td) => `at ${f(v, 0)} kn, about ${f(td)} m across`,
  windH: 'Heel in a beam wind', windS: (bf, v) => `Beaufort ${bf}, ${f(v, 1)} m/s`, roll: 'Roll period', rollS: 'one roll, side to side', gm: 'Metacentric height GM', disp: 'Full load displacement', draught: 'Draught',
  cap: 'capsizes', base: 'Start', now: 'Now', why: 'Why it changed', same: 'Same as the draft you started from. Change equipment on the Equipment tab, or length and beam on the Hull tab.',
  wgt: (g, dw) => `${g} ${dw > 0 ? '+' : ''}${f(dw)} t`, kg: (dz) => `The centre of gravity (KG) is ${f(Math.abs(dz), 2)} m ${dz > 0 ? 'higher. More weight up high makes the ship heel more' : 'lower. The ship heels less'}.`,
  bm: (db) => `Beam and hull form changed the righting lever (KB+BM) by ${db > 0 ? '+' : '−'}${f(Math.abs(db), 2)} m${db > 0 ? ': BM grows with the square of the beam' : ''}.`,
  eng: (dv, P) => `The engine stays as it was (${f(P / 1000, 1)} MW), so more weight or drag costs speed: ${dv > 0 ? '+' : ''}${f(dv, 1)} kn at the top.`,
  dims: (a, b) => `Size: ${a} → ${b}`,
  fixT: 'Try a size change', fixHint: 'A tap applies it. The figures beside it are what to expect.', fixes: { Bp: 'Beam +1 m', Bm: 'Beam −1 m', Lp: 'Length +5%', Lm: 'Length −5%', Dp: 'Depth +0.5 m' },
  prev: (gm, v, h) => `GM ${f(gm, 2)} m · ${f(v, 1)} kn · turn ${h == null ? 'capsizes' : f(h, 1) + '°'}`,
  show: 'See it in 3D', showTurn: 'Hard turn', showWind: 'Beam wind', showStop: 'Straight',
  scope: 'A first estimate: the turning circle is 4.5 ship lengths across, as for a usual warship, at 80% speed. Wind heel comes from the area of the hull side and superstructure. The formulas suit displacement monohulls.',
  multi: 'For multihulls the formulas fit poorly, so take these as a rough guide.', big: 'Carriers, assault ships and battleships are bigger than the formulas were tuned for, so take these as a rough guide.',
  subT: 'Submerged', subIntro: 'The surface-ship heel formulas do not suit a submarine, so this compares submerged speed and payload weight only.',
  subV: 'Top speed submerged', subP: 'Power needed submerged', subPay: 'Payload weight change', subTrim: (m) => `Within what the trim tanks can absorb (about ${f(m)} t).`,
  subOver: (dw, dl) => `The payload is ${f(dw)} t heavier, more than the trim tanks can absorb. At the same diameter about ${f(dl, 1)} m more length gives that much buoyancy.`,
  subFix: (dl) => `Length +${f(dl, 1)} m`, subNote: 'The weight of one launcher cell (about 25 t with its structure) is an estimate: there is no public figure. Battery capacity is not public, so submerged endurance is not worked out.'
};
const SB = { bf: 8 };
let base = null, lastSail = null;
function renderKit() {
  const el = $('kitBox'); if (!el) return;
  const K = classOf(d), kit = K && K.v.kit;
  if (!kit) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<h3 class="wb-sub">${ST.kitT}</h3><p class="hint">${ST.kitHint}</p>` + Object.entries(kit).map(([g, G]) => {
    const cur = kitOf(d, g);
    return `<div class="wb-qrow"><p class="wb-qh">${L(G)}</p><div class="chips">${Object.entries(G.opts).map(([k, o]) => `<button type="button" data-kit="${g}" data-v="${k}" class="${cur.id === k ? 'on' : ''}">${L(o)}</button>`).join('')}</div>${cur.kd ? `<p class="hint">${ko ? cur.kd : cur.ed}</p>` : ''}</div>`;
  }).join('');
}
if ($('kitBox')) $('kitBox').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kit]'); if (!b) return;
  d.kit = Object.assign({}, d.kit, { [b.dataset.kit]: b.dataset.v });
  if (window.ntTrack) window.ntTrack('wb_kit_' + b.dataset.v);
  rebuild();
});
const deg = (h) => (h == null ? ST.cap : f(h, 1) + '°');
function tile(label, sub, now, was, unit, dec, better) {
  const dv = now != null && was != null ? now - was : null, show = dv != null && Math.abs(dv) >= Math.pow(10, -dec) / 2;
  const cls = !show ? '' : (dv > 0) === (better > 0) ? 'wb-ok' : 'wb-bad';
  const fmt = (v) => (v == null ? ST.cap : f(v, dec) + unit);
  return `<div class="stat"><b>${fmt(now)}</b><span>${label}</span><small>${sub}</small><small>${ST.base} ${fmt(was)}${show ? ` · <em class="${cls}">${dv > 0 ? '+' : ''}${f(dv, dec)}${unit}</em>` : ''}</small></div>`;
}
function renderSail(withPreview) {
  const el = $('sailBox'); if (!el) return;
  const pane = el.closest('.wb-pane'), open = pane && pane.classList.contains('on');
  if (!open && !withPreview) { el.dataset.stale = '1'; return; }
  const K = classOf(d);
  if (K && K.v.type === 'sub') { el.innerHTML = subSail(K); return; }
  const s = lastSail, r = lastR; if (!s || !r || !base) return;
  const b = base.s, br = base.r;
  let h = `<h3 class="wb-sub">${ST.title}</h3><p class="hint">${ST.intro}</p>`;
  h += `<div class="wb-qrow"><p class="wb-qh">${ST.wind}</p><div class="chips">${[5, 8, 10, 12].map((n) => `<button type="button" data-bf="${n}" class="${SB.bf === n ? 'on' : ''}">${ST.bfN(n)}</button>`).join('')}</div></div>`;
  h += '<div class="grid kpis wb-sail">' +
    tile(ST.vTop, ST.vTopS, s.vTop, b.vTop, ko ? '노트' : ' kn', 1, 1) +
    tile(ST.turn, ST.turnS(s.vTurnKn, s.TD), s.heelTurn, b.heelTurn, '°', 1, -1) +
    tile(ST.windH, ST.windS(SB.bf, s.Vw), s.heelWind, base.wind && base.wind.bf === SB.bf ? base.wind.h : b.heelWind, '°', 1, -1) +
    tile(ST.roll, ST.rollS, s.roll, b.roll, ko ? '초' : ' s', 1, 1) +
    tile(ST.gm, '', r.GM, br.GM, ' m', 2, 1) + tile(ST.disp, '', r.disp, br.disp, ' t', 0, -1) + '</div>';
  // why it changed
  const why = [], bd = base.d;
  const dimS = (x) => `${f(x.L)} × ${f(x.B, 1)} × ${f(x.D, 1)} m`;
  if (bd.L !== d.L || bd.B !== d.B || bd.D !== d.D) why.push(ST.dims(dimS(bd), dimS(d)));
  // what was changed: equipment choices of the type, slot equipment, then the weight groups that moved
  if (K && K.v.kit) Object.entries(K.v.kit).forEach(([g, G]) => { const a = kitOf(bd, g), c = kitOf(d, g); if (a && c && a.id !== c.id) why.push(`${L(G)}: ${L(a)} → ${L(c)}`); });
  const nm = (v) => (Array.isArray(v) ? v : [v]).filter((x) => x && x !== 'none').map((x) => L(ITEMS[x])).join(', ') || (ko ? '없음' : 'none');
  if (!K || K.v.type === 'combatant') SLOTS.forEach((sl) => { const a = (bd.eq || {})[sl.id], c = (d.eq || {})[sl.id]; if (JSON.stringify(a || (sl.multi ? [] : 'none')) !== JSON.stringify(c || (sl.multi ? [] : 'none'))) why.push(`${L(sl)}: ${nm(a)} → ${nm(c)}`); });
  weightChanges(br, r).forEach((w) => why.push(ST.wgt(T.groups[w.k], w.dw)));
  if (Math.abs(r.KG - br.KG) >= 0.02) why.push(ST.kg(r.KG - br.KG));
  const lev = (x) => x.h.KB + x.h.BM; if (Math.abs(lev(r) - lev(br)) >= 0.02) why.push(ST.bm(lev(r) - lev(br)));
  if (Math.abs(s.vTop - b.vTop) >= 0.05) why.push(ST.eng(s.vTop - b.vTop, s.Pref));
  h += `<h3 class="wb-sub">${ST.why}</h3>` + (why.length ? `<ul class="wb-why">${why.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p class="hint">${ST.same}</p>`);
  // size changes to try, with what to expect
  h += `<h3 class="wb-sub">${ST.fixT}</h3><p class="hint">${ST.fixHint}</p><div class="wb-fixes">`;
  const fixes = { Bp: { B: d.B + 1 }, Bm: { B: d.B - 1 }, Lp: { L: Math.round(d.L * 1.05) }, Lm: { L: Math.round(d.L * 0.95) }, Dp: { D: +(d.D + 0.5).toFixed(1) } };
  Object.entries(fixes).forEach(([k, ch]) => {
    let pv = '';
    if (withPreview || open) {
      const d2 = Object.assign(JSON.parse(JSON.stringify(d)), ch); if (d2.cls) refreshExtra(d2);
      const r2 = compute(Object.assign(d2, { _fast: true }));
      const s2 = { gm: r2.GM, v: 0, h: null };
      try { const x = sailing(d2, r2, { Pref: s.Pref, bf: SB.bf, top: s.top }); s2.v = x.vTop; s2.h = x.heelTurn; } catch (e) { /* preview only */ }
      pv = ST.prev(s2.gm, s2.v, s2.h);
    }
    h += `<button type="button" data-fix="${k}"><b>${ST.fixes[k]}</b><small>${pv}</small></button>`;
  });
  h += '</div>';
  h += `<h3 class="wb-sub">${ST.show}</h3><div class="chips"><button type="button" data-show="turn">${ST.showTurn}</button><button type="button" data-show="wind">${ST.showWind}</button><button type="button" data-show="stop">${ST.showStop}</button></div>`;
  h += `<p class="hint">${ST.scope}${d.hull !== 'mono' ? ' ' + ST.multi : ''}${K && K.v.type !== 'combatant' ? ' ' + ST.big : ''}</p>`;
  el.innerHTML = h; el.dataset.stale = '';
  el._fixes = fixes;
}
function subSail(K) {
  const s = lastSub, b = base && base.sub; if (!s || !b) return '';
  // same engine: power grows about with the cube of speed, so the speed it reaches with the original power
  const P0 = b.P, vSame = d.vmax * Math.pow(P0 / s.P, 1 / 3);
  // extra payload against the buoyancy the hull gained (a longer or fatter hull gives more)
  const pay = subPayload(d), margin = 0.015 * s.sub, need = pay.dw - (s.sub - b.sub), over = need > margin;
  const r = (SUB_R() / 2), dl = over ? need / (Math.PI * r * r * 1.025) : 0;
  let h = `<h3 class="wb-sub">${ST.subT}</h3><p class="hint">${ST.subIntro}</p><div class="grid kpis wb-sail">` +
    tile(ST.subV, ST.vTopS, vSame, base.d.vmax, ko ? '노트' : ' kn', 1, 1) + tile(ST.subP, `${f(d.vmax)}${ko ? '노트' : ' kn'}`, s.P, b.P, ' MW', 1, -1) +
    tile(CT.subm, '', s.sub, b.sub, ' t', 0, 1) + tile(ST.subPay, '', pay.dw, 0, ' t', 0, -1) + '</div>';
  h += `<p class="hint">${over ? ST.subOver(need, dl) : ST.subTrim(margin)}</p>`;
  if (over) h += `<div class="wb-fixes"><button type="button" data-subfix="${dl.toFixed(1)}"><b>${ST.subFix(dl)}</b></button></div>`;
  h += `<p class="hint">${ST.subNote} ${CT.sub}</p>`;
  return h;
}
const SUB_R = () => 0.865 * d.B;
if ($('sailBox')) $('sailBox').addEventListener('click', (e) => {
  const bf = e.target.closest('[data-bf]'), fx = e.target.closest('[data-fix]'), sh = e.target.closest('[data-show]'), sf = e.target.closest('[data-subfix]');
  if (bf) { SB.bf = +bf.dataset.bf; if (lastR) { lastSail = sailing(d, lastR, { Pref: base.r.Pinst, bf: SB.bf, top: lastSail.top, st: lastPerf && lastPerf.st }); if (!base.wind || base.wind.bf !== SB.bf) { const w = sailing(base.d, base.r, { Pref: base.r.Pinst, bf: SB.bf, top: lastSail.top }); base.wind = { bf: SB.bf, h: w.heelWind }; } } renderSail(true); return; }
  if (fx) { Object.assign(d, $('sailBox')._fixes[fx.dataset.fix]); if (window.ntTrack) window.ntTrack('wb_fix_' + fx.dataset.fix); toForm(); rebuild(); renderSail(true); return; }
  if (sf) { d.L = Math.round((d.L + +sf.dataset.subfix) * 10) / 10; toForm(); rebuild(); renderSail(true); return; }
  if (sh && S3 && lastSail) {
    const k = sh.dataset.show, rad = Math.PI / 180;
    if (k === 'turn') S3.sail({ heel: (lastSail.heelTurn ?? 30) * rad, turn: (2 * lastSail.vTurnKn * 0.5144) / lastSail.TD });
    else if (k === 'wind') S3.sail({ heel: (lastSail.heelWind ?? 30) * rad, turn: 0 });
    else S3.sail({ reset: true });
    if (S3.setSpeed) S3.setSpeed(k === 'stop' ? 0.5 : 0.8);
  }
});

// ---------- stage 3: combat (a game with made-up odds) ----------
const FT = ko ? {
  title: '미사일을 쏘고 막아 보면', intro: '적 미사일이 날아오면 레이더가 먼저 보고, 멀리서부터 장거리 미사일, 단거리 미사일, 근접 방어 무기, 기만체 순서로 막아요. 장비와 크기를 바꾸면 결과가 달라져요.',
  game: '확률과 횟수는 이 게임에서 정한 값이에요. 실제 무기나 배의 성능이 아니에요.',
  threat: '날아오는 미사일', th: { sub: '아음속 해면 밀착', sup: '초음속' }, thS: { sub: '초속 290 m, 수면 5 m 위', sup: '초속 850 m, 맞히기 어려움' },
  raid: '발수', range: '적과의 거리', rg: { far: '멀리 (약 150 km)', near: '가까이 (약 25 km)' },
  tIn: '날아온 미사일', tStop: '막은 미사일', tHit: '맞은 미사일', tHitS: '기대값', tState: '피해', tHeel: '맞은 뒤 기울기', tSee: '처음 본 거리', tSeeS: (s) => `부딪히기 ${f(s)}초 전`,
  states: ['피해 없음', '가벼운 피해', '전투력이 줄어요', '전투 불능'], stateS: (h, arm) => `${f(h, 1)}발이면 전투 불능 (${arm ? '크기와 장갑으로' : '크기로'} 정한 게임 값)`,
  order: '막은 순서', lay: { cap: '함재기 초계', lr: '장거리 대공 미사일', sr: '단거리 대공 미사일', ciws: '근접 방어 무기', aa: '대공포', decoy: '기만체' },
  why: {
    cap: (x) => `전투기 ${x.jets}대가 적기가 쏘기 전에 막아 ${f(x.f * 100)}%를 줄여요.`,
    lr: (x, th) => `레이더가 수면 위 ${f(x.hR)} m에 있어 ${th === 'sub' ? '해면 가까이 나는' : '낮게 나는'} 미사일을 ${f(x.detKm)} km에서 처음 봐요. 8 km까지 ${f(x.win)}초 동안 약 ${f(x.eng, 1)}번 쏠 수 있어요(한 번에 2발, 실을 수 있는 미사일 ${x.sam}발).`,
    lrNone: (x) => (x.why === 'radar' ? '수직 발사대는 있지만 미사일을 유도할 레이더가 없어요(항해 레이더만).' : '장거리 대공 미사일을 쏠 수직 발사대가 없어요.'),
    sr: (x) => `발사대 ${x.mounts}기가 9 km 안에서 ${f(x.win, 1)}초 동안 3초마다 한 발씩 쏴요.`, srNone: '단거리 대공 미사일 발사대가 없어요.',
    ciws: (x) => `마지막 1.5 km에서 ${x.mounts}기가 쏴요.${x.mounts < 2 ? ' 한 기는 배 한쪽만 지켜요.' : ''}`, ciwsNone: '근접 방어 무기가 없어요.',
    aa: (x) => `비행기를 막으려고 만든 포라 미사일에는 잘 맞지 않아요(${f(x.p * 100)}%).`,
    decoy: (x, big) => `채프와 기만체로 남은 미사일의 ${f(x.p * 100)}%를 속여요.${big ? ' 배가 커서 속이기 어려워요.' : ''}`, decoyNone: '기만체 발사대가 없어요.'
  },
  heelS: (t) => `한 발에 약 ${f(t)} t이 들어온다고 보고 구한 값. GM이 클수록 덜 기울어요`,
  fixT: '이렇게 바꾸면', fixHint: '누르면 바로 적용돼요. 옆 숫자는 같은 공격을 다시 받았을 때 맞는 미사일 수예요.',
  fx: { ciws: (s) => `근접 방어 무기 추가 (${s})`, ram: (s) => `단거리 대공 미사일 추가 (${s})`, radar: (n) => `레이더를 ${n}로`, vls: (n) => `수직 발사대를 ${n}로`, decoy: '기만체 추가', ssm: (s) => `대함 미사일 8발 추가 (${s})`, Bp: '폭 +1 m', Lp: '길이 +5%' },
  fxPrev: (h, h0, k) => `맞는 수 ${f(h0, 1)} → ${f(h, 1)}${k != null ? ` · 적 전투 불능 ${f(k, 1)}척` : ''}`,
  strikeT: '쏘아 보면', strikeIntro: `가상의 적 호위함 ${ENEMY.ships}척에게 쏴요. 적도 대공 미사일, 근접 방어 무기, 기만체로 막아요.`,
  sSalvo: '쏜 수', sHit: '맞힌 수', sKill: '적 전투 불능', ships: '척',
  sAir: (n) => `함재기 ${n}대가 2발씩`, sNone: '대함 미사일이 없어 쏠 수 없어요. 장비 탭에서 중앙부에 대함 미사일을 달면 쏠 수 있어요.',
  sOut: (km) => `주포 사거리(약 ${km} km)가 닿지 않아요. 적은 그보다 멀리서 미사일을 쏴요. 거리를 '가까이'로 바꾸면 포를 쏠 수 있어요.`,
  sGuns: (n) => `주포 9문이 3분 동안 ${n}발을 쏴요. 포탄은 미사일로 막을 수 없어요(명중률 3%, 게임 값).`,
  eLay: { elr: '적 대공 미사일', eciws: '적 근접 방어 무기', edecoy: '적 기만체', miss: '빗나감' },
  subT: '잠수함은 숨어서 싸워요', subIntro: '잠항 중에는 적 대함 미사일의 표적이 되지 않아, 막기 대신 들키지 않고 쏘는지를 봐요.',
  subTorp: (n) => `어뢰 ${f(n, 1)}발은 미사일로 막을 수 없고 기만체와 빗나감만 피할 수 있어요.`,
  subSpeed: '다가가는 속력', subKn: (k) => `${k}노트`, subKnS: { 5: '조용함', 8: '보통', 12: '시끄러움' }, subCellsQ: '수직발사관 미사일', subUse: '쏘기', subHold: '아끼기',
  sTorp: '쏜 어뢰', sMis: '쏜 미사일', sFound: '들켜서 반격받을 확률', sFoundS: '공격을 마칠 때까지',
  sWhyT: '왜 이렇게 나왔나요',
  stow: (n, t) => `잠항 배수량 ${f(t)} t에 어뢰 약 ${n}발을 실어요(300 t에 1발로 정한 게임 값). 발사관 6문으로 한 번에 6발씩 쏴요.`,
  salvoL: (i, n, a, p) => `${i}번째 일제 사격 ${f(n)}발${a < 0.999 ? `, 그때까지 숨어 있을 확률 ${f(a * 100)}%` : ''}. 쏜 뒤 들킬 확률 ${f(p * 100)}%.`,
  noise: (kn, k) => `${kn}노트로 다가가면 소음 때문에 들키기 쉬워져요. 배가 클수록 소나에 잘 잡혀요(지금 크기는 처음 기준 ${f(k * 100)}%).`,
  cellsUse: (n) => `수직발사관 ${n}셀을 첫 사격 때 함께 쏴요. 이 게임에서는 대함 미사일로 쳐요(실제로 무엇을 싣는지 공개 자료가 적어요). 미사일이 물 밖으로 나오면 들킬 확률이 20%p 올라가요.`,
  cellsHold: (n) => `수직발사관 ${n}셀을 아껴요. 그만큼 덜 들켜요.`, cellsNone: '수직발사관이 없어 어뢰로만 싸워요.',
  mLay: '미사일이 적 방어를 지나는 동안', subFixHint: '누르면 바로 적용돼요. 옆 숫자는 같은 조건에서 적 전투 불능과 들킬 확률이에요.',
  subFxPrev: (k, k0, p, p0) => `적 전투 불능 ${f(k0, 1)} → ${f(k, 1)}척 · 들킬 확률 ${f(p0 * 100)} → ${f(p * 100)}%`,
  subLen: (s) => `길이 ${s}`, subBeam: '지름 +1 m', subNo3d: '잠수함은 물속에서 쏘기 때문에 3D 장면은 없어요.',
  bbOld: '이 시기의 전함에는 미사일을 막는 무기가 없어요. 대공포로 조금 막고, 두꺼운 장갑으로 오래 버텨요. 장비 탭에서 1980년대 현대화로 바꾸면 근접 방어 무기와 하푼이 생겨요.',
  show: '3D에서 보기', showRaid: '날아오는 미사일 막기', showStrike: '우리가 쏘기', back: '다시 고치러 가기', toEq: '장비 바꾸기', toSize: '크기 고치기 (항해 탭)',
  allStop: '이 공격은 다 막아요. 발수를 늘리거나 초음속으로 바꾸면 어디가 약한지 보여요.', noFix: '장비 하나로는 크게 달라지지 않아요. 장비 탭에서 여러 가지를 바꾸거나 다른 시기를 골라 보세요.',
  base: '처음', none3d: '이 배는 3D로 보여 줄 발사 장면이 없어요.'
} : {
  title: 'Fire and defend', intro: 'When enemy missiles come in, the radar sees them first, then long-range missiles, short-range missiles, close-in guns and decoys take their turn. Change equipment or size and the outcome changes.',
  game: 'The odds and counts are rules of this game. They are not the performance of any real weapon or ship.',
  threat: 'Incoming missiles', th: { sub: 'Subsonic sea-skimmer', sup: 'Supersonic' }, thS: { sub: '290 m/s, 5 m above the sea', sup: '850 m/s, harder to hit' },
  raid: 'How many', range: 'Distance to the enemy', rg: { far: 'Far (about 150 km)', near: 'Close (about 25 km)' },
  tIn: 'Missiles in', tStop: 'Stopped', tHit: 'Hits', tHitS: 'expected', tState: 'Damage', tHeel: 'Heel after the hits', tSee: 'First seen at', tSeeS: (s) => `${f(s)} s before impact`,
  states: ['No damage', 'Light damage', 'Less able to fight', 'Out of the fight'], stateS: (h, arm) => `out of the fight after ${f(h, 1)} hits (a game value from ${arm ? 'size and armour' : 'size'})`,
  order: 'Layer by layer', lay: { cap: 'Combat air patrol', lr: 'Long-range missiles', sr: 'Short-range missiles', ciws: 'Close-in guns', aa: 'Anti-aircraft guns', decoy: 'Decoys' },
  why: {
    cap: (x) => `${x.jets} fighters meet the launch aircraft before they fire and remove ${f(x.f * 100)}%.`,
    lr: (x, th) => `The radar sits ${f(x.hR)} m above the sea, so it first sees a ${th === 'sub' ? 'sea-skimming' : 'low-flying'} missile at ${f(x.detKm)} km. Down to 8 km that leaves ${f(x.win)} s for about ${f(x.eng, 1)} engagements (2 missiles each, ${x.sam} carried).`,
    lrNone: (x) => (x.why === 'radar' ? 'There are launchers but no radar that can guide missiles (navigation radar only).' : 'No vertical launchers for long-range missiles.'),
    sr: (x) => `${x.mounts} launcher${x.mounts > 1 ? 's' : ''} fire one missile every 3 s for ${f(x.win, 1)} s inside 9 km.`, srNone: 'No short-range missile launcher.',
    ciws: (x) => `${x.mounts} mount${x.mounts > 1 ? 's' : ''} fire in the last 1.5 km.${x.mounts < 2 ? ' One mount covers one side of the ship only.' : ''}`, ciwsNone: 'No close-in guns.',
    aa: (x) => `Guns made to stop aircraft rarely hit a missile (${f(x.p * 100)}%).`,
    decoy: (x, big) => `Chaff and decoys fool ${f(x.p * 100)}% of what is left.${big ? ' A ship this big is hard to hide.' : ''}`, decoyNone: 'No decoy launchers.'
  },
  heelS: (t) => `if each hit lets in about ${f(t)} t. More GM, less heel`,
  fixT: 'Try a change', fixHint: 'A tap applies it. The figures are the hits from the same attack again.',
  fx: { ciws: (s) => `Add a close-in gun (${s})`, ram: (s) => `Add a short-range missile launcher (${s})`, radar: (n) => `Radar: ${n}`, vls: (n) => `Launchers: ${n}`, decoy: 'Add decoys', ssm: (s) => `Add 8 anti-ship missiles (${s})`, Bp: 'Beam +1 m', Lp: 'Length +5%' },
  fxPrev: (h, h0, k) => `hits ${f(h0, 1)} → ${f(h, 1)}${k != null ? ` · enemy out ${f(k, 1)}` : ''}`,
  strikeT: 'Strike back', strikeIntro: `At ${ENEMY.ships} made-up enemy frigates, which defend with their own missiles, close-in guns and decoys.`,
  sSalvo: 'Fired', sHit: 'Hits', sKill: 'Enemy out of the fight', ships: '',
  sAir: (n) => `${n} aircraft, 2 each`, sNone: 'No anti-ship missiles, so nothing to fire. Add anti-ship missiles midships on the Equipment tab.',
  sOut: (km) => `The main guns reach about ${km} km. The enemy fires its missiles from further away. Set the distance to Close to use the guns.`,
  sGuns: (n) => `Nine main guns fire ${n} shells in three minutes. Shells cannot be shot down (3% hit, a game value).`,
  eLay: { elr: 'Enemy missiles', eciws: 'Enemy close-in guns', edecoy: 'Enemy decoys', miss: 'Missed' },
  subT: 'A submarine fights by hiding', subIntro: 'Submerged it is not a target for anti-ship missiles, so instead of defending it is about firing without being found.',
  subTorp: (n) => `${f(n, 1)} torpedoes cannot be shot down by missiles; only decoys and a miss stop them.`,
  subSpeed: 'Approach speed', subKn: (k) => `${k} kn`, subKnS: { 5: 'quiet', 8: 'usual', 12: 'noisy' }, subCellsQ: 'Launcher-cell missiles', subUse: 'Fire', subHold: 'Hold',
  sTorp: 'Torpedoes fired', sMis: 'Missiles fired', sFound: 'Chance of being found', sFoundS: 'by the end of the attack',
  sWhyT: 'Why it came out like this',
  stow: (n, t) => `${f(t)} t submerged carries about ${n} torpedoes (one per 300 t, a game value). Six tubes fire six at a time.`,
  salvoL: (i, n, a, p) => `Salvo ${i}: ${f(n)} torpedoes${a < 0.999 ? `, ${f(a * 100)}% chance it is still hidden by then` : ''}. ${f(p * 100)}% chance of being found after it.`,
  noise: (kn, k) => `Approaching at ${kn} kn makes noise that gives the boat away. A bigger boat is easier for sonar to find (now ${f(k * 100)}% of the starting size).`,
  cellsUse: (n) => `The ${n} launcher cells fire with the first salvo. This game counts them as anti-ship missiles (little is public about what they carry). A missile breaking the surface adds 20 points to the chance of being found.`,
  cellsHold: (n) => `The ${n} launcher cells are held back, so the boat is harder to find.`, cellsNone: 'No launcher cells, so torpedoes only.',
  mLay: 'Missiles through the enemy defence', subFixHint: 'A tap applies it. The figures are enemy ships out of the fight and the chance of being found, same conditions.',
  subFxPrev: (k, k0, p, p0) => `enemy out ${f(k0, 1)} → ${f(k, 1)} · found ${f(p0 * 100)} → ${f(p * 100)}%`,
  subLen: (s) => `Length ${s}`, subBeam: 'Diameter +1 m', subNo3d: 'A submarine fires from under water, so there is no 3D scene.',
  bbOld: 'A battleship of this period has nothing made to stop missiles. Its anti-aircraft guns stop a few and thick armour keeps it going. Switch to the 1980s refit on the Equipment tab for close-in guns and Harpoon.',
  show: 'See it in 3D', showRaid: 'Defend against the raid', showStrike: 'Fire our missiles', back: 'Go back and change', toEq: 'Change equipment', toSize: 'Change size (Sail tab)',
  allStop: 'Everything in this attack is stopped. Send more missiles or switch to supersonic to find the weak spot.', noFix: 'No single change makes much difference. Change several things on the Equipment tab, or pick another period.',
  base: 'Start', none3d: 'This ship has no launch to show in 3D.'
};
const FB = { threat: 'sub', n: 16, range: 'far', subV: 8, useCells: true };
let lastFight = null;
// radar height above the sea: 4-face arrays sit on the deckhouse, other radars near the mast top
function radarH(dd, top, T) { const A = arms(dd); return Math.max(3, (A.radar === 'spy' ? dd.D + 0.5 * (top - dd.D) : top * 0.92) - T); }
function fightOf(dd, rr, top) { return { def: defend(dd, rr, Object.assign({ hR: radarH(dd, top, rr.h ? rr.h.T : dd._T || 0) }, FB)), str: strike(dd, rr, FB) }; }
// changes worth trying for this ship, each a function that edits a copy of the design
function fightFixes(dd) {
  const K = classOf(dd), type = K ? K.v.type : 'combatant', out = [];
  if (type === 'combatant') {
    const eq = dd.eq || {}, free = (id, order) => order.find((k) => { const sl = SLOTS.find((x) => x.id === k); return sl && sl.opts.includes(id) && (!eq[k] || eq[k] === 'none') && !(k === 'M2' && K && K.v.look && K.v.look.split); });
    const sn = (k) => L(SLOTS.find((x) => x.id === k)).replace(/ \(.+\)$/, '');
    const c = free('ciws', ['BR', 'H', 'M1', 'B']); if (c) out.push({ k: 'ciws', label: FT.fx.ciws(sn(c)), ap: (x) => { x.eq[c] = 'ciws'; } });
    const r = free('ram', ['H', 'B', 'M1']); if (r) out.push({ k: 'ram', label: FT.fx.ram(sn(r)), ap: (x) => { x.eq[r] = 'ram'; } });
    const up = { navrad: 'radar2d', radar2d: 'aesa', aesa: 'spy' }[eq.M || 'navrad']; if (up) out.push({ k: 'radar', label: FT.fx.radar(L(ITEMS[up])), ap: (x) => { x.eq.M = up; } });
    const bo = SLOTS.find((x) => x.id === 'B').opts.filter((o) => ITEMS[o].kind === 'vls'), cur = ITEMS[eq.B || 'none'], nx = bo.find((o) => ITEMS[o].cells > (cur.cells || 0));
    if (nx) out.push({ k: 'vls', label: FT.fx.vls(L(ITEMS[nx])), ap: (x) => { x.eq.B = nx; } });
    if (!(eq.SD || []).includes('decoy')) out.push({ k: 'decoy', label: FT.fx.decoy, ap: (x) => { x.eq.SD = [...(x.eq.SD || []), 'decoy']; } });
    const s = free('ssm8', ['M1', 'M2', 'B']); if (s && arms(dd).ssm < 8) out.push({ k: 'ssm', label: FT.fx.ssm(sn(s)), ap: (x) => { x.eq[s] = 'ssm8'; } });
  } else if (K && K.v.kit) {
    Object.entries(K.v.kit).forEach(([g, G]) => { if (g === 'troops') return; const cur = kitOf(dd, g); Object.entries(G.opts).forEach(([k, o]) => { if (k !== cur.id) out.push({ k: g + k, label: `${L(G)}: ${L(o)}`, ap: (x) => { x.kit = Object.assign({}, x.kit, { [g]: k }); } }); }); });
  }
  out.push({ k: 'Bp', label: FT.fx.Bp, ap: (x) => { x.B = +(x.B + 1).toFixed(1); } });
  return out;
}
// submarine: fire from hiding; the result moves with launcher cells, approach speed and the size of the hull
function subFight(K, chip) {
  const s = lastSub, b = base && base.sub; if (!s || !b) return '';
  const x = strike(d, s, FB), x0 = strike(base.d, b, FB), A = x.A;
  let h = `<div class="wb-qrow"><p class="wb-qh">${FT.subSpeed}</p><div class="chips">${[5, 8, 12].map((k) => chip('subV', k, FT.subKn(k), FB.subV === k, FT.subKnS[k])).join('')}</div></div>`;
  if (A.cells > 0) h += `<div class="wb-qrow"><p class="wb-qh">${FT.subCellsQ}</p><div class="chips">${chip('useCells', '1', FT.subUse, FB.useCells !== false)}${chip('useCells', '0', FT.subHold, FB.useCells === false)}</div></div>`;
  h += '<div class="grid kpis wb-sail">' + tile(FT.sKill, `/ ${ENEMY.ships}${FT.ships}`, x.kills, x0.kills, '', 1, 1) + tile(FT.sFound, FT.sFoundS, x.found * 100, x0.found * 100, '%', 0, -1) +
    tile(FT.sTorp, '', x.torp, x0.torp, '', 1, 1) + tile(FT.sMis, '', x.cells, x0.cells, '', 0, 1) + tile(FT.sHit, FT.tHitS, x.hits, x0.hits, '', 1, 1) + '</div>';
  const why = [FT.stow(x.stow, x.subm), FT.noise(FB.subV, x.pSize)];
  why.push(A.cells > 0 ? (FB.useCells === false ? FT.cellsHold(A.cells) : FT.cellsUse(A.cells)) : FT.cellsNone);
  x.salvos.forEach((q, i) => why.push(FT.salvoL(i + 1, q.n, q.alive, q.p)));
  why.push(FT.subTorp(x.torp) + ' ' + x.layers.map((l) => `${FT.eLay[l.id]} ${f(l.in, 1)} → ${f(l.in - l.killed, 1)}`).join(', '));
  if (x.mLayers) why.push(FT.mLay + ': ' + x.mLayers.map((l) => `${FT.eLay[l.id]} ${f(l.in, 1)} → ${f(l.in - l.killed, 1)}`).join(', '));
  h += `<h3 class="wb-sub">${FT.sWhyT}</h3><ul class="wb-why">${why.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  // changes to try: launcher cells, length, diameter
  const fx = [];
  Object.entries(K.v.kit.vls.opts).forEach(([k, o]) => { if (k !== kitOf(d, 'vls').id) fx.push({ k: 'vls' + k, label: `${L(K.v.kit.vls)}: ${L(o)}`, ap: (q) => { q.kit = Object.assign({}, q.kit, { vls: k }); } }); });
  fx.push({ k: 'Lp', label: FT.subLen('+5%'), ap: (q) => { q.L = Math.round(q.L * 1.05 * 10) / 10; } }, { k: 'Lm', label: FT.subLen('−5%'), ap: (q) => { q.L = Math.round(q.L * 0.95 * 10) / 10; } }, { k: 'Bp', label: FT.subBeam, ap: (q) => { q.B = +(q.B + 1).toFixed(1); } });
  const pv = fx.map((q) => { const d2 = JSON.parse(JSON.stringify(d)); q.ap(d2); refreshExtra(d2); const s2 = subCompute(d2, K.v.ref), y = strike(d2, s2, FB); return { q, y }; });
  h += `<h3 class="wb-sub">${FT.fixT}</h3><p class="hint">${FT.subFixHint}</p><div class="wb-fixes">${pv.map((p) => `<button type="button" data-ffix="${p.q.k}"><b>${p.q.label}</b><small>${FT.subFxPrev(p.y.kills, x.kills, p.y.found, x.found)}</small></button>`).join('')}</div>`;
  $('fightBox')._ffix = Object.fromEntries(fx.map((q) => [q.k, q]));
  h += `<p class="hint">${FT.subNo3d}</p>`;
  h += `<h3 class="wb-sub">${FT.back}</h3><div class="chips"><button type="button" data-fgo="4">${FT.toEq}</button><button type="button" data-fgo="6">${FT.toSize}</button></div>`;
  return h;
}
function renderFight(withPreview) {
  const el = $('fightBox'); if (!el) return;
  const pane = el.closest('.wb-pane'), open = pane && pane.classList.contains('on');
  if (!open && !withPreview) return;
  const K = classOf(d), type = K ? K.v.type : 'combatant';
  const chip = (k, v, label, on, sub) => `<button type="button" data-ft="${k}" data-v="${v}" class="${on ? 'on' : ''}">${label}${sub ? ` <small>${sub}</small>` : ''}</button>`;
  let h = `<h3 class="wb-sub">${type === 'sub' ? FT.subT : FT.title}</h3><p class="hint">${type === 'sub' ? FT.subIntro : FT.intro}</p><p class="wb-game">${FT.game}</p>`;
  if (type === 'sub') { el.innerHTML = h + subFight(K, chip); return; }
  const r = lastR; if (!r || !base || !lastSail) return;
  h += `<div class="wb-qrow"><p class="wb-qh">${FT.threat}</p><div class="chips">${['sub', 'sup'].map((k) => chip('threat', k, FT.th[k], FB.threat === k, FT.thS[k])).join('')}</div></div>`;
  h += `<div class="wb-qrow"><p class="wb-qh">${FT.raid}</p><div class="chips">${RAIDS.map((n) => chip('n', n, f(n), FB.n === n)).join('')}</div></div>`;
  h += `<div class="wb-qrow"><p class="wb-qh">${FT.range}</p><div class="chips">${['far', 'near'].map((k) => chip('range', k, FT.rg[k], FB.range === k)).join('')}</div></div>`;
  const F = fightOf(d, r, lastSail.top), F0 = fightOf(base.d, base.r, base.s.top), x = F.def, x0 = F0.def;
  lastFight = F;
  h += '<div class="grid kpis wb-sail">' +
    tile(FT.tHit, FT.tHitS, x.hits, x0.hits, '', 1, -1) + tile(FT.tStop, `/ ${x.raid}`, x.raid - x.hits, x0.raid - x0.hits, '', 1, 1) +
    `<div class="stat"><b class="${x.state >= 3 ? 'wb-bad' : x.state === 0 ? 'wb-ok' : ''}">${FT.states[x.state]}</b><span>${FT.tState}</span><small>${FT.stateS(x.hOut, x.A.armour > 1)}</small><small>${FT.base} ${FT.states[x0.state]}</small></div>` +
    tile(FT.tHeel, FT.heelS(x.flood), x.heel, x0.heel, '°', 1, -1) + tile(FT.tSee, FT.tSeeS(x.t), x.detKm, x0.detKm, ' km', 0, 1) + '</div>';
  // layer by layer, with the reason each one stopped what it did
  const big = (r.disp || 0) > 20000;
  h += `<h3 class="wb-sub">${FT.order}</h3><ul class="wb-why wb-layers">`;
  x.layers.forEach((l) => {
    const W = FT.why, txt = l.none ? (l.id === 'lr' ? W.lrNone(l) : W[l.id + 'None']) : l.id === 'lr' ? W.lr(l, FB.threat) : l.id === 'decoy' ? W.decoy(l, big) : W[l.id](l);
    if (!txt) return;
    h += `<li class="${l.none ? 'wb-off' : ''}"><b>${FT.lay[l.id]}</b> ${l.none ? '' : `<em>${f(l.in, 1)} → ${f(l.in - l.killed, 1)}</em>`}<br>${txt}</li>`;
  });
  h += '</ul>';
  if (type === 'bb' && !x.A.ssm) h += `<p class="hint">${FT.bbOld}</p>`;
  // changes worth trying, with what to expect
  const fx = fightFixes(d), pv = [];
  if (withPreview || open) fx.forEach((q) => {
    const d2 = JSON.parse(JSON.stringify(d)); d2.eq = d2.eq || {}; q.ap(d2); if (d2.cls) refreshExtra(d2);
    try { const r2 = compute(Object.assign(d2, { _fast: true })); const F2 = fightOf(d2, r2, lastSail.top + (d2.D - d.D)); pv.push({ q, h: F2.def.hits, k: F2.str.salvo ? F2.str.kills : null, gain: x.hits - F2.def.hits + (F2.str.kills - F.str.kills) * 2 }); } catch (e) { /* preview only */ }
  });
  pv.sort((a, b) => b.gain - a.gain);
  const keep = pv.filter((p) => Math.abs(p.gain) > 0.04).slice(0, 5);
  h += `<h3 class="wb-sub">${FT.fixT}</h3>` + (keep.length ? `<p class="hint">${FT.fixHint}</p><div class="wb-fixes">${keep.map((p) => `<button type="button" data-ffix="${p.q.k}"><b>${p.q.label}</b><small>${FT.fxPrev(p.h, x.hits, p.k)}</small></button>`).join('')}</div>` : `<p class="hint">${x.hits < 0.05 ? FT.allStop : FT.noFix}</p>`);
  el._ffix = Object.fromEntries(fx.map((q) => [q.k, q]));
  // strike back
  const s = F.str;
  h += `<h3 class="wb-sub">${FT.strikeT}</h3><p class="hint">${FT.strikeIntro}</p>`;
  if (s.kind === 'none') h += `<p class="hint">${FT.sNone}</p>`;
  else if (s.kind === 'outranged') h += `<p class="hint">${FT.sOut(s.gunKm)}</p>`;
  else {
    h += '<div class="grid kpis wb-sail">' + `<div class="stat"><b>${f(s.salvo)}</b><span>${FT.sSalvo}</span>${s.air ? `<small>${FT.sAir(s.air)}</small>` : ''}</div>` + tile(FT.sHit, FT.tHitS, s.hits, F0.str.hits, '', 1, 1) + `<div class="stat"><b>${f(s.kills, 1)}${FT.ships}</b><span>${FT.sKill}</span><small>/ ${ENEMY.ships}</small></div>` + '</div>';
    if (s.kind === 'guns') h += `<p class="hint">${FT.sGuns(s.salvo)}</p>`;
    else h += `<ul class="wb-why">${s.layers.map((l) => `<li>${FT.eLay[l.id]}: ${f(l.in, 1)} → ${f(l.in - l.killed, 1)}</li>`).join('')}</ul>`;
  }
  h += `<h3 class="wb-sub">${FT.show}</h3><div class="chips"><button type="button" data-fshow="raid">${FT.showRaid}</button>${s.salvo && s.kind !== 'guns' && (s.A.ssm || (S3 && S3.fxAvail().vls)) ? `<button type="button" data-fshow="strike">${FT.showStrike}</button>` : ''}${s.kind === 'guns' ? `<button type="button" data-fshow="guns">${FT.showStrike}</button>` : ''}</div>`;
  h += `<h3 class="wb-sub">${FT.back}</h3><div class="chips"><button type="button" data-fgo="4">${FT.toEq}</button><button type="button" data-fgo="6">${FT.toSize}</button></div>`;
  el.innerHTML = h;
}
if ($('fightBox')) $('fightBox').addEventListener('click', (e) => {
  const c = e.target.closest('[data-ft]'), fx = e.target.closest('[data-ffix]'), sh = e.target.closest('[data-fshow]'), go = e.target.closest('[data-fgo]');
  if (c) { const k = c.dataset.ft; FB[k] = k === 'n' || k === 'subV' ? +c.dataset.v : k === 'useCells' ? c.dataset.v === '1' : c.dataset.v; renderFight(true); return; }
  if (fx) { const q = $('fightBox')._ffix[fx.dataset.ffix]; if (!q) return; d.eq = d.eq || {}; q.ap(d); if (window.ntTrack) window.ntTrack('wb_ffix_' + q.k); toForm(); rebuild(); renderFight(true); return; }
  if (go) { openTab(go.dataset.fgo); return; }
  if (sh && S3 && lastFight) {
    const k = sh.dataset.fshow;
    if (k === 'raid') S3.raid(plan(lastFight.def), { sup: FB.threat === 'sup' });
    else if (k === 'strike') S3.salvo(Math.round(lastFight.str.salvo));
    else if (k === 'guns') { S3.view('hero'); for (let i = 0; i < 3; i++) setTimeout(() => S3.play('gun'), i * 900); }
    if (window.ntTrack) window.ntTrack('wb_fight_' + k);
  }
});

// ---------- start from a mission ----------
// one tap on a mission makes a full draft: equipment, speed, range, machinery and the smallest hull that passes every check
const QT = ko ? {
  q1: '어떤 일을 하는 배인가요?', q2: '최고 속력', q3: '항속 거리', q4: '뒷갑판 항공기',
  sp: ['보통', '빠르게', '아주 빠르게'], rg: ['가깝게', '보통', '멀리'], kn: '노트', nm: '해리',
  air: { none: '없음', uav: '무인기', helideck: '헬기 갑판', heli: '헬기 + 격납고' },
  run: '알맞은 크기를 찾는 중…', ready: '초안이 나왔어요', other: '다른 비율로 보기',
  pass: '이 크기에서 복원성·건현·마력·갑판 공간·항공기 점검을 모두 통과해요.', floor: (t) => `실제 같은 임무 함정의 크기에 맞춰 ${f(t)} t 이상으로 찾았어요.`, ref: '같은 임무의 실제 함정',
  hullNote: { tri: '단동선으로는 220 m 안에서 맞출 수 없어 삼동선으로 만들었어요.', cat: '단동선과 삼동선으로는 맞출 수 없어 쌍동선으로 만들었어요.' },
  none: '220 m 안에서 이 조건을 모두 맞추는 배를 찾지 못했어요. 속력이나 항속 거리를 한 단계 낮춰 보세요.', slower: '속력 한 단계 낮추기', shorter: '항속 한 단계 줄이기',
  next: '3D 화면에 바로 나와요. 아래 탭에서 하나씩 고칠 수 있어요.', toHull: '선체 다듬기', toEq: '무장 바꾸기', toRes: '결과 보기',
  facts: (h, r) => `길이 ${f(h.d.L)} m · 폭 ${f(h.d.B, 1)} m · 흘수 ${f(r.h.T, 1)} m · 만재 배수량 약 ${f(r.disp)} t · 출력 ${f(r.Pinst / 1000, 1)} MW · ${h.d.crewless ? '무인' : '승조원 ' + f(r.crew) + '명'}`,
  presets: '완성된 기본 설계로 시작하기'
} : {
  q1: 'What is the ship for?', q2: 'Top speed', q3: 'Range', q4: 'Aircraft on the aft deck',
  sp: ['Normal', 'Fast', 'Very fast'], rg: ['Short', 'Normal', 'Long'], kn: 'kn', nm: 'nm',
  air: { none: 'None', uav: 'Drone', helideck: 'Helicopter deck', heli: 'Helicopter + hangar' },
  run: 'Finding the right size…', ready: 'Your draft is ready', other: 'Other proportions',
  pass: 'At this size it passes every check: stability, freeboard, power, deck space and aviation.', floor: (t) => `To match real ships with this mission it looks for ${f(t)} t or more.`, ref: 'Real ships with this mission',
  hullNote: { tri: 'No monohull up to 220 m meets this, so it is a trimaran.', cat: 'No monohull or trimaran meets this, so it is a catamaran.' },
  none: 'No ship up to 220 m meets all of this. Try one step less speed or range.', slower: 'One step slower', shorter: 'One step less range',
  next: 'It is on the 3D view now. Fine-tune it in the tabs below.', toHull: 'Refine the hull', toEq: 'Change weapons', toRes: 'See results',
  facts: (h, r) => `${f(h.d.L)} m long · ${f(h.d.B, 1)} m beam · ${f(r.h.T, 1)} m draught · about ${f(r.disp)} t full load · ${f(r.Pinst / 1000, 1)} MW · ${h.d.crewless ? 'no crew' : f(r.crew) + ' crew'}`,
  presets: 'Or start from a finished design'
};
const Q = { mission: null, speed: 1, range: 1, air: 'none' };
let qToken = 0, qLast = null;
function renderQuick() {
  const box = $('quick'); if (!box) return;
  const m = Q.mission && MISSIONS[Q.mission];
  const chip = (k, v, label, on) => `<button type="button" data-q="${k}" data-v="${v}" class="${on ? 'on' : ''}">${label}</button>`;
  let h = `<p class="wb-qh">${QT.q1}</p><div class="wb-qm">` + Object.entries(MISSIONS).map(([k, x]) => `<button type="button" data-q="mission" data-v="${k}" class="${Q.mission === k ? 'on' : ''}"><i>${x.icon}</i><b>${L(x)}</b><span>${ko ? x.kd : x.ed}</span></button>`).join('') + '</div>';
  if (m) {
    h += `<div class="wb-qrow"><p class="wb-qh">${QT.q2}</p><div class="chips">${m.speeds.map((v, i) => chip('speed', i, `${QT.sp[i]} <small>${v}${ko ? '' : ' '}${QT.kn}</small>`, Q.speed === i)).join('')}</div></div>`;
    h += `<div class="wb-qrow"><p class="wb-qh">${QT.q3}</p><div class="chips">${m.ranges.map((v, i) => chip('range', i, `${QT.rg[i]} <small>${f(v)}${ko ? '' : ' '}${QT.nm}</small>`, Q.range === i)).join('')}</div></div>`;
    if (m.airs.length > 1) h += `<div class="wb-qrow"><p class="wb-qh">${QT.q4}</p><div class="chips">${m.airs.map((a) => chip('air', a, QT.air[a], Q.air === a)).join('')}</div></div>`;
    h += '<div id="qOut" class="wb-qout"></div>';
  }
  box.innerHTML = h;
  if (m && qLast) showDraft(qLast);
}
function useDraft(hit) {
  const keep = { name: d.name, num: d.num, paint: d.paint };
  d = JSON.parse(JSON.stringify(hit.d)); Object.assign(d, keep); delete d._fast; delete d.form; delete d.lines; d.off = {}; d.hv = 2;
  document.querySelectorAll('#presets button').forEach((x) => x.classList.remove('on'));
  base = null; toForm(); firstView = true; rebuild();
}
function showDraft(out) {
  const el = $('qOut'); if (!el) return;
  if (!out.res.length) {
    const m = MISSIONS[Q.mission];
    el.innerHTML = `<p class="wb-bad">${QT.none}</p><div class="chips">${Q.speed > 0 ? `<button type="button" data-qfix="speed">${QT.slower} (${m.speeds[Q.speed - 1]}${ko ? '' : ' '}${QT.kn})</button>` : ''}${Q.range > 0 ? `<button type="button" data-qfix="range">${QT.shorter} (${f(m.ranges[Q.range - 1])}${ko ? '' : ' '}${QT.nm})</button>` : ''}</div>`;
    return;
  }
  const i = out.pick, h = out.res[i];
  el.innerHTML = `<div class="wb-qres"><b class="wb-qok">✓ ${QT.ready}</b><p class="wb-qfacts">${QT.facts(h, h.r)}</p><p class="hint">${out.hull !== 'mono' ? QT.hullNote[out.hull] + ' ' : ''}${QT.pass}${out.minT ? ' ' + QT.floor(out.minT) : ''}</p>${out.ref ? `<p class="hint">${QT.ref}: ${L(out.ref)}</p>` : ''}` +
    (out.res.length > 1 ? `<p class="wb-qh">${QT.other}</p><div class="chips">${out.res.map((x, j) => `<button type="button" data-qpick="${j}" class="${j === i ? 'on' : ''}">${T.sz[x.shape]} <small>${f(x.d.L)} m · ${f(x.r.disp)} t</small></button>`).join('')}</div>` : '') +
    `<p class="hint">${QT.next}</p><div class="chips"><button type="button" data-qtab="2">${QT.toHull}</button><button type="button" data-qtab="4">${QT.toEq}</button><button type="button" data-qtab="5">${QT.toRes}</button></div></div>`;
}
async function runQuick() {
  const el = $('qOut'); if (!el || !Q.mission) return;
  const tok = ++qToken; qLast = null;
  el.innerHTML = `<p class="hint">${QT.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;
  const out = await draft({ mission: Q.mission, speed: Q.speed, range: Q.range, air: Q.air }, { name: d.name, num: d.num, paint: d.paint }, (p) => { const b = $('qBar'); if (b && tok === qToken) b.style.width = Math.round(p * 100) + '%'; });
  if (tok !== qToken) return;
  out.pick = Math.max(0, out.res.findIndex((x) => x.shape === 'balanced'));
  qLast = out; showDraft(out);
  if (out.res.length) useDraft(out.res[out.pick]);
  if (window.ntTrack) window.ntTrack(out.res.length ? 'wb_quick_draft' : 'wb_quick_none');
}
if ($('quick')) {
  $('quick').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.q) {
      const k = b.dataset.q, v = b.dataset.v;
      if (k === 'mission') { Q.mission = v; Q.speed = 1; Q.range = 1; Q.air = MISSIONS[v].air; }
      else Q[k] = k === 'air' ? v : +v;
      qLast = null; renderQuick(); runQuick(); return;
    }
    if (b.dataset.qfix) { Q[b.dataset.qfix] = Math.max(0, Q[b.dataset.qfix] - 1); qLast = null; renderQuick(); runQuick(); return; }
    if (b.dataset.qpick && qLast) { qLast.pick = +b.dataset.qpick; showDraft(qLast); useDraft(qLast.res[qLast.pick]); return; }
    if (b.dataset.qtab) openTab(+b.dataset.qtab);
  });
  renderQuick();
}

// ---------- challenges ----------
function showChallenge(r) {
  sizerInfo();
  const box = $('chal'); if (!box) return;
  const B = bests();
  if (!chal) {
    box.innerHTML = `<p class="hint">${T.ch.pick}</p><div class="wb-chlist">` + Object.entries(CHALLENGES).map(([id, c]) => {
      const b = B[id];
      return `<button type="button" class="wb-chbtn" data-ch="${id}"><b>${L(c)}</b><span>${L(c.goal)}</span><em>${T.ch.best}: ${b ? f(b.score, c.d) + ' ' + c.unit : T.ch.none}</em></button>`;
    }).join('') + '</div>';
    $('chalBar').hidden = true;
    return;
  }
  const j = judge(chal, d, r), c = j.c, b = B[chal];
  const sc = f(j.score, c.d) + ' ' + c.unit;
  box.innerHTML = `<div class="wb-chhead"><b>${L(c)}</b><span>${L(c.goal)}</span></div><ul class="wb-checklist">` +
    j.rules.map((x) => `<li class="${x.ok ? 'ok' : 'bad'}">${L(x.q)}</li>`).join('') + `<li class="${j.checksOk ? 'ok' : 'bad'}">${T.ch.checks}</li></ul>` +
    `<div class="wb-chscore"><span>${T.ch.score}</span><b class="${j.valid ? '' : 'off'}">${sc}</b><em>${T.ch.best}: ${b ? f(b.score, c.d) + ' ' + c.unit : T.ch.none}</em></div>` +
    `<p class="hint">💡 ${L(c.tip)}</p><div class="actions"><button type="button" id="chSave"${j.valid ? '' : ' disabled'}>${T.ch.save}</button><button type="button" class="ghost" id="chShare">${T.ch.share}</button><button type="button" class="ghost" id="chCard"${j.valid ? '' : ' disabled'}>${T.ch.card}</button><button type="button" class="ghost" id="chQuit">${T.ch.quit}</button></div><p class="hint" id="chMsg">${j.valid ? '' : T.ch.invalid}</p>`;
  const bar = $('chalBar'); bar.hidden = false;
  bar.innerHTML = `<b>${L(c)}</b> <span class="${j.valid ? 'ok' : 'bad'}">${j.valid ? '✓' : '✕'} ${sc}</span>`;
  $('chSave').addEventListener('click', () => {
    const nb = saveBest(chal, j.score, location.hash, d.name);
    if (nb) showChallenge(r);
    $('chMsg').textContent = nb ? '🏆 ' + T.ch.saved : T.ch.notBest;
    if (window.ntTrack) window.ntTrack('wb_challenge_save', { challenge: chal });
  });
  $('chShare').addEventListener('click', () => {
    const txt = T.ch.shareText(L(c), sc) + ' ' + location.href;
    if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(txt);
    $('chMsg').textContent = T.ch.copied;
  });
  $('chCard').addEventListener('click', () => scoreCard(L(c), sc));
  $('chQuit').addEventListener('click', () => { chal = null; writeHash(); showChallenge(r); });
}
if ($('chal')) $('chal').addEventListener('click', (e) => {
  const b = e.target.closest('[data-ch]'); if (!b) return;
  chal = b.dataset.ch; const c = CHALLENGES[chal];
  const keep = { name: d.name, num: d.num };
  d = JSON.parse(JSON.stringify(PRESETS[c.start])); Object.assign(d, keep, c.fix || {}); d.off = {}; d.hv = 2;
  toForm(); firstView = true; rebuild();
  if (window.ntTrack) window.ntTrack('wb_challenge_start', { challenge: chal });
});
if ($('chalBar')) $('chalBar').addEventListener('click', () => openTab(1));
function scoreCard(name, sc) {
  if (!S3) return;
  const img = new Image();
  img.onload = () => {
    const w = 1200, h = 630, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d');
    const k = Math.max(w / img.width, h / img.height); g.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k);
    const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, 'rgba(11,37,69,.85)'); grd.addColorStop(0.45, 'rgba(11,37,69,0)'); g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.font = '700 34px system-ui,sans-serif'; g.fillText(name, 48, 70);
    g.font = '800 78px system-ui,sans-serif'; g.fillText(sc, 48, 160);
    g.font = '600 28px system-ui,sans-serif'; g.fillText(`${d.name || ''} ${d.num ? '· ' + d.num : ''}  ${f(lastR.disp)} t · ${f(d.L)} m · ${f(d.vmax)} kn`, 48, 205);
    g.font = '600 24px system-ui,sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('navaltool.com/warship-builder', 48, h - 36);
    const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'warship-challenge.png'; a.click();
  };
  img.src = S3.snapshot(1.5);
}

// tabs: keep every control one tap away, right under the 3D view
function openTab(n) {
  document.querySelectorAll('.wb-tabs [data-tab]').forEach((b) => { const on = b.dataset.tab === String(n); b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  document.querySelectorAll('.wb-pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === String(n)));
  $('form').hidden = String(n) === '5' || String(n) === '6' || String(n) === '7';
  if (String(n) === '6') renderSail(true);
  if (String(n) === '7') renderFight(true);
  const panel = document.querySelector('.wb-panel');
  if (panel && panel.scrollHeight > panel.clientHeight) panel.scrollTop = 0;
  // Phone: if the tab bar is pinned under the view, bring the start of the new tab right under it.
  const bar = document.querySelector('.wb-tabs'), pane = document.querySelector('.wb-pane.on');
  if (bar && pane && getComputedStyle(bar).position === 'sticky' && window.innerWidth <= 900) {
    const gap = pane.getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
    if (gap < 0 || pane.getBoundingClientRect().top > window.innerHeight) window.scrollBy(0, gap - 8);
  }
}
document.querySelector('.wb-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) openTab(b.dataset.tab); });
$('kpi').addEventListener('click', () => openTab(5));
$('badge').addEventListener('click', () => openTab(5));
$('kpi').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTab(5); } });

// toolbar
const tb = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => S3 && S3.view(b.dataset.view)));
tb('photo', () => {
  const on = host.classList.toggle('photo');
  $('photo').textContent = on ? T.photoOn : T.photoOff;
  if (S3) S3.autoRotate(on);
});
tb('png', () => {
  if (!S3) return;
  const url = S3.snapshot(2), a = document.createElement('a');
  a.href = url; a.download = (d.name || 'warship').replace(/[^\w\-가-힣]+/g, '_') + '.png'; a.click();
  if (window.ntTrack) window.ntTrack('export_png');
});
tb('opts', () => host.classList.toggle('opts'));
tb('full', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) host.requestFullscreen(); });
const sunEl = $('sun'), seaEl = $('sea'), spdEl = $('spd'), qEl = $('quality');
let sunT;
if (sunEl) sunEl.addEventListener('input', () => { clearTimeout(sunT); sunT = setTimeout(() => S3 && S3.setSun(+sunEl.value), 60); });
if (seaEl) seaEl.addEventListener('input', () => S3 && S3.setSea(+seaEl.value));
if (spdEl) spdEl.addEventListener('input', () => S3 && S3.setSpeed(+spdEl.value));
if (qEl) qEl.addEventListener('change', () => S3 && S3.setQuality(qEl.value));
const shareBtn = $('share');
if (shareBtn) shareBtn.addEventListener('click', () => { const t = shareBtn.textContent; navigator.clipboard && navigator.clipboard.writeText(location.href); shareBtn.textContent = ko ? '링크 복사됨 ✓' : 'Link copied ✓'; setTimeout(() => (shareBtn.textContent = t), 1800); });

if (window.matchMedia('(max-width:700px)').matches && S3) { S3.setQuality('low'); if (qEl) qEl.value = 'low'; }
readHash();
toForm();
rebuild();
