import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CHANCE, PLACES, STEPS } from './data.js';

/** Spots along the crew's way: signs 0..3 (how likely), place (who suffers), wet (two bars). */
export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 37 + index * 541 + step * 23), kinds = Object.keys(PLACES);
  // Always at least one likely and harmful spot, one harmful without signs, one likely in a field.
  const fixed = [{ signs: 3, place: 'hospital' }, { signs: 0, place: pick(r, ['hospital', 'school']) }, { signs: 3, place: 'field' }, { signs: 2, place: 'school' }];
  while (fixed.length < s.spots) fixed.push({ signs: Math.floor(r() * 3.2), place: pick(r, [...kinds, 'homes', 'field']) });
  const wet = new Set(shuffle(r, [...Array(s.spots).keys()]).slice(0, s.wet));
  return shuffle(r, fixed).map((f, i) => ({ i, signs: Math.min(3, f.signs), place: f.place, wet: wet.has(i), cost: wet.has(i) ? 2 : 1, line: r() < CHANCE[Math.min(3, f.signs)] }));
}
export const risk = (q) => CHANCE[q.signs] * PLACES[q.place].harm;
/** The most risk that can be removed with these bars (tries every choice). */
export function best(street, bars) { let top = 0; const go = (i, left, sum) => { if (sum > top) top = sum; for (let k = i; k < street.length; k++) if (street[k].cost <= left) go(k + 1, left - street[k].cost, sum + risk(street[k])); }; go(0, bars, 0); return top; }
/** Quality of the choice, 0 to 1. Luck does not count. */
export const quality = (street, checked, bars) => checked.reduce((a, i) => a + risk(street[i]), 0) / best(street, bars);
export const hits = (street, checked) => street.filter((q) => q.line && !checked.includes(q.i));

/** streets: [{ quality, harm, hits, signs, place }] with the average signs and harm of the checked spots. */
export function summary(streets) {
  const n = streets.length, avg = (k) => streets.reduce((a, s) => a + s[k], 0) / Math.max(1, n), q = avg('quality'), harm = avg('harm'), broken = streets.reduce((a, s) => a + s.hits, 0);
  const why = !n ? 'none' : q >= 0.8 ? 'wise' : avg('signs') >= 2 && avg('place') < 4 ? 'likely' : avg('place') >= 4.5 ? 'harm' : 'spread';
  return { why, good: why === 'wise', q, broken, headline: !n ? 'The crew never left' : `${Math.round(q * 100)}% well spent`, meters: { cost: clamp5(5 - harm * 0.28), time: clamp5(1.4 + n * 0.9), safety: clamp5(q * 5.4 - harm * 0.08), trust: clamp5(5 - harm * 0.35) } };
}
