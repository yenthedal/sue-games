import { ASKS, CASE, STEPS } from './data.js';

/** The questions a player meets, in order, at each step. */
const PATH = [['first'], ['first', 'noAnswer'], ['hearsay']];

export const begin = (step = 0) => ({ step: Math.min(step, STEPS.length - 1), ask: PATH[step][0], told: null });

/** Choose an option. told becomes true or false when the scene is over. */
export function choose(s, index) {
  const option = ASKS[s.ask]?.options[index];
  if (s.told !== null || !option) return s;
  if (!option.next) return { ...s, told: false };
  const path = PATH[s.step], following = path[path.indexOf(s.ask) + 1];
  return following ? { ...s, ask: following } : { ...s, told: true };
}
/** If time runs out, the digging has begun and nobody was told. */
export const timeUp = (s) => (s.told === null ? { ...s, told: false, late: true } : s);
export const compare = (s) => (s.told ? CASE.different : CASE.similar);
