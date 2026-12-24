import * as D from '../../shared/decide.js';
import { ASKS, PATHS } from './data.js';
export const begin = (step = 0) => ({ ...D.begin(PATHS[step], step), way: 0, looked: false });
export const walk = (s, d) => (s.careful !== null ? s : { ...s, way: Math.min(1, s.way + Math.max(0, d)) });
export const there = (s) => s.way >= 1;
export const look = (s) => (there(s) && s.careful === null ? { ...s, looked: true } : s);
export const choose = (s, i) => (there(s) ? D.choose(s, ASKS, i) : s);
export const timeUp = D.timeUp;
