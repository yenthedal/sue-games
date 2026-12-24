import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { BILL, CLAUSES, GIVES, LAWYER, RISK, SEATS, STEPS, STORIES } from './data.js';

/** Five bills. Two kinds come back, so a good sentence in the contract helps later. */
export function makeBills(seed) { const r = rng(seed * 61), [a, b, c] = shuffle(r, Object.keys(STORIES)), first = {}; return [a, b, a, c, b].map((kind) => { const t = first[kind] === undefined ? (first[kind] = Math.floor(r() * 2)) : 1 - first[kind]; return { kind, text: STORIES[kind][t] }; }); }
export function open(bill, contract, { step = 0, seed, i }) { const cl = contract.includes(bill.kind) ? bill.kind : contract.includes('dump') ? 'dump' : null; return { ...bill, i, size: BILL, on: SEATS.map(() => 0), limits: shuffle(rng(seed * 29 + i * 7 + step), STEPS[step].limits), full: SEATS.map(() => false), clause: cl, hours: 0, grown: 0, done: false }; }
export const rest = (b) => b.size - b.on.reduce((a, q) => a + q, 0);
/** Put one coin in front of a seat. Returns the new bill and whether the seat takes it. */
export function give(b, s) { if (b.done || b.clause || rest(b) <= 0) return { b, ok: null }; if (b.on[s] >= b.limits[s]) return { b: { ...b, full: b.full.map((q, i) => q || i === s) }, ok: false }; const n = { ...b, on: b.on.map((q, i) => q + (i === s ? 1 : 0)) }; n.done = rest(n) === 0; return { b: n, ok: true }; }
/** One hour of lawyers: the bill grows, and the seat that has paid least gives in. */
export function lawyer(b) { const s = b.limits.map((l, i) => [l, i]).sort((x, y) => x[0] - y[0] || x[1] - y[1])[0][1]; return { ...b, size: b.size + LAWYER, hours: b.hours + 1, limits: b.limits.map((l, i) => l + (i === s ? GIVES : 0)), full: b.full.map((q, i) => (i === s ? false : q)), gave: s }; }
export const stuck = (b) => !b.done && !b.clause && b.full.every(Boolean);
export const grow = (b) => ({ ...b, size: b.size + 1, grown: b.grown + 1 });
export const byContract = (b) => ({ ...b, on: CLAUSES[b.clause].split, done: true });
/** Three sentences to choose from after a bill: the one that would have helped, another one, and a tempting one. */
export function menu(kind, contract, seed, i) { const r = rng(seed * 37 + i * 5), real = Object.keys(STORIES).filter((k) => !contract.includes(k)), a = real.includes(kind) ? kind : pick(r, real), others = real.filter((k) => k !== a), bad = shuffle(r, ['dump', 'nice'].filter((k) => !contract.includes(k))); return shuffle(r, [a, ...(others.length ? [pick(r, others)] : []), ...(bad.length ? [bad[0]] : [])]); }
export function summary(done, contract) {
  const n = done.length, total = done.reduce((a, b) => a + b.size, 0) + (contract.includes('dump') ? RISK : 0), extra = total - n * BILL, by = done.filter((b) => b.clause && b.clause !== 'dump').length, dump = contract.includes('dump'), why = !n ? 'none' : dump ? 'dump' : by >= 2 ? 'clauses' : 'argue';
  return { why, n, total, extra, by, good: why === 'clauses', headline: !n ? 'No bill paid' : why === 'clauses' ? 'Agreed before it broke' : `${extra} coins paid for arguing`.replace(/^(\d+) coins paid for arguing$/, (m) => (dump ? 'Simple, and expensive' : m)), meters: { cost: clamp5(n ? 5 - extra * 0.4 : 3), time: clamp5(n ? 5 - done.reduce((a, b) => a + b.hours, 0) * 0.45 : 1), safety: clamp5(n ? (dump ? 2 : 3 + by * 0.7) : 3), trust: clamp5(n ? (dump ? 1 : 2 + by) : 2) } };
}
