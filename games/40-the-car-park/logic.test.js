import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, choose, drive, timeUp } from './logic.js';
import { ASKS, LOOK, PATHS, POST } from './data.js';
const at = (step) => drive(begin(step), 1);
test('the machine stops at the post, and only then you decide', () => { const s = drive(begin(0), 0.2); assert.equal(choose(s, 0), s); assert.equal(at(0).at, POST); assert.equal(drive(at(0), 0.3).at, POST); });
test('asking and waiting is the careful way in every look', () => { for (let step = 0; step < 3; step++) { let s = at(step); for (const k of PATHS[step]) { assert.equal(s.ask, k); s = choose(s, 0); } assert.equal(s.careful, true); assert.equal(drive(s, 1).at, POST); } });
test('each short cut lets the machine finish the strip', () => { for (let step = 0; step < 3; step++) { const s = choose(at(step), 1); assert.equal(s.careful, false); assert.equal(drive(s, 1).at, 1); } assert.equal(choose(choose(at(1), 0), 1).careful, false); assert.equal(timeUp(begin(0)).careful, false); });
test('the ground is the clue: soil was removed and nobody measured', () => { assert.match(LOOK.find((l) => l.id === 'soil').text, /taken away.*Nobody wrote down/); assert.equal(Object.keys(ASKS).length, 3); });
