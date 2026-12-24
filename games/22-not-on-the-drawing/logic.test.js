import test from 'node:test';
import assert from 'node:assert/strict';
import { ask, decide, fresh, makeDay, proven, summary } from './logic.js';
import { CASES, ORDER, PIPES, STEPS } from './data.js';

test('each day has one pipe that can be proved dead, and live ones', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 60; seed++) { const d = makeDay({ step, seed }); assert.equal(new Set(d).size, CASES); assert.equal(d.filter((k) => PIPES[k].proof).length, 1); if (step === 2) assert.ok(d.includes('list')); } });
test('every pipe has all its answers, and only dead pipes can have proof', () => { for (const [k, p] of Object.entries(PIPES)) { for (const q of [...ORDER, 'name', 'see', 'inside']) assert.ok(p[q]?.length > 8, `${k} ${q}`); if (p.proof) assert.ok(!p.live); } for (const s of STEPS) for (const k of s.pool) assert.ok(PIPES[k]); });
test('only the owner can prove it, and hints never do', () => { let s = fresh('iron'); for (const k of ['look', 'tool', 'crew']) s = ask(s, k); assert.ok(!proven(s)); assert.equal(decide(s, 'cut').got, 'lucky'); s = ask(s, 'owner'); assert.ok(proven(s)); assert.equal(s.hours, 6); assert.equal(decide(s, 'cut').got, 'proven'); assert.equal(decide(ask(fresh('list'), 'owner'), 'cut').got, 'hit'); });
test('results name the reason', () => { const f = (...l) => summary(l.map(([id, act]) => decide(fresh(id), act))).why; assert.equal(f(), 'none'); assert.equal(f(['rust', 'protect'], ['iron', 'protect']), 'good'); assert.equal(f(['rust', 'cut']), 'guess'); assert.equal(f(['iron', 'cut']), 'lucky'); });
