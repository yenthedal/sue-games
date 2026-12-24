import { rng, between, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { HOMES, STEPS } from './data.js';

/** Plate units: x 0..1 across, y 0 (pots) to 1 (houses). Each strand is a smooth line through a few points. */
export function makePlate({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 47 + index * 659 + step * 3), n = s.strands, slot = (i) => (i + 0.5) / n;
  let ends = shuffle(r, [...Array(n).keys()]); // strand i starts at pot i and ends at house ends[i]
  if (ends.filter((e, i) => e === i).length > n / 3) ends = ends.map((e) => (e + 1) % n);
  const layers = Array.from({ length: s.mess }, () => shuffle(r, [...Array(n).keys()]));
  const homes = shuffle(r, HOMES).slice(0, n), order = shuffle(r, [...Array(n).keys()]), dead = order.slice(0, s.dead);
  const strands = ends.map((end, i) => {
    const mids = layers.map((l, k) => ({ x: slot(l[i]) + between(r, -0.03, 0.03), y: 0.2 + (0.6 * (k + 0.5)) / s.mess + between(r, -0.04, 0.04) }));
    const pts = [{ x: slot(i), y: 0 }, { x: slot(i) + between(r, -0.03, 0.03), y: 0.12 }, ...mids, { x: slot(end) + between(r, -0.03, 0.03), y: 0.88 }, { x: slot(end), y: 1 }];
    return { pot: i, end, home: homes[end], dead: dead.includes(i), line: smooth(pts), over: r() };
  });
  return { n, homes, strands, ask: ends[order[s.dead]], sauce: s.sauce };
}
/** Catmull-Rom through the points, about 90 steps. */
export function smooth(p) {
  const out = [], g = (i) => p[Math.max(0, Math.min(p.length - 1, i))];
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < 18; k++) { const t = k / 18, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); out.push({ x: f('x'), y: f('y') }); }
  out.push(p[p.length - 1]); return out;
}
export const rightPot = (plate) => plate.strands.find((s) => s.end === plate.ask).pot;
/** A pot is opened: who gets the food? */
export function serve(plate, pot) { const s = plate.strands[pot]; return s.dead ? { ok: false, bitten: true } : { ok: s.end === plate.ask, home: s.home }; }

export function summary({ fed, wrong, tugs }) {
  const why = !fed ? 'none' : wrong > Math.max(1, fed * 0.34) ? 'guess' : 'traced';
  const headline = !fed ? 'Hungry houses' : wrong ? `${fed} fed, ${wrong} surprised` : `${fed} fed, nobody surprised`;
  return { why, headline, good: why === 'traced', meters: { cost: clamp5(5 - wrong * 0.9), time: clamp5(1 + fed * 0.55 - tugs * 0.1), safety: clamp5(5 - wrong), trust: clamp5((fed ? 5 : 2) - wrong * 0.9) } };
}
