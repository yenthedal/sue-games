import { rng, between } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { BARS, REACH, STEPS, WIDE } from './data.js';

export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 41 + index * 733 + step), things = [];
  const add = (kind) => { for (let i = 0; i < 300; i++) { const x = between(r, 0.8, WIDE - 0.8); if (things.every((t) => Math.abs(t.x - x) > 1.9)) { things.push({ kind, x, d: between(r, 0.32, 0.72), found: false, coat: Math.floor(r() * 3) }); return; } } };
  for (let i = 0; i < s.cats; i++) add('cat');
  for (let i = 0; i < s.pots; i++) add('pot');
  return { things, quiet: s.quiet };
}
/** Bars of answer, 0 to 5. Closer is stronger. */
export function bars(dx, quiet = 0) { const i = BARS.findIndex((b) => Math.abs(dx) <= b); return i < 0 ? 0 : Math.max(0, 5 - i - (quiet && i > 0 ? 1 : 0)); }

/** What comes back from one knock: the strongest cat and the strongest pot, softest left out. */
export function knock(street, x) {
  const best = (kind) => street.things.filter((t) => t.kind === kind && !t.found).map((t) => ({ kind, x: t.x, d: t.d, bars: bars(t.x - x, street.quiet) })).filter((a) => a.bars > (kind === 'pot' ? 1 : 0)).sort((a, b) => b.bars - a.bars)[0];
  return [best('cat'), best('pot')].filter(Boolean);
}
export function lift(street, x) {
  const near = street.things.map((t, i) => ({ i, off: Math.abs(t.x - x), t })).filter((q) => q.off <= REACH && !q.t.found).sort((a, b) => a.off - b.off)[0];
  if (!near) return { street, got: 'empty' };
  return { street: { ...street, things: street.things.map((t, i) => (i === near.i ? { ...t, found: true } : t)) }, got: near.t.kind, at: near.i };
}
export const done = (street) => street.things.every((t) => t.kind !== 'cat' || t.found);

export function summary({ cats, holes, pots, knocks }) {
  const wrong = holes + pots, why = !cats ? 'none' : pots && pots >= holes ? 'pots' : holes > 1 ? 'guess' : 'heard';
  const headline = !cats ? 'The cats slept on' : wrong ? `${cats} found, ${wrong} wrong ${wrong === 1 ? 'hole' : 'holes'}` : `${cats} found, no wrong holes`;
  return { why, headline, good: cats > 0 && wrong <= 1, meters: { cost: clamp5(5 - wrong * 0.9), time: clamp5(1 + cats * 0.8 - wrong * 0.3), safety: clamp5(5 - wrong * 0.6 - (knocks < cats ? 1 : 0)), trust: clamp5((cats ? 5 : 2) - wrong * 0.8) } };
}
