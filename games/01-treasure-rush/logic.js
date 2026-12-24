import { rng, shuffle, pick } from '../../shared/random.js';
import { ASK_COST, HIDDEN, STEPS, TREASURES } from './data.js';

const key = (c, r) => `${c},${r}`;
const around = (c, r) => [[c, r - 1], [c - 1, r], [c + 1, r], [c, r + 1]];

/** Is there a way from the surface to this cell that touches nothing hidden? */
export function safePath(patch, c, r) {
  const blocked = new Set(patch.hidden.flatMap((h) => h.cells.map(([x, y]) => key(x, y))));
  const seen = new Set();
  const queue = [];
  for (let x = 0; x < patch.cols; x++) if (!blocked.has(key(x, 0))) { queue.push([x, 0]); seen.add(key(x, 0)); }
  while (queue.length) {
    const [x, y] = queue.shift();
    if (x === c && y === r) return true;
    for (const [nx, ny] of around(x, y)) {
      if (nx < 0 || ny < 0 || nx >= patch.cols || ny >= patch.rows || blocked.has(key(nx, ny)) || seen.has(key(nx, ny))) continue;
      seen.add(key(nx, ny)); queue.push([nx, ny]);
    }
  }
  return false;
}

/** One piece of ground. Hidden things sit right above the treasure, where a hurried player digs. */
export function makePatch({ cols, rows, step = 0, seed }) {
  const s = STEPS[step];
  for (let tries = 0; ; tries++) {
    const r = rng(seed + tries * 7919);
    const spots = shuffle(r, Array.from({ length: cols }, (_, i) => i));
    const chosen = [];
    for (const c of spots) if (chosen.length < s.treasures && chosen.every((x) => Math.abs(x - c) > 1)) chosen.push(c);
    const kinds = shuffle(r, TREASURES);
    const treasures = chosen.map((c, i) => ({ c, r: rows - 1 - Math.floor(r() * Math.min(3, rows - 4)), kind: kinds[i], found: false }));
    const taken = new Set(treasures.map((t) => key(t.c, t.r)));
    const hidden = [];
    const hide = (c, y) => {
      const len = 1 + Math.floor(r() * s.long);
      const from = Math.max(0, Math.min(cols - len, c - Math.floor(r() * len)));
      const cells = Array.from({ length: len }, (_, i) => [from + i, y]);
      if (y < 1 || cells.some(([x, yy]) => taken.has(key(x, yy)))) return;
      cells.forEach(([x, yy]) => taken.add(key(x, yy)));
      hidden.push({ kind: pick(r, Object.keys(HIDDEN)), cells, hit: false });
    };
    treasures.forEach((t) => hide(t.c, t.r - 1 - Math.floor(r() * 2)));
    for (let i = 0; hidden.length < s.hidden && i < 30; i++) hide(Math.floor(r() * cols), 1 + Math.floor(r() * (rows - 2)));
    const stones = {};
    for (let i = 0; i < s.stones; i++) {
      const c = Math.floor(r() * cols), y = 1 + Math.floor(r() * (rows - 1));
      if (!taken.has(key(c, y))) stones[key(c, y)] = 2;
    }
    const patch = { cols, rows, treasures, hidden, stones, open: {} };
    if ((treasures.length === s.treasures && hidden.length >= s.treasures && treasures.every((t) => safePath(patch, t.c, t.r))) || tries > 200) return patch;
  }
}

export const isOpen = (p, c, r) => r < 0 || !!p.open[key(c, r)];
export const canDig = (p, c, r) => c >= 0 && r >= 0 && c < p.cols && r < p.rows && !isOpen(p, c, r)
  && (r === 0 || around(c, r).some(([x, y]) => y >= 0 && isOpen(p, x, y)));

/** A tap on ground the spade cannot reach digs the next bit of that column instead. */
export function aim(p, c, r) {
  if (canDig(p, c, r)) return [c, r];
  if (c < 0 || c >= p.cols || r < 0 || isOpen(p, c, r)) return null;
  for (let y = 0; y < r; y++) if (canDig(p, c, y)) return [c, y];
  return null;
}

/** Dig one cell. Returns the new patch and what happened: 'dug', 'stone', 'treasure', 'hit' or null. */
export function dig(p, c, r) {
  if (!canDig(p, c, r)) return { patch: p, event: null };
  const k = key(c, r);
  if (p.stones[k] > 0) return { patch: { ...p, stones: { ...p.stones, [k]: p.stones[k] - 1 } }, event: 'stone' };
  const patch = { ...p, open: { ...p.open, [k]: true } };
  const h = p.hidden.findIndex((x) => !x.hit && x.cells.some(([a, b]) => a === c && b === r));
  if (h >= 0) {
    patch.hidden = p.hidden.map((x, i) => (i === h ? { ...x, hit: true } : x));
    return { patch, event: 'hit', kind: p.hidden[h].kind, lose: HIDDEN[p.hidden[h].kind].lose };
  }
  const t = p.treasures.findIndex((x) => !x.found && x.c === c && x.r === r);
  if (t >= 0) {
    patch.treasures = p.treasures.map((x, i) => (i === t ? { ...x, found: true } : x));
    return { patch, event: 'treasure', kind: p.treasures[t].kind };
  }
  return { patch, event: 'dug' };
}
export const cleared = (p) => p.treasures.every((t) => t.found);

/** tally: { treasure, patches, asked, hits: { water, power, phone } } */
export function summary(tally) {
  const hits = Object.values(tally.hits).reduce((a, b) => a + b, 0);
  const lost = Object.entries(tally.hits).reduce((a, [k, n]) => a + n * HIDDEN[k].lose, 0);
  const askedSeconds = tally.asked * ASK_COST;
  const askAll = tally.patches * ASK_COST;
  let headline, why;
  if (hits === 0 && tally.treasure === 0) {
    headline = 'Nothing dug, nothing broken';
    why = 'The ground kept its secrets this time, because the spade hardly touched it.';
  } else if (hits === 0 && tally.asked > 0) {
    headline = 'Fast and clean';
    why = `Asking cost you ${askedSeconds} seconds, and because you knew what was below, nothing broke.`;
  } else if (hits === 0) {
    headline = 'Lucky, this time';
    why = 'You dug without knowing what was below, and nothing broke only because you happened to miss it.';
  } else if (lost > askAll) {
    headline = 'The hurry cost more';
    why = `Broken things ate ${lost} seconds, while asking Mole on every street would have cost only ${askAll}.`;
  } else {
    headline = 'A messy minute';
    why = `Broken things ate ${lost} seconds, because a spade cannot tell soil from a pipe.`;
  }
  const meters = {
    cost: 5 - hits, time: Math.round(5 - lost / 7), safety: 5 - 2 * tally.hits.power - hits, trust: 5 - Math.ceil(hits * 1.3),
  };
  if (hits === 0 && tally.asked === 0 && tally.treasure > 0) meters.safety = 3;
  for (const k of Object.keys(meters)) meters[k] = Math.max(0, meters[k]);
  return { headline, why, hits, lost, askedSeconds, askAll, meters, messy: hits > 0 };
}
