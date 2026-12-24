import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, call, dig, knows, place, summary, talk, tick } from './logic.js';
import { SECONDS } from './data.js';
function play(step, seed, how) { const g = begin({ step, seed }); let next = 0; for (; g.t < SECONDS;) { tick(g, 0.05); if (g.wait || g.t < next) continue; next = g.t + 0.35; if (how === 'talk' && !g.talk) { talk(g); continue; } if (how === 'calls' && !knows(g)) { call(g); continue; } const free = [1, 2, 3, 4, 5].filter((s) => !g.job.spots[s - 1] && !(knows(g) && g.job.lines.includes(s))); dig(g, free[0]); } return summary(g) && g; }
const mean = (how, step, k) => { let a = 0; for (let s = 1; s <= 30; s++) a += play(step, s, how)[k]; return a / 30; };
test('the morning talk is the fastest way and nothing is hit', () => { for (let step = 0; step < 3; step++) { assert.equal(mean('talk', step, 'hits'), 0); const a = mean('talk', step, 'done'); assert.ok(a > mean('calls', step, 'done') * 1.35, `${step} ${a}`); assert.ok(a > mean('blind', step, 'done'), `${step} ${a} ${mean('blind', step, 'done')}`); } });
test('phoning everybody is safe but slow', () => { for (let step = 0; step < 3; step++) assert.equal(mean('calls', step, 'hits'), 0); assert.equal(summary(play(0, 4, 'calls')).why, 'calls'); });
test('digging blind breaks things', () => { for (let step = 0; step < 3; step++) assert.ok(mean('blind', step, 'hits') > 3); assert.equal(summary(play(1, 4, 'blind')).why, 'hit'); });
test('the surveyor is always right, the planner not always', () => { let wrong = 0; for (let i = 0; i < 200; i++) { const p = place({ step: 0, seed: 3, i }); assert.ok(p.says[3].includes(String(p.lines[0]))); } for (let i = 0; i < 200; i++) { const p = place({ step: 1, seed: 3, i }); if (p.lines.length === 1 && p.lines[0] !== 3 && !p.says[2].includes(p.lines[0] < 3 ? 'left' : 'right')) wrong++; } assert.ok(wrong > 10); });
test('there are always three free spots', () => { for (let step = 0; step < 3; step++) for (let i = 0; i < 40; i++) assert.ok(5 - place({ step, seed: 9, i }).lines.length >= 3); });
