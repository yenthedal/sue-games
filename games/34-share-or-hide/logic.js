import { rng, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { DIGGER, OWNER, OWNERS, STEPS, STOLEN, WORK } from './data.js';

/** The four crossings: water 0 and gas 1 run along the street, power 2 and phone 3 cross it. */
export const CROSS = [[0, 2], [0, 3], [1, 2], [1, 3]];
/** Who digs at each crossing this year, and whose line lies in the way. Each owner digs once a year. */
export const digs = (year) => (year % 2 ? [[2, 0], [0, 3], [1, 2], [3, 1]] : [[0, 2], [3, 0], [2, 1], [1, 3]]).map(([by, line], at) => ({ at, by, line }));
/** One year. votes: true = share. rule: null, club, open or word. */
export function playYear({ step = 0, seed, year, votes, rule }) {
  const r = rng(seed * 83 + year * 17), cost = votes.map((v) => (v ? WORK : 0)), jobs = digs(year).map((d) => ({ ...d, hit: !votes[d.line] || (rule === 'club' && !votes[d.by]) })); for (const j of jobs) if (j.hit) { cost[j.by] += DIGGER; cost[votes[j.line] ? j.by : j.line] += OWNER; }
  const n = rule === 'club' ? 0 : STEPS[step].thefts + (rule === 'open' ? 1 : 0), stolen = shuffle(r, votes.map((v, i) => (v ? i : -1)).filter((i) => i >= 0)).slice(0, n); stolen.forEach((i) => { cost[i] += STOLEN; }); return { year, votes, rule, jobs, stolen, cost, hits: jobs.filter((j) => j.hit).length, total: cost.reduce((a, b) => a + b, 0) };
}
export const worst = OWNERS.length * (DIGGER + OWNER);
export function summary(done) {
  const n = done.length, sum = (k) => done.reduce((a, d) => a + (Array.isArray(d[k]) ? d[k].length : d[k]), 0), hits = sum('hits'), stolen = sum('stolen'), total = sum('total'), last = done.at(-1), hid = done.reduce((a, d) => a + d.votes.filter((v) => !v).length, 0), club = last?.rule === 'club', why = !n ? 'none' : club && last.hits === 0 ? 'club' : hits > n ? 'hide' : last.rule === 'open' && stolen ? 'open' : hid ? 'hide' : 'luck';
  return { why, n, hits, stolen, total, good: why === 'club', headline: !n ? 'No year finished' : why === 'club' ? 'Four maps, one street' : `${hits} ${hits === 1 ? 'line' : 'lines'} hit in ${n} ${n === 1 ? 'year' : 'years'}`, meters: { cost: clamp5(n ? 5.2 - (total / (n * worst)) * 5 : 3), time: clamp5(n ? 5 - (hits / n) * 1.1 : 1), safety: clamp5(n ? 5 - (hits / n) * 1.1 - stolen * 0.3 : 3), trust: clamp5(n ? (club ? 5 : 2.5) - (last.hits + stolen) * 0.4 : 2) } };
}
