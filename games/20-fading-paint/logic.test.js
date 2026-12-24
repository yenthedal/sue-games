import test from 'node:test';
import assert from 'node:assert/strict';
import { at, begin, gone, old, summary, tick } from './logic.js';
import { LINES, SEEN } from './data.js';

// A careful player: ask for lost or old marks first, then renew the weakest one ahead, and stop the digger only when needed.
function play(step, seed, care) { const st = begin({ step, seed }); let hold = null, until = 0; for (let i = 0; i < 1600 && st.dig < 1; i++) { if (care && st.t >= until) { until = st.t + 0.5; const open = st.marks.map((m, j) => ({ m, j })).filter((q) => !q.m.done), bad = open.find((q) => (gone(q.m) || old(st, q.m)) && !q.m.call); hold = bad ? bad.j : open.filter((q) => !gone(q.m) && !q.m.call).sort((a, b) => a.m.s - b.m.s)[0]?.j ?? null; const next = open[0]; st.stopped = !!next && at(next.j) - st.dig < 0.07 && (next.m.s < SEEN + 0.1 || old(st, next.m)); } tick(st, 0.05, hold); } return st; }
test('a careful player can pass every line in every step', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 25; seed++) { const st = play(step, seed, true), s = summary(st); assert.equal(s.ok, LINES, `${step} ${seed} ${JSON.stringify(s)}`); assert.ok(s.wait < 14); assert.ok(st.t < 78); } });
test('without care, lines are hit', () => { let hits = 0; for (let seed = 1; seed < 25; seed++) { const s = summary(play(0, seed, false)); hits += s.hit; assert.ok(s.hit >= 1); } assert.ok(hits > 60); });
test('a mark that is gone cannot be sprayed back, only checked again', () => { const st = begin({ step: 0, seed: 3 }); st.marks[5].s = 0.05; assert.ok(tick(st, 0.1, 5).some(([k]) => k === 'gone')); assert.ok(st.marks[5].s < 0.06); for (let i = 0; i < 60; i++) tick(st, 0.1, null); assert.ok(st.marks[5].s > 0.6); });
test('results name the reason', () => { const f = (l, waited = 0) => summary({ marks: l.map((done) => ({ done })), waited }).why; assert.equal(f([null]), 'none'); assert.equal(f(['ok', 'ok']), 'good'); assert.equal(f(['ok', 'hit']), 'gone'); assert.equal(f(['ok', 'stale']), 'old'); assert.equal(f(['ok'], 30), 'wait'); });
