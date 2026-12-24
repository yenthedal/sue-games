import test from 'node:test';
import assert from 'node:assert/strict';
import { crew, oldRule, placed, runDay, summary } from './logic.js';
import { DAYS, STEPS } from './data.js';
function week(step, seed, pay) { let old = 0; const days = []; for (let day = 1; day <= DAYS; day++) { const d = runDay({ step, seed, day, pay, old }); old = d.hidden; days.push(d); } return summary(days, step); }
const P = (metres, look, tell, clean) => ({ metres, look, tell, clean }), share = (step, pay, why) => { let n = 0; for (let s = 1; s <= 60; s++) n += week(step, s, pay).why === why ? 1 : 0; return n / 60; };
test('a mix of metres, looking and telling works in every step', () => { assert.ok(share(0, P(2, 2, 2, 0), 'mix') > 0.9); assert.ok(share(1, P(2, 2, 2, 0), 'mix') > 0.9); assert.ok(share(2, P(2, 2, 1, 0), 'mix') > 0.85); });
test('the old rule brings speed and hits', () => { for (let step = 0; step < 3; step++) { assert.equal(placed(oldRule(step)), STEPS[step].coins); assert.ok(share(step, oldRule(step), 'metres') > 0.95); } });
test('paying for no accidents hides them, it does not stop them', () => { const c = crew(P(3, 0, 0, 3)), d = crew(P(3, 0, 0, 0)); assert.equal(c.find, d.find); assert.equal(c.honest, 0); assert.ok(share(0, P(3, 0, 0, 3), 'hidden') > 0.95); let hits = 0, hid = 0; for (let s = 1; s < 40; s++) { const w = week(0, s, P(0, 0, 0, 6)); hits += w.hits; hid += w.hidden; } assert.equal(hits, 0); assert.ok(hid > 300); });
test('paying only for looking is safe and slow, with funny finds', () => { assert.ok(share(0, P(0, 6, 0, 0), 'slow') > 0.95); assert.ok(runDay({ step: 0, seed: 3, day: 1, pay: P(0, 6, 0, 0) }).stones > 0); });
test('hidden damage costs metres on the next day', () => { const a = runDay({ step: 0, seed: 3, day: 2, pay: P(2, 2, 2, 0), old: 0 }), b = runDay({ step: 0, seed: 3, day: 2, pay: P(2, 2, 2, 0), old: 2 }); assert.ok(b.metres < a.metres && b.ev.some((e) => e.kind === 'late')); });
