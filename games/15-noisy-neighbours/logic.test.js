import test from 'node:test';
import assert from 'node:assert/strict';
import { judge, loudest, makeStreet, summary } from './logic.js';
import { WIDE } from './data.js';

const each = (f) => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 40; seed++) for (let index = 0; index < 4; index++) f(makeStreet({ step, seed, index })); };
test('the worst setting always pulls the loudest spot off your pipe', () => each((s) => { assert.notEqual(judge(s, loudest(s, {})), 'yours'); }));
test('the best setting that can be used always shows your pipe, unless the pipes are joined', () => each((s) => { assert.equal(judge(s, loudest(s, { valve: true, low: true })) === 'yours', !s.tied, JSON.stringify(s)); }));
test('both pipes and the valve lie inside the street', () => each((s) => { for (const x of [s.a, s.b, s.valve]) assert.ok(x > 0.3 && x < WIDE - 0.3); }));
test('results name the reason', () => { const f = (...l) => summary(l.map(([got, tied]) => ({ got, tied }))).why; assert.equal(f(), 'none'); assert.equal(f(['yours'], ['hole', true]), 'good'); assert.equal(f(['between']), 'mixed'); assert.equal(f(['other', true]), 'tied'); });
