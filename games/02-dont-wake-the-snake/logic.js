import { rng, between } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { DIG, HEAR, LONG, SHORT, STEPS } from './data.js';

const dist = (a, b) => Math.hypot(a.u - b.u, a.v - b.v);
export const nearest = (snake, p) => Math.min(...snake.pts.map((q) => dist(p, q)));

/** A snake lies right across the garden, the way a pipe does. Points are close together, head last. */
function makeSnake(r, v) {
  const a = between(r, 0.5, 1), f = between(r, 0.9, 1.3), ph = between(r, 0, 6), slope = between(r, -0.12, 0.12), flip = r() < 0.5;
  const pts = Array.from({ length: 56 }, (_, i) => { const u = 0.7 + (i / 55) * (SHORT - 1.8); return { u, v: v + Math.sin(u * f + ph) * a + (u - 5) * slope }; });
  return { pts: flip ? pts.reverse() : pts };
}
export function makeGarden({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 53 + index * 911 + step), gap = LONG / s.snakes;
  const snakes = Array.from({ length: s.snakes }, (_, i) => makeSnake(r, gap * (i + 0.5) + between(r, -0.3, 0.3)));
  const heaps = [];
  const want = (near) => heaps.filter((h) => h.near === near).length < (near ? s.near : s.far);
  for (let i = 0; i < 4000 && heaps.length < s.near + s.far; i++) {
    const p = { u: between(r, 0.9, SHORT - 0.9), v: between(r, 0.9, LONG - 0.9) }, d = Math.min(...snakes.map((n) => nearest(n, p)));
    const near = d > 0.75 && d < 1.35, far = d > HEAR + 0.05;
    if ((near && want(true)) || (far && want(false))) if (heaps.every((h) => dist(h, p) > 1.55)) heaps.push({ ...p, near, done: 0 });
  }
  return { snakes: snakes.map((n) => ({ ...n, alarm: 0, awake: 0 })), heaps };
}
/** How loud a rub is to one snake. 0 when it is slow enough or far enough away. */
export const loud = (speed, d, calm) => (d >= HEAR || speed <= calm ? 0 : Math.min(1.6, (speed - calm) / 16) * (1 - (d / HEAR) ** 2));

/** One moment of rubbing. move is the distance rubbed, dt the time it took. */
export function rub(g, p, move, dt, speed, calm) {
  let found = -1, woke = -1;
  const heaps = g.heaps.map((h, i) => {
    if (h.done >= 1 || dist(h, p) > 0.85) return h;
    const done = Math.min(1, h.done + move / DIG); if (done >= 1) found = i; return { ...h, done };
  });
  const snakes = g.snakes.map((n, i) => {
    if (n.awake > 0) return { ...n, awake: Math.max(0, n.awake - dt) };
    const l = loud(speed, nearest(n, p), calm);
    const alarm = clamp(n.alarm + (l ? l * dt * 1.5 : -dt * 0.35)); if (alarm >= 1) { woke = i; return { ...n, alarm: 0, awake: 1.4 }; }
    return { ...n, alarm };
  });
  return { g: { snakes, heaps }, found, woke };
}
export const cleared = (g) => g.heaps.every((h) => h.done >= 1);

export function summary({ bells, wakes, gardens, seconds = 60 }) {
  const why = bells < 2 ? 'none' : wakes ? 'woke' : bells < seconds / 6.5 ? 'slow' : 'calm';
  const headline = { none: 'Quiet garden, empty hands', woke: wakes === 1 ? 'One loud hiss' : `${wakes} loud hisses`, slow: 'Very, very careful', calm: 'Not a single hiss' }[why];
  return { why, headline, gardens, good: wakes <= 1 && bells >= 2, meters: { cost: clamp5(5 - wakes * 1.2), time: clamp5(1 + (bells / seconds) * 22 - wakes * 0.5), safety: clamp5(5 - wakes * 1.6), trust: clamp5(4 + (bells > 6 ? 1 : 0) - wakes) } };
}
