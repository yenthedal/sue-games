import test from 'node:test';
import assert from 'node:assert/strict';
import { gateOf, gateV, hum, makeGround, power, right, summary } from './logic.js';
import { GATES, SHORT } from './data.js';

const loudest = (gr, g, tx) => { let b = 0, at = 0; for (let u = 0; u <= SHORT; u += 0.05) { const h = hum(gr, u, g, tx); if (h > b) { b = h; at = u; } } return at; };
test('the loudest spot is above the line, on every chalk line and in every step', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 60; seed++) { const gr = makeGround({ step, seed }); for (let g = 0; g < GATES; g++) { assert.ok(Math.abs(loudest(gr, g, 0) - gr.line[g]) < 0.06); assert.ok(gr.line[g] > 0.5 && gr.line[g] < SHORT - 0.5); if (gr.other) assert.ok(gr.other[g] > 0 && gr.other[g] < SHORT); } } });
test('the hum fades away from the sender, and moving the sender brings it back', () => { const gr = makeGround({ step: 1, seed: 3 }); assert.ok(power(gr, 4, 0) < 0.3); assert.equal(power(gr, 4, 4), 1); assert.equal(power(makeGround({ step: 0, seed: 3 }), 4, 0), 1); });
test('marks count only when they are close to the line', () => { const gr = makeGround({ step: 0, seed: 9 }); assert.deepEqual(right(gr, { 0: gr.line[0] + 0.2, 1: gr.line[1] + 0.6 }), [true, false, false, false, false]); for (let g = 0; g < GATES; g++) assert.equal(gateOf(gateV(g) + 0.5), g); });
test('results name the reason', () => { assert.equal(summary([]).why, 'none'); assert.equal(summary([{ ok: 5, weak: 0 }]).why, 'peak'); assert.equal(summary([{ ok: 2, weak: 3 }]).why, 'weak'); assert.equal(summary([{ ok: 2, weak: 0 }]).why, 'early'); });
