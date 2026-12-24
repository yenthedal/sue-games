import { rng, between } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { NEAR, STEPS, WIDE } from './data.js';

/** Two pipes across a street. a is yours, b is the neighbour. jam: the valve cannot be used. tied: the pipes are joined. */
export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 59 + index * 211 + step * 17), side = r() < 0.5 ? 1 : -1, gap = between(r, 1.25, 1.6), a = between(r, 1.2, WIDE - 1.2 - gap), x = side > 0 ? a : WIDE - a, tied = index > 0 && r() < s.tied;
  return { a: x, b: x + side * gap, valve: clamp(x + between(r, 0.5, 1.1) * (r() < 0.5 ? 1 : -1), 0.5, WIDE - 0.5), jam: !tied && r() < s.jam, tied };
}
/** set: { valve: bool, low: bool }. How much signal jumps over, and how wide each hum is. */
export function mix(street, set) {
  const gap = Math.abs(street.a - street.b); if (street.tied) return { over: 0.95, width: gap * 1.25 };
  const v = set.valve && !street.jam; return { over: 0.95 - (v ? 0.4 : 0) - (set.low ? 0.4 : 0), width: gap * (1.3 - (v ? 0.6 : 0) - (set.low ? 0.35 : 0)) };
}
const hump = (d, w) => 1 / (1 + (d / w) ** 2) ** 1.5;
export function hum(street, set, x) { const m = mix(street, set); return hump(x - street.a, m.width) + m.over * hump(x - street.b, m.width); }
export function loudest(street, set) { let best = 0, at = 0; for (let x = 0; x <= WIDE; x += 0.02) { const h = hum(street, set, x); if (h > best) { best = h; at = x; } } return at; }
export const judge = (street, x) => (Math.abs(x - street.a) <= NEAR ? 'yours' : Math.abs(x - street.b) <= NEAR ? 'other' : 'between');

/** done: [{ got: yours | other | between | hole, tied }] */
export function summary(done) {
  const n = done.length, ok = done.filter((d) => d.got === 'yours' || d.got === 'hole').length, holes = done.filter((d) => d.got === 'hole' && !d.tied).length, wrong = done.filter((d) => d.got === 'other' || d.got === 'between'), tied = wrong.filter((d) => d.tied).length;
  const q = n ? ok / n : 0, why = !n ? 'none' : q >= 0.75 ? 'good' : tied > wrong.length / 2 ? 'tied' : 'mixed';
  return { why, ok, n, good: why === 'good', headline: n ? `${ok} of ${n} ${n === 1 ? 'pipe' : 'pipes'} found` : 'Still listening', meters: { cost: clamp5(1 + q * 4 - holes * 0.6), time: clamp5(0.6 + n * 1), safety: clamp5(q * 5), trust: clamp5(n ? q * 5 : 3) } };
}
