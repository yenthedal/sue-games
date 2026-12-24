import test from 'node:test';
import assert from 'node:assert/strict';
import { allPlaces, bestCost, key, makeStreet, price, summary, use } from './logic.js';
import { LONG, SHORT } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 60; seed++) f(makeStreet({ step, seed }), step); };
const order = (s, l) => { let left = allPlaces(), sum = 0; for (const t of l) { sum += price(t, left); left = use(s, t, left); } return { sum, left }; };
test('no tool ever rules out the true place', () => each((s) => { const { left } = order(s, ['records', 'walk', 'scan']); s.row.forEach((u, v) => { assert.ok(u >= 0 && u < SHORT); assert.ok(left.has(key(u, v))); }); }));
test('plans, walk, scan is the cheapest way to be certain', () => each((s) => { const best = order(s, ['records', 'walk', 'scan']).sum; for (const l of [['scan'], ['walk', 'scan'], ['records', 'scan'], ['walk', 'records', 'scan'], ['scan', 'records', 'walk']]) assert.ok(order(s, l).sum >= best, l.join()); assert.equal(bestCost(s), best + 8); }));
test('after the scan only the pipe is left in dry ground', () => each((s, step) => { const { left } = order(s, ['scan']); if (step < 2) assert.equal(left.size, LONG); else assert.ok(s.wet.some(Boolean) && s.wet.some((w) => !w)); }));
test('results name the reason', () => { const d = (o) => ({ spent: 20, best: 20, misses: 0, guess: false, found: true, order: ['records', 'walk', 'scan', 'hole'], ...o }); assert.equal(summary([]).why, 'none'); assert.equal(summary([d({})]).why, 'good'); assert.equal(summary([d({ misses: 1 })]).why, 'hole'); assert.equal(summary([d({ guess: true })]).why, 'lucky'); assert.equal(summary([d({ spent: 32, order: ['scan', 'hole'] })]).why, 'scan'); });
