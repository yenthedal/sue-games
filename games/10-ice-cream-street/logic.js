import { rng, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { ROWS, SHOPS, STEPS } from './data.js';

/** One job: a pipe for one shop. Each line runs along the street and has one row in every column. Row 0 is next to you. */
export function makeJob({ step = 0, index = 0, seed }) {
  const s = STEPS[step];
  for (let tryNo = 0; ; tryNo++) {
    const r = rng(seed * 31 + index * 463 + step * 5 + tryNo * 6151), int = (n) => Math.floor(r() * n), target = int(SHOPS), lines = [];
    const kinds = ['power', 'water'].slice(0, s.lines).concat(Array(s.old).fill('old'));
    for (const kind of kinds) { let row = int(ROWS); const rows = []; for (let c = 0; c < SHOPS; c++) { if (c && r() < 0.42) row = clamp(row + (r() < 0.5 ? 1 : -1), 0, ROWS - 1); rows.push(row); } lines.push({ kind, from: kind === 'water' ? 'right' : 'left', rows }); }
    if (lines.some((a, i) => lines.slice(i + 1).some((b) => a.rows.some((q, c) => q === b.rows[c] || (c && (q - b.rows[c]) * (a.rows[c - 1] - b.rows[c - 1]) < 0))))) continue;
    const covers = lines.flatMap((l) => { const near = [target - 1, target + 1].filter((c) => c >= 0 && c < SHOPS), cols = near.length === 2 ? shuffle(r, near) : [near[0], near[0] + (near[0] > target ? 1 : -1)]; return cols.slice(0, s.covers).map((c) => ({ col: c, row: l.rows[c], kind: l.kind })); });
    return { target, lines, covers };
  }
}
export const under = (job, row) => job.lines.find((l) => l.rows[job.target] === row) || null;
/** A line is cut in the target column: which shops does it no longer reach? */
export function lost(job, line) { if (line.kind === 'old') return []; return Array.from({ length: SHOPS }, (_, c) => c).filter((c) => (line.from === 'left' ? c >= job.target : c <= job.target)); }

export const begin = (job) => ({ job, pos: 0, tiles: Array(ROWS).fill('shut'), dark: [], cut: [], peeks: 0 });
/** act: 'peek' | 'dig' | 'under' on the next tile. */
export function act(s, a) {
  if (s.pos >= ROWS) return { state: s, what: 'done' };
  const line = under(s.job, s.pos), tiles = [...s.tiles];
  if (a === 'peek') { tiles[s.pos] = 'peek'; return { state: { ...s, tiles, peeks: s.peeks + (s.tiles[s.pos] === 'shut' ? 1 : 0) }, what: 'see', line }; }
  tiles[s.pos] = a === 'under' ? 'under' : 'dug'; const hit = a === 'dig' && line, gone = hit ? lost(s.job, line) : [];
  return { state: { ...s, tiles, pos: s.pos + 1, cut: hit ? [...s.cut, line.kind] : s.cut, dark: [...new Set([...s.dark, ...gone])] }, what: hit ? 'cut' : 'on', line, gone };
}

/** jobs: [{ dark, peeks }] */
export function summary(jobs) {
  const n = jobs.length, dark = jobs.reduce((a, j) => a + j.dark, 0), peeks = jobs.reduce((a, j) => a + j.peeks, 0), open = n * SHOPS - dark, q = dark / Math.max(1, n);
  const why = !n ? 'none' : q > 0.8 ? 'many' : peeks / n >= 4 ? 'slow' : 'kept';
  return { why, good: n > 0 && why !== 'many', headline: !n ? 'No pipe laid' : dark ? `${dark} ${dark === 1 ? 'shop' : 'shops'} melted` : `${n} ${n === 1 ? 'pipe' : 'pipes'}, nothing melted`, open, dark, meters: { cost: clamp5(5 - q * 1.1), time: clamp5(1 + n * 0.75), safety: clamp5(5 - q * 1.2), trust: clamp5(5 - q * 1.4) } };
}
