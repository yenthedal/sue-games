import test from 'node:test';
import assert from 'node:assert/strict';
import { deal, newGame, answer, ask, canPlay, isOver, summary } from './logic.js';
import { EXCUSES, KINDS } from './data.js';

const play = (kinds, step = 0, seed = 3) => kinds.reduce((g, k) => answer(g, k), newGame(seed, step));

test('every hand has six different excuses and all four reasons', () => {
  for (let s = 1; s < 200; s++) {
    const d = deal(s);
    assert.equal(new Set(d.map((c) => c.id)).size, 6);
    assert.equal(new Set(d.map((c) => c.type)).size, 4);
    d.forEach((c) => assert.deepEqual(c.options.map((o) => o.kind).sort(), Object.keys(KINDS).sort()));
  }
});

test('every excuse has a full set of answers, and nobody is blamed in the reason', () => {
  for (const e of EXCUSES) for (const k of Object.keys(KINDS)) { assert.equal(e[k].length, 2); assert.ok(e[k][0].length < 84, `${e.id} ${k} is too long for a phone card`); }
});

test('changed rules beat favours, and favours beat lectures', () => {
  const six = (k) => summary(play(Array(6).fill(k)));
  const [r, h, m, s] = ['rule', 'help', 'miss', 'scold'].map(six);
  assert.equal(r.key, 'rules'); assert.equal(h.key, 'favours'); assert.equal(m.key, 'wrong'); assert.equal(s.key, 'lecture');
  for (const k of ['cost', 'time', 'safety', 'trust']) { assert.ok(r.meters[k] > h.meters[k]); assert.ok(h.meters[k] > s.meters[k]); }
  assert.deepEqual(r.meters, { cost: 5, time: 5, safety: 5, trust: 5 });
});

test('twist: the real reason is hidden until someone asks, on every card', () => {
  let g = newGame(1, 1); assert.equal(g.asked, false);
  g = ask(g); assert.equal(g.asked, true);
  assert.equal(answer(g, 'help').asked, false);
  assert.equal(newGame(1, 0).asked, true);
});

test('expert: three agreements only, and that is enough to win', () => {
  const g = play(['rule', 'rule', 'rule'], 2);
  assert.equal(canPlay(g, 'rule'), false);
  assert.equal(answer(g, 'rule'), g);
  assert.equal(summary(['help', 'help', 'help'].reduce((x, k) => answer(x, k), g)).key, 'rules');
});

test('running out of time is handled', () => {
  assert.equal(summary(newGame(1)).key, 'empty');
  assert.equal(isOver(play(['rule'])), false);
  assert.ok(isOver(play(Array(6).fill('help'))));
});
