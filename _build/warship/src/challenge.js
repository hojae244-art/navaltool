// Design challenges: a goal, a few rules and a score. Best scores are kept on this device.
import { ITEMS } from './data.js';

const payload = (r) => r.eq.reduce((s, e) => s + e.w, 0);
const pass = (r) => r.checks.every((c) => c.ok);

// rule(d, r) -> true when met; score(d, r) -> number; better: 'high' | 'low'
export const CHALLENGES = {
  drag: {
    en: 'Low-drag frigate', ko: '저항 적은 호위함',
    goal: { en: 'Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.', ko: '최소 출력으로 30노트 내기. 길이 130 m 이하, 헬기 갑판 유지.' },
    tip: { en: 'Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.', ko: '선체 탭에서 선수를 날카롭게, 수선을 날씬하게 그린 뒤 길고 좁은 선체를 시도해 보세요.' },
    start: 'frigate', fix: { vmax: 30 }, unit: 'MW', d: 2, better: 'low',
    rules: [
      { en: 'Top speed 30 kn', ko: '최고 속력 30노트', ok: (d) => d.vmax >= 30 },
      { en: 'Length ≤ 130 m', ko: '길이 130 m 이하', ok: (d) => d.L <= 130 },
      { en: 'Helicopter deck + hangar', ko: '헬기 갑판 + 격납고', ok: (d) => d.eq.AF === 'heli' }
    ],
    score: (d, r) => r.Pinst / 1000
  },
  sprint: {
    en: 'Speed record under 500 t', ko: '500 t 이하 속력 기록',
    goal: { en: 'Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.', ko: '유인, 500 t 이하, 40 mm 이상 함포를 단 배로 최고 속력 내기.' },
    tip: { en: 'Power density and fuel load limit you: shorten the range and keep weight low.', ko: '출력 밀도와 연료가 한계입니다. 항속 거리를 줄이고 무게를 낮추세요.' },
    start: 'patrol', unit: 'kn', d: 0, better: 'high',
    rules: [
      { en: 'Displacement ≤ 500 t', ko: '배수량 500 t 이하', ok: (d, r) => r.disp <= 500 },
      { en: 'Crewed', ko: '유인', ok: (d) => !d.crewless },
      { en: 'Gun 40 mm or larger', ko: '40 mm 이상 함포', ok: (d) => Object.values(d.eq).flat().some((id) => ITEMS[id] && ITEMS[id].kind === 'gun') }
    ],
    score: (d) => d.vmax
  },
  range: {
    en: 'Longest range under 2,000 t', ko: '2,000 t 이하 최장 항속',
    goal: { en: 'Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.', ko: '2,000 t 이하, 최고 25노트 이상인 배로 순항 16노트에서 가장 멀리 가기.' },
    tip: { en: 'A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.', ko: '날씬한 선체는 마일당 연료가 적습니다. 디젤이 가스터빈보다 연료를 덜 씁니다.' },
    start: 'corvette', fix: { vcr: 16 }, unit: 'nm', d: 0, better: 'high',
    rules: [
      { en: 'Displacement ≤ 2,000 t', ko: '배수량 2,000 t 이하', ok: (d, r) => r.disp <= 2000 },
      { en: 'Cruise 16 kn', ko: '순항 16노트', ok: (d) => d.vcr >= 16 },
      { en: 'Top speed ≥ 25 kn', ko: '최고 속력 25노트 이상', ok: (d) => d.vmax >= 25 }
    ],
    score: (d) => d.range
  },
  payload: {
    en: 'Most payload under 1,500 t', ko: '1,500 t 이하 최대 탑재량',
    goal: { en: 'Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.', ko: '1,500 t 이하이면서 26노트를 내는 배에 가장 무거운 장비 싣기.' },
    tip: { en: 'Heavy items low and amidships keep GM up. Deck space is the other limit.', ko: '무거운 장비를 낮고 가운데에 두면 GM이 유지됩니다. 갑판 공간도 한계입니다.' },
    start: 'corvette', unit: 't', d: 0, better: 'high',
    rules: [
      { en: 'Displacement ≤ 1,500 t', ko: '배수량 1,500 t 이하', ok: (d, r) => r.disp <= 1500 },
      { en: 'Top speed ≥ 26 kn', ko: '최고 속력 26노트 이상', ok: (d) => d.vmax >= 26 }
    ],
    score: (d, r) => payload(r)
  }
};

// status of a design against a challenge
export function judge(id, d, r) {
  const c = CHALLENGES[id];
  const rules = c.rules.map((q) => ({ q, ok: !!q.ok(d, r) }));
  const checksOk = pass(r);
  const valid = checksOk && rules.every((x) => x.ok);
  return { c, rules, checksOk, valid, score: c.score(d, r) };
}

const KEY = 'nt_wb_best';
export function bests() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
// returns true when this is a new best
export function saveBest(id, score, hash, name) {
  const b = bests(), c = CHALLENGES[id], old = b[id];
  const better = !old || (c.better === 'high' ? score > old.score : score < old.score);
  if (better) { b[id] = { score, hash, name, at: Date.now() }; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) { /* storage full or blocked */ } }
  return better;
}
