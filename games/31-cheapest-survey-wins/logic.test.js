import test from 'node:test';
import assert from 'node:assert/strict';
import { buy, flip, makeJobs, needs, offers, summary } from './logic.js';
import { ITEMS, JOBS, STREETS } from './data.js';
test('three different streets, each needs things that exist', () => { for (let s = 1; s < 50; s++) assert.equal(new Set(makeJobs(s).map((j) => j.name)).size, JOBS); for (const s of STREETS) { assert.ok(needs(s).length >= 2); assert.ok(needs(s).every((k) => ITEMS[k]) && !needs(s).includes('drone')); assert.ok(!(/clay/i.test(s.text) && needs(s).includes('radar'))); } });
test('with the right list even the cheapest offer finds everything', () => { for (const s of STREETS) { const list = needs(s), o = offers(s, list, true); assert.ok(o[0].price < o[1].price && o[1].price < o[2].price); const b = buy(s, o[0], list); assert.equal(b.hits.length, 0); assert.equal(summary([b]).why, 'list'); } });
test('with an empty list the cheapest offer always costs the street more', () => { for (const s of STREETS) { const b = buy(s, offers(s, [], true)[0], []), g = buy(s, offers(s, needs(s), true)[0], needs(s)); assert.ok(b.hits.length > 0); assert.ok(b.total > g.total, s.name); assert.equal(summary([b]).why, 'blank'); } });
test('only the careful company says what is missing, and only when hints are on', () => { const s = STREETS[0], l = ['trace']; assert.deepEqual(offers(s, l, true).map((o) => !!o.tip), [false, false, true]); assert.ok(offers(s, l, false).every((o) => !o.tip)); });
test('asking for everything is safe but wasteful', () => { const l = Object.keys(ITEMS), d = STREETS.slice(0, 3).map((s) => buy(s, offers(s, l, true)[0], l)); assert.equal(summary(d).why, 'waste'); assert.deepEqual(flip(flip([], 'trace'), 'trace'), []); });
