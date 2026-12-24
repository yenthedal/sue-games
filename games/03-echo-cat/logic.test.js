import test from 'node:test';
import assert from 'node:assert/strict';
import { makeStreet, bars, knock, lift, done, summary } from './logic.js';
import { STEPS, WIDE } from './data.js';

test('answers get stronger towards the cat and are even on both sides', () => {
  assert.equal(bars(0), 5); assert.equal(bars(2), bars(-2)); assert.equal(bars(9), 0);
  for (let x = 0; x < 6; x += 0.2) assert.ok(bars(x) >= bars(x + 0.2));
  assert.equal(bars(0, 1), 5, 'right above, even a deep sleeper is clear');
});
test('every street has its cats and pots inside the road, kept apart', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 150; seed++) {
    const { things } = makeStreet({ step, seed });
    assert.equal(things.filter((t) => t.kind === 'cat').length, s.cats); assert.equal(things.filter((t) => t.kind === 'pot').length, s.pots, `${step} ${seed}`);
    things.forEach((a, i) => { assert.ok(a.x > 0 && a.x < WIDE); things.slice(i + 1).forEach((b) => assert.ok(Math.abs(a.x - b.x) > 1.5)); });
  } });
});
test('following the stronger answer always finds the cat within a few knocks', () => {
  for (let step = 0; step < 3; step++) for (let seed = 1; seed < 100; seed++) {
    let s = makeStreet({ step, seed }), n = 0;
    while (!done(s) && n < 40) { let best = { b: -1, x: 0 }; for (let x = 0.5; x < WIDE; x += 1) { const c = knock(s, x).find((a) => a.kind === 'cat'); n++; if (c && c.bars > best.b) best = { b: c.bars, x }; } const o = lift(s, best.x); assert.equal(o.got, 'cat', `${step} ${seed}`); s = o.street; }
    assert.ok(done(s));
  }
});
test('an empty hole changes nothing, and results name the reason', () => {
  const s = { quiet: 0, things: [{ kind: 'cat', x: 2, d: 0.5 }] };
  assert.equal(lift(s, 8).got, 'empty'); assert.equal(lift(s, 8).street, s);
  assert.equal(summary({ cats: 0, holes: 2, pots: 0, knocks: 1 }).why, 'none');
  assert.equal(summary({ cats: 4, holes: 0, pots: 0, knocks: 9 }).why, 'heard');
  assert.equal(summary({ cats: 2, holes: 3, pots: 0, knocks: 3 }).why, 'guess');
  assert.equal(summary({ cats: 2, holes: 0, pots: 1, knocks: 3 }).why, 'pots');
});
