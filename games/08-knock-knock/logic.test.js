import test from 'node:test';
import assert from 'node:assert/strict';
import { makeLane, missed, summary } from './logic.js';
import { STEPS } from './data.js';

test('lanes keep their promise: doors, lines, one wrong promise, one person out', () => {
  STEPS.forEach((s, step) => { for (let seed = 1; seed < 200; seed++) {
    const l = makeLane({ step, seed }), lined = l.doors.filter((d) => d.line); assert.equal(l.doors.length, s.doors); assert.ok(lined.length >= s.lines && lined.length <= s.lines + 1); assert.ok(l.doors.some((d) => !d.line));
    assert.equal(new Set(lined.map((d) => d.line)).size, lined.length); assert.equal(l.doors.filter((d) => d.sure).length, s.sure ? 1 : 0); assert.equal(l.doors.filter((d) => d.away).length, s.away); assert.ok(!l.doors.some((d) => d.sure && d.away)); l.doors.forEach((d) => assert.ok(d.line || d.decor));
  } });
});
test('one yes is not enough: every line needs its own owner', () => { const l = makeLane({ step: 1, seed: 5 }), sure = l.doors.find((d) => d.sure); assert.equal(missed(l, [sure.i]).length, 2); assert.equal(missed(l, l.doors.map((d) => d.i)).length, 0); });
test('results name the reason', () => {
  assert.equal(summary([]).why, 'none'); assert.equal(summary([{ missed: 0 }, { missed: 0 }]).why, 'asked'); assert.equal(summary([{ missed: 2, sure: true }]).why, 'one'); assert.equal(summary([{ missed: 2, sure: false }]).why, 'hasty');
});
