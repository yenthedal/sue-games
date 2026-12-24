import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, choose, DUG, END, FLAG, line, shift, timeUp, TRENCH } from './logic.js';
import { PATHS } from './data.js';
test('the drawing falls into place only when it is close', () => { const s = begin(0); assert.equal(s.laid, false); assert.equal(shift(s, 0.2, 0.1).laid, false); const d = shift(s, 0.04, -0.03); assert.equal(d.laid, true); assert.deepEqual(d.paper, { x: 0, y: 0 }); assert.equal(shift(d, 0.4, 0.4), d); });
test('the line is on the flags at both ends and reaches the trench in the middle', () => { assert.equal(line(0.1), FLAG); assert.equal(line(0.95), FLAG); assert.ok(line(0.68) > TRENCH); for (let x = 0; x < END; x += 0.01) assert.ok(line(x) < TRENCH - 0.2); assert.ok(DUG < END); });
test('stopping to confirm is the careful way in every look', () => { for (let step = 0; step < 3; step++) { let s = begin(step); for (const k of PATHS[step]) { assert.equal(s.ask, k); s = choose(s, 0); } assert.equal(s.careful, true); assert.equal(choose(begin(step), 1).careful, false); } });
test('giving in at the second question counts as digging on, and so does silence', () => { assert.equal(choose(choose(begin(1), 0), 1).careful, false); assert.equal(choose(choose(begin(2), 0), 1).careful, false); assert.equal(timeUp(begin(0)).careful, false); });
