import * as D from '../../shared/decide.js';
import { ASKS, PATHS, SNAP, START } from './data.js';
export const begin = (step = 0) => ({ ...D.begin(PATHS[step], step), paper: { ...START }, laid: false, show: true });
/** Move the drawing. Near the right place it falls into it and stays. */
export function shift(s, x, y) { if (s.laid) return s; const laid = Math.hypot(x, y) < SNAP; return { ...s, paper: laid ? { x: 0, y: 0 } : { x: Math.max(-0.5, Math.min(0.5, x)), y: Math.max(-0.5, Math.min(0.5, y)) }, laid }; }
export const choose = (s, i) => D.choose(s, ASKS, i);
export const timeUp = D.timeUp;
/** The true line, seen from above: y for each x (0..1). It bends below the tree, towards the trench. */
export const line = (x) => { const d = Math.min(1, Math.max(0, (x - 0.5) / 0.1)) - Math.min(1, Math.max(0, (x - 0.76) / 0.1)), q = d * d * (3 - 2 * d); return FLAG + (TRENCH + 0.02 - FLAG) * q; };
export const FLAG = 0.45, TRENCH = 0.72, DUG = 0.26;
/** How far a careless digger gets before the scene ends: always before the line. */
export const END = 0.35;
