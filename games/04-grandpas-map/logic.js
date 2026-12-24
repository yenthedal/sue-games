import { rng, between, shuffle } from '../../shared/random.js';
import { clamp, clamp5 } from '../../shared/kit.js';
import { CLOSE, KINDS, LONG, SHEET, SHORT, STEPS } from './data.js';
const dist = (a, b) => Math.hypot(a.u - b.u, a.v - b.v);

/** marks have map positions (mu, mv, measured from the X) and street positions (u, v). tin is the true spot. */
export function makeMap({ step = 0, index = 0, seed }) {
  const s = STEPS[step];
  for (let tryNo = 0; ; tryNo++) {
    const r = rng(seed * 61 + index * 811 + step * 7 + tryNo * 104729);
    const tin = { u: between(r, 3.2, SHORT - 3.2), v: between(r, 3.4, LONG - 4.2) }, kinds = shuffle(r, Object.keys(KINDS)).slice(0, s.marks), marks = [];
    for (const kind of kinds) for (let i = 0; i < 80; i++) { const a = between(r, 0, 6.28), d = between(r, 1.7, 2.75), p = { mu: Math.cos(a) * d, mv: Math.sin(a) * d }; if (marks.every((q) => Math.hypot(q.mu - p.mu, q.mv - p.mv) > 1.75)) { marks.push({ kind, ...p }); break; } }
    if (marks.length < s.marks) continue;
    const pair = s.together ? shift(r) : null;
    const placed = marks.map((m, i) => { const go = i < s.moved ? (pair && i < 2 ? pair : shift(r)) : { u: 0, v: 0 }; return { ...m, moved: i < s.moved, u: tin.u + m.mu + go.u, v: tin.v + m.mv + go.v }; });
    const ok = placed.every((m, i) => m.u > 0.7 && m.u < SHORT - 0.7 && m.v > 0.9 && m.v < LONG - 2.3 && dist(m, tin) > 1 && placed.slice(i + 1).every((n) => dist(m, n) > 1.35));
    if (ok || tryNo > 400) return { tin, marks: shuffle(r, placed), dug: [] };
  }
}
function shift(r) { const a = between(r, 0, 6.28), d = between(r, 1.4, 2.5); return { u: Math.cos(a) * d, v: Math.sin(a) * d }; }

export const keepOn = (p) => ({ u: clamp(p.u, 0.4, SHORT - 0.4), v: clamp(p.v, 0.4, LONG - 0.4) });
export const START = { u: SHORT / 2, v: LONG - SHEET * 0.9 };
export const dig = (map, at) => dist(map.tin, at) <= CLOSE;
/** Which landmarks agree with the map when its X lies at this spot. */
export const agree = (map, at) => map.marks.filter((m) => Math.hypot(at.u + m.mu - m.u, at.v + m.mv - m.v) < 0.45);

export function summary({ tins, wrong }) {
  const why = !tins ? 'none' : wrong > Math.max(1, tins * 0.5) ? 'fooled' : 'sharp';
  const headline = !tins ? 'The tin stays hidden' : wrong ? `${tins} ${tins === 1 ? 'tin' : 'tins'}, ${wrong} wrong ${wrong === 1 ? 'hole' : 'holes'}` : `${tins} ${tins === 1 ? 'tin' : 'tins'}, no wrong holes`;
  return { why, headline, good: why === 'sharp', meters: { cost: clamp5(5 - wrong), time: clamp5(1 + tins * 1.1 - wrong * 0.4), safety: clamp5(5 - wrong * 0.9), trust: clamp5((tins ? 5 : 2) - wrong * 0.7) } };
}
