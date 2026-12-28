// Six ship classes, each with one or two "look-alike" drafts of a well-known real class.
// Dimensions and tonnages are the published figures (sources in `ref`), the design values are this tool's own
// approximations. Nothing here is design data of a real ship.
//
// type: which 3D builder draws it (combatant = the normal deckhouse ship in models.js; carrier, lhd, bb, sub in bigships.js)
// extra(d): weights the frigate-based model in calc.js does not know about (armour, turrets, air wing, aviation fuel, …),
//   rebuilt from the current dimensions so they follow the sliders. { id, w (t), z (m above keel), kw, crew, dw (deadweight) }

import { defaultForm } from './form.js';

const ST = 7.85; // steel, t/m³

// battleship armour from published thicknesses: side belt, armour deck, turret barbettes, transverse bulkheads, conning tower
function armour(d, a) {
  const Lc = a.cit * d.L, belt = 2 * Lc * a.hb * a.tb * ST, deck = Lc * d.B * 0.9 * a.td * ST;
  const barb = a.nb * Math.PI * a.db * a.hbb * a.tbb * ST, bulk = 2 * d.B * a.hb * a.tb * 0.9 * ST;
  return Math.round(belt + deck + barb + bulk + a.ct);
}

export const CLASSES = {
  aegis: {
    ko: '이지스 구축함', en: 'Aegis destroyer', icon: '✦', kd: '상부구조 4면 레이더, 앞뒤 수직발사관', ed: 'Radar faces on the deckhouse, launchers fore and aft',
    variants: {
      sejong: {
        ko: '세종대왕급 닮은꼴', en: 'Sejong the Great-like', type: 'combatant',
        ref: { full: 10000, std: 7650, L: 166, B: 21.4, T: 6.25, note: { ko: '1차분 기준. 기준 배수량 7,650 t, 만재 10,000 t', en: 'Batch I. 7,650 t standard, 10,000 t full load' }, src: 'https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer' },
        // long continuous superstructure from the bridge back to the hangar, funnels spaced apart, one wide hangar
        look: { house: 0.3, funnelGap: 0.035, levels: 4 },
        d: { hull: 'mono', L: 162, B: 21.4, D: 14, vmax: 30, vcr: 18, range: 5500, prop: 'cogag', paint: 'blue', num: '991', form: { flare: 0.3, sheer: 0.2, rake: 1.3 },
          eq: { A: 'gun127', B: 'vls48', BR: 'ciws', M: 'spy', M1: 'ssm8', M2: 'vls80', SD: ['rhib', 'tt3', 'decoy'], H: 'ram', AF: 'heli', SN: 'sonarHT' } }
      },
      burke: {
        ko: '알레이버크급 닮은꼴', en: 'Arleigh Burke-like', type: 'combatant',
        ref: { full: 9700, L: 155.3, B: 20, T: 9.4, note: { ko: 'Flight IIA 기준, 만재 9,700 t. 흘수는 소나 돔까지', en: 'Flight IIA, 9,700 t full load. Draught to the sonar dome' }, src: 'https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer' },
        // wide flaring bow, aft launcher between two outboard hangars, funnels well apart
        look: { split: true, house: 0.17, funnelGap: 0.13, aftUp: true },
        d: { hull: 'mono', L: 152, B: 20, D: 13.2, vmax: 31, vcr: 20, range: 4400, prop: 'cogag', paint: 'haze', num: '79', form: { flare: 0.5, sheer: 0.4, rake: 1.2 },
          eq: { A: 'gun127', B: 'vls32', BR: 'none', M: 'spy', M2: 'vls64', SD: ['rhib', 'tt3', 'decoy'], H: 'ciws', AF: 'heli', SN: 'sonarHT' } }
      }
    }
  },
  frigate: {
    ko: '호위함', en: 'Frigate', icon: '◆', kd: '헬기·소나·대함 미사일을 고르게', ed: 'Helicopter, sonar and missiles in a mid-size hull',
    variants: {
      daegu: {
        ko: '대구급 닮은꼴', en: 'Daegu-like', type: 'combatant',
        ref: { full: 3600, light: 3100, L: 122, B: 14, T: 4, note: { ko: '경하 3,100 t, 만재 3,600 t', en: '3,100 t light, 3,600 t full load' }, src: 'https://en.wikipedia.org/wiki/Daegu-class_frigate' },
        d: { hull: 'mono', L: 120, B: 14.2, D: 9.6, vmax: 30, vcr: 16, range: 4500, prop: 'iep', paint: 'haze', num: '818', form: { flare: 0.16, sheer: 0.12, rake: 0.9 },
          eq: { A: 'gun127', B: 'vls16', BR: 'eoir', M: 'radar2d', M1: 'ssm8', SD: ['rhib', 'tt3', 'decoy'], H: 'ram', AF: 'heli', SN: 'sonarHT' } }
      }
    }
  },
  carrier: {
    ko: '항공모함', en: 'Aircraft carrier', icon: '▭', kd: '경사 갑판, 아일랜드, 함재기', ed: 'Angled deck, island, air wing',
    variants: {
      nimitz: {
        ko: '니미츠급 닮은꼴', en: 'Nimitz-like', type: 'carrier',
        ref: { full: 104000, L: 332.8, Lwl: 317, B: 40.8, Bfd: 76.8, T: 11.3, note: { ko: '만재 약 101,600~106,300 t, 비행갑판 폭 76.8 m', en: 'About 101,600 to 106,300 t full load, flight deck 76.8 m wide' }, src: 'https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier' },
        look: { island: 0.57, islandL: 0.085, ford: false, elev: [['s', 0.62], ['s', 0.53], ['s', 0.33], ['p', 0.2]], cats: 4, deck: 76.8 },
        d: { hull: 'mono', L: 318, B: 40.8, D: 30, vmax: 30, vcr: 20, range: 20000, prop: 'nuclear', paint: 'haze', num: '68', eq: {}, form: { Cp: 0.74, Cm: 0.94, lcb: -1, cwp: 0.86, wT: 0.92, sheer: 0.04, flare: 0.3, rake: 0.5 } },
        kit: carrierKit(64),
        extra: (d) => carrierExtra(d, 76.8)
      },
      ford: {
        ko: '포드급 닮은꼴', en: 'Gerald R. Ford-like', type: 'carrier',
        ref: { full: 101600, L: 333, B: 41, Bfd: 78, T: 12, note: { ko: '만재 약 100,000 LT(101,600 t), 비행갑판 폭 78 m', en: 'About 100,000 long tons (101,600 t) full load, flight deck 78 m wide' }, src: 'https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier' },
        look: { island: 0.68, islandL: 0.06, ford: true, elev: [['s', 0.6], ['s', 0.5], ['p', 0.2]], cats: 4, deck: 78 },
        d: { hull: 'mono', L: 318, B: 41, D: 30, vmax: 30, vcr: 20, range: 20000, prop: 'nuclear', paint: 'haze', num: '78', eq: {}, form: { Cp: 0.7, Cm: 0.94, lcb: -1, cwp: 0.84, wT: 0.92, sheer: 0.04, flare: 0.3, rake: 0.5 } },
        kit: carrierKit(70),
        extra: (d) => carrierExtra(d, 78)
      }
    }
  },
  lhd: {
    ko: '강습상륙함', en: 'Amphibious assault ship', icon: '▬', kd: '곧은 비행갑판, 헬기, 웰 독', ed: 'Straight flight deck, helicopters, well deck',
    variants: {
      dokdo: {
        ko: '독도급 닮은꼴', en: 'Dokdo-like', type: 'lhd',
        ref: { full: 19500, light: 14300, L: 199, B: 31, T: 7, note: { ko: '경하 14,300 t, 만재 19,500 t (본문에는 14,000 / 18,000 t으로도 나와요)', en: '14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)' }, src: 'https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship' },
        look: { island: 0.52, islandL: 0.2, spots: 5, elev: [['c', 0.12], ['c', 0.7]], funnels: 2, deck: 31 },
        d: { hull: 'mono', L: 194, B: 31, D: 21, vmax: 23, vcr: 18, range: 10000, prop: 'codad', paint: 'haze', num: '6111', eq: {}, kStruct: 0.62, form: { Cp: 0.64, Cm: 0.92, lcb: -1.5, sheer: 0.03, flare: 0.12, rake: 0.6 } },
        kit: lhdKit('heli', 1500, 720),
        extra: (d) => lhdExtra(d, 31)
      },
      wasp: {
        ko: '와스프급 닮은꼴', en: 'Wasp-like', type: 'lhd',
        ref: { full: 41150, L: 257, B: 31.8, Bfd: 42.7, T: 8.1, note: { ko: '만재 40,500 LT(41,150 t), 비행갑판 폭 약 42.7 m', en: '40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide' }, src: 'https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship' },
        look: { island: 0.5, islandL: 0.14, spots: 9, elev: [['p', 0.48], ['s', 0.3]], funnels: 2, deck: 42.7, jets: true },
        d: { hull: 'mono', L: 250, B: 31.8, D: 23, vmax: 22, vcr: 18, range: 9500, prop: 'steam', paint: 'haze', num: '1', eq: {}, kStruct: 0.86, form: { Cp: 0.66, Cm: 0.94, lcb: -1.5, cwp: 0.82, wT: 0.9, sheer: 0.03, flare: 0.25, rake: 0.6 } },
        kit: lhdKit('mix', 2500, 1690),
        extra: (d) => lhdExtra(d, 42.7)
      }
    }
  },
  sub: {
    ko: '잠수함', en: 'Submarine', icon: '●', kd: '함교탑, 십자형 꼬리, 수직발사관', ed: 'Sail, cross-shaped tail, vertical launchers',
    variants: {
      kss3: {
        ko: '도산안창호급 닮은꼴', en: 'Dosan Ahn Changho-like', type: 'sub',
        ref: { surf: 3358, sub: 3750, L: 83.5, B: 9.6, T: 7.62, vs: 12, vd: 20, note: { ko: '1차분 기준. 수상 3,358 t, 수중 3,750 t, 수중 20노트', en: 'Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged' }, src: 'https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine' },
        look: { sail: 0.66, vls: 6 },
        kit: { vls: { ko: '수직발사관', en: 'Vertical launchers', def: 'v6', opts: {
          v0: { ko: '없음', en: 'None', n: 0 }, v6: { ko: '6셀', en: '6 cells', n: 6 }, v10: { ko: '10셀', en: '10 cells', n: 10 } } } },
        d: { hull: 'mono', L: 83.5, B: 9.6, D: 9.6, vmax: 20, vcr: 8, range: 10000, prop: 'iep', paint: 'black', num: '083', eq: {} }
      }
    }
  },
  bb: {
    ko: '전함', en: 'Battleship', icon: '▲', kd: '3연장 거포 3기, 함교탑, 두꺼운 장갑', ed: 'Three triple big-gun turrets, tower, heavy armour',
    variants: {
      iowa: {
        ko: '아이오와급 닮은꼴', en: 'Iowa-like', type: 'bb',
        ref: { full: 58460, std: 48590, L: 270.4, Lwl: 262.1, B: 33, T: 11.3, note: { ko: '완공 때 기준 47,825 LT, 만재 57,540 LT(58,460 t)', en: '47,825 long tons standard as built, 57,540 long tons (58,460 t) full load' }, src: 'https://en.wikipedia.org/wiki/Iowa-class_battleship' },
        look: { style: 'iowa', turrets: [0.71, 0.635, 0.25], funnels: [0.5, 0.42], sec: 10 },
        d: { hull: 'mono', L: 264, B: 33, D: 18, vmax: 33, vcr: 15, range: 15000, prop: 'steam', paint: 'blue', num: '61', eq: {}, form: { Cp: 0.6, Cm: 0.94, lcb: -1, sheer: 0.3, flare: 0.4, rake: 0.7, fore: 0.18, wT: 0.3, tT: 0 } },
        kit: { refit: { ko: '시기', en: 'Period', def: 'y44', opts: {
          y44: { ko: '1944년 모습', en: 'As in 1944', sec: 10, aa: 350, mis: 0 },
          y84: { ko: '1980년대 현대화', en: '1980s modernisation', sec: 6, aa: 120, mis: 1, kd: '부포 넷을 떼고 토마호크 상자 발사대 8기, 하푼 16발, 근접방어무기 4기', ed: 'Four 5-inch mounts off for 8 Tomahawk box launchers, 16 Harpoon and 4 close-in guns' } } } },
        extra: (d) => bbExtra(d, { turret: 1700, nTur: 3, sec: 80, aa: 350,
          arm: { cit: 0.52, hb: 9.6, tb: 0.23, td: 0.2, nb: 3, db: 12.6, hbb: 9, tbb: 0.34, ct: 500 } })
      },
      yamato: {
        ko: '야마토급 닮은꼴', en: 'Yamato-like', type: 'bb',
        ref: { full: 72809, std: 65000, L: 263, Lwl: 256, B: 38.9, T: 10.4, note: { ko: '설계 기준 65,000 t, 만재 72,809 t', en: '65,000 t standard design, 72,809 t full load' }, src: 'https://en.wikipedia.org/wiki/Yamato-class_battleship' },
        look: { style: 'yamato', turrets: [0.7, 0.625, 0.27], funnels: [0.47], sec: 4 },
        d: { hull: 'mono', L: 256, B: 38.9, D: 18.5, vmax: 27, vcr: 16, range: 7200, prop: 'steam', paint: 'dark', num: '', eq: {}, form: { Cp: 0.72, Cm: 0.94, lcb: -0.5, sheer: 0.42, flare: 0.55, rake: 0.8, fore: 0.14, wT: 0.34, tT: 0 } },
        kit: { refit: { ko: '시기', en: 'Period', def: 'y41', opts: {
          y41: { ko: '1941년 완공 때', en: 'As completed, 1941', sec: 4, aa: 450, mis: 0 },
          y45: { ko: '1945년 대공 강화', en: '1945, more anti-aircraft', sec: 2, aa: 950, mis: 0, kd: '양옆 부포탑 둘을 떼고 대공포를 크게 늘림', ed: 'Two wing secondary turrets off, many more anti-aircraft guns' } } } },
        extra: (d) => bbExtra(d, { turret: 2510, nTur: 3, sec: 180, aa: 450,
          arm: { cit: 0.54, hb: 11, tb: 0.3, td: 0.215, nb: 3, db: 14.7, hbb: 10, tbb: 0.56, ct: 900 } })
      }
    }
  }
};

