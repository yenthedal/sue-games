import test from 'node:test';
import assert from 'node:assert/strict';
import { createTimer } from './timer.js';
import { rng, shuffle } from './random.js';
import { meterWord } from './results.js';

test('timer only runs when started, and never goes below zero', () => {
  const t = createTimer(60);
  t.tick(5); assert.equal(t.left, 60);
  t.start(); t.tick(5); assert.equal(t.left, 55);
  t.pause(); t.tick(5); assert.equal(t.left, 55);
  t.lose(100); assert.equal(t.left, 0); assert.ok(t.done);
});

test('same seed gives the same round', () => {
  const a = rng(7), b = rng(7);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  assert.deepEqual(shuffle(rng(1), [1, 2, 3, 4]).sort(), [1, 2, 3, 4]);
});

test('meters always have a word as well as a bar', () => {
  assert.equal(meterWord(5), 'good');
  assert.equal(meterWord(3), 'fair');
  assert.equal(meterWord(0), 'bad');
});
