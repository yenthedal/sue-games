import { rng, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CALLS, HALF, REPAIR, SEGS, STEPS } from './data.js';

/** hidden: a line lies under this part. At least one in each half. */
export function begin({ step = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 41 + step * 7), a = shuffle(r, [0, 1, 2]), b = shuffle(r, [3, 4, 5]), at = [a[0], b[0], ...(r() < 0.6 ? [r() < 0.5 ? a[1] : b[1]] : [])];
  const wet = shuffle(r, [2, 3, 4, 5]).slice(0, s.rain); return { step, total: s.days - s.early, left: s.days, day: 0, wet, segs: Array.from({ length: SEGS }, (_, i) => ({ i, hidden: at.includes(i), seen: false, built: false, hit: false })), deal: false, tar: false, refused: 0, looks: 0, rained: 0, hits: 0, log: [], calls: shuffle(r, CALLS), early: s.early, over: false };
}
export const built = (g) => g.segs.filter((q) => q.built).length;
const front = (g) => g.segs.find((q) => !q.built);
export function can(g, a) { if (g.over) return false; if (a === 'look') return g.segs.some((q) => !q.built && !q.seen); if (a === 'build') return !!front(g); if (a === 'talk') return !g.deal; return g.left <= 2 && !!front(g); }
/** One day. Returns { g, ev } where ev lists what happened. */
export function act(old, a) {
  if (!can(old, a)) return { g: old, ev: [] }; const g = { ...old, segs: old.segs.map((q) => ({ ...q })) }, ev = []; let cost = 1;
  if (a === 'look') { g.segs.filter((q) => !q.built && !q.seen).slice(0, HALF).forEach((q) => { q.seen = true; }); g.looks += 1; ev.push('look'); }
  if (a === 'build') { const q = front(g); q.built = true; if (q.hidden && !q.seen) { q.hit = true; g.hits += 1; cost += REPAIR; ev.push('hit'); } else ev.push(q.hidden ? 'care' : 'build'); }
  if (a === 'talk') { if (g.looks) { g.deal = true; ev.push('yes'); } else { g.refused += 1; ev.push('no'); } }
  if (a === 'tar') { g.tar = true; ev.push('tar'); }
  spend(g, cost); if (g.early && g.day >= 2 && !g.over) { g.early = 0; g.left -= 1; ev.push('early'); }
  while (!g.over && g.wet.length && g.day >= Math.min(...g.wet)) { g.wet = g.wet.filter((d) => d !== Math.min(...g.wet)); g.rained += 1; spend(g, 1); ev.push('rain'); } if (g.tar || built(g) === SEGS) g.over = true; g.log = [...g.log, a]; return { g, ev };
}
function spend(g, n) { g.day += n; g.left = Math.max(0, g.left - n); if (g.left <= 0) g.over = true; }
export function summary(g) {
  const n = built(g), full = n === SEGS, why = g.tar ? 'tar' : g.deal ? (n >= HALF ? 'deal' : 'bought') : !n ? 'none' : g.hits ? 'blind' : 'slow', good = why === 'deal' && !g.hits; const key = why === 'deal' && g.hits ? 'blind' : full && !g.hits ? 'deal' : why;
  return { why: key, n, good, headline: g.tar ? 'Open on Monday. Dug up again next year' : key === 'deal' ? 'Half the road, on time and safe' : full ? 'All parts built, with damage' : why === 'deal' ? 'Half a road, and something is broken' : `Monday: ${n} of ${SEGS} parts ready`,
    meters: { cost: clamp5(5 - g.hits * 1.6 - (g.tar ? 3 : 0)), time: clamp5(why === 'deal' ? 4 : g.tar ? 2 : n * 0.55), safety: clamp5(5 - g.hits * 1.8 - (g.tar ? 3 : 0) - (g.looks ? 0 : 1)), trust: clamp5(why === 'deal' ? 5 - g.hits : g.tar ? 1 : n * 0.5) } };
}
