import { rng, between, pick, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { CLASH, HALF, HOLES, KINDS, PLACES, STEPS } from './data.js';

/** A street with a new pipe and seven lines that cross it. For each line only a range of depth (lo..hi) is known. */
export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 43 + index * 617 + step * 19), a = between(r, 0.38, 0.46), b = between(r, 0.58, 0.68), up = r() < 0.5, kinds = Object.keys(KINDS);
  const pipe = Array.from({ length: PLACES }, (_, i) => { const t = i / (PLACES - 1); return up ? b + (a - b) * t : a + (b - a) * t; });
  const roles = shuffle(r, [...Array(s.over).fill('over'), ...Array(s.known).fill('known'), ...Array(PLACES - s.over - s.known).fill('clear')]);
  let big = s.over - s.small, small = s.small, clash = 0;
  const items = roles.map((role, i) => {
    const p = pipe[i], kind = pick(r, kinds), half = role === 'known' ? 0.03 : between(r, 0.1, 0.13); let mid, harm = 1 + 2 * (r() < 0.5);
    if (role === 'over') { mid = p + between(r, -0.05, 0.05); if (s.small) { harm = r() < big / (big + small) ? 3 : 1; if (harm === 3) big -= 1; else small -= 1; } else harm = 3; }
    else { const need = HALF + half + 0.045, dir = p - need - half < 0.09 ? 1 : p + need + half > 0.93 ? -1 : r() < 0.5 ? 1 : -1; mid = p + dir * (need + between(r, 0, 0.04)); }
    let real = role === 'known' ? mid : clamp(mid + between(r, -0.8, 0.8) * half, mid - half + 0.03, mid + half - 0.03); if (role === 'over' && clash < 2) { real = clamp(p + between(r, -0.06, 0.06), mid - half + 0.02, mid + half - 0.02); clash += 1; }
    return { kind, harm, role, lo: mid - half, hi: mid + half, real };
  });
  return { pipe, items };
}
export const touches = (street, i) => { const q = street.items[i], p = street.pipe[i]; return q.lo < p + HALF && q.hi > p - HALF; };
export const clashes = (street, i) => Math.abs(street.items[i].real - street.pipe[i]) < CLASH;
/** The places worth a hole: a possible clash, the most harmful first. */
export const worth = (street) => street.items.map((_, i) => i).filter((i) => touches(street, i) && street.items[i].role !== 'known').sort((a, b) => street.items[b].harm - street.items[a].harm).slice(0, HOLES);
export function build(street, holes) {
  const best = worth(street), right = holes.filter((i) => best.includes(i)).length, wrong = holes.filter((i) => !best.includes(i));
  return { right, holes: holes.length, hits: street.items.map((_, i) => i).filter((i) => clashes(street, i) && !holes.includes(i)), far: wrong.filter((i) => street.items[i].role === 'clear').length, known: wrong.filter((i) => street.items[i].role === 'known').length, small: wrong.filter((i) => street.items[i].role === 'over').length };
}
export function summary(built) {
  const n = built.length, sum = (k) => built.reduce((a, b) => a + b[k], 0), hits = built.reduce((a, b) => a + b.hits.length, 0), right = sum('right'), of = n * HOLES, q = n ? right / of : 0;
  const bad = [['far', sum('far')], ['known', sum('known')], ['small', sum('small')], ['few', of - sum('holes')]].sort((x, y) => y[1] - x[1])[0], why = !n ? 'none' : q >= 0.8 ? 'good' : bad[1] ? bad[0] : 'good';
  return { why, n, right, of, hits, good: why === 'good', headline: n ? `${right} of ${of} holes in the best place` : 'Nothing built yet', meters: { cost: clamp5(n ? 5 - (hits / n) * 2.2 : 3), time: clamp5(0.8 + n * 1.1), safety: clamp5(n ? 5 - (hits / n) * 2.6 : 3), trust: clamp5(n ? 1 + q * 4 : 2) } };
}
