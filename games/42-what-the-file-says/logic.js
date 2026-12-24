import * as D from '../../shared/decide.js';
import { ASKS, PAPERS, PATHS } from './data.js';
export const KEYS = ['list', 'map', 'slip', 'photo', 'memo'];
export const paper = (k, step) => (Array.isArray(PAPERS[k]) ? PAPERS[k][step] : PAPERS[k]);
export const begin = (step = 0) => ({ ...D.begin(PATHS[step], step), read: [], up: null });
/** Take a paper up, or put it back. What you have read stays in your notes. */
export const take = (s, k) => (s.careful !== null || !KEYS.includes(k) ? s : { ...s, up: s.up === k ? null : k, read: s.read.includes(k) ? s.read : [...s.read, k] });
export const choose = (s, i) => D.choose({ ...s, up: null }, ASKS, i);
export const timeUp = D.timeUp;
