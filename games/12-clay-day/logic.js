import { rng, pick, between } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { LEN, REACH, STEPS } from './data.js';

/** Can this wave find this thing? Returns 'yes', 'blurry' (thin thing, low wave) or 'shallow' (does not reach). */
export function sees(wave, q) { if (q.depth > REACH[q.soil][wave]) return 'shallow'; return wave === 'low' && q.kind === 'thin' ? 'blurry' : 'yes'; }
export const waves = (q) => ['high', 'low'].filter((w) => sees(w, q) === 'yes');

/** The field: one buried thing for every LEN of ground, soil in patches of two or three. */
export function makeField({ step = 0, seed, count = 60 }) {
  const s = STEPS[step], r = rng(seed * 29 + step * 101), out = []; let soil = s.soils[0], left = 2;
  for (let i = 0; i < count; i++) {
    if (!left) { soil = pick(r, s.soils.filter((x) => x !== soil)); left = 2 + (r() < 0.4 ? 1 : 0); } left--;
    const R = REACH[soil], toss = r() < 0.5 ? 'thin' : 'big', same = i > 1 && out[i - 1].kind === out[i - 2].kind, kind = i < 2 ? ['thin', 'big'][i] : same ? (out[i - 1].kind === 'thin' ? 'big' : 'thin') : toss, lost = soil === 'clay' && r() < 0.6;
    let depth; if (soil === 'clay') depth = lost ? (kind === 'thin' ? between(r, 0.8, 1.1) : between(r, 1.3, 2.3)) : kind === 'thin' ? between(r, 0.32, 0.42) : between(r, 0.66, 0.8);
    else depth = kind === 'thin' ? between(r, 0.45, R.high - 0.12) : i === 1 || r() < 0.8 ? between(r, R.high + 0.25, R.low - 0.15) : between(r, 0.75, R.high - 0.1);
    out.push({ i, x: (i + 1) * LEN + between(r, -0.35, 0.35), soil, kind, depth });
  }
  return out;
}
export const soilAt = (field, x) => field[Math.max(0, Math.min(field.length - 1, Math.round(x / LEN) - 1))].soil;

/** What a passed thing counts as. got: found or not. flag: a flag was set. */
export function judge(q, got, flag) { if (got) return 'found'; if (flag) return waves(q).length ? 'early' : 'flagged'; return 'missed'; }

/** items: [{ out, clay }] */
export function summary(items) {
  const n = items.length, c = (k) => items.filter((q) => q.out === k).length, ok = c('found') + c('flagged'), clay = items.filter((q) => q.out === 'missed' && q.lost).length, missed = c('missed') - clay, q = n ? ok / n : 0;
  const why = !n ? 'none' : q >= 0.75 ? 'sharp' : c('early') >= Math.max(clay, missed) ? 'quit' : clay > missed ? 'silent' : 'one';
  return { why, good: why === 'sharp', found: c('found'), flagged: c('flagged'), missed: c('missed'), early: c('early'), headline: !n ? 'Still at the start' : `${ok} of ${n} answered well`, meters: { cost: clamp5(1 + q * 4), time: clamp5(4.6 - (c('early') / Math.max(1, n)) * 5), safety: clamp5(5 - ((clay * 1.4 + missed) / Math.max(1, n)) * 6), trust: clamp5(5 - ((clay * 1.6 + missed) / Math.max(1, n)) * 6) } };
}
