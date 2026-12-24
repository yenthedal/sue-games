import test from 'node:test';
import assert from 'node:assert/strict';
import { beeps, dig, makeLane, radar, summary } from './logic.js';
import { SLOTS, STEPS } from './data.js';

test('every lane can be solved with the tools of its step', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 80; seed++) { const l = makeLane({ step, seed }); assert.equal(l.length, SLOTS); assert.ok(l.some((q, i) => !q.pipe && !q.clue && radar(l, i) === 'flat')); if (!STEPS[step].radar) assert.ok(l.every((q) => q.pipe !== 'plastic' || q.clue)); assert.ok(l.every((q) => !q.clue || q.pipe)); } });
test('the beeper hears metal, and plastic only when its wire is joined', () => { const l = makeLane({ step: 2, seed: 5 }); l.forEach((q, i) => { assert.equal(beeps(l, i, false), q.pipe === 'metal'); if (q.traced) assert.ok(beeps(l, i, true)); }); assert.ok(l.some((q) => q.traced)); });
test('radar sees any pipe, but nothing in wet ground', () => { const l = makeLane({ step: 2, seed: 8 }); l.forEach((q, i) => assert.equal(radar(l, i), q.wet ? 'noise' : q.pipe ? 'curve' : 'flat')); assert.equal(l.filter((q) => q.wet).length, 2); });
test('results name the reason', () => { const l = [{ pipe: 'plastic' }, { pipe: 'metal' }, { pipe: null }], f = (...a) => summary(a.map(([i, c]) => dig(l, i, c))).why; assert.equal(f(), 'none'); assert.equal(f([0, true]), 'silence'); assert.equal(f([1, true]), 'ignored'); assert.equal(f([2, true], [2, true]), 'good'); assert.equal(f([2, false]), 'lucky'); });
