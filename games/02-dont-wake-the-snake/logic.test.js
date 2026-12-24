import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGarden, nearest, loud, rub, cleared, summary } from './logic.js';
import { HEAR, STEPS } from './data.js';

test('every garden has its heaps, some beside a snake and some in open sand', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 80; seed++) {
    const g = makeGarden({ step, seed });
    assert.equal(g.snakes.length, s.snakes);
    assert.ok(g.heaps.filter((h) => h.near).length >= s.near - 1, `near ${step} ${seed}`);
    assert.ok(g.heaps.filter((h) => !h.near).length >= 1, `far ${step} ${seed}`);
    for (const h of g.heaps.filter((x) => !x.near)) for (const n of g.snakes) assert.ok(nearest(n, h) > HEAR);
  } });
});
test('snakes hear speed, but only close by', () => {
  assert.equal(loud(40, HEAR + 1, 10), 0);
  assert.equal(loud(8, 0.5, 10), 0);
  assert.ok(loud(40, 0.8, 10) > loud(40, 1.8, 10));
});
const work = (speed, near, calm = 10) => {
  let g = makeGarden({ step: 0, seed: 4 }), t = 0, wakes = 0; const i = g.heaps.findIndex((h) => h.near === near);
  while (g.heaps[i].done < 1 && t < 30) { const o = rub(g, g.heaps[i], speed * 0.02, 0.02, speed, calm); g = o.g; if (o.woke >= 0) wakes++; t += 0.02; }
  return { t, wakes };
};
test('fast is best in the open, slow is best beside a snake', () => {
  assert.equal(work(30, false).wakes, 0); assert.ok(work(30, false).t < work(9, false).t / 3);
  assert.ok(work(30, true).wakes >= 1 || work(38, true).wakes >= 1); assert.equal(work(9, true).wakes, 0); assert.ok(work(9, true).t < 4);
});
test('a garden is cleared when every bell is out, and results name the reason', () => {
  const g = makeGarden({ step: 0, seed: 2 }); assert.equal(cleared(g), false);
  assert.equal(cleared({ ...g, heaps: g.heaps.map((h) => ({ ...h, done: 1 })) }), true);
  assert.equal(summary({ bells: 0, wakes: 0 }).why, 'none');
  assert.equal(summary({ bells: 9, wakes: 2 }).why, 'woke');
  assert.equal(summary({ bells: 5, wakes: 0 }).why, 'slow');
  assert.equal(summary({ bells: 14, wakes: 0 }).why, 'calm');
});
