import * as D from '../../shared/decide.js';
import { ASKS, PATHS, POST } from './data.js';
export const begin = (step = 0) => ({ ...D.begin(PATHS[step], step), at: 0, here: false });
/** The machine drives to the post and stops there by itself. */
export function drive(s, dx) { if (s.here && s.careful === null) return s; const at = Math.min(s.careful === false ? 1 : POST, s.at + dx); return { ...s, at, here: s.here || at >= POST }; }
export const choose = (s, i) => (s.here ? D.choose(s, ASKS, i) : s);
export const timeUp = D.timeUp;
