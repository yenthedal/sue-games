import test from 'node:test';
import assert from 'node:assert/strict';
import { decide, makeShift, summary } from './logic.js';
import { SCENES } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 40; seed++) f(makeShift({ step, seed }), step); };
test('both kinds come often, so always stopping or always digging never works', () => each((l) => { for (let i = 0; i + 5 <= l.length; i += 5) { const b = l.slice(i, i + 5); assert.equal(b.filter((q) => q.right === 'stop').length, 3); } }));
test('the boss presses in every step, but claims to know only from the second one', () => each((l, step) => { assert.ok(l.filter((q) => q.call).length > 15); assert.equal(l.some((q) => q.call?.claim), step > 0); for (const q of l) if (q.call?.claim) assert.equal(q.right, 'stop'); if (step < 2) assert.ok(!l.some((q) => q.id === 'proof')); }));
test('no decision means that the digging goes on', () => { const s = SCENES.find((q) => q.right === 'stop'), d = decide(s, null); assert.ok(d.hit); assert.equal(d.text, s.dig); assert.equal(summary([d]).why, 'silent'); });
test('results name the reason', () => { const S = SCENES.find((q) => q.right === 'stop'), D = SCENES.find((q) => q.right === 'dig'), f = (...l) => summary(l.map(([s, c]) => decide(s, c))).why; assert.equal(f(), 'none'); assert.equal(f([S, 'stop'], [D, 'dig']), 'good'); assert.equal(f([S, 'dig']), 'pressed'); assert.equal(f([D, 'stop'], [S, 'stop']), 'careful'); });
