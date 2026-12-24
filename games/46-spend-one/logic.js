import { rng, shuffle } from '../../shared/random.js';
import { PURSE, RESULTS, ROADS, SIGNS, STEPS } from './data.js';
/** Four roads. Each part has a sign that can be seen, and perhaps a line that cannot. */
export function newGame(step, seed) {
  const r = rng(seed * 13 + step), cfg = STEPS[step];
  const roads = ROADS.map((d) => ({ name: d.name, text: d.text, parts: shuffle(r, d.signs).map((s) => { const sign = s !== 'none' && r() < cfg.fresh ? 'fresh' : s, line = r() < SIGNS[sign], miss = r() < cfg.miss; return { sign, line, miss, looked: false }; }) }));
  return { step, at: 0, roads, bills: [] };
}
export const road = (g) => g.roads[g.at];
export const looks = (d) => d.parts.filter((p) => p.looked).length;
export const coins = (g) => PURSE - looks(road(g));
export const found = (p) => p.looked && p.line && !p.miss;
export function look(g, i) {
  const d = road(g); if (g.bills.length > g.at || !d.parts[i] || d.parts[i].looked) return g;
  return { ...g, roads: g.roads.map((q, k) => (k === g.at ? { ...q, parts: q.parts.map((p, j) => (j === i ? { ...p, looked: true } : p)) } : q)) };
}
export function bill(d, step) {
  const n = looks(d), saved = d.parts.filter(found).length, hits = d.parts.filter((p) => p.line && !found(p)).length;
  return { looks: n, saved, hits, missed: d.parts.some((p) => p.looked && p.line && p.miss), kept: PURSE - n - hits * STEPS[step].hit, empty: d.parts.filter((p) => p.looked && p.sign === 'none').length };
}
export const build = (g) => (g.bills.length > g.at ? g : { ...g, bills: [...g.bills, bill(road(g), g.step)] });
export const next = (g) => (g.at < 3 && g.bills.length > g.at ? { ...g, at: g.at + 1 } : g);
export const finishAll = (g) => { let s = g; while (s.bills.length < 4) s = next(build(s)); return s; };
export function summary(g) {
  const sum = (k) => g.bills.reduce((a, b) => a + b[k], 0), n = sum('looks'), saved = sum('saved') * STEPS[g.step].hit, hits = sum('hits'), empty = sum('empty'), kept = sum('kept');
  const id = n <= 3 ? 'none' : n >= 26 ? 'all' : empty > n * 0.4 ? 'off' : hits > 3 ? (n < 9 ? 'none' : 'luck') : 'wise';
  return { id, ...RESULTS[id], looks: n, saved, hits, kept, each: n ? Math.round((saved / n) * 10) / 10 : 0, good: id === 'wise' || id === 'all' || id === 'luck', meters: { cost: Math.max(0, Math.min(5, Math.round(kept / 7.5))), time: 5 - Math.min(5, hits), safety: 5 - Math.min(5, hits), trust: 5 - Math.min(5, Math.round(hits * 0.8)) } };
}
