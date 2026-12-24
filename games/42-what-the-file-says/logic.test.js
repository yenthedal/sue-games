import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, choose, KEYS, paper, take, timeUp } from './logic.js';
import { PATHS, PLACE } from './data.js';
test('reading keeps a note, and a second tap puts the paper back', () => { let s = take(begin(0), 'list'); assert.equal(s.up, 'list'); s = take(s, 'slip'); assert.equal(s.up, 'slip'); s = take(s, 'slip'); assert.equal(s.up, null); assert.deepEqual(s.read, ['list', 'slip']); assert.equal(take(s, 'tea'), s); });
test('the first look has a clear conflict, the second a hint, the third a gap', () => { assert.match(paper('list', 0).note, /no seam/); assert.match(paper('slip', 0).note, /welded seam/); assert.match(paper('photo', 1).note, /\?/); assert.match(paper('slip', 1).note, /cannot be read/); assert.match(paper('slip', 2).note, /Nobody has/); for (const k of KEYS) { assert.ok(PLACE[k]); for (let i = 0; i < 3; i++) assert.ok(paper(k, i).note); } });
test('checking the pipe is the careful way, also when it is expensive', () => { for (let step = 0; step < 3; step++) { let s = begin(step); for (const k of PATHS[step]) { assert.equal(s.ask, k); s = choose(s, 0); } assert.equal(s.careful, true); assert.equal(choose(begin(step), 1).careful, false); if (step) assert.equal(choose(choose(begin(step), 0), 1).careful, false); } });
test('at five the record goes out as it is', () => { assert.equal(timeUp(begin(1)).careful, false); const d = choose(begin(0), 0); assert.equal(take(d, 'map'), d); assert.equal(timeUp(d), d); });
