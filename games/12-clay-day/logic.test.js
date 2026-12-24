import test from 'node:test';
import assert from 'node:assert/strict';
import { judge, makeField, sees, summary, waves } from './logic.js';
import { REACH, STEPS } from './data.js';

test('low waves always reach deeper, high waves alone see thin things, and wet clay is worst for both', () => {
  for (const s of Object.values(REACH)) assert.ok(s.low > s.high); for (const w of ['high', 'low']) assert.ok(REACH.clay[w] < REACH.loam[w] && REACH.loam[w] < REACH.sand[w]);
  assert.equal(sees('low', { kind: 'thin', depth: 0.4, soil: 'sand' }), 'blurry'); assert.equal(sees('high', { kind: 'big', depth: 2, soil: 'sand' }), 'shallow'); assert.equal(sees('low', { kind: 'big', depth: 2, soil: 'sand' }), 'yes');
});
test('without clay everything can be found; with clay some things cannot', () => {
  for (let seed = 1; seed < 100; seed++) { assert.ok(makeField({ step: 0, seed }).every((q) => waves(q).length > 0 && q.soil !== 'clay')); for (const step of [1, 2]) { const f = makeField({ step, seed }), lost = f.filter((q) => !waves(q).length); assert.ok(lost.length >= 3); assert.ok(lost.every((q) => q.soil === 'clay')); } }
});
test('one wave for everything is never enough', () => { STEPS.forEach((s, step) => { for (let seed = 1; seed < 60; seed++) { const f = makeField({ step, seed }).slice(0, 18); for (const w of ['high', 'low']) assert.ok(f.filter((q) => sees(w, q) === 'yes').length <= 16); } }); });
test('the first two things need different waves, and one kind never comes three times in a row', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 80; seed++) { const f = makeField({ step, seed }); assert.deepEqual(waves(f[0]), ['high']); assert.deepEqual(waves(f[1]), ['low']); for (let i = 2; i < f.length; i++) assert.ok(new Set([f[i].kind, f[i - 1].kind, f[i - 2].kind]).size > 1); } });
test('a flag is right only where no wave works', () => { const deep = { kind: 'big', depth: 2, soil: 'clay' }, easy = { kind: 'big', depth: 2, soil: 'sand' }; assert.equal(judge(deep, false, true), 'flagged'); assert.equal(judge(easy, false, true), 'early'); assert.equal(judge(deep, false, false), 'missed'); assert.equal(judge(easy, true, false), 'found'); });
test('results name the reason', () => {
  const s = (o) => summary(o).why, m = (out, lost) => ({ out, lost }); assert.equal(s([]), 'none'); assert.equal(s([m('found'), m('found'), m('flagged'), m('found')]), 'sharp'); assert.equal(s([m('missed', true), m('missed', true), m('found')]), 'silent'); assert.equal(s([m('missed'), m('missed'), m('found')]), 'one'); assert.equal(s([m('early'), m('early'), m('found')]), 'quit');
});
