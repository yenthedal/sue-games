import test from 'node:test';
import assert from 'node:assert/strict';
import { float, judge, makeView, summary } from './logic.js';
import { rng } from '../../shared/random.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 80; seed++) f(makeView({ step, seed }), step); };
test('the phone always starts far off, and things stand inside the view', () => each((v) => { assert.equal(judge(v, v.offset, false).why, 'raw'); assert.notEqual(judge(v, v.offset, false).got, 'hit'); for (const t of v.things) assert.ok(t.at > 0.6 && t.at < 9.4 && t.plan > 0.6 && t.plan < 9.4); }));
test('only in the last step one thing was moved, and the other two agree', () => each((v, step) => { const moved = v.things.filter((t) => t.at !== t.plan); assert.equal(moved.length, step === 2 ? 1 : 0); if (moved[0]) assert.equal(judge(v, moved[0].at - moved[0].plan, true).why, 'moved'); }));
test('floating is slow, jumps come only when the step has them', () => each((v, step) => { const r = rng(5); let q = v, jumps = 0; for (let i = 0; i < 300; i++) { const f = float(q, 0.05, r); if (f.jumped) jumps += 1; else assert.ok(Math.abs(f.view.offset - q.offset) < 0.02); q = f.view; } assert.equal(jumps > 0, step > 0); }));
test('results name the reason', () => { const m = (got, why) => ({ got, why }); assert.equal(summary([]).why, 'none'); assert.equal(summary([m('hit', 'good')]).why, 'good'); assert.equal(summary([m('off', 'raw'), m('hit', 'good')]).why, 'raw'); assert.equal(summary([m('off', 'moved')]).why, 'moved'); });
