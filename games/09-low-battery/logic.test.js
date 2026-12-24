import test from 'node:test';
import assert from 'node:assert/strict';
import { best, hits, makeStreet, quality, risk, summary } from './logic.js';
import { STEPS } from './data.js';

test('each street has a clear first choice and two traps', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 150; seed++) {
    const st = makeStreet({ step, seed }); assert.equal(st.length, s.spots); assert.equal(st.filter((q) => q.wet).length, s.wet); assert.ok(st.some((q) => q.signs === 3 && q.place === 'hospital')); assert.ok(st.some((q) => q.signs === 0 && ['hospital', 'school'].includes(q.place))); assert.ok(st.some((q) => q.signs === 3 && q.place === 'field'));
    assert.ok(st.reduce((a, q) => a + q.cost, 0) > s.bars);
  } });
});
test('risk needs both parts: likely and harmful', () => { const v = (signs, place) => risk({ signs, place }); assert.ok(v(3, 'hospital') > v(3, 'field')); assert.ok(v(3, 'hospital') > v(0, 'hospital')); assert.ok(v(1, 'homes') > v(0, 'hospital')); });
test('choosing by risk is as good as it gets, and choosing by one half only is worse', () => {
  let risky = 0, signs = 0, harm = 0; for (let seed = 1; seed < 200; seed++) { const st = makeStreet({ step: 0, seed }), take = (f) => [...st].sort((a, b) => f(b) - f(a)).slice(0, 4).map((q) => q.i); risky += quality(st, take(risk), 4); signs += quality(st, take((q) => q.signs), 4); harm += quality(st, take((q) => ({ field: 0, homes: 1, school: 2, hospital: 3 }[q.place])), 4); }
  assert.ok(Math.abs(risky / 199 - 1) < 1e-9); assert.ok(signs / 199 < 0.95); assert.ok(harm / 199 < 0.95); assert.equal(best([], 4), 0);
});
test('only unchecked lines are hit, and results name the reason', () => {
  const st = makeStreet({ step: 0, seed: 2 }); assert.equal(hits(st, st.map((q) => q.i)).length, 0);
  const s = (q, signs, place) => summary([{ quality: q, harm: 3, hits: 1, signs, place }]).why; assert.equal(summary([]).why, 'none'); assert.equal(s(0.9, 2, 5), 'wise'); assert.equal(s(0.6, 2.6, 2), 'likely'); assert.equal(s(0.6, 1, 6), 'harm'); assert.equal(s(0.4, 0.5, 2), 'spread');
});
