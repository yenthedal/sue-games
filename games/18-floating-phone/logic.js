import { rng, between, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { CLOSE, NEAR, STEPS, THINGS } from './data.js';

/** A view with one pipe and three things. plan: where the drawing has the thing. at: where it stands today. */
export function makeView({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 47 + index * 431 + step * 23), pipe = between(r, 3.6, 6.4), kinds = shuffle(r, Object.keys(THINGS)).slice(0, 3), spots = shuffle(r, [between(r, 1.3, 2.3), between(r, 7.7, 8.7), pipe + (pipe > 5 ? -1 : 1) * between(r, 1.5, 1.9)]), odd = s.moved ? Math.floor(r() * 3) : -1;
  const things = kinds.map((kind, i) => ({ kind, plan: spots[i], at: i === odd ? spots[i] + (spots[i] > 5 ? -1 : 1) * between(r, 1.2, 1.5) : spots[i] }));
  return { pipe, things, odd, offset: between(r, 1.3, 2.3) * (r() < 0.5 ? 1 : -1), dir: r() < 0.5 ? 1 : -1, wait: s.jump ? s.jump * between(r, 0.6, 1) : Infinity, drift: s.drift, jump: s.jump };
}
/** Let the position float for dt seconds. Returns the new state, and if it jumped. */
export function float(view, dt, r) {
  let { offset, dir, wait } = view, jumped = false; offset += dir * view.drift * dt; wait -= dt; if (r() < dt * 0.25) dir = -dir;
  if (wait <= 0) { offset += (offset > 0 ? -1 : 1) * between(r, 0.9, 1.5); wait = view.jump * between(r, 0.8, 1.3); jumped = true; }
  return { view: { ...view, offset: clamp(offset, -3, 3), dir, wait }, jumped };
}
/** error: how far the drawing is off when the player sprays. dragged: did the player line it up at all? */
export function judge(view, error, dragged) {
  const a = Math.abs(error), got = a <= NEAR ? 'hit' : a <= CLOSE ? 'near' : 'off', odd = view.things[view.odd];
  return { got, why: got === 'hit' ? 'good' : !dragged ? 'raw' : odd && Math.abs(error - (odd.at - odd.plan)) <= NEAR ? 'moved' : 'drift' };
}
export function summary(marks) {
  const n = marks.length, hits = marks.filter((m) => m.got === 'hit').length, off = marks.filter((m) => m.got === 'off').length, q = n ? hits / n : 0, count = (k) => marks.filter((m) => m.why === k).length;
  const why = !n ? 'none' : q >= 0.75 ? 'good' : ['raw', 'moved', 'drift'].sort((a, b) => count(b) - count(a))[0];
  return { why, n, hits, good: why === 'good', headline: n ? `${hits} of ${n} ${n === 1 ? 'mark' : 'marks'} above the pipe` : 'No mark yet', meters: { cost: clamp5(n ? 1 + q * 4 : 3), time: clamp5(0.8 + n), safety: clamp5(n ? 5 * q - off * 0.3 : 3), trust: clamp5(n ? 0.6 + q * 4.6 : 2) } };
}
