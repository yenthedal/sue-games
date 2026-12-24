import test from 'node:test';
import assert from 'node:assert/strict';
import { GAMES } from './catalogue.js';
import { begin, choose, timeUp } from './decide.js';

/** Rules from docs/CASES.md: no hint before the decision, no company names on screen, no blame. */
const HINT = { 37: /Bengaluru|India|2023|HSR/i, 38: /Daegu|Korea|1995|subway|sewer|school/i, 39: /Bellingham|USA|1999|1994|water treatment/i, 40: /Ghislenghien|Belgium|2004/i, 41: /Walnut|California|2004/i, 42: /San Bruno|USA|2010|1956|neighbo/i, 43: /Kaohsiung|Taiwan|2014|propene/i, 44: /Sun Prairie|Wisconsin|USA|2018|firefighter/i };
const FIRMS = /GAIL|BWSSB|Daebaek|Olympic Pipe|IMCO|Equilon|Fluxys|Husqvarna|Diamant|Kinder|Cascade|EBMUD|PG&E|Pacific Gas|LCY|VC Tech|Bear Comm|WE Energies|Verizon|USIC/i;
for (const g of GAMES.filter((x) => x.level === 5 && x.dir)) test(`case game ${g.n} keeps the case rules`, async () => {
  const D = await import(`../games/${g.dir}/data.js`), { CASE, REWIND, NOW, ...scene } = D, before = JSON.stringify(scene), shown = JSON.stringify([scene, { ...CASE, sources: CASE.sources.map((s) => s.name) }, REWIND, NOW]);
  assert.doesNotMatch(before, HINT[g.n]); assert.doesNotMatch(before, /\breal case|\btrue story|disaster|explo|died|killed/i);
  assert.doesNotMatch(shown, FIRMS); assert.doesNotMatch(shown, /the same (choice|mistake)|lazy|careless|stupid|\bstars?\b|score/i);
  assert.match(CASE.note, /Simplified for learning/); assert.match(REWIND.note, /interpretation, not a proven alternative/); assert.match(CASE.similar, /^A similar choice was made in /); assert.match(CASE.different, /^In .* it went another way\.$/);
  assert.equal(REWIND.points.length, 3); assert.ok(CASE.basis && CASE.why && NOW.question.endsWith('?')); CASE.sources.forEach((s) => assert.match(s.url, /^https:/));
});
test('decision points: one wrong turn ends the scene, waiting counts as going on', () => {
  const asks = { a: { options: [{ next: true }, { next: false }] }, b: { options: [{ next: false }, { next: true }] } }, s = begin(['a', 'b'], 1);
  assert.equal(choose(s, asks, 1).careful, false); assert.equal(choose(s, asks, 0).ask, 'b'); assert.equal(choose(choose(s, asks, 0), asks, 1).careful, true); assert.equal(choose(s, asks, 7), s);
  assert.equal(timeUp(s).careful, false); const d = choose(s, asks, 1); assert.equal(choose(d, asks, 0), d); assert.equal(timeUp(d), d);
});
