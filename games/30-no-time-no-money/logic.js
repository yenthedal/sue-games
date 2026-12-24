import { rng, shuffle } from '../../shared/random.js';
import { CARDS, EXCUSES, KINDS, RESULTS, STEPS } from './data.js';

/** Six cards. All four reasons (time, cost, habit, luck) always appear. */
export function deal(seed) {
  const r = rng(seed), deck = shuffle(r, EXCUSES), first = [], rest = [];
  for (const c of deck) (first.some((x) => x.type === c.type) ? rest : first).push(c);
  return shuffle(r, [...first, ...rest].slice(0, CARDS)).map((c) => ({
    ...c, options: shuffle(r, Object.keys(KINDS)).map((kind) => ({ kind, text: c[kind][0], reply: c[kind][1] })),
  }));
}

export const newGame = (seed, step = 0) => ({ cards: deal(seed), step, at: 0, plays: [], stamps: STEPS[step].stamps, asked: !STEPS[step].ask });
export const current = (g) => g.cards[g.at] || null;
export const isOver = (g) => g.at >= g.cards.length;
export const ask = (g) => ({ ...g, asked: true });
export const canPlay = (g, kind) => !isOver(g) && (kind !== 'rule' || g.stamps > 0);

export function answer(g, kind) {
  if (!canPlay(g, kind)) return g;
  const c = current(g);
  return { ...g, plays: [...g.plays, { id: c.id, type: c.type, kind }], at: g.at + 1, stamps: kind === 'rule' ? g.stamps - 1 : g.stamps, asked: !STEPS[g.step].ask };
}

/** One result for the whole street, never for one role. */
export function summary(g) {
  const n = (k) => g.plays.filter((p) => p.kind === k).length;
  const count = { rule: n('rule'), help: n('help'), miss: n('miss'), scold: n('scold') };
  const points = g.plays.reduce((a, p) => a + KINDS[p.kind].points, 0);
  const goalRules = Math.min(4, STEPS[g.step].stamps);
  let key;
  if (!g.plays.length) key = 'empty';
  else if (count.rule >= goalRules && count.scold === 0) key = 'rules';
  else if (count.rule + count.help >= 4) key = 'favours';
  else key = count.scold >= count.miss ? 'lecture' : 'wrong';
  // Each meter starts in the middle and is moved by the excuses that touch it. Unanswered cards pull it down.
  const meter = (types) => {
    const cards = g.cards.filter((c) => types.includes(c.type));
    const got = cards.reduce((a, c) => { const p = g.plays.find((x) => x.id === c.id); return a + (p ? KINDS[p.kind].points : -1); }, 0);
    return Math.max(0, Math.min(5, Math.round(1.5 + (3.5 * got) / (2 * cards.length))));
  };
  const all = Math.round(1.5 + (3.5 * (points - (g.cards.length - g.plays.length))) / (2 * g.cards.length));
  const meters = { time: meter(['time']), cost: meter(['cost']), safety: meter(['habit', 'luck']), trust: Math.max(0, Math.min(5, all - Math.floor(count.scold / 2))) };
  return { key, count, points, meters, ...RESULTS[key], later: key === 'rules' ? 'rules' : key === 'favours' ? 'favours' : 'poor' };
}
