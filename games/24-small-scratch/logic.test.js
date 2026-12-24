import test from 'node:test';
import assert from 'node:assert/strict';
import { newState, act, pass, outcome, summary } from './logic.js';
import { RESULTS, LATER } from './data.js';

const run = (step, list) => list.reduce((s, a) => (typeof a === 'number' ? pass(s, a).state : act(s, a).state), newState(step));

test('telling the owner and keeping the trench open settles it', () => {
  const s = run(0, ['photo', 'board', 'owner', 5]);
  assert.equal(s.done, 'settled'); assert.equal(outcome(s), 'reported');
  assert.equal(run(0, ['owner', 5, 'board']).done, 'settled', 'order does not matter');
});

test('a call takes time, and blocks other tools until it ends', () => {
  let s = run(0, ['owner', 2]);
  assert.equal(s.owner, false);
  assert.equal(act(s, 'board').event, null);
  assert.equal(pass(s, 3).event, 'owner');
});

test('every other ending is named', () => {
  assert.equal(outcome(run(0, ['cover', 'cover', 'cover'])), 'covered');
  assert.equal(outcome(run(0, ['tape', 'cover', 'cover', 'cover'])), 'taped');
  assert.equal(outcome(run(0, [60])), 'filled');
  assert.equal(outcome(run(0, ['board'])), 'open');
  assert.equal(outcome(run(0, ['supervisor', 4])), 'supervisor');
  assert.equal(outcome(run(0, ['owner', 5])), 'reportedClosed');
  for (const k of Object.keys(RESULTS)) assert.ok(RESULTS[k].why.endsWith('.'));
});

test('twist: soil hides the scratch until it is brushed off, and the board stops the slide', () => {
  let s = run(1, [20]);
  assert.equal(act(s, 'photo').event, 'photoBuried');
  s = act(s, 'brush').state;
  assert.equal(act(s, 'photo').event, 'photoOk');
  const held = act(s, 'board').state;
  assert.equal(pass(held, 10).state.soil, held.soil);
});

test('expert: the owner cannot be called until the number is found', () => {
  assert.equal(act(newState(2), 'owner').event, 'noNumber');
  assert.equal(act(run(2, ['number']), 'owner').event, 'ring');
});

test('hiding it saves time but nothing else', () => {
  const hide = summary(run(0, ['cover', 'cover', 'cover'])), tell = summary(run(0, ['board', 'owner', 5]));
  assert.ok(hide.meters.time > tell.meters.time);
  for (const k of ['cost', 'safety', 'trust']) assert.ok(tell.meters[k] > hide.meters[k]);
  assert.ok(LATER[hide.later] && LATER[tell.later]);
});
