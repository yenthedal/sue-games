import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, choose, look, there, timeUp, walk } from './logic.js';
import { PATHS, SEEN } from './data.js';
const at = (step) => walk(begin(step), 9);
test('you must reach the pipe before you can judge it', () => { const s = walk(begin(0), 0.5); assert.ok(!there(s)); assert.equal(choose(s, 0), s); assert.equal(look(s), s); assert.equal(walk(s, -1).way, 0.5); assert.equal(at(0).way, 1); });
test('stopping and reporting is the careful way in every look', () => { for (let step = 0; step < 3; step++) { let s = look(at(step)); for (const k of PATHS[step]) { assert.equal(s.ask, k); s = choose(s, 0); } assert.equal(s.careful, true); assert.equal(walk(s, 1), s); } });
test('building around it, or closing it because nobody knows it, is the other way', () => { for (let step = 0; step < 3; step++) assert.equal(choose(at(step), 1).careful, false); for (const step of [1, 2]) assert.equal(choose(choose(at(step), 0), 1).careful, false); assert.equal(timeUp(begin(0)).careful, false); });
test('damp can be seen in every look', () => { assert.equal(SEEN.length, 3); for (const t of SEEN) assert.match(t, /water|wet|damp/); });
