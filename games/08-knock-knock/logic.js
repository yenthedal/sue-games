import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { DECOR, LINES, MOTIFS, STEPS } from './data.js';

/** A lane of doors. line: what goes into the ground there, or null. */
export function makeLane({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 41 + index * 953 + step * 19), kinds = shuffle(r, Object.keys(LINES)), motifs = shuffle(r, MOTIFS), decor = shuffle(r, DECOR);
  const n = s.lines + (step === 0 && r() < 0.4 ? 1 : 0), slots = shuffle(r, [...Array(s.doors).keys()]).slice(0, n);
  const doors = Array.from({ length: s.doors }, (_, i) => { const k = slots.indexOf(i); return { i, line: k < 0 ? null : kinds[k], decor: k < 0 ? decor[i % decor.length] : null, motif: motifs[i], colour: (i + index) % 4, sure: false, away: false }; });
  const lined = shuffle(r, doors.filter((d) => d.line)); if (s.sure) lined[0].sure = true; for (let i = 0; i < s.away; i++) lined[1 + i].away = true;
  return { doors, no: Math.floor(r() * 3), first: pick(r, [0, s.doors - 1]) };
}
/** Asked: door numbers that gave a real answer. Returns the lines nobody told you about. */
export const missed = (lane, asked) => lane.doors.filter((d) => d.line && !asked.includes(d.i));

/** lanes: [{ missed, sure }] where sure tells that the "no need to ask" person had been heard. */
export function summary(lanes) {
  const n = lanes.length, bad = lanes.reduce((a, l) => a + l.missed, 0), clean = lanes.filter((l) => !l.missed).length;
  const why = !n ? 'none' : bad <= n * 0.34 ? 'asked' : lanes.some((l) => l.missed && l.sure) ? 'one' : 'hasty', q = bad / Math.max(1, n);
  return { why, good: why === 'asked', headline: !n ? 'Still knocking' : bad ? `${bad} ${bad === 1 ? 'surprise' : 'surprises'} in the ground` : `${clean} ${clean === 1 ? 'lane' : 'lanes'}, no surprises`, meters: { cost: clamp5((n ? 5 : 3) - q * 1.8), time: clamp5(1 + n * 1.2 - q * 0.6), safety: clamp5(5 - q * 2.2), trust: clamp5((n ? 5 : 3) - q * 2.2) } };
}
