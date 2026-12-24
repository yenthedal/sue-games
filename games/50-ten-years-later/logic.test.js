import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, choose, fillRest, isOver, age, summary } from './logic.js';
import { CHOICES } from './data.js';

const play = (list, step = 0, seed = 1) => list.reduce((g, c) => choose(g, c), newGame(step, seed));

test('four choices, then it is over; not choosing is the shortcut', () => {
  assert.ok(isOver(play([true, true, true, true])));
  const g = fillRest(play([true]));
  assert.deepEqual(g.picks, { look: true, space: false, record: false, share: false });
});
test('the twist pays for only two careful choices', () => {
  const g = play([true, true, true], 1);
  assert.equal(g.at, 2, 'the third careful choice is refused'); assert.equal(choose(g, false).at, 3);
});
test('ten years, and each choice comes back exactly once', () => {
  for (const c of [true, false]) {
    const y = age(play([c, c, c, c]));
    assert.equal(y.length, 10);
    assert.deepEqual(y.filter((x) => x.event).map((x) => x.event.id).sort(), CHOICES.map((x) => x.id).sort());
    assert.ok(y.every((x) => !x.event || x.event.good === c));
  }
});
test('every shortcut makes the street worse and costs more than it saved', () => {
  let was = -1;
  for (let n = 0; n <= 4; n++) {
    const r = summary(play([0, 1, 2, 3].map((i) => i >= n)));
    assert.ok(r.late + r.early > was, `${n}`); was = r.late + r.early;
  }
  assert.equal(summary(play([true, true, true, true])).key, 'calm');
  assert.equal(summary(play([false, false, false, false])).key, 'rough');
});
test('expert: the news tells you which shortcut hurts twice', () => {
  for (let seed = 1; seed < 30; seed++) {
    const g = newGame(2, seed), wise = { ...g, picks: {}, coins: 2 };
    let a = wise, b = wise;
    for (const c of CHOICES) {
      a = choose(a, c.id === g.busy); b = choose(b, false);
    }
    assert.ok(summary(a).late < summary(b).late - 4);
  }
});
