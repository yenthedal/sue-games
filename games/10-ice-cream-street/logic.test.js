import test from 'node:test';
import assert from 'node:assert/strict';
import { act, begin, lost, makeJob, summary, under } from './logic.js';
import { ROWS, SHOPS, STEPS } from './data.js';

test('lines never share a tile or cross, and covers lie on their line, never on the way', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 300; seed++) { const j = makeJob({ step, seed }); assert.equal(j.lines.length, s.lines + s.old); for (let c = 0; c < SHOPS; c++) assert.equal(new Set(j.lines.map((l) => l.rows[c])).size, j.lines.length); assert.equal(j.covers.length, j.lines.length * s.covers); j.covers.forEach((v) => { assert.notEqual(v.col, j.target); assert.ok(v.col >= 0 && v.col < SHOPS); assert.equal(j.lines.find((l) => l.kind === v.kind).rows[v.col], v.row); }); } });
});
test('a cut reaches every shop further along, not only the customer', () => {
  const j = { target: 1, lines: [] }; assert.deepEqual(lost(j, { kind: 'power', from: 'left' }), [1, 2, 3, 4]); assert.deepEqual(lost(j, { kind: 'water', from: 'right' }), [0, 1]); assert.deepEqual(lost(j, { kind: 'old', from: 'left' }), []);
});
test('peek, then under, keeps every shop open; digging blind does not', () => {
  for (let seed = 1; seed < 60; seed++) for (let step = 0; step < 3; step++) {
    let a = begin(makeJob({ step, seed })), b = a; for (let i = 0; i < ROWS; i++) { a = act(a, 'peek').state; a = act(a, under(a.job, a.pos) ? 'under' : 'dig').state; b = act(b, 'dig').state; } assert.equal(a.pos, ROWS); assert.equal(a.dark.length, 0); assert.ok(b.dark.length >= 1);
  }
});
test('results name the reason', () => { assert.equal(summary([]).why, 'none'); assert.equal(summary([{ dark: 4, peeks: 0 }]).why, 'many'); assert.equal(summary([{ dark: 0, peeks: 5 }]).why, 'slow'); assert.equal(summary([{ dark: 0, peeks: 1 }, { dark: 0, peeks: 2 }]).why, 'kept'); });