// carrier: air wing on deck and in the hangar, aviation fuel and ordnance (deadweight), the flight deck and gallery
// decks that overhang the hull (structure the L×B×D rule does not see), and the air wing's people
// the option chosen for a kit group of the current design (or the class default)
export function kitOf(d, g) {
  const k = classOf(d), K = k && k.v.kit && k.v.kit[g]; if (!K) return null;
  const id = (d.kit && K.opts[d.kit[g]]) ? d.kit[g] : K.def;
  return Object.assign({ id }, K.opts[id]);
}
function carrierKit(n) {
  return {
    air: { ko: '함재기', en: 'Air wing', def: 'std', opts: {
      light: { ko: `가볍게 · 약 ${Math.round(n * 0.7)}대`, en: `Light · about ${Math.round(n * 0.7)}`, n: Math.round(n * 0.7) },
      std: { ko: `평소 · 약 ${n}대`, en: `Usual · about ${n}`, n },
      max: { ko: `가득 · 약 ${Math.round(n * 1.3)}대`, en: `Full · about ${Math.round(n * 1.3)}`, n: Math.round(n * 1.3) } } },
    def: { ko: '자체 방어', en: 'Self-defence', def: 'std', opts: {
      std: { ko: '근접방어무기 2 · 램 2', en: '2 close-in guns · 2 RAM', c: 2, m: 2 },
      heavy: { ko: '근접방어무기 4 · 램 4', en: '4 close-in guns · 4 RAM', c: 4, m: 4 } } }
  };
}
function lhdKit(def, cargo, troops) {
  return {
    air: { ko: '항공기', en: 'Aircraft', def, opts: {
      heli: { ko: '헬기만', en: 'Helicopters only', h: 1, j: 0, t: 0 },
      mix: { ko: '헬기 + 수직이착륙기', en: 'Helicopters + jump jets', h: 0.6, j: 0.25, t: 0.15 },
      jets: { ko: '수직이착륙기 위주', en: 'Mostly jump jets', h: 0.3, j: 0.7, t: 0, kd: '경항모처럼 쓰는 가상 구성', ed: 'A light-carrier style fit, made up' } } },
    troops: { ko: '상륙군', en: 'Landing force', def: 'full', opts: {
      none: { ko: '안 태움', en: 'None', f: 0 }, half: { ko: '절반', en: 'Half', f: 0.5 }, full: { ko: `가득 · 약 ${troops}명`, en: `Full · about ${troops}`, f: 1 } }, cargo, troops }
  };
}
function carrierExtra(d, Bfd) {
  const over = Math.max(0, Bfd - d.B) * d.L * 0.55; // overhang area, m²
  const nAir = kitOf(d, 'air').n, df = kitOf(d, 'def'), fa = nAir / 64;
  return [
    { id: 'deck', ko: '비행갑판·회랑 갑판 (선체 밖 돌출부)', en: 'Flight deck and galleries outboard of the hull', w: Math.round(over * 1.6), z: d.D - 2 },
    { id: 'air', ko: `함재기 약 ${nAir}대`, en: `Air wing, about ${nAir} aircraft`, w: nAir * 20, z: d.D + 1 },
    { id: 'jp5', ko: '항공유', en: 'Aviation fuel', w: Math.round(28 * d.L * fa), z: 0.25 * d.D, dw: true },
    { id: 'ord', ko: '탄약·무장', en: 'Ordnance', w: Math.round(6.5 * d.L * fa), z: 0.3 * d.D, dw: true },
    { id: 'def', ko: '자체 방어 무기', en: 'Self-defence weapons', w: df.c * 7 + df.m * 9, z: d.D - 3, kw: df.c * 25 + df.m * 10 },
    { id: 'people', ko: '비행단 인원', en: 'Air wing people', w: 0, z: 0.6 * d.D, crew: Math.round(2400 * fa) }
  ];
}
function lhdExtra(d, Bfd) {
  const over = Math.max(0, Bfd - d.B) * d.L * 0.6, K = classOf(d).v.kit.troops, a = kitOf(d, 'air'), tf = kitOf(d, 'troops').f;
  const spots = classOf(d).v.look.spots, nAir = Math.round(spots * 2.2), cargo = K.cargo * tf, troops = Math.round(K.troops * tf);
  const airW = Math.round(nAir * (a.h * 12 + a.j * 14 + a.t * 22));
  return [
    { id: 'deck', ko: '비행갑판 돌출부', en: 'Flight deck outboard of the hull', w: Math.round(over * 1.4), z: d.D - 2 },
    { id: 'well', ko: '웰 독·차량 갑판 구조', en: 'Well deck and vehicle deck structure', w: Math.round(0.012 * d.L * d.B * d.D), z: 0.3 * d.D },
    { id: 'air', ko: `항공기 약 ${nAir}대`, en: `About ${nAir} aircraft`, w: airW, z: d.D + 1 },
    { id: 'cargo', ko: '상륙군 차량·장비·보급', en: 'Landing force vehicles, kit and stores', w: cargo, z: 0.35 * d.D, dw: true },
    // berths for the full landing force are built in whether or not the troops are aboard; the troops, their kit and stores are deadweight
    { id: 'berths', ko: `상륙군 거주 구역 (${K.troops}명분)`, en: `Troop berths (${K.troops})`, w: Math.round(K.troops * 1.3), z: 0.55 * d.D },
    { id: 'troops', ko: `상륙군 약 ${troops}명`, en: `About ${troops} embarked troops`, w: Math.round(troops * 0.35), z: 0.55 * d.D, dw: true }
  ];
}
function bbExtra(d, o) {
  const k = kitOf(d, 'refit'), mis = k.mis ? [{ id: 'mis', ko: '미사일 발사대·근접방어무기', en: 'Missile launchers and close-in guns', w: 8 * 32 + 16 * 2 + 4 * 6, z: d.D + 5 }] : [];
  return [...mis,
    { id: 'armour', ko: '장갑 (현측 띠·장갑 갑판·바벳·격벽)', en: 'Armour (belt, armour deck, barbettes, bulkheads)', w: armour(d, o.arm), z: 0.45 * d.D },
    { id: 'turrets', ko: `3연장 주포탑 ${o.nTur}기`, en: `${o.nTur} triple main turrets`, w: o.turret * o.nTur, z: d.D + 2.5 },
    { id: 'sec', ko: '부포', en: 'Secondary guns', w: o.sec * k.sec, z: d.D + 4 },
    { id: 'aa', ko: '대공포·사격 지휘 장치', en: 'Anti-aircraft guns and directors', w: k.aa, z: d.D + 8 }
  ];
}

