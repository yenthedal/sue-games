import { rng, pick } from '../../shared/random.js';
import { CHOICES, EVENTS, RESULTS, STEPS } from './data.js';

const IDS = CHOICES.map((c) => c.id);

/** picks: { look: true (careful) | false (quick), ... } */
export function newGame(step, seed) {
  const r = rng(seed);
  return { step, at: 0, coins: STEPS[step].coins, picks: {}, busy: STEPS[step].forecast ? pick(r, IDS) : null, swap: IDS.map(() => r() < 0.5) };
}
export const isOver = (g) => g.at >= CHOICES.length;
export function choose(g, careful) {
  if (isOver(g) || (careful && g.coins < 1)) return g;
  return { ...g, picks: { ...g.picks, [CHOICES[g.at].id]: careful }, at: g.at + 1, coins: g.coins - (careful ? 1 : 0) };
}
/** Not choosing is the shortcut. */
export const fillRest = (g) => { let out = g; while (!isOver(out)) out = choose(out, false); return out; };

export const calmStreet = () => ({ year: 0, patches: 1, cracks: 0, wet: false, closed: false, shut: 0, trees: 1, tangle: 0, spent: 0, days: 0 });

/** The street year by year: ten entries, each with the state of the street and, sometimes, an event. */
export function age(g) {
  const years = [];
  let s = calmStreet(), hurt = 0;
  for (let year = 1; year <= 10; year++) {
    s = { ...s, year, closed: false, wet: false };
    const id = IDS.find((k) => EVENTS[k].year === year);
    let event = null;
    if (id) {
      const good = !!g.picks[id], twice = g.busy === id ? 2 : 1;
      event = { id, good, text: EVENTS[id][good ? 'good' : 'bad'] };
      if (good) s = { ...s, patches: s.patches + (id === 'look' ? 0 : 1), spent: s.spent + 1, days: s.days + 1 };
      else {
        hurt += twice;
        s = { ...s, patches: s.patches + 2 * twice, cracks: s.cracks + twice, shut: Math.min(3, s.shut + twice), tangle: s.tangle + twice, spent: s.spent + 4 * twice, days: s.days + 6 * twice, closed: true, wet: id !== 'record' };
      }
    } else if (s.shut && year % 2) s = { ...s, shut: s.shut - (hurt < 3 ? 1 : 0) };
    s = { ...s, trees: Math.max(0.35, Math.min(2, 1 + year * 0.1 - hurt * 0.22)) };
    years.push({ ...s, event });
  }
  return years;
}

export function summary(g, years = age(g)) {
  const last = years.at(-1), careful = IDS.filter((k) => g.picks[k]).length;
  const early = careful, bad = years.reduce((a, y) => a + (y.event && !y.event.good ? (g.busy === y.event.id ? 2 : 1) : 0), 0);
  const key = bad === 0 ? 'calm' : bad <= 2 ? 'mixed' : 'rough';
  const m = (v) => Math.max(0, Math.min(5, Math.round(v)));
  const badIds = years.filter((y) => y.event && !y.event.good).map((y) => y.event.id);
  return {
    key, ...RESULTS[key], early, late: last.spent, days: last.days, careful,
    meters: { cost: m(5 - bad * 1.1), time: m(5 - bad), safety: m(5 - bad * 0.8 - (badIds.includes('share') ? 1 : 0) - (badIds.includes('look') ? 0.6 : 0)), trust: m(5 - bad * 1.2) },
  };
}
