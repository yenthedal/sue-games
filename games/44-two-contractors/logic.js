import * as D from '../../shared/decide.js';
import { ASKS, PATHS } from './data.js';
export const begin = (step = 0) => ({ ...D.begin(PATHS[step], step), said: { a: null, b: null }, pick: { a: null, b: null } });
export const told = (s) => s.said.a !== null && s.said.b !== null;
/** Each side answers alone: 0 = the others have checked, 1 = I do not know. The first answer stays. */
export const say = (s, side, i) => (told(s) || s.said[side] !== null ? s : { ...s, said: { ...s.said, [side]: i } });
export const reveal = (s) => (!told(s) ? null : ['both', 'one', 'none'][s.said.a + s.said.b]);
export const split = (s) => s.pick.a !== null && s.pick.b !== null && s.pick.a !== s.pick.b;
/** Then both sides must support one answer. */
export function vote(s, side, i) {
  if (!told(s) || s.careful !== null) return s; const pick = { ...s.pick, [side]: i };
  if (pick.a === null || pick.b === null || pick.a !== pick.b) return { ...s, pick };
  return { ...D.choose(s, ASKS, i), pick: { a: null, b: null } };
}
export const timeUp = D.timeUp;
