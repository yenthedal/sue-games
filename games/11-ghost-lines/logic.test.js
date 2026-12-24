import test from 'node:test';
import assert from 'node:assert/strict';
import { makeStreet, curve, echo, judge, summary, inClay } from './logic.js';
import { STEPS, WIDTH } from './data.js';

const clean = { pipes: [{ x: 3, d: 1, size: 0.1 }], stones: [], layer: null, clay: null };

test('the curve is highest exactly over the pipe and even on both sides', () => {
  const p = clean.pipes[0];
  assert.equal(curve(p, 3), 1);
  for (const o of [0.2, 0.7, 1.4]) { assert.ok(curve(p, 3 + o) > 1); assert.ok(Math.abs(curve(p, 3 + o) - curve(p, 3 - o)) < 1e-9); }
});

test('the picture is brightest on the curve, not beside it', () => {
  assert.ok(echo(clean, 3, 1) > 0.8);
  assert.ok(echo(clean, 3.6, curve(clean.pipes[0], 3.6)) > 0.5);
  assert.ok(Math.abs(echo(clean, 3, 1.8)) < 0.2);
});

test('streets hold the promised pipes, kept apart, at every step', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 120; seed++) for (let index = 0; index < 3; index++) {
    const st = makeStreet({ step, index, seed });
    const seen = st.pipes.filter((p) => !p.lost);
    assert.equal(seen.length, s.pipes[index], `step ${step} seed ${seed}`);
    seen.forEach((a, i) => { assert.ok(a.x > 0 && a.x < WIDTH); assert.ok(!inClay(st, a.x)); seen.slice(i + 1).forEach((b) => assert.ok(Math.abs(a.x - b.x) > 1)); });
    assert.equal(st.pipes.some((p) => p.lost), s.clay);
  } });
});

test('wet clay hides its pipe from the picture', () => {
  const st = { pipes: [{ x: 1.5, d: 1.1, size: 0.1, lost: true }], stones: [], layer: null, clay: { from: 0.7, to: 2.3 } };
  assert.ok(Math.abs(echo(st, 1.5, 1.1)) < 0.15);
  assert.equal(judge(st, []).clayMissed, true);
  assert.equal(judge(st, [{ x: 1.2, y: 1 }]).clayFlagged, true);
});

test('marks on the peak, the arm and empty ground are told apart', () => {
  const kinds = (x, y) => judge(clean, [{ x, y }]).marks[0].kind;
  assert.equal(kinds(3.1, 1), 'found');
  assert.equal(kinds(3.9, curve(clean.pipes[0], 3.9)), 'arm');
  assert.equal(kinds(5.5, 0.4), 'empty');
  assert.equal(judge(clean, [{ x: 3, y: 1 }, { x: 3.05, y: 1 }]).found, 1, 'one pipe counts once');
});

test('the result names the main mistake', () => {
  assert.equal(summary([judge(clean, [{ x: 3, y: 1 }])]).why, 'perfect');
  assert.equal(summary([judge(clean, [{ x: 3.9, y: 1.35 }])]).why, 'arm');
  assert.equal(summary([judge(clean, [])]).why, 'none');
  assert.equal(summary([]).why, 'none');
});
