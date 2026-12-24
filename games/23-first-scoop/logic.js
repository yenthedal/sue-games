import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { COLS, ROWS, STEPS, TOOLS } from './data.js';

/** One trench, seen from the side. A cell is 1 soil, 2 stone, 0 empty, 3 pipe. The pipe lies somewhere inside its zone. */
export function makeTrench({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 61 + step * 17 + index * 131), cells = Array.from({ length: COLS }, () => Array(ROWS).fill(1)), lines = [], two = s.lines === 2 && index > 0;
  const add = (lo, hi) => { let half = pick(r, s.half); const mark = lo + half + Math.floor(r() * (hi - lo - half * 2 + 1)), col = mark - half + Math.floor(r() * (half * 2 + 1)), row = 1 + Math.floor(r() * (ROWS - 1)); lines.push({ mark, half, col, row, kind: pick(r, ['water', 'gas', 'power']) }); cells[col][row] = 3; };
  if (two) { add(0, 4); add(6, 10); if (lines[1].kind === lines[0].kind) lines[1].kind = lines[0].kind === 'gas' ? 'water' : 'gas'; } else add(1, COLS - 2);
  const spots = shuffle(r, cells.flatMap((c, x) => c.map((v, y) => [x, y, v])).filter(([x, y, v]) => v === 1 && inZone({ lines }, x) && !lines.some((l) => l.col === x && y > l.row))).slice(0, s.stones); for (const [x, y] of spots) cells[x][y] = 2;
  return { cells, lines, found: [], hit: false, risks: 0, setup: false, gentleFar: 0, bites: 0 };
}
export const inZone = (t, c) => t.lines.some((l) => Math.abs(c - l.mark) <= l.half);
export const top = (t, c) => t.cells[c].findIndex((v) => v); // -1 when empty
/** Soil under a pipe is left alone: nobody digs there from above. */
export const open = (t, c) => { const y = top(t, c); return y >= 0 && t.cells[c][y] !== 3; };
export const finished = (t) => t.cells.every((_, c) => !open(t, c)) && t.lines.every((l) => t.found.includes(l));
/** Dig with a tool at a column. Changes the trench and tells what happened. */
export function dig(t, tool, c) {
  const T = TOOLS[tool], a = T.wide === 2 ? Math.min(c, COLS - 2) : c, cols = Array.from({ length: T.wide }, (_, i) => a + i), took = [], out = { ok: false, took, hit: null, near: false, stone: false, found: null };
  for (const x of cols) for (let n = 0; n < T.deep; n++) {
    const y = top(t, x); if (y < 0) break; const v = t.cells[x][y];
    if (v === 3) { if (tool === 'machine') { t.hit = true; out.hit = t.lines.find((l) => l.col === x); } break; }
    if (v === 2 && tool === 'vacuum') { out.stone = true; break; }
    t.cells[x][y] = 0; took.push([x, y, v]); const l = t.lines.find((q) => q.col === x && q.row === y + 1); if (l && !t.found.includes(l)) { if (tool !== 'machine') { t.found.push(l); out.found = l; break; } t.found.push(l); }
  }
  out.ok = took.length > 0 || !!out.hit; if (out.ok) { t.bites += 1; if (tool === 'machine' && cols.some((x) => inZone(t, x) && (took.some(([q]) => q === x) || out.hit?.col === x))) { out.near = true; t.risks += 1; } if (tool !== 'machine' && !inZone(t, c) && !inZone(t, Math.max(0, c - 1)) && !inZone(t, Math.min(COLS - 1, c + 1))) t.gentleFar += 1; } return out;
}
export function summary(done) {
  const n = done.length, hits = done.filter((t) => t.hit).length, risks = done.reduce((a, t) => a + (t.hit ? 0 : t.risks), 0), far = done.reduce((a, t) => a + t.gentleFar, 0), clean = done.filter((t) => !t.hit && !t.risks).length, why = !n ? 'none' : hits ? 'hit' : risks ? 'risk' : far > n * 4 ? 'slow' : 'good';
  return { why, n, hits, risks, far, clean, good: why === 'good' || why === 'slow', headline: !n ? 'Still digging' : hits ? `${hits} ${hits === 1 ? 'pipe' : 'pipes'} broken` : `${n} ${n === 1 ? 'trench' : 'trenches'}, no pipe broken`, meters: { cost: clamp5(n ? 5 - hits * 2 - far * 0.08 : 3), time: clamp5(n ? 1 + (n - hits) * 0.9 - far * 0.05 : 1), safety: clamp5(n ? 5 - hits * 2 - risks * 0.8 : 3), trust: clamp5(n ? 5 - hits * 1.8 - risks * 0.3 : 2) } };
}
