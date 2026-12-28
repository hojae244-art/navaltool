// "Start from a mission": pick what the ship is for, how fast, how far and what flies from it.
// The answers fill in the equipment, speed, range and machinery; the existing size search (size.js)
// then finds the smallest hull that passes every check with the same calculations as the rest of the tool.
import { findSizes } from './size.js';

// generic, fictional fits per mission (see data.js for the items)
export const MISSIONS = {
  patrol: { ko: '연안 경비', en: 'Coastal patrol', icon: '⚓', kd: '해안 가까이 순찰·검문', ed: 'Patrol and inspect near the coast',
    eq: { A: 'gun40', BR: 'eoir', M: 'radar2d', M2: 'rws12', SD: ['rhib'] }, air: 'none', airs: ['none', 'uav', 'helideck'],
    speeds: [24, 28, 32], ranges: [800, 1500, 2500], small: true, minT: 200,
    ref: { ko: '연안 고속함 약 200~600 t', en: 'Coastal fast attack craft, about 200 to 600 t' } },
  asw: { ko: '대잠 호위', en: 'Anti-submarine escort', icon: '◎', kd: '잠수함 찾기, 헬기·어뢰·소나', ed: 'Hunt submarines: helicopter, torpedoes, sonar',
    eq: { A: 'gun76', B: 'vls16', BR: 'eoir', M: 'radar2d', SD: ['rhib', 'tt3', 'decoy'], H: 'ciws', SN: 'sonarHT' }, air: 'heli', airs: ['none', 'helideck', 'heli'],
    speeds: [26, 28, 30], ranges: [3000, 4500, 7000], minT: 3000,
    ref: { ko: '대잠 호위함 만재 약 3,600 t (약 120 m)', en: 'Anti-submarine frigates, about 3,600 t full load (about 120 m)' } },
  aaw: { ko: '함대 방공', en: 'Fleet air defence', icon: '✦', kd: '큰 레이더와 미사일로 함대 지키기', ed: 'Big radar and missiles to guard a fleet',
    eq: { A: 'gun127', B: 'vls64', BR: 'ciws', M: 'aesa', M1: 'ssm8', M2: 'vls32', SD: ['rhib', 'tt3', 'decoy'], H: 'ciws', SN: 'sonarHT' }, air: 'heli', airs: ['none', 'helideck', 'heli'],
    speeds: [28, 30, 32], ranges: [4000, 5500, 7000], minT: 7000,
    ref: { ko: '방공 구축함 약 7,000~10,000 t (150~170 m)', en: 'Air-defence destroyers, about 7,000 to 10,000 t (150 to 170 m)' } },
  multi: { ko: '다목적 호위', en: 'General-purpose frigate', icon: '◆', kd: '대공·대함·대잠을 고르게', ed: 'A bit of everything: air, surface, submarine',
    eq: { A: 'gun76', B: 'vls32', BR: 'eoir', M: 'aesa', M1: 'ssm8', SD: ['rhib', 'tt3', 'decoy'], H: 'ram', SN: 'sonarH' }, air: 'heli', airs: ['none', 'helideck', 'heli'],
    speeds: [26, 28, 30], ranges: [3500, 4500, 6000], minT: 4000,
    ref: { ko: '다목적 호위함 약 3,600~6,700 t (120~145 m)', en: 'General-purpose frigates, about 3,600 to 6,700 t (120 to 145 m)' } },
  module: { ko: '임무 모듈 지원', en: 'Mission-module ship', icon: '▣', kd: '컨테이너 임무 장비로 기뢰·특수전·구조', ed: 'Container modules for mines, special forces, rescue',
    eq: { A: 'gun57', BR: 'eoir', M: 'radar2d', M1: 'bay', SD: ['rhib', 'decoy'] }, air: 'uav', airs: ['none', 'uav', 'helideck', 'heli'],
    speeds: [22, 26, 30], ranges: [2000, 3500, 5000], minT: 2500,
    ref: { ko: '삼동선 연안 전투함 만재 약 3,100 t (약 127 m)', en: 'Trimaran littoral combat ships, about 3,100 t full load (about 127 m)' } },
  usv: { ko: '무인 감시', en: 'Unmanned patrol', icon: '◇', kd: '사람 없이 오래 감시', ed: 'Watch the sea with no crew aboard',
    eq: { A: 'rws12', BR: 'eoir', M: 'navrad', SD: [] }, air: 'none', airs: ['none'], speeds: [28, 34, 40], ranges: [300, 600, 1000], crewless: true, small: true,
    ref: { ko: '무인 수상정은 보통 10~40 m, 수십~백여 t', en: 'Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes' } }
};

// machinery that usually suits the size and speed
function propFor(m, vmax) {
  if (m.small) return 'jet';
  return vmax <= 27 ? 'codad' : vmax <= 30 ? 'codag' : 'cogag';
}

// q = { mission, speed: 0..2, range: 0..2, air }
export function baseFor(q, keep) {
  const m = MISSIONS[q.mission], vmax = m.speeds[q.speed], range = m.ranges[q.range];
  const eq = JSON.parse(JSON.stringify(m.eq));
  if (q.air && q.air !== 'none') eq.AF = q.air; else delete eq.AF;
  // the hangar-roof weapon needs a hangar
  if (eq.AF !== 'heli' && eq.AF !== 'uav') delete eq.H;
  return Object.assign({ hull: 'mono', L: 60, B: 9, D: 5, paint: 'haze' }, keep, {
    hull: 'mono', vmax, vcr: Math.min(20, Math.max(12, Math.round(vmax * 0.55))), range, prop: propFor(m, vmax),
    crewless: !!m.crewless, eq, off: {}, hv: 2, _minT: m.minT || 0
  });
}

// minT: the smallest displacement (t, loaded) for the mission, from public figures of real ships in ref; the size search
// grows the ship until it passes every check and reaches it
// try a monohull first; if no monohull up to 220 m meets everything, try a trimaran, then a catamaran
export async function draft(q, keep, onProgress) {
  const base = baseFor(q, keep);
  const hulls = ['mono', 'tri'].concat(base.eq.AF === 'heli' ? [] : ['cat']);
  for (let i = 0; i < hulls.length; i++) {
    const b = Object.assign(JSON.parse(JSON.stringify(base)), { hull: hulls[i] });
    const res = await findSizes(b, (p) => onProgress && onProgress((i + p) / hulls.length));
    if (res.length) { if (onProgress) onProgress(1); res.forEach((h) => delete h.d._minT); return { hull: hulls[i], res, base: b, minT: base._minT, ref: MISSIONS[q.mission].ref }; }
  }
  if (onProgress) onProgress(1);
  return { hull: null, res: [], base };
}
