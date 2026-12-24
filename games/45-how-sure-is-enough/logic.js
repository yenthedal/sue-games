import { pick, rng, shuffle } from '../../shared/random.js';
import { JOBS, LEVELS, RESULTS, STEPS } from './data.js';
const byNeed = (n) => JOBS.filter((j) => j.need === n);
/** Five jobs in a random order: one that needs little, one that needs a walk, two or one with locators, one or two with a hole. */
export function newGame(step, seed) {
  const r = rng(seed * 7 + step), cfg = STEPS[step], two = shuffle(r, byNeed(2)), three = shuffle(r, byNeed(3));
  let jobs = [pick(r, byNeed(0)), pick(r, byNeed(1)), two[0], three[0], cfg.clay ? two[1] : pick(r, [two[1], three[1]])].map((j) => ({ ...j }));
  if (cfg.clay) jobs[2] = { ...jobs[2], clay: true, need: 3 };
  jobs = shuffle(r, jobs); const later = cfg.news ? jobs.findIndex((j) => j.need === 0) : -1;
  const final = jobs.map((j, i) => (i === later ? 3 : j.need)), coins = final.reduce((a, n) => a + LEVELS[n].cost, 0) + cfg.spare;
  return { step, jobs, coins, later, told: false, given: jobs.map(() => -1) };
}
export const spent = (g) => g.given.reduce((a, l) => a + (l < 0 ? 0 : LEVELS[l].cost), 0);
export const left = (g) => g.coins - spent(g);
export const canGive = (g, i, l) => left(g) + (g.given[i] < 0 ? 0 : LEVELS[g.given[i]].cost) >= LEVELS[l].cost;
export const give = (g, i, l) => (canGive(g, i, l) ? { ...g, given: g.given.map((v, k) => (k === i ? l : v)) } : g);
export const ready = (g) => g.given.every((l) => l >= 0);
/** In the expert game one job grows, once, just before building. */
export const hear = (g) => (g.later < 0 || g.told ? g : { ...g, told: true, jobs: g.jobs.map((j, i) => (i === g.later ? { ...j, need: 3, dig: 0.8, grown: true } : j)) });
/** short: less than the job needs. fit. over: more than it needs. */
export const judge = (g, i) => { const d = g.given[i] - g.jobs[i].need; return d < 0 ? 'short' : d > 0 ? 'over' : 'fit'; };
export function summary(g) {
  const v = g.jobs.map((_, i) => judge(g, i)), n = (k) => v.filter((x) => x === k).length, short = n('short'), over = n('over'), hits = g.jobs.filter((j, i) => v[i] === 'short' && j.dig > 0).length;
  const id = !short ? (over ? 'over' : 'fit') : short === 1 && !over ? 'close' : over ? 'flat' : 'thin';
  return { id, ...RESULTS[id], short, over, hits, good: !short, meters: { cost: 5 - over - hits, time: 5 - short - hits, safety: 5 - hits * 2, trust: 5 - short - hits } };
}
