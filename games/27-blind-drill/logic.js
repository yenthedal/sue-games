import { rng, between, pick, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { GAP, HOLE, KINDS, LOW, R, SPEED, STEPS, TOP } from './data.js';

/** Crossing number i along the bore. plan: depth on the drawing. real: true depth. Every fourth plan or so is quite wrong. */
export function crossing({ step = 0, seed, i }) {
  const s = STEPS[step], r = rng(seed * 73 + step * 19 + i * 211), kinds = shuffle(r, Object.keys(KINDS)), wrong = r() < 0.28, one = (lo, hi) => { const real = between(r, lo, hi), plan = wrong ? between(r, 1.6, 6.6) : clamp(real + between(r, 0.5, 1.4) * (r() < 0.5 ? -1 : 1), 1.4, 6.8); return { real, plan }; };
  const pair = i > 0 && r() < s.pair, lines = pair ? [{ kind: kinds[0], ...one(1.7, 2.7) }, { kind: kinds[1], ...one(5.4, 6.4) }] : [{ kind: kinds[0], ...one(2, 6.2) }]; return { i, x: 7 + i * GAP, lines, open: false, got: null };
}
export function begin({ step = 0, seed }) { const st = { step, seed, cfg: STEPS[step], x: 0, y: 4, slope: 0, aim: 4, hole: 0, holeAt: null, stop: 0, list: [], trail: [[0, 4]] }; fill(st); return st; }
const fill = (st) => { while (st.list.length < 3 || st.list.at(-1).x < st.x + 30) st.list.push(crossing({ step: st.step, seed: st.seed, i: st.list.length })); };
/** The next crossing that is still closed and not too near to dig. */
export const ahead = (st) => st.list.find((c) => c.x > st.x + 0.9 && c.x < st.x + 5.3 && !c.open) || null;
export function openHole(st) { const c = ahead(st); if (!c || st.hole) return null; st.hole = HOLE; st.holeAt = c; return c; }
export const steer = (st, y) => { st.aim = clamp(y, TOP, LOW); };
/** One small step in time. Returns what happened. */
export function tick(st, dt) {
  const ev = []; if (st.stop > 0) { st.stop = Math.max(0, st.stop - dt); return ev; } if (st.hole > 0) { st.hole -= dt; if (st.hole <= 0) { st.hole = 0; st.holeAt.open = true; ev.push(['open', st.holeAt]); st.holeAt = null; } return ev; }
  const want = clamp((st.aim - st.y) * 1.3, -0.85, 0.85); st.slope += clamp(want - st.slope, -2.2 * dt, 2.2 * dt); st.x += SPEED * dt; st.y = clamp(st.y + st.slope * SPEED * dt, TOP - 0.2, LOW + 0.2); if (st.x - st.trail.at(-1)[0] > 0.12) st.trail.push([st.x, st.y]);
  for (const c of st.list) { if (c.got || Math.abs(c.x - st.x) > R + 0.12) { if (!c.got && c.x < st.x - R) { c.got = c.best < 0.22 ? 'near' : c.open ? 'ok' : 'lucky'; ev.push([c.got, c]); } continue; } for (const l of c.lines) { const d = Math.hypot(l.real - st.y, (c.x - st.x) * 0.9) - R - st.cfg.head; c.best = Math.min(c.best ?? 9, d); if (d < 0) { c.got = 'hit'; c.broke = l; c.open = true; st.stop = 1.8; ev.push(['hit', c, l]); break; } } } fill(st); return ev;
}
/** The nearest depth that passes an open crossing with room. */
export function safeDepth(c, y, head) { const need = R + head + 0.34, ok = (d) => d >= TOP && d <= LOW && c.lines.every((l) => Math.abs(l.real - d) >= need); let best = null; for (let d = TOP; d <= LOW; d += 0.05) if (ok(d) && (best === null || Math.abs(d - y) < Math.abs(best - y))) best = d; return best; }
export function summary(st) {
  const l = st.list.filter((c) => c.got), n = l.length, c = (k) => l.filter((q) => q.got === k).length, hit = c('hit'), blind = l.filter((q) => q.got === 'lucky' || (q.got === 'near' && !q.open)).length, near = c('near'), clean = c('ok'), why = !n ? 'none' : hit ? 'hit' : blind ? 'luck' : 'good';
  return { why, n, hit, blind, near, clean, passed: n - hit, good: why === 'good', headline: !n ? 'No crossing reached' : hit ? `${hit} ${hit === 1 ? 'line' : 'lines'} hit under the street` : `${n} ${n === 1 ? 'crossing' : 'crossings'} passed`, meters: { cost: clamp5(n ? 5 - hit * 1.8 : 3), time: clamp5(n ? (n - hit) * 0.75 : 1), safety: clamp5(n ? 5 - hit * 1.8 - blind * 0.9 - near * 0.3 : 3), trust: clamp5(n ? 5 - hit * 1.7 : 2) } };
}
