import test from 'node:test';
import assert from 'node:assert/strict';
import { makePatch, safePath, dig, aim, canDig, cleared, summary } from './logic.js';

const SHAPES = [[8, 8], [8, 6], [14, 6], [14, 5]];

test('every treasure has a clean way down, at every step and screen shape', () => {
  for (const [cols, rows] of SHAPES) for (let step = 0; step < 3; step++) for (let seed = 1; seed < 80; seed++) {
    const p = makePatch({ cols, rows, step, seed });
    assert.ok(p.treasures.length >= 3);
    for (const t of p.treasures) assert.ok(safePath(p, t.c, t.r), `${cols}x${rows} step ${step} seed ${seed}`);
  }
});

test('digging straight down hits something most of the time', () => {
  let hits = 0, treasure = 0;
  for (let seed = 1; seed <= 100; seed++) {
    let p = makePatch({ cols: 8, rows: 8, step: 0, seed });
    for (const t of p.treasures) for (let r = 0; r <= t.r; r++) {
      const d = dig(p, t.c, r); p = d.patch;
      if (d.event === 'hit') hits++; if (d.event === 'treasure') treasure++;
    }
    assert.ok(cleared(p));
  }
  assert.equal(treasure, 300);
  assert.ok(hits / 300 > 0.8, `${hits}`);
});

test('the spade works from the surface down, and a deep tap digs the column', () => {
  const p = { cols: 3, rows: 3, treasures: [], hidden: [], stones: { '1,1': 2 }, open: {} };
  assert.equal(canDig(p, 1, 2), false);
  assert.deepEqual(aim(p, 1, 2), [1, 0]);
  const a = dig(p, 1, 0).patch;
  assert.deepEqual(aim(a, 1, 2), [1, 1]);
  const s1 = dig(a, 1, 1); assert.equal(s1.event, 'stone');
  const s2 = dig(s1.patch, 1, 1); assert.equal(s2.event, 'stone');
  assert.equal(dig(s2.patch, 1, 1).event, 'dug');
  assert.equal(dig(a, 1, 0).event, null);
});

test('a hidden thing breaks once', () => {
  const p = { cols: 3, rows: 2, treasures: [], hidden: [{ kind: 'water', cells: [[0, 0], [1, 0]], hit: false }], stones: {}, open: {} };
  const a = dig(p, 0, 0); assert.equal(a.event, 'hit'); assert.equal(a.lose, 7);
  assert.equal(dig(a.patch, 1, 0).event, 'dug');
  assert.equal(p.hidden[0].hit, false, 'the old patch is not changed');
});

test('the result explains blind digging, luck and asking differently', () => {
  const none = { water: 0, power: 0, phone: 0 };
  const blind = summary({ treasure: 6, patches: 3, asked: 0, hits: { water: 2, power: 1, phone: 0 } });
  assert.equal(blind.lost, 20); assert.equal(blind.askAll, 9); assert.match(blind.why, /20 seconds.*only 9/);
  assert.match(summary({ treasure: 6, patches: 2, asked: 2, hits: none }).why, /knew what was below/);
  assert.match(summary({ treasure: 6, patches: 2, asked: 0, hits: none }).headline, /Lucky/);
  for (const v of Object.values(blind.meters)) assert.ok(v >= 0 && v <= 5);
});
