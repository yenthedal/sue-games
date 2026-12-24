import test from 'node:test';
import assert from 'node:assert/strict';
import { ahead, begin, crossing, openHole, safeDepth, steer, summary, tick } from './logic.js';
import { LOW, R, SECONDS, TOP } from './data.js';

function drill(step, seed, open) { const st = begin({ step, seed }); let next = null; for (let i = 0; i < SECONDS * 30; i++) { const c = st.list.find((q) => !q.got); if (open && ahead(st) === c && !st.hole) openHole(st); if (c && c !== next && c.open) { next = c; steer(st, safeDepth(c, st.y, st.cfg.head)); } tick(st, 1 / 30); } return st; }
test('with a hole at each crossing every line can be passed', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 30; seed++) { const st = drill(step, seed, true), s = summary(st); assert.equal(s.hit, 0, `${step} ${seed}`); assert.equal(s.blind, 0); assert.ok(s.n >= 6, `${s.n}`); assert.equal(s.why, 'good'); } });
test('drilling straight ahead without looking hits lines', () => { let hits = 0, n = 0; for (let step = 0; step < 3; step++) for (let seed = 1; seed < 30; seed++) { const s = summary(drill(step, seed, false)); hits += s.hit; n += s.n; } assert.ok(hits > n * 0.12, `${hits} of ${n}`); });
test('following the drawing alone is not safe either', () => { let hits = 0; for (let seed = 1; seed < 60; seed++) for (let i = 0; i < 6; i++) { const c = crossing({ seed, i }), y = safeDepth({ lines: c.lines.map((l) => ({ real: l.plan })) }, 4, 0.26); if (Math.abs(c.lines[0].real - y) < R + 0.26) hits++; } assert.ok(hits > 45, `${hits}`); });
test('there is always a way through', () => { for (let step = 0; step < 3; step++) for (let seed = 1; seed < 60; seed++) for (let i = 0; i < 8; i++) { const d = safeDepth(crossing({ step, seed, i }), 4, 0.44); assert.ok(d >= TOP && d <= LOW); } });
test('results name the reason', () => { const f = (...l) => summary({ list: l.map(([got, open]) => ({ got, open })) }).why; assert.equal(f(), 'none'); assert.equal(f(['ok', true]), 'good'); assert.equal(f(['ok', true], ['lucky', false]), 'luck'); assert.equal(f(['hit', true]), 'hit'); assert.equal(f(['near', true]), 'good'); });
