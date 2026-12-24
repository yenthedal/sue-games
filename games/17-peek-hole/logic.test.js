import test from 'node:test';
import assert from 'node:assert/strict';
import { build, clashes, makeStreet, summary, touches, worth } from './logic.js';
import { STEPS } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 120; seed++) f(makeStreet({ step, seed }), step); };
test('only the uncertain lines can touch the new pipe', () => each((s) => s.items.forEach((q, i) => { assert.equal(touches(s, i), q.role === 'over', q.role); assert.ok(q.real > q.lo - 1e-6 && q.real < q.hi + 1e-6); if (q.role !== 'over') assert.ok(!clashes(s, i)); assert.ok(q.lo > 0.02 && q.hi < 0.99, `${q.lo} ${q.hi}`); })));
test('three holes are enough for the harmful lines', () => each((s, step) => { const w = worth(s); assert.equal(w.length, 3); assert.ok(w.every((i) => s.items[i].harm === 3)); if (step < 2) assert.equal(build(s, w).hits.length, 0); assert.equal(s.items.filter((q) => q.role === 'over').length, STEPS[step].over); }));
test('each wrong hole is explained', () => { const s = makeStreet({ step: 1, seed: 4 }), at = (r) => s.items.findIndex((q) => q.role === r); assert.equal(build(s, [at('clear')]).far, 1); assert.equal(build(s, [at('known')]).known, 1); });
test('results name the reason', () => { const b = (o) => ({ right: 3, holes: 3, hits: [], far: 0, known: 0, small: 0, ...o }); assert.equal(summary([]).why, 'none'); assert.equal(summary([b({})]).why, 'good'); assert.equal(summary([b({ right: 1, far: 2 })]).why, 'far'); assert.equal(summary([b({ right: 1, small: 2 })]).why, 'small'); assert.equal(summary([b({ right: 1, holes: 1 })]).why, 'few'); });
