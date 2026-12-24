import test from 'node:test';
import assert from 'node:assert/strict';
import { makePlate, rightPot, serve, summary } from './logic.js';
import { STEPS } from './data.js';

test('every strand joins one pot to one house, and lines start and end where they should', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 150; seed++) {
    const p = makePlate({ step, seed }); assert.equal(new Set(p.strands.map((x) => x.end)).size, s.strands); assert.equal(p.strands.filter((x) => x.dead).length, s.dead);
    p.strands.forEach((x) => { const a = x.line[0], b = x.line.at(-1); assert.equal(a.y, 0); assert.equal(b.y, 1); assert.ok(Math.abs(a.x - (x.pot + 0.5) / s.strands) < 1e-9); assert.ok(Math.abs(b.x - (x.end + 0.5) / s.strands) < 1e-9); x.line.forEach((q) => assert.ok(q.x > -0.12 && q.x < 1.12)); });
  } });
});
test('the asked house always has a working strand, and only its pot is right', () => {
  for (let step = 0; step < 3; step++) for (let seed = 1; seed < 150; seed++) { const p = makePlate({ step, seed }); assert.equal(p.strands.filter((x) => serve(p, x.pot).ok).length, 1); assert.ok(serve(p, rightPot(p)).ok); }
});
test('the pot straight above is usually the wrong one', () => {
  let same = 0; for (let seed = 1; seed < 300; seed++) { const p = makePlate({ step: 0, seed }); if (rightPot(p) === p.ask) same++; } assert.ok(same < 110, String(same));
});
test('results name the reason', () => {
  assert.equal(summary({ fed: 0, wrong: 2, tugs: 0 }).why, 'none'); assert.equal(summary({ fed: 6, wrong: 1, tugs: 1 }).why, 'traced'); assert.equal(summary({ fed: 2, wrong: 4, tugs: 0 }).why, 'guess');
});
