import test from 'node:test';
import assert from 'node:assert/strict';
import { makeMap, agree, dig, summary } from './logic.js';
import { LONG, SHORT, STEPS } from './data.js';

test('each map keeps its promise about how many things moved, and all stay on the street', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 150; seed++) {
    const m = makeMap({ step, seed }); assert.equal(m.marks.length, s.marks); assert.equal(m.marks.filter((x) => x.moved).length, s.moved);
    m.marks.forEach((x) => assert.ok(x.u > 0.5 && x.u < SHORT && x.v > 0.5 && x.v < LONG, `${step} ${seed}`));
  } });
});
test('at the true spot, exactly the landmarks that never moved agree', () => {
  for (let step = 0; step < 3; step++) for (let seed = 1; seed < 60; seed++) { const m = makeMap({ step, seed }); assert.deepEqual(agree(m, m.tin).map((x) => x.kind).sort(), m.marks.filter((x) => !x.moved).map((x) => x.kind).sort()); assert.ok(agree(m, m.tin).length >= 2); }
});
test('in the expert map, two moved things agree with each other on a wrong spot', () => {
  const m = makeMap({ step: 2, seed: 5 }), a = m.marks.filter((x) => x.moved);
  const spots = a.map((x) => ({ u: x.u - x.mu, v: x.v - x.mv }));
  assert.ok(spots.some((p) => agree(m, p).length === 2 && !dig(m, p)));
});
test('digging needs the right spot, and results name the reason', () => {
  const m = makeMap({ step: 0, seed: 3 }); assert.ok(dig(m, { u: m.tin.u + 0.4, v: m.tin.v })); assert.ok(!dig(m, { u: m.tin.u + 1, v: m.tin.v }));
  assert.equal(summary({ tins: 0, wrong: 1 }).why, 'none'); assert.equal(summary({ tins: 4, wrong: 1 }).why, 'sharp'); assert.equal(summary({ tins: 1, wrong: 3 }).why, 'fooled');
});
