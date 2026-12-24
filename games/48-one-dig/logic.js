import { pick, rng, shuffle } from '../../shared/random.js';
import { DEEP, MONTHS, OWNERS, RESULTS, STEPS } from './data.js';
export const cells = (id, p) => { const n = OWNERS[id].size, a = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) a.push([p.c + c, p.r + r]); return a; };
const touch = (a, p, b, q) => cells(a, p).some(([x, y]) => cells(b, q).some(([s, t]) => Math.abs(x - s) + Math.abs(y - t) === 1));
export const over = (a, p, b, q) => cells(a, p).some(([x, y]) => cells(b, q).some(([s, t]) => x === s && y === t));
const near = (id, L, others) => others.some((o) => L[o] && touch(id, L[id], o, L[o]));
/** Does this owner say yes to the place it has now? L = { id: { c, r } | null } */
export function happy(id, L) {
  const p = L[id]; if (!p) return false;
  if (id === 'drain') return p.r + 2 === DEEP; if (id === 'phone') return p.r === 0 && !near(id, L, ['power']);
  if (id === 'tube') return !Object.keys(L).some((o) => o !== id && L[o] && cells(o, L[o]).some(([c, r]) => c === p.c && r < p.r));
  return p.r > 0 && !near(id, L, { water: ['drain'], gas: ['power', 'drain'], power: ['water', 'gas'] }[id]);
}
/** One layout in which everybody says yes, or null. */
export function solve(ids, wide) {
  const L = {}, list = [...ids].sort((a, b) => OWNERS[b].size - OWNERS[a].size);
  const go = (k) => { if (k === list.length) return ids.every((id) => happy(id, L)); const id = list[k], n = OWNERS[id].size; for (let r = 0; r <= DEEP - n; r++) for (let c = 0; c <= wide - n; c++) { L[id] = { c, r }; if (!list.slice(0, k).some((o) => over(id, L[id], o, L[o])) && (happy(id, L) || id === 'tube') && go(k + 1)) return true; } L[id] = null; return false; };
  return go(0) ? { ...L } : null;
}
export function newGame(step, seed) {
  const r = rng(seed * 17 + step), cfg = STEPS[step], best = pick(r, [1, 2, 3, 4]), out = shuffle(r, cfg.ids).slice(0, cfg.off), can = {};
  for (const id of cfg.ids) can[id] = MONTHS.map((_, m) => (m === best ? !out.includes(id) : r() < 0.42));
  MONTHS.forEach((_, m) => { if (m !== best) while (cfg.ids.filter((id) => can[id][m]).length > cfg.ids.length - cfg.off - 1) can[pick(r, cfg.ids.filter((id) => can[id][m]))][m] = false; });
  return { step, ids: cfg.ids, wide: cfg.wide, can, best, favours: cfg.favours, month: null, asked: [], phase: 'date', place: {}, sel: null };
}
export const missing = (g) => (g.month === null ? [] : g.ids.filter((id) => !g.can[id][g.month] && !g.asked.includes(id)));
export const setMonth = (g, m) => (g.phase !== 'date' || !MONTHS[m] ? g : { ...g, month: m, asked: [], favours: STEPS[g.step].favours });
export const ask = (g, id) => (g.phase === 'date' && g.favours > 0 && missing(g).includes(id) ? { ...g, asked: [...g.asked, id], favours: g.favours - 1 } : g);
export const joined = (g) => g.ids.filter((id) => !missing(g).includes(id));
export const open = (g) => { if (g.phase !== 'date' || g.month === null) return g; const j = joined(g); return { ...g, phase: 'lay', place: Object.fromEntries(j.map((id) => [id, null])), sel: j[0] }; };
/** Lay the chosen line. A line that lay there goes back to the tray. */
export function lay(g, c, r) {
  const id = g.sel; if (g.phase !== 'lay' || !id) return g; const n = OWNERS[id].size, p = { c: Math.max(0, Math.min(g.wide - n, c)), r: Math.max(0, Math.min(DEEP - n, r)) }, place = { ...g.place, [id]: p };
  for (const o of Object.keys(place)) if (o !== id && place[o] && over(id, p, o, place[o])) place[o] = null;
  const next = Object.keys(place).find((o) => !place[o]) || id; return { ...g, place, sel: next };
}
export const full = (g) => g.phase === 'lay' && Object.values(g.place).every(Boolean);
/** Each owner who is not in the trench, or not content there, opens the street again alone. */
export function summary(g) {
  const s = g.phase === 'date' ? { ...g, place: {} } : g, late = g.ids.filter((id) => !s.place[id] || !happy(id, s.place)), none = late.length === g.ids.length, times = late.length + (none ? 0 : 1), id = times === 1 ? 'one' : times <= 3 ? 'few' : 'many';
  return { id, ...RESULTS[id], times, late, good: times <= 2, meters: { cost: 6 - times, time: 6 - times, safety: 5 - late.filter((o) => s.place[o]).length, trust: Math.max(0, 6 - times) } };
}
