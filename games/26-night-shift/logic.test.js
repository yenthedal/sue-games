import test from 'node:test';
import assert from 'node:assert/strict';
import { makeNight, reply, summary, write } from './logic.js';
import { ASKED, FACTS, ROUNDS, STEPS } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 50; seed++) for (let index = 0; index < ROUNDS; index++) f(makeNight({ step, seed, index }), step); };
test('every question is about something the day shift saw', () => each((q, step) => { assert.equal(q.ask.length, ASKED); assert.equal(q.items.length, STEPS[step].facts + STEPS[step].chat); for (const f of q.ask) { assert.ok(q.items.includes(f)); assert.equal(FACTS[f.k].a[f.n], f.a); assert.ok(f.text.includes(f.a)); assert.equal(f.at.length, 2); } assert.equal(q.noise !== null, step > 0); }));
test('the slip holds two things', () => { let s = write([], 3); s = write(s, 1); assert.deepEqual(s, [3, 1]); s = write(s, 4); assert.deepEqual(s, [1, 4]); assert.deepEqual(write(s, 1), [4]); });
test('answers never repeat a fixed place', () => { const c = [0, 0, 0]; each((q) => q.ask.forEach((f) => c[f.n]++)); for (const x of c) assert.ok(x > c.reduce((a, b) => a + b) / 4); });
test('calling is safe, guessing wrong is not', () => { const night = makeNight({ step: 0, seed: 2 }), f = night.ask[0], r = (...l) => summary([{ night, slip: [], answers: l.map((a) => reply(f, a)) }]); assert.equal(summary([]).why, 'none'); assert.equal(r(f.n, f.n).why, 'good'); assert.equal(r(f.n, 'call').why, 'called'); assert.equal(r((f.n + 1) % 3, 'call').why, 'guess'); assert.ok(r('call').meters.safety > r((f.n + 1) % 3).meters.safety); });
