import test from 'node:test';
import assert from 'node:assert/strict';
import { PICS } from './site-art.js';
import { GAMES } from './catalogue.js';

for (const g of GAMES.filter((x) => x.dir)) {
  test(`game ${g.n} has a full learning page`, async () => {
    const { LEARN: L } = await import(`../games/${g.dir}/learn.js`);
    assert.ok(L.about && L.caption && L.picture.includes('aria-label'));
    assert.ok(L.points.length >= 4 && L.can.length >= 3);
    L.points.forEach((p) => { assert.ok(p.term && p.text && p.game && p.site, p.term); assert.ok(PICS[p.pic], p.pic); });
    assert.ok(L.facts.length >= 2);
    L.facts.forEach((f) => { assert.match(f.url, /^https:\/\//); assert.ok(f.name); });
    L.checks.forEach((c) => { assert.equal(c.options.filter((o) => o[1]).length, 1, c.q); c.options.forEach((o) => assert.ok(o[2])); });
    if (g.level === 5) assert.doesNotMatch(JSON.stringify(L), /GAIL|BWSSB|the same|lazy|careless/i);
  });
}
