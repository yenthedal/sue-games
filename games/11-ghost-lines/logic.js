import { rng, between } from '../../shared/random.js';
import { DEEP, STEPS, TOL, WIDTH } from './data.js';

/** Where an echo shows on the picture: the straight distance from cart to pipe. Smallest right above it. */
export const curve = (p, x) => Math.hypot(p.d, x - p.x);

export function makeStreet({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 31 + index * 977 + step);
  const clay = s.clay ? (() => { const from = r() < 0.5 ? between(r, 0.5, 0.9) : between(r, 3.7, 4.0); return { from, to: from + 1.5 }; })() : null;
  const free = (x, list, gap) => x > 0.45 && x < WIDTH - 0.45 && list.every((p) => Math.abs(p.x - x) > gap) && !(clay && x > clay.from - 0.45 && x < clay.to + 0.45);
  const pipes = [], stones = [];
  for (let i = 0; pipes.length < s.pipes[index] && i < 400; i++) {
    const x = between(r, 0.5, WIDTH - 0.5);
    if (free(x, pipes, 1.05)) pipes.push({ x, d: between(r, 0.5, 1.35), size: between(r, 0.09, 0.17) });
  }
  if (clay) pipes.push({ x: (clay.from + clay.to) / 2 + between(r, -0.3, 0.3), d: between(r, 0.9, 1.3), size: 0.13, lost: true });
  for (let i = 0; stones.length < s.stones && i < 200; i++) {
    const x = between(r, 0.4, WIDTH - 0.4);
    if (free(x, [...pipes, ...stones], 0.62)) stones.push({ x, d: between(r, 0.35, 0.9) });
  }
  return { pipes, stones, layer: s.layer ? { d: between(r, 1.5, 1.75) } : null, clay };
}

const wave = (u) => { const a = (Math.PI * u * 3.6) ** 2; return (1 - 2 * a) * Math.exp(-a); };
const speck = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) - 0.5; };

/** Strength of the echo at one point of the picture, about -1 to 1. */
export function echo(street, x, y) {
  let a = 0.8 * wave(y - 0.08);
  for (const p of street.pipes) {
    const off = y - curve(p, x), fade = Math.exp(-(((x - p.x) / 1.15) ** 2));
    if (off > -0.4 && off < 0.6) a += fade * (0.95 * wave(off) - 0.4 * wave(off - 0.2));
  }
  for (const p of street.stones) a += 0.42 * Math.exp(-(((x - p.x) / 0.24) ** 2)) * wave(y - curve(p, x));
  if (street.layer) a += 0.34 * wave(y - street.layer.d - 0.03 * Math.sin(x * 2.1));
  if (street.clay && y > 0.22) {
    const { from, to } = street.clay, inside = 1 / ((1 + Math.exp((from - x) * 14)) * (1 + Math.exp((x - to) * 14)));
    a *= 1 - inside * (1 - Math.exp(-(y - 0.22) * 7));
  }
  return a + speck(x, y) * 0.17;
}

export const inClay = (street, x) => !!street.clay && x > street.clay.from && x < street.clay.to;

/** What each mark turned out to be. marks: [{ x, y }] */
export function judge(street, marks) {
  const seen = street.pipes.filter((p) => !p.lost), used = new Set();
  const judged = marks.map((m) => {
    if (inClay(street, m.x)) return { ...m, kind: 'unsure' };
    const near = seen.map((p, i) => ({ i, off: Math.abs(p.x - m.x) })).filter((q) => q.off <= TOL && !used.has(q.i)).sort((a, b) => a.off - b.off)[0];
    if (near) { used.add(near.i); return { ...m, kind: 'found', off: near.off }; }
    if (street.stones.some((s) => Math.abs(s.x - m.x) < 0.25 && m.y < 1.25)) return { ...m, kind: 'stone' };
    if (seen.some((p) => Math.abs(p.x - m.x) < 1.3 && Math.abs(curve(p, m.x) - m.y) < 0.28)) return { ...m, kind: 'arm' };
    if (street.layer && Math.abs(street.layer.d - m.y) < 0.22) return { ...m, kind: 'layer' };
    return { ...m, kind: 'empty' };
  });
  const missed = seen.filter((_, i) => !used.has(i));
  const flagged = judged.some((m) => m.kind === 'unsure');
  return { marks: judged, missed, found: used.size, pipes: seen.length, clayMissed: !!street.clay && !flagged, clayFlagged: !!street.clay && flagged };
}

export function summary(reports) {
  const n = (f) => reports.reduce((a, r) => a + f(r), 0);
  const kind = (k) => n((r) => r.marks.filter((m) => m.kind === k).length);
  const t = {
    found: n((r) => r.found), pipes: n((r) => r.pipes), arm: kind('arm'), noise: kind('stone') + kind('layer') + kind('empty'),
    missed: n((r) => r.missed.length), clayMissed: n((r) => +r.clayMissed), clayFlagged: n((r) => +r.clayFlagged), marks: n((r) => r.marks.length),
  };
  const wrong = t.arm + t.noise, gaps = t.missed + t.clayMissed;
  const why = !t.marks ? 'none' : t.arm ? 'arm' : t.missed ? 'missed' : t.clayMissed ? 'clay' : t.noise ? 'noise' : 'perfect';
  const headline = why === 'perfect' ? 'Right on the peak' : t.found >= gaps + wrong && t.found ? `${t.found} of ${t.pipes} pipes painted` : 'The paint is not where the pipes are';
  const clamp = (v) => Math.max(0, Math.min(5, Math.round(v)));
  const share = t.pipes ? t.found / t.pipes : 0;
  const meters = { cost: clamp(5 - wrong * 0.7 - gaps), time: clamp(5 - wrong - gaps * 0.5), safety: clamp(5 * share - t.clayMissed), trust: clamp(5 * share - wrong * 0.5) };
  return { ...t, why, headline, meters, good: gaps === 0 && wrong <= 1 && t.marks > 0 };
}
export const toDepth = (h, py) => (py / h) * DEEP;
