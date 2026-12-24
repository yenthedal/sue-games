import { rng, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { ASKED, CHAT, FACTS, SLIP, STEPS } from './data.js';

/** One evening: what the day shift sees, and what the night shift will be asked. */
export function makeNight({ step = 0, seed, index = 0 }) {
  const r = rng(seed * 101 + step * 31 + index * 59), s = STEPS[step], facts = shuffle(r, Object.keys(FACTS)).slice(0, s.facts).map((k) => { const n = Math.floor(r() * 3), F = FACTS[k]; return { k, n, a: F.a[n], text: F.text(F.a[n]), at: F.spots ? F.spots[n] : F.at }; }), chat = shuffle(r, CHAT).slice(0, s.chat).map((text) => ({ k: 'chat', text }));
  return { items: shuffle(r, [...facts, ...chat]), ask: shuffle(r, facts).slice(0, ASKED), noise: s.noise ? 5 + r() * 5 : null };
}
/** Put an item on the slip or take it off. When it is full, the oldest one goes. */
export const write = (slip, i) => (slip.includes(i) ? slip.filter((x) => x !== i) : [...slip, i].slice(-SLIP));
/** answer: number of the option, or 'call' */
export const reply = (fact, answer) => ({ k: fact.k, want: fact.a, got: answer === 'call' ? 'called' : answer === fact.n ? 'right' : 'wrong' });
export function summary(rounds) {
  const all = rounds.flatMap((q) => q.answers), n = all.length, c = (k) => all.filter((a) => a.got === k).length, right = c('right'), wrong = c('wrong'), called = c('called'), idle = rounds.reduce((a, q) => a + q.slip.filter((i) => q.night.items[i].k === 'chat').length, 0), why = !n ? 'none' : wrong ? 'guess' : called ? 'called' : 'good';
  return { why, n, right, wrong, called, idle, good: why === 'good' || why === 'called', headline: !n ? 'No handover yet' : `${right} of ${n} facts arrived`, meters: { cost: clamp5(n ? 5 - wrong * 1.2 : 3), time: clamp5(n ? 5 - called * 0.6 - wrong * 0.7 : 2), safety: clamp5(n ? 5 - wrong * 1.4 : 2), trust: clamp5(n ? 5 - wrong - called * 0.2 : 2) } };
}
