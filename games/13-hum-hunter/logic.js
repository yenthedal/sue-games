import { rng, between } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { FIRST, GAP, GATES, NEAR, SHORT, STEPS, WIDTH } from './data.js';

export const gateV = (g) => FIRST + g * GAP;
export const gateOf = (v) => clamp(Math.round((v - FIRST) / GAP), 0, GATES - 1);
/** One buried line, given by its place on each chalk line. other: a second line that hums more weakly. */
export function makeGround({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 67 + index * 379 + step * 13); let u = between(r, 1.6, SHORT - 1.6); const line = [];
  for (let g = 0; g < GATES; g++) { line.push(u); u = clamp(u + between(r, 0.35, 1.15) * (r() < 0.5 ? 1 : -1), 0.8, SHORT - 0.8); }
  const other = s.other ? line.map((q) => (q > SHORT / 2 ? q - between(r, 1.7, 2.1) : q + between(r, 1.7, 2.1))) : null;
  return { line, other, fade: s.fade };
}
/** How much signal is left at a chalk line when the sender stands at line tx. */
export const power = (ground, g, tx) => Math.max(0.16, 1 - ground.fade * Math.abs(g - tx));
const hump = (d) => 1 / (1 + (d / WIDTH) ** 2);
/** What the receiver hears, 0 to 1. shake: -1..1, matters more where the signal is weak. */
export function hum(ground, u, g, tx, shake = 0) {
  const p = power(ground, g, tx), a = hump(u - ground.line[g]), b = ground.other ? 0.55 * hump(u - ground.other[g]) : 0;
  return clamp(p * Math.max(a, b) + shake * (0.012 + (1 - p) * 0.1));
}
/** marks: { gate: u }. Which of them lie on the line? */
export const right = (ground, marks) => ground.line.map((u, g) => marks[g] !== undefined && Math.abs(marks[g] - u) <= NEAR);

/** grounds: [{ ok, weak }] ok: marks on the line, weak: wrong marks at places with little signal */
export function summary(grounds) {
  const n = grounds.length, all = n * GATES, ok = grounds.reduce((a, q) => a + q.ok, 0), weak = grounds.reduce((a, q) => a + q.weak, 0), q = n ? ok / all : 0;
  const why = !n ? 'none' : q >= 0.8 ? 'peak' : weak >= (all - ok) / 2 ? 'weak' : 'early';
  return { why, ok, all, good: why === 'peak', headline: n ? `${ok} of ${all} marks on the line` : 'Still sweeping', meters: { cost: clamp5(1 + q * 4), time: clamp5(1.4 + n * 1.1), safety: clamp5(q * 5), trust: clamp5(q * 5.2 - (n ? 0 : -3)) } };
}
