import { rng, between, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { CREWS, OPEN, STEPS } from './data.js';

/** One year on the street: four crews, each with an arrival time and a last moment it will wait for. */
export function makeYear({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 53 + index * 709 + step * 17), order = shuffle(r, [0, 1, 2, 3]), crews = [];
  const windows = s.groups === 1 ? [between(r, 9, 11.5)] : [between(r, 6, 7), between(r, 14.5, 16)];
  order.forEach((c, i) => {
    const g = s.groups === 1 ? 0 : i % 2, k = s.groups === 1 ? i / 3 : Math.floor(i / 2), W = windows[g], span = s.groups === 1 ? 8 : 4.5;
    const at = W - span + k * (span - 0.6) + between(r, -0.3, 0.3);
    crews.push({ ...CREWS[c], at: Math.max(0.8, at), leave: W + between(r, 2.2, 3.6) });
  });
  return crews.sort((a, b) => a.at - b.at);
}
/** Fewest openings that serve everybody: stab the time spans greedily. */
export function fewest(crews) {
  let n = 0, last = -99; for (const c of [...crews].sort((a, b) => a.leave - b.leave)) if (c.at - OPEN > last) { n++; last = c.leave; } return n;
}
export const begin = (crews) => ({ t: 0, open: 0, openings: 0, alone: 0, crews: crews.map((c) => ({ ...c, state: 'away', known: false })) });
export const waiting = (s) => s.crews.filter((c) => c.state === 'here');
export const over = (s) => s.open <= 0 && s.crews.every((c) => c.state === 'done' || c.state === 'alone');

/** Moves time on. Returns the new state and what happened. */
export function step(s, dt) {
  const t = s.t + dt, open = Math.max(0, s.open - dt), events = []; let { openings, alone } = s;
  const crews = s.crews.map((c) => {
    if (c.state === 'away' && t >= c.at) { const joins = s.open > 0; events.push({ type: joins ? 'join' : 'come', crew: c }); return { ...c, state: joins ? 'done' : 'here' }; }
    if (c.state === 'here' && t >= c.leave) { openings += 1; alone += 1; events.push({ type: 'alone', crew: c }); return { ...c, state: 'alone' }; }
    return c;
  });
  if (s.open > 0 && open === 0) events.push({ type: 'closed' });
  return { state: { ...s, t, open, crews, openings, alone }, events };
}
export function openRoad(s) {
  if (s.open > 0 || !waiting(s).length) return s;
  return { ...s, open: OPEN, openings: s.openings + 1, crews: s.crews.map((c) => (c.state === 'here' ? { ...c, state: 'done' } : c)) };
}
export const patience = (c, t) => clamp((c.leave - t) / (c.leave - c.at));

export function summary(years) {
  const used = years.reduce((a, y) => a + y.openings, 0), best = years.reduce((a, y) => a + y.best, 0), alone = years.reduce((a, y) => a + y.alone, 0), extra = used - best, n = Math.max(1, years.length);
  const why = extra <= n * 0.5 ? 'joined' : alone > extra / 2 ? 'tired' : 'split', q = extra / n;
  return { why, used, best, good: why === 'joined', headline: used ? `The road was opened ${used} ${used === 1 ? 'time' : 'times'}` : 'Nobody opened the road', meters: { cost: clamp5(5 - q * 1.6), time: clamp5(4.6 - q * 1.1), safety: clamp5(5 - q), trust: clamp5(5 - q * 1.5 - alone / n) } };
}
