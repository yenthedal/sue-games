import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { GAMES, LEVELS, gamesIn, route, timeWords } from './catalogue.js';

test('50 games, numbered once each, across six levels', () => {
  assert.deepEqual(GAMES.map((g) => g.n), Array.from({ length: 50 }, (_, i) => i + 1));
  assert.deepEqual(LEVELS.map((l) => gamesIn(l.n).length), [10, 9, 9, 8, 8, 6]);
});

test('direct links open the right place, bad links fall back to the doors', () => {
  assert.equal(route('?level=4').level, 4);
  const soon = GAMES.find((g) => !g.dir);
  if (soon) assert.deepEqual([route(`?game=${soon.n}`).view, route(`?game=${soon.n}`).level], ['level', soon.level]);
  for (const bad of ['', '?level=9', '?level=x', '?game=0', '?game=51']) assert.equal(route(bad).view, 'doors');
});

test('every game marked as built has its folder and files', () => {
  for (const g of GAMES.filter((x) => x.dir)) {
    for (const f of ['index.html', 'style.css', 'data.js', 'logic.js', 'logic.test.js', 'NOTES.md']) {
      assert.ok(existsSync(new URL(`../games/${g.dir}/${f}`, import.meta.url)), `${g.dir}/${f}`);
    }
    assert.match(timeWords(g), /min/);
  }
});
