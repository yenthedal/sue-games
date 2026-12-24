import { rng, between } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { LONG, PRICE, SHORT, STEPS } from './data.js';

export const key = (u, v) => v * SHORT + u;
/** A street of 6 x 8 places with one pipe along it: row[v] is where it lies. Each tool rules places out, but never the true one. */
export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 31 + index * 547 + step * 11), row = []; let u = 1 + Math.floor(r() * 4);
  for (let v = 0; v < LONG; v++) { row.push(u); if (r() < 0.45) u = clamp(u + (r() < 0.5 ? 1 : -1), 1, SHORT - 2); }
  const low = (q) => clamp(q, 0, SHORT - 3), shift = r() < 0.5 ? 0 : 2, end = r() < 0.5, wetEnd = r() < 0.5;
  const plans = row.map((q, v) => (s.gapInRecords && (end ? v >= LONG - s.gapInRecords : v < s.gapInRecords) ? null : low(q - shift)));
  // A walk always tells something that the plans did not.
  const signs = row.map((q) => { const own = [0, 1, 2].map((d) => low(q - d)).filter((b) => b !== low(q - shift)); return own[Math.floor(r() * own.length)]; });
  return { row, plans, signs, wet: row.map((_, v) => s.wet > 0 && (wetEnd ? v >= LONG - s.wet : v < s.wet)), decor: between(r, 0, 100) };
}
export const allPlaces = () => { const out = new Set(); for (let v = 0; v < LONG; v++) for (let u = 0; u < SHORT; u++) out.add(key(u, v)); return out; };
/** Places that are still possible after using a tool. */
export function use(street, tool, left) {
  return new Set([...left].filter((k) => { const v = Math.floor(k / SHORT), u = k % SHORT, band = (b) => b === null || (u >= b && u < b + 3); return tool === 'records' ? band(street.plans[v]) : tool === 'walk' ? band(street.signs[v]) : street.wet[v] || street.row[v] === u; }));
}
export const price = (tool, left) => PRICE[tool](left.size);
/** The usual order: plans, walk, scan, one hole. */
export function bestCost(street) { let left = allPlaces(), sum = 0; for (const t of ['records', 'walk', 'scan']) { sum += price(t, left); left = use(street, t, left); } return sum + PRICE.hole(); }
/** Is this place certain, not just possible? */
export const certain = (street, left, k, scanned) => scanned && !street.wet[Math.floor(k / SHORT)] && left.has(k);

/** done: [{ spent, best, misses, guess, order: [] , found }] */
export function summary(done) {
  const got = done.filter((d) => d.found), n = got.length, spent = done.reduce((a, d) => a + d.spent, 0), best = got.reduce((a, d) => a + d.best, 0), misses = done.reduce((a, d) => a + d.misses, 0), guess = got.filter((d) => d.guess && !d.misses).length;
  const early = done.filter((d) => d.order.includes('scan') && !(d.order.indexOf('records') < d.order.indexOf('scan') && d.order.includes('records'))).length, ratio = n ? spent / best : 9;
  const why = !n ? 'none' : misses ? 'hole' : guess ? 'lucky' : early || ratio > 1.3 ? 'scan' : 'good';
  return { why, n, spent, best, good: why === 'good', headline: n ? `${n} ${n === 1 ? 'pipe' : 'pipes'} for ${spent} coins` : 'Not found yet', meters: { cost: clamp5(n ? 5 - Math.max(0, ratio - 1) * 4 : 1), time: clamp5(n * 1.7), safety: clamp5(n ? 5 - misses * 1.3 - guess * 1.5 : 1), trust: clamp5(n ? 5 - misses - guess : 2) } };
}
