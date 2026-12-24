import { between, pick, rng } from '../../shared/random.js';
import { DEPTHS, HOLE, MOVE, PARTS, PURSE, RESULTS, ROUNDS, SIDES, STEPS } from './data.js';
const START = () => Array.from({ length: PARTS }, () => ({ side: 1, depth: 1 }));
/** Depths that a pipe may have: one, or a band of two while nobody has measured it. */
export const depths = (p) => (p.unsure ? [p.top, p.top + 1] : [p.depth]);
const hits = (p, i, q) => !p.moved && depths(p).includes(q.depth) && (p.across ? p.part === i : i >= p.from && i <= p.to && p.side === q.side);
/** Clashes: [{ part, pipe }] */
export const clashes = (s) => s.line.flatMap((q, i) => s.pipes.flatMap((p, k) => (hits(p, i, q) ? [{ part: i, pipe: k }] : [])));
export const joined = (a, b, fall) => Math.abs(a.side - b.side) <= 1 && Math.abs(a.depth - b.depth) <= 1 && (!fall || b.depth >= a.depth);
/** Is there a way through without moving any pipe? */
export function solvable(pipes, fall) {
  const cells = []; for (let side = 0; side < SIDES; side++) for (let depth = 0; depth < DEPTHS; depth++) cells.push({ side, depth });
  const free = (i) => cells.filter((q) => !pipes.some((p) => hits(p, i, q))); let now = free(0);
  for (let i = 1; i < PARTS; i++) now = free(i).filter((q) => now.some((a) => joined(a, q, fall))); return now.length > 0;
}
export function newStreet(step, seed, n) {
  const cfg = STEPS[step], r = rng(seed * 31 + step * 7 + n * 101);
  for (let t = 0; t < 4000; t++) {
    const pipes = [], num = (a, b) => Math.floor(between(r, a, b + 1)); for (let i = 0; i < cfg.along; i++) { const from = i ? num(0, 2) : 0; pipes.push({ kind: ['water', 'gas', 'phone'][i], side: num(0, SIDES - 1), depth: num(0, DEPTHS - 1), from, to: i ? Math.min(PARTS - 1, from + num(1, 2)) : 3 }); }
    const parts = [0, 1, 2, 3]; for (let i = 0; i < cfg.across; i++) { const part = pick(r, parts); parts.splice(parts.indexOf(part), 1); pipes.push({ kind: i ? 'old' : 'power', across: true, part, depth: num(0, DEPTHS - 1) }); }
    if (cfg.unsure) { const p = pipes[0]; p.unsure = true; p.top = Math.min(DEPTHS - 2, Math.max(0, p.depth - num(0, 1))); }
    const same = pipes.some((p, a) => pipes.some((q, b) => a < b && !p.across && !q.across && p.side === q.side && Math.abs(p.depth - q.depth) < (p.unsure ? 2 : 1) && p.from <= q.to && q.from <= p.to)), cross = pipes.some((p) => p.across && pipes.some((q) => !q.across && depths(q).includes(p.depth) && p.part >= q.from && p.part <= q.to)); if (same || cross) continue;
    const s = { pipes, line: START(), sel: 0, fall: !!cfg.fall }, c = clashes(s); if (c.length >= 2 + (step > 0 ? 0 : 0) && c.length <= 5 && solvable(pipes, s.fall)) return { ...s, sel: c[0].part };
  }
  throw new Error('no street');
}
/** Move one part. Its neighbours follow like a rope, so the line never breaks and never climbs if water must run down. */
export function move(s, i, side, depth) {
  const L = s.line.map((q) => ({ ...q })), clip = (v, n) => Math.max(0, Math.min(n - 1, v)); L[i] = { side: clip(side, SIDES), depth: clip(depth, DEPTHS) };
  const near = (v, a) => Math.max(a - 1, Math.min(a + 1, v)); for (let k = i + 1; k < PARTS; k++) { L[k].side = near(L[k].side, L[k - 1].side); L[k].depth = near(L[k].depth, L[k - 1].depth); if (s.fall) L[k].depth = Math.max(L[k].depth, L[k - 1].depth); }
  for (let k = i - 1; k >= 0; k--) { L[k].side = near(L[k].side, L[k + 1].side); L[k].depth = near(L[k].depth, L[k + 1].depth); if (s.fall) L[k].depth = Math.min(L[k].depth, L[k + 1].depth); }
  return { ...s, line: L, sel: i };
}
export const newGame = (step, seed) => ({ step, seed, n: 0, coins: PURSE, moved: 0, holes: 0, done: 0, s: newStreet(step, seed, 0) });
export function moveOld(g, k) { const p = g.s.pipes[k]; if (!p || p.moved || g.coins < MOVE) return g; return { ...g, coins: g.coins - MOVE, moved: g.moved + 1, s: { ...g.s, pipes: g.s.pipes.map((q, i) => (i === k ? { ...q, moved: true, unsure: false } : q)) } }; }
export function hole(g) { const k = g.s.pipes.findIndex((p) => p.unsure); if (k < 0 || g.coins < HOLE) return g; return { ...g, coins: g.coins - HOLE, holes: g.holes + 1, s: { ...g.s, pipes: g.s.pipes.map((q, i) => (i === k ? { ...q, unsure: false } : q)) } }; }
export const approve = (g) => { if (clashes(g.s).length || g.done >= ROUNDS || g.done > g.n) return g; return { ...g, done: g.done + 1 }; };
export const next = (g) => (g.done > g.n && g.done < ROUNDS ? { ...g, n: g.n + 1, s: newStreet(g.step, g.seed, g.n + 1) } : g);
export function summary(g) {
  const id = !g.done ? 'none' : g.done < ROUNDS ? 'part' : g.moved ? 'some' : 'paper', open = ROUNDS - g.done;
  return { id, ...RESULTS[id], good: id === 'paper' || (id === 'some' && g.moved === 1), meters: { cost: Math.round(5 - g.moved * 1.3 - open), time: 5 - g.moved - open, safety: 5 - g.moved * 0.7 - open, trust: 5 - g.moved * 1.2 - open } };
}
