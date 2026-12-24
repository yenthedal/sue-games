import { rng, shuffle, between } from '../../shared/random.js';
import { DIGS, MARKS } from './data.js';
/** Three marks along the pipe (0..1). The old building work covers the odd mark, and another trench lies at a clean place. */
export function begin(step = 0, seed = 1) {
  const r = rng(seed * 47 + step), kinds = shuffle(r, Object.keys(MARKS)), marks = [0.22, 0.5, 0.78].map((x, i) => ({ x: x + between(r, -0.05, 0.05), kind: kinds[i], dig: null })), odd = marks.find((m) => m.kind === 'dent');
  return { step, marks, works: { from: odd.x - 0.07, to: odd.x + 0.06 }, at: 0, digs: DIGS[step], careful: null };
}
export const move = (s, x) => ({ ...s, at: Math.max(s.at, Math.min(1, x)) });
export const seen = (s) => s.marks.filter((m) => m.x <= s.at);
export const scanned = (s) => s.at >= 1;
export const left = (s) => s.digs - s.marks.filter((m) => m.dig).length;
export function decide(s, i, dig) { if (s.careful !== null || !scanned(s) || !s.marks[i] || (dig && !s.marks[i].dig && left(s) <= 0)) return s; return { ...s, marks: s.marks.map((m, q) => (q === i ? { ...m, dig } : m)) }; }
export const ready = (s) => s.marks.every((m) => m.dig !== null);
const result = (s) => s.marks.some((m) => m.kind === 'dent' && m.dig === true);
export const send = (s) => (s.careful === null && ready(s) ? { ...s, careful: result(s) } : s);
export const timeUp = (s) => (s.careful === null ? { ...s, careful: false, late: true } : s);
/** Height of the trace at x: 0 is a smooth wall. */
export function trace(s, x) { let y = Math.sin(x * 190) * 0.03 + Math.sin(x * 71) * 0.03; for (const m of s.marks) { const d = (x - m.x) * 60; if (m.kind === 'weld') y += Math.exp(-d * d) * 0.35; if (m.kind === 'thin') y -= Math.exp(-d * d * 0.35) * 0.4; if (m.kind === 'dent') y += Math.exp(-d * d * 1.6) * 0.9 - Math.exp(-((d - 1.3) ** 2) * 2) * 0.55; } return y; }
