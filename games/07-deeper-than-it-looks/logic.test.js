import test from 'node:test';
import assert from 'node:assert/strict';
import { judge, levels, makeRound, summary } from './logic.js';
import { ROWS, STEPS } from './data.js';

test('soil on top makes a pipe deeper, soil taken away makes it shallower', () => {
  assert.deepEqual(levels([{ year: 1970, kind: 'laid', n: 3 }, { year: 1980, kind: 'up', n: 2 }, { year: 1990, kind: 'down', n: 1 }]), [3, 5, 4]);
});
test('a change from before the pipe was laid does not count, whatever the order of the notes', () => {
  assert.deepEqual(levels([{ year: 1990, kind: 'up', n: 1 }, { year: 1970, kind: 'laid', n: 3 }, { year: 1960, kind: 'up', n: 3 }]), [3, 4]);
});
test('every round stays on the picture, and the old depth is never still right', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 300; seed++) { const r = makeRound({ step, seed }); assert.equal(r.notes.length, 1 + s.changes + s.before); assert.ok(r.depth >= 1 && r.depth < ROWS); assert.notEqual(r.depth, r.laid); assert.equal(judge(r, r.depth), 'hit'); assert.equal(judge(r, r.depth + 1), 'deep'); assert.equal(judge(r, r.depth - 1), 'short'); } });
});
test('results name the reason', () => { assert.equal(summary({ hit: 5, deep: 1, short: 0 }).why, 'sharp'); assert.equal(summary({ hit: 1, deep: 3, short: 1 }).why, 'broke'); assert.equal(summary({ hit: 1, deep: 0, short: 3 }).why, 'missed'); });
