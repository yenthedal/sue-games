import { rng, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { ROWS, STEPS } from './data.js';

/** Notes are { year, kind: 'laid' | 'up' | 'down', n }. Only changes after the pipe was laid count. */
export function makeRound({ step = 0, index = 0, seed }) {
  const s = STEPS[step];
  for (let tryNo = 0; ; tryNo++) {
    const r = rng(seed * 43 + index * 787 + step * 11 + tryNo * 7919), whole = (a, b) => a + Math.floor(r() * (b - a + 1)), change = () => ({ kind: r() < 0.5 ? 'up' : 'down', n: whole(1, 3) });
    let year = whole(1961, 1978); const notes = [], add = (n) => { notes.push({ year, ...n }); year += whole(6, 14); };
    for (let i = 0; i < s.before; i++) add(change()); add({ kind: 'laid', n: whole(2, 5) }); for (let i = 0; i < s.changes; i++) add(change());
    const depths = levels(notes), depth = depths.at(-1), laid = depths[0];
    if (depths.some((d) => d < 1 || d > ROWS - 1) || depth === laid) continue;
    const before = notes[0], blind = s.before ? depth + (before.kind === 'up' ? before.n : -before.n) : depth;
    if (s.before && blind < 1) continue;
    return { notes: s.mixed ? shuffle(r, notes) : notes, depth, laid };
  }
}
/** Depth of the pipe right after it was laid, and after each later change, in order of year. */
export function levels(notes) { const o = [...notes].sort((a, b) => a.year - b.year), i = o.findIndex((n) => n.kind === 'laid'); const out = [o[i].n]; for (const n of o.slice(i + 1)) out.push(out.at(-1) + (n.kind === 'up' ? n.n : -n.n)); return out; }
export const judge = (round, guess) => (guess === round.depth ? 'hit' : guess > round.depth ? 'deep' : 'short');

export function summary({ hit, deep, short }) {
  const n = hit + deep + short, why = hit && deep + short <= hit * 0.34 ? 'sharp' : deep >= short && deep ? 'broke' : 'missed';
  return { why, good: why === 'sharp', headline: !n ? 'Nobody dug' : deep ? `${hit} found, ${deep} broken` : `${hit} of ${n} found`, meters: { cost: clamp5(5 - deep * 1.4 - short * 0.4), time: clamp5(1.5 + hit * 0.7 - short * 0.5), safety: clamp5(5 - deep * 1.6), trust: clamp5((hit ? 5 : 2) - deep * 1.2 - short * 0.4) } };
}
