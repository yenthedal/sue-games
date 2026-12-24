import { rng, shuffle, pick } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CASES, HOURS, PIPES, STEPS } from './data.js';

/** Three pipes for one game. One of them can really be proved dead, so "always protect" is not the whole answer. */
export function makeDay({ step = 0, seed }) { const r = rng(seed * 89 + step * 43), pool = STEPS[step].pool, dead = pool.filter((k) => PIPES[k].proof), must = step === 2 ? ['list'] : step === 1 ? ['silent'] : [], one = pick(r, dead), rest = shuffle(r, pool.filter((k) => !PIPES[k].proof && !must.includes(k))); return shuffle(r, [one, ...must, ...rest].slice(0, CASES)); }
export const fresh = (id) => ({ id, vote: null, open: [], hours: 0, act: null });
export const ask = (s, k) => (s.open.includes(k) ? s : { ...s, open: [...s.open, k], hours: s.hours + HOURS[k] });
/** Did the team hold real proof that the pipe is dead? */
export const proven = (s) => PIPES[s.id].proof && s.open.includes('owner');
export function decide(s, act) { const p = PIPES[s.id], ok = proven(s), got = act === 'cut' ? (p.live ? 'hit' : ok ? 'proven' : 'lucky') : p.live ? 'safe' : ok ? 'needless' : 'kept'; return { ...s, act, got }; }
export function summary(done) {
  const n = done.length, c = (k) => done.filter((d) => d.got === k).length, hit = c('hit'), lucky = c('lucky'), needless = c('needless'), hours = done.reduce((a, d) => a + d.hours, 0), votes = done.filter((d) => d.vote !== null && (d.vote === 'live') === PIPES[d.id].live).length, why = !n ? 'none' : hit ? 'guess' : lucky ? 'lucky' : 'good';
  return { why, n, hit, lucky, hours, votes, good: why === 'good', headline: !n ? 'No decision yet' : hit ? `${hit} live ${hit === 1 ? 'line' : 'lines'} cut` : `${n} unknown ${n === 1 ? 'pipe' : 'pipes'}, no live line cut`, meters: { cost: clamp5(n ? 5 - hit * 2 - needless * 0.7 - hours * 0.05 : 3), time: clamp5(n ? 5 - hours * 0.17 - hit : 1), safety: clamp5(n ? 5 - hit * 2.5 - lucky * 1.5 : 3), trust: clamp5(n ? 5 - hit * 2 - lucky : 2) } };
}
