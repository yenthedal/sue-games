import { rng, between } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { HALF, STEPS, WIDTH } from './data.js';

/** A pipe with bends in an open trench, a valve, and cables that cross. spots: what must be scanned. */
export function makeTrench({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 61 + index * 811 + step * 29), n = s.points, path = []; let side = r() < 0.5 ? 1 : -1;
  for (let i = 0; i < n; i++) { path.push({ x: -5 + (i * 10) / (n - 1) + (i && i < n - 1 ? between(r, -0.25, 0.25) : 0), z: side * between(r, 0.45, WIDTH - 0.65) }); if (r() < 0.8) side = -side; }
  const at = (x) => zAt(path, x), gaps = path.slice(1).map((p, i) => (p.x + path[i].x) / 2), first = Math.floor(r() * gaps.length), cross = Array.from({ length: s.crossings }, (_, i) => gaps[(first + i * 2) % gaps.length]);
  const spots = [...path.map((p, i) => ({ ...p, kind: i === Math.floor(n / 2) ? 'valve' : 'bend', on: i })), ...cross.map((x) => ({ x, z: at(x), kind: 'cross' }))].sort((a, b) => a.x - b.x).map((q, i) => ({ ...q, i }));
  return { path, spots, cross, fill: s.fill, both: s.both };
}
/** Height across the trench of a line through points, straight between them and level outside. */
export function zAt(path, x) { if (!path.length) return 0; if (x <= path[0].x) return path[0].z; for (let i = 1; i < path.length; i++) if (x <= path[i].x) { const a = path[i - 1], b = path[i]; return a.z + ((b.z - a.z) * (x - a.x)) / (b.x - a.x); } return path.at(-1).z; }
/** Where the soil has come to after t seconds: [from the left, from the right]. The first seconds are free. */
export function soil(trench, t) { const f = Math.min(1, Math.max(0, t - 1.5) / trench.fill), L = -HALF + f * HALF * (trench.both ? 1 : 2); return [L, trench.both ? HALF - f * HALF : HALF]; }
export const covered = (trench, t, x) => { const [a, b] = soil(trench, t); return x < a || x > b; };
/** What the map will show: straight lines between the scanned points of the pipe. */
export const record = (trench, got) => trench.spots.filter((s) => s.on !== undefined && got.includes(s.i)).map(({ x, z }) => ({ x, z }));
/** Mean distance between map and pipe. */
export function error(trench, got) { const rec = record(trench, got); let sum = 0; for (let i = 0; i <= 40; i++) { const x = -5 + i / 4; sum += Math.abs(zAt(trench.path, x) - zAt(rec, x)); } return sum / 41; }
export function close(trench, got) { const missed = trench.spots.filter((s) => !got.includes(s.i)), ends = (s) => (trench.both ? Math.abs(s.x) > 3 : s.x < -2); return { of: trench.spots.length, got: got.length, early: missed.filter(ends).length, late: missed.filter((s) => !ends(s)).length, off: error(trench, got) }; }

export function summary(done) {
  const n = done.length, sum = (k) => done.reduce((a, d) => a + d[k], 0), got = sum('got'), of = sum('of'), q = of ? got / of : 0, why = !got ? 'none' : q >= 0.9 ? 'good' : sum('early') > sum('late') ? 'order' : 'slow';
  return { why, n, got, of, good: why === 'good', headline: got ? `${got} of ${of} points on the record` : 'Nothing on the record', meters: { cost: clamp5(got ? 1 + q * 4 : 1), time: clamp5(got ? 2 + q * 3 : 2), safety: clamp5(got ? q * 5.2 - 0.4 : 0), trust: clamp5(got ? q * 5 : 1) } };
}
