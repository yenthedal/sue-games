import { rng, between, pick } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { DAYS, JARS, STEPS } from './data.js';

export const KEYS = Object.keys(JARS);
export const oldRule = (step) => ({ metres: STEPS[step].coins, look: 0, tell: 0, clean: 0 });
export const placed = (p) => KEYS.reduce((a, k) => a + p[k], 0);
/** How the crew behaves for a set of coins. It does what it is paid for. */
export const crew = (p) => ({ pace: Math.max(1.5, 5 + 2.2 * p.metres - 0.6 * p.look - 0.7 * p.tell), find: clamp(0.1 + 0.42 * p.look - 0.12 * Math.max(0, p.metres - 2)), honest: clamp(0.15 + 0.5 * p.tell - 0.4 * p.clean) });
/** One day. old: hidden damage from yesterday, which comes up now. */
export function runDay({ step = 0, seed, day, pay, old = 0 }) {
  const s = STEPS[step], r = rng(seed * 43 + day * 97 + step), c = crew(pay), at = Array.from({ length: s.lines }, (_, i) => (i + 0.6 + between(r, -0.18, 0.18)) / (s.lines + 0.2)), ev = at.map((x) => ({ x, kind: r() < c.find ? 'found' : r() < c.honest ? 'hit' : 'hidden', line: pick(r, ['water', 'gas', 'power', 'phone']) }));
  if (pay.look >= 4) ev.push({ x: 0.08, kind: 'stone' }, { x: 0.94, kind: 'stone' }); if (pay.tell >= 4) ev.push({ x: 0.1, kind: 'paper' }, { x: 0.93, kind: 'paper' }); if (old) ev.push({ x: 0.02, kind: 'late' }); ev.sort((a, b) => a.x - b.x);
  const n = (k) => ev.filter((e) => e.kind === k).length, hits = n('hit'), hidden = n('hidden'), metres = Math.max(0, Math.round((c.pace - hits * 1.8 - old * 2.6) * 10) / 10); return { day, pay, ev, metres, hits, hidden, found: n('found'), late: old, stones: n('stone') + n('paper') };
}
export function summary(days, step = 0) {
  const n = days.length, sum = (k) => days.reduce((a, d) => a + d[k], 0), metres = Math.round(sum('metres')), hits = sum('hits'), hidden = sum('hidden'), found = sum('found'), goal = STEPS[step].target * DAYS, broke = hits + hidden, clean = days.reduce((a, d) => a + d.pay.clean, 0), speed = days.reduce((a, d) => a + d.pay.metres, 0), all = days.reduce((a, d) => a + placed(d.pay), 0) || 1, slow = n && metres < STEPS[step].target * n * 0.72;
  const why = !n ? 'none' : broke <= found * 0.45 ? (slow ? 'slow' : 'mix') : clean / all > 0.2 && hidden > 0 ? 'hidden' : speed / all > 0.6 ? 'metres' : 'half'; const lines = found + broke || 1;
  return { why, n, metres, hits, hidden, found, goal, good: why === 'mix', headline: !n ? 'The coins are still in your hand' : why === 'mix' ? 'You got what you paid for. Good' : why === 'slow' ? 'Very safe, very slow' : 'You got what you paid for', meters: { cost: clamp5(n ? 5 - (broke / lines) * 5 : 3), time: clamp5((metres / goal) * 4.2), safety: clamp5(n ? 5 - ((hits + hidden * 1.5) / lines) * 4.6 : 3), trust: clamp5(n ? 5 - (hidden / lines) * 6 - (hits / lines) * 2 : 2) } };
}
