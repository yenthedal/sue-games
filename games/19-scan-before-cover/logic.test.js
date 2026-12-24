import test from 'node:test';
import assert from 'node:assert/strict';
import { close, covered, error, makeTrench, record, soil, summary, zAt } from './logic.js';
import { HALF, STEPS, WIDTH } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 80; seed++) f(makeTrench({ step, seed }), step); };
test('everything to scan lies inside the trench, and not on top of each other', () => each((t, step) => { assert.equal(t.spots.length, STEPS[step].points + STEPS[step].crossings); t.spots.forEach((s, i) => { assert.ok(Math.abs(s.x) < HALF && Math.abs(s.z) < WIDTH); if (i) assert.ok(s.x - t.spots[i - 1].x > 0.45, `${s.x - t.spots[i - 1].x}`); }); }));
test('a full record is the pipe itself, and a missed bend moves the line', () => each((t) => { const all = t.spots.map((s) => s.i); assert.ok(error(t, all) < 1e-9); const bend = t.spots.filter((s) => s.on > 0)[0], less = all.filter((i) => i !== bend.i); if (Math.abs(zAt(record(t, less), bend.x) - bend.z) > 0.1) assert.ok(error(t, less) > 0.01); }));
test('the soil closes the whole trench, from one end or both', () => each((t) => { assert.ok(!covered(t, 1, -5)); assert.ok(covered(t, t.fill + 2, 0.1)); const [a, b] = soil(t, t.fill + 2); assert.ok(a >= b - 1e-9); }));
test('results name the reason', () => { const d = (got, early, late) => ({ of: 6, got, early, late, off: 0 }); assert.equal(summary([d(0, 3, 3)]).why, 'none'); assert.equal(summary([d(6, 0, 0)]).why, 'good'); assert.equal(summary([d(3, 2, 1)]).why, 'order'); assert.equal(summary([d(3, 0, 3)]).why, 'slow'); assert.equal(close(makeTrench({ step: 0, seed: 2 }), []).got, 0); });
