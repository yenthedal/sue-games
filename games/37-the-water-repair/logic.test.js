import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, choose, timeUp, compare } from './logic.js';
import * as D from './data.js';

test('first look is one decision, each way', () => {
  assert.equal(choose(begin(0), 0).told, true);
  assert.equal(choose(begin(0), 1).told, false);
});
test('second look: telling them means waiting for an answer', () => {
  const s = choose(begin(1), 0);
  assert.equal(s.told, null); assert.equal(s.ask, 'noAnswer');
  assert.equal(choose(s, 0).told, true); assert.equal(choose(s, 1).told, false);
});
test('third look: hearsay is not the same as telling', () => {
  assert.equal(choose(begin(2), 0).told, true); assert.equal(choose(begin(2), 1).told, false);
});
test('a decision cannot be changed, and no decision means the crew began', () => {
  const s = choose(begin(0), 0);
  assert.equal(choose(s, 1), s); assert.equal(timeUp(s), s);
  assert.equal(timeUp(begin(0)).told, false);
});
test('the comparison uses the agreed words', () => {
  assert.equal(compare({ told: false }), 'A similar choice was made in Bengaluru, 2023.');
  assert.equal(compare({ told: true }), 'In Bengaluru, 2023, it went another way.');
});
test('case rules: no hint before the decision, no company names, no "the same"', () => {
  const before = JSON.stringify([D.TEXT, D.LOOK, D.ASKS, D.STEPS]);
  assert.doesNotMatch(before, /Bengaluru|India|2023|HSR|real/i);
  const shown = JSON.stringify([before, D.CASE.facts, D.CASE.similar, D.CASE.different, D.CASE.why, D.CASE.note, D.REWIND, D.NOW, D.CASE.sources.map((s) => s.name)]);
  assert.doesNotMatch(shown, /GAIL|BWSSB|the same|lazy|careless/i);
  assert.match(D.REWIND.note, /interpretation, not a proven alternative/);
  assert.match(D.CASE.note, /Simplified for learning/);
});
