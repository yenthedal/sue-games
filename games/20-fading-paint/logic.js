import { rng, between, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { CALL, DIG, KINDS, LINES, SEEN, SPRAY, STEPS } from './data.js';

/** Place of a line along the road, 0 to 1. The digger works from 0 to 1. */
export const at = (i) => 0.13 + (i * 0.8) / (LINES - 1);
export function begin({ step = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 71 + step * 37), late = shuffle(r, [2, 3, 4, 5, 6]).slice(0, s.old), kinds = shuffle(r, [...KINDS, ...KINDS]).slice(0, LINES);
  const marks = kinds.map((kind, i) => ({ kind, s: between(r, 0.62, 0.95), tilt: between(r, -0.035, 0.035), end: late.includes(i) ? between(r, 5, 12) + i * 4 : Infinity, call: 0, done: null }));
  return { cfg: s, r, t: 0, dig: 0, stopped: false, waited: 0, marks, rain: { at: between(r, 0.55, 0.9), dir: -1, on: 0, next: 2.5 }, truck: { at: null, next: s.truck ? s.truck * 0.7 : Infinity } };
}
export const gone = (m) => m.s < SEEN * 0.6;
export const old = (st, m) => st.t > m.end;
/** One small step in time. hold: the mark that is being sprayed, or null. Returns what happened. */
export function tick(st, dt, hold) {
  const ev = [], { cfg, rain, truck, r } = st; st.t += dt; rain.next -= dt; if (rain.next <= 0) { rain.on = rain.on ? 0 : 1; if (rain.on) { rain.at = Math.max(st.dig + 0.12, between(r, 0.2, 0.95)); rain.dir = r() < 0.5 ? 1 : -1; } rain.next = rain.on ? between(r, 5, 7) : between(r, 1.5, 3); ev.push(['rain', rain.on]); } if (rain.on) rain.at = clamp(rain.at + rain.dir * 0.035 * dt, 0.1, 1);
  let wear = null; truck.next -= dt; if (truck.next <= 0) { truck.at = 1.15; truck.next = cfg.truck; ev.push(['truck']); } if (truck.at !== null) { const a = truck.at; truck.at -= dt * 0.55; wear = [truck.at, a]; if (truck.at < Math.max(st.dig, 0) + 0.04) truck.at = null; }
  st.marks.forEach((m, i) => { if (m.done) return; const v = at(i); m.s = Math.max(0, m.s - cfg.base * dt - (rain.on && Math.abs(v - rain.at) < 0.15 ? cfg.rain * dt : 0)); if (wear && v >= wear[0] && v < wear[1]) m.s = Math.max(0, m.s - 0.28); if (m.call > 0) { m.call -= dt; if (m.call <= 0) { m.call = 0; m.s = 1; m.end = Infinity; ev.push(['back', i]); } } });
  if (hold !== null && st.marks[hold] && !st.marks[hold].done) { const m = st.marks[hold]; if (gone(m) || old(st, m)) { if (!m.call) { m.call = CALL; ev.push([gone(m) ? 'gone' : 'old', hold]); } } else m.s = Math.min(1, m.s + SPRAY * dt); }
  if (st.stopped) st.waited += dt; else { st.dig = Math.min(1, st.dig + dt / DIG); st.marks.forEach((m, i) => { if (!m.done && st.dig >= at(i) - 0.045) { m.done = m.s < SEEN ? 'hit' : old(st, m) ? 'stale' : 'ok'; ev.push([m.done, i]); } }); }
  return ev;
}
export function summary(st) {
  const did = st.marks.filter((m) => m.done), n = did.length, c = (k) => did.filter((m) => m.done === k).length, ok = c('ok'), hit = c('hit'), stale = c('stale'), wait = Math.round(st.waited), why = !n ? 'none' : hit && hit >= stale ? 'gone' : stale ? 'old' : wait > 16 ? 'wait' : 'good', q = n ? ok / n : 0;
  return { why, n, ok, hit, stale, wait, good: why === 'good' || why === 'wait', headline: !n ? 'No line reached' : hit ? `${hit} of ${n} lines hit` : stale ? `${stale} dug by old marks` : `${ok} lines passed safely`, meters: { cost: clamp5(n ? 5 - hit * 1.8 - wait * 0.05 : 3), time: clamp5(n ? 1 + n * 0.6 - wait * 0.06 : 1), safety: clamp5(n ? 5 * q - hit * 0.5 : 3), trust: clamp5(n ? 5 * q : 2) } };
}