export const classOf = (d) => (d && d.cls && CLASSES[d.cls] && CLASSES[d.cls].variants[d.cv] ? { c: CLASSES[d.cls], v: CLASSES[d.cls].variants[d.cv] } : null);
export const typeOf = (d) => { const k = classOf(d); return k ? k.v.type : 'combatant'; };

// a fresh design for one variant, keeping the user's name and paint choice only when asked
export function designFor(cls, cv, keep = {}) {
  const v = CLASSES[cls].variants[cv];
  const d = JSON.parse(JSON.stringify(v.d));
  Object.assign(d, { cls, cv, hv: 2, off: {}, crewless: false, name: keep.name || d.name || '' });
  if (!d.num) d.num = '';
  // a complete hull form, so that share links can carry it
  if (d.form) d.form = Object.assign(defaultForm(d.hull, d.L), d.form);
  d.kit = {};
  refreshExtra(d);
  return d;
}
export function refreshExtra(d) {
  const k = classOf(d);
  if (k && k.v.extra) d.extra = k.v.extra(d); else delete d.extra;
}

// ---------- submarine ----------
// Body of revolution: elliptic nose, parallel middle body, tapered tail. Submerged displacement is the enclosed
// volume × sea water density (free-flooding spaces ignored); surfaced displacement uses a reserve buoyancy of 11.7%,
// the share the published Batch I figures give (3,750 / 3,358 t). Resistance submerged: flat-plate friction (ITTC 1957)
// with a form factor for streamlined bodies (Hoerner), plus 30% for the sail and fins. No surface-ship formulas.
// Dm here is the pressure-hull diameter: SUB_K of the published beam (the beam also covers the casing and fittings)
export const SUB_K = 0.865;
export function subProfile(L, Dm) {
  const xn = 0.13 * L, xt = 0.27 * L; // nose length, tail length
  return (x) => {
    if (x > L - xn) { const u = (x - (L - xn)) / xn; return (Dm / 2) * Math.sqrt(Math.max(0, 1 - u * u)); }
    if (x < xt) { const u = 1 - x / xt; return (Dm / 2) * Math.max(0.05, 1 - Math.pow(u, 1.45)); }
    return Dm / 2;
  };
}
// launcher cells, about 25 t each with their structure (an estimate: no public figure), set against the reference fit
export function subPayload(d) { const k = kitOf(d, 'vls'), n0 = 6; return { n: k ? k.n : n0, dw: ((k ? k.n : n0) - n0) * 25 }; }
export function subCompute(d, ref) {
  const L = d.L, Dm = SUB_K * d.B, R = subProfile(L, Dm), n = 240;
  let V = 0, S = 0;
  for (let i = 0; i < n; i++) {
    const x0 = (i / n) * L, x1 = ((i + 1) / n) * L, r0 = R(x0), r1 = R(x1);
    V += Math.PI * ((r0 + r1) / 2) ** 2 * (x1 - x0);
    S += Math.PI * (r0 + r1) * Math.hypot(x1 - x0, r1 - r0);
  }
  const sub = V * 1.025, surf = sub / 1.117;
  const nu = 1.19e-6, v = (d.vmax || 20) * 0.5144, Re = (v * L) / nu, Cf = 0.075 / (Math.log10(Re) - 2) ** 2;
  const DL = Dm / L, k = 1.5 * DL ** 1.5 + 7 * DL ** 3;
  const Rt = 0.5 * 1025 * v * v * S * Cf * (1 + k) * 1.3, P = (Rt * v) / 0.7 / 1e6; // MW at the shaft
  return { sub, surf, V, S, Cf, k, P, LD: L / Dm, T: (ref && ref.T) || Dm * 0.79, ref };
}
