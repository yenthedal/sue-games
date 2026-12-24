import { ACTS, CREEP, HOLE, LAST, SOON } from './data.js';
export const begin = (step = 0) => ({ step, depth: 0, hit: false, min: 0, done: [], warnedAt: null, careful: null });
export function drill(s, dt) { if (s.hit) return s; const depth = Math.min(HOLE, s.depth + dt); return { ...s, depth, hit: depth >= HOLE }; }
/** The acts still open. In the third look the number must be found before the call. */
export const open = (s) => (s.hit && s.careful === null ? ['look', 'boss', 'board', 'warn', 'clear'].filter((k) => !s.done.includes(k) && (k !== 'board' || s.step === 2) && (k !== 'warn' || s.step < 2 || s.done.includes('board'))) : []);
const settle = (s) => (s.min >= LAST || (s.warnedAt !== null && s.done.includes('clear')) ? { ...s, min: Math.min(LAST, s.min), careful: s.warnedAt !== null && s.warnedAt <= SOON } : s);
export function act(s, k) { if (!open(s).includes(k)) return s; const min = s.min + ACTS[k].min; return settle({ ...s, min, done: [...s.done, k], warnedAt: k === 'warn' && min <= LAST ? min : s.warnedAt }); }
/** Time also passes while you think. */
export const wait = (s, sec) => (s.hit && s.careful === null ? settle({ ...s, min: s.min + sec * CREEP }) : s);
export const timeUp = (s) => (s.careful === null ? { ...s, careful: s.warnedAt !== null && s.warnedAt <= SOON, late: true } : s);
