import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { ALARMS, ORDER, ROUNDS, STEPS, WRONG } from './data.js';

/** Streets: 0 up, 1 right, 2 down, 3 left. wind is the street that the gas blows into. */
export function makeAlarms({ step = 0, seed }) { const r = rng(seed * 97 + step * 29), s = STEPS[step]; return shuffle(r, s.pool).slice(0, ROUNDS).map((id, i) => { const wind = Math.floor(r() * 4); return { id, wind, turnTo: s.turn && i !== 1 ? (wind + (r() < 0.5 ? 1 : 3)) % 4 : null, seed: Math.floor(r() * 1e6) }; }); }
export const begin = (alarm) => ({ alarm, wind: alarm.wind, done: [], early: 0, wrong: 0, way: 0, gas: 1, turn: 0, asking: false, over: false, used: [] });
export const up = (s) => (s.wind + 2) % 4;
/** Which actions are right now? call and block may change places. */
export function next(s) { if (!s.done.includes('stop')) return ['stop']; if (!s.done.includes('away')) return ['away']; const both = ['call', 'block'].filter((k) => !s.done.includes(k)); return both.length ? both : s.done.includes('wait') ? [] : ['wait']; }
/** Four cards: one that is right now, one that is right but too early if there is one, and mistakes. */
export function hand(s) {
  const r = rng(s.alarm.seed + s.turn * 13), now = next(s), late = ORDER.filter((k) => !s.done.includes(k) && !now.includes(k)), bad = shuffle(r, Object.keys(WRONG).filter((k) => !s.used.includes(k) && (k !== 'tape' || ALARMS[s.alarm.id].digger) && (k !== 'lamp' || s.alarm.id !== 'hiss')));
  const list = [pick(r, now), ...(late.length ? [pick(r, late)] : [])]; return shuffle(r, [...list, ...bad].slice(0, 4));
}
export function choose(s, k) {
  if (next(s).includes(k)) { if (k === 'away') return { ...s, asking: true, last: null }; const done = [...s.done, k]; return { ...s, done, turn: s.turn + 1, over: k === 'wait', last: { ok: true, k } }; }
  const early = ORDER.includes(k); return { ...s, early: s.early + (early ? 1 : 0), wrong: s.wrong + (early ? 0 : 1), gas: s.gas + 1, turn: s.turn + 1, used: early ? s.used : [...s.used, k], last: { ok: false, k, early } };
}
/** Tap a street to leave by. Against the wind is right. */
export function leave(s, way) { const d = way === up(s) ? 'up' : way === s.wind ? 'down' : 'side'; if (d !== 'up') return { ...s, way: s.way + 1, gas: s.gas + 1, last: { way: d } }; return { ...s, asking: false, out: way, done: [...s.done, 'away'], turn: s.turn + 1, last: { ok: true, k: 'away', way: d } }; }
/** The wind may turn once, before the team has left. */
export const turnWind = (s) => (s.alarm.turnTo === null || s.done.length !== 1 || s.turned ? s : { ...s, wind: s.alarm.turnTo, turned: true });
export function summary(list) {
  const done = list.filter((s) => s.over), n = done.length, sum = (k) => list.reduce((a, s) => a + s[k], 0), early = sum('early'), wrong = sum('wrong'), way = sum('way'), bad = early + wrong + way, why = !n ? 'none' : bad < 2 ? 'good' : wrong > early + way ? 'repair' : 'order';
  return { why, n, early, wrong, way, bad, good: why === 'good', headline: !n ? 'The gas is still leaking' : bad ? `${n} ${n === 1 ? 'alarm' : 'alarms'} handled, ${bad} ${bad === 1 ? 'mistake' : 'mistakes'}` : `${n} ${n === 1 ? 'alarm' : 'alarms'}, no time lost`, meters: { cost: clamp5(n ? 5 - bad * 0.4 : 2), time: clamp5(n ? n * 1.67 - bad * 0.3 : 0), safety: clamp5(n ? 5 - wrong * 1.1 - way * 0.9 - early * 0.6 : 1), trust: clamp5(n ? 5 - bad * 0.6 : 1) } };
}
