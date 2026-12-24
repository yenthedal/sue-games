import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, fewest, makeYear, openRoad, over, step, summary, waiting } from './logic.js';

const run = (crews, when) => { let s = begin(crews); for (let i = 0; i < 1200 && !over(s); i++) { if (when(s)) s = openRoad(s); s = step(s, 0.05).state; } return s; };
test('normal and twist years can be done with one opening, expert years need two', () => {
  for (let step = 0; step < 3; step++) for (let seed = 1; seed < 200; seed++) assert.equal(fewest(makeYear({ step, seed })), step === 2 ? 2 : 1, `${step} ${seed}`);
});
test('holding for everyone gives one hole; opening at once gives more', () => {
  for (let seed = 1; seed < 80; seed++) {
    const c = makeYear({ step: 0, seed }), held = run(c, (s) => waiting(s).length === 4), hasty = run(c, (s) => waiting(s).length > 0);
    assert.equal(held.openings, 1); assert.equal(held.alone, 0); assert.ok(hasty.openings >= 2);
  }
});
test('crews who wait too long dig alone, and each one is an opening', () => { const s = run(makeYear({ step: 0, seed: 4 }), () => false); assert.equal(s.alone, 4); assert.equal(s.openings, 4); });
test('someone who arrives while the road is open joins for free', () => {
  let s = begin([{ id: 'a', at: 1, leave: 9 }, { id: 'b', at: 2, leave: 9 }]); s = step(s, 1.1).state; s = openRoad(s); s = step(s, 1).state; assert.ok(s.crews.every((c) => c.state === 'done')); assert.equal(s.openings, 1); assert.equal(openRoad(s), s);
});
test('results name the reason', () => {
  assert.equal(summary([{ openings: 1, best: 1, alone: 0 }]).why, 'joined'); assert.equal(summary([{ openings: 4, best: 1, alone: 4 }]).why, 'tired'); assert.equal(summary([{ openings: 3, best: 1, alone: 0 }]).why, 'split');
});
