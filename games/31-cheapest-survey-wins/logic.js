import { rng, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { FIRMS, HIT, ITEMS, JOBS, STREETS } from './data.js';

export const makeJobs = (seed) => shuffle(rng(seed * 31), STREETS).slice(0, JOBS);
export const needs = (street) => [...new Set(street.lines.map((l) => l[1]))];
export const flip = (list, k) => (list.includes(k) ? list.filter((q) => q !== k) : [...list, k]);
/** The offers for a list. With an empty list every company decides alone what it does. */
export function offers(street, list, tip) {
  const cost = list.reduce((a, k) => a + ITEMS[k][2], 0), miss = needs(street).filter((k) => !list.includes(k));
  return FIRMS.map((f, i) => (list.length ? { i, name: f.name, does: list, price: Math.round(cost * f.plus), clear: true, tip: tip && i === 2 && miss.length ? miss[0] : null } : { i, name: f.name, does: f.blank, price: f.blankPrice, clear: false, line: f.line, tip: null }));
}
export function buy(street, offer, list) {
  const hits = street.lines.filter((l) => !offer.does.includes(l[1])), waste = list.filter((k) => !needs(street).includes(k)); return { street, offer, list, hits, waste, total: offer.price + hits.length * HIT };
}
export function summary(done) {
  const n = done.length, hits = done.reduce((a, d) => a + d.hits.length, 0), waste = done.reduce((a, d) => a + d.waste.length, 0), blank = done.filter((d) => !d.list.length).length, paid = done.reduce((a, d) => a + d.total, 0), why = !n ? 'none' : hits ? (blank && done.some((d) => !d.list.length && d.hits.length) ? 'blank' : 'gap') : waste > 1 ? 'waste' : blank ? 'blank' : 'list';
  return { why, n, hits, waste, blank, paid, good: why === 'list', headline: !n ? 'No survey bought' : hits ? `${hits} ${hits === 1 ? 'line' : 'lines'} left out, and hit` : 'Nothing left out', meters: { cost: clamp5(n ? 5 - hits * 1.6 - waste * 0.5 : 3), time: clamp5(n ? 5 - hits * 1.4 : 1), safety: clamp5(n ? 5 - hits * 1.8 : 3), trust: clamp5(n ? 5 - hits * 0.8 - blank * 0.9 : 2) } };
}
