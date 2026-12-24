import { CHECK, HIT, PATH, RESULTS, SCRAPE, SEARCH, STEPS, STOPS, TIERS, WHY } from './data.js';
/** know: [where, made of, used for, health], each 0..3. picks: { E5: 'T3' | null, … }. drill: null | known | checked | scrape | hit */
const arrive = (g) => {
  const st = STOPS[g.at]; if (!st) return g; let { know, effort } = g, searched = false; if (st.fade) know = [know[0], know[1], know[2], Math.max(0, know[3] - 1)];
  if (st.id === 'E7' && know[0] < 2) { effort = Math.max(0, effort - SEARCH); searched = true; } return { ...g, know, effort, searched: searched || g.searched, ask: st.id === 'E6' && know[0] < 3, drill: st.id === 'E6' && know[0] >= 3 ? 'known' : g.drill };
};
export const newGame = (step = 0) => arrive({ step, at: 0, effort: STEPS[step].effort, know: [0, 0, 0, 0], picks: {}, path: 0, drill: null, damage: 0, ask: false, searched: false });
export const isOver = (g) => g.at >= STOPS.length;
export const cost = (g, tier) => STOPS[g.at]?.tools[tier]?.[1] ?? Infinity;
/** Before the drill: pay for a hole at the crossing, or go on with what is known. */
export function decide(g, check) {
  if (!g.ask) return g; if (check) return g.effort < CHECK ? g : { ...g, ask: false, effort: g.effort - CHECK, know: [3, ...g.know.slice(1)], drill: 'checked' };
  const hit = g.know[0] < 2; return { ...g, ask: false, drill: hit ? 'hit' : 'scrape', damage: hit ? HIT : SCRAPE };
}
/** tier: a tool of this stop, or null for "skip". */
export function choose(g, tier) {
  if (isOver(g) || g.ask) return g; const st = STOPS[g.at]; if (tier && cost(g, tier) > g.effort) return g; let { know, effort, path } = g;
  if (tier) { effort -= cost(g, tier); if (st.id === 'E6') path = PATH; else know = know.map((v, i) => Math.max(v, TIERS[tier].tells[i])); } if (st.id === 'E8' && !tier) know = [know[0], know[1], 0, know[3]];
  return arrive({ ...g, know, effort, path, picks: { ...g.picks, [st.id]: tier || null }, at: g.at + 1 });
}
export const skipRest = (g) => { let s = g; while (!isOver(s)) s = s.ask ? decide(s, false) : choose(s, null); return s; };
/** What the city knows counts double. Effort that is left also counts. Damage by the drill is taken off. */
export const score = (g) => g.know.reduce((a, b) => a + b, 0) * 2 + g.path + g.effort - g.damage;
/** Every plan that can be paid for, as finished games. */
export function allPlans(step) {
  const out = [], go = (g) => { if (isOver(g)) { out.push(g); return; } if (g.ask) { go(decide(g, false)); const c = decide(g, true); if (c !== g) go(c); return; } go(choose(g, null)); for (const t of Object.keys(STOPS[g.at].tools)) { const n = choose(g, t); if (n !== g) go(n); } }; go(newGame(step)); return out;
}
const memo = {}; export const bestPlan = (step) => (memo[step] ||= allPlans(step).reduce((a, b) => (score(b) > score(a) ? b : a)));
function reason(g, b) {
  const p = g.picks; if (STOPS.every((s) => p[s.id] === b.picks[s.id])) return 'same'; if (!p.E5 && !p.E7) return 'both'; if (g.damage) return 'hit'; if (!p.E5) return 'E5'; if (!p.E7) return 'E7'; if (!p.E8) return 'E8'; if (['E1', 'E2', 'E3', 'E4'].some((k) => p[k])) return 'extra'; if (p.E5 !== b.picks.E5) return 'tool5'; if (p.E7 !== b.picks.E7) return 'tool7'; return 'E6';
}
export function summary(g) {
  const b = bestPlan(g.step), mine = score(g), top = score(b), why = reason(g, b), sum = g.know.reduce((a, c) => a + c, 0), id = mine === top ? 'best' : mine >= top - 6 ? 'good' : sum >= 5 ? 'half' : 'lost';
  return { id, ...RESULTS[id], why: WHY[why], reason: why, score: mine, best: top, good: id === 'best' || id === 'good', rows: STOPS.map((s) => ({ stop: s, you: g.picks[s.id], best: b.picks[s.id] })), meters: { cost: Math.max(0, 5 - g.damage - (g.searched ? 1 : 0) - Math.round((bestLeft(g.step) - g.effort) * 0.6)), time: 5 - g.damage * 0.6 - (g.searched ? 1.5 : 0), safety: 5 - g.damage, trust: Math.max(0, (sum / 2) - (g.damage ? 1 : 0)) } };
}
const bestLeft = (step) => bestPlan(step).effort;
