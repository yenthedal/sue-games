import { rng, shuffle, pick } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CLUES, PROPS, SLOTS, STEPS } from './data.js';

/** A lane of six places. pipe: metal, plastic or null. clue: a sign above. prop: means nothing. */
export function makeLane({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 41 + index * 733 + step * 7), clues = shuffle(r, CLUES), out = [];
  for (let i = 0; i < s.metal; i++) out.push({ pipe: 'metal' });
  for (let i = 0; i < s.seen; i++) out.push({ pipe: 'plastic', clue: clues[i] });
  for (let i = 0; i < s.hidden; i++) out.push({ pipe: 'plastic', wet: s.wet });
  for (let i = 0; i < s.traced; i++) out.push({ pipe: 'plastic', traced: true });
  let first = true; while (out.length < SLOTS) { out.push({ pipe: null, wet: s.wet && first }); first = false; }
  const props = shuffle(r, PROPS);
  return shuffle(r, out.map((q, i) => ({ pipe: null, clue: null, wet: false, traced: false, depth: 0.35 + r() * 0.4, prop: q.clue || q.traced ? null : r() < 0.75 ? props[i % props.length] : null, ...q })));
}
export const beeps = (lane, i, joined) => lane[i].pipe === 'metal' || (lane[i].traced && !!joined);
export const radar = (lane, i) => (lane[i].wet ? 'noise' : lane[i].pipe ? 'curve' : 'flat');
/** What one hole tells. checked: the radar showed clear ground, or this step has no radar. */
export const dig = (lane, i, checked) => ({ hit: lane[i].pipe, lucky: !lane[i].pipe && !checked });

export function summary(digs) {
  const n = digs.length, clear = digs.filter((d) => !d.hit).length, plastic = digs.filter((d) => d.hit === 'plastic').length, metal = n - clear - plastic, lucky = digs.filter((d) => d.lucky).length, hits = n - clear;
  const why = !n ? 'none' : hits ? (plastic >= metal ? 'silence' : 'ignored') : lucky > n / 3 ? 'lucky' : 'good', q = n ? clear / n : 0;
  return { why, n, clear, plastic, metal, lucky, good: why === 'good', headline: !n ? 'Nothing dug yet' : hits ? `${hits} of ${n} ${n === 1 ? 'hole' : 'holes'} hit a pipe` : `${n} clear ${n === 1 ? 'hole' : 'holes'}`,
    meters: { cost: clamp5(5 - hits * 1.6), time: clamp5(1 + clear * 1.1), safety: clamp5(q * 5 - lucky), trust: clamp5(n ? 1 + q * 4 : 3) } };
}
