import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, reveal, say, split, timeUp, told, vote } from './logic.js';
import { CARDS, PATHS } from './data.js';
const talk = (step, a = 1, b = 1) => say(say(begin(step), 'a', a), 'b', b), both = (s, i) => vote(vote(s, 'a', i), 'b', i);
test('answers are secret until both sides have answered, and cannot be changed', () => { const s = say(begin(0), 'a', 0); assert.equal(told(s), false); assert.equal(reveal(s), null); assert.equal(say(s, 'a', 1), s); assert.equal(vote(s, 'a', 0), s); assert.equal(reveal(talk(0)), 'none'); assert.equal(reveal(talk(0, 0, 1)), 'one'); assert.equal(reveal(talk(0, 0, 0)), 'both'); });
test('nothing is decided until both sides support one answer', () => { let s = vote(talk(0), 'a', 0); assert.equal(s.careful, null); s = vote(s, 'b', 1); assert.ok(split(s)); assert.equal(s.careful, null); s = vote(s, 'b', 0); assert.equal(s.careful, true); });
test('confirming is the careful way in every look, whatever was said before', () => { for (let step = 0; step < 3; step++) { let s = talk(step, 0, 0); for (const k of PATHS[step]) { assert.equal(s.ask, k); s = both(s, 0); } assert.equal(s.careful, true); assert.equal(both(talk(step), 1).careful, false); if (step) assert.equal(both(both(talk(step), 0), 1).careful, false); assert.ok(CARDS[step].a && CARDS[step].b); } });
test('without a common answer the machine starts', () => assert.equal(timeUp(vote(talk(1), 'a', 0)).careful, false));
