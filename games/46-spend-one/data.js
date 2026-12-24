/** All numbers here are game values, invented for play. */
export const SECONDS = 100, PURSE = 12, PARTS = 8;
/** hit: coins lost when the digger meets a line. miss: chance that a look does not see a line. */
export const STEPS = [
  { name: 'Normal', note: 'four roads, clear signs', hit: 5, miss: 0, fresh: 0 },
  { name: 'A twist', note: 'new asphalt hides some signs', hit: 5, miss: 0, fresh: 0.3 },
  { name: 'Expert', note: 'even a good survey misses some lines', hit: 6, miss: 0.25, fresh: 0.2 },
];
/** Chance of a line under each sign that can be seen from above. */
export const SIGNS = { none: 0.05, lid: 0.7, patch: 0.55, shop: 0.35, fresh: 0.4 };
export const ROADS = [
  { name: 'Village road', text: 'Fields, a few houses.', signs: ['none', 'none', 'none', 'none', 'none', 'lid', 'none', 'patch'] },
  { name: 'Market street', text: 'Shops, repairs, lids.', signs: ['lid', 'patch', 'shop', 'shop', 'none', 'lid', 'none', 'patch'] },
  { name: 'New road by the field', text: 'Almost nothing here yet.', signs: ['none', 'none', 'none', 'none', 'none', 'none', 'none', 'lid'] },
  { name: 'Old centre', text: 'A hundred years of digging.', signs: ['lid', 'lid', 'patch', 'patch', 'shop', 'lid', 'none', 'none'] },
];
export const TEXT = {
  title: 'Spend One', goal: 'Tap the road where you want to look first. Each look costs one coin. Then build.', road: (n) => `Road ${n} of 4`, build: 'Build the road', next: 'Next road', end: 'Count the coins', left: (n) => `${n} left`, hit: (n) => `If the digger hits a line, it costs ${n}.`,
  looks: 'Looking', hits: 'Lines hit', kept: 'Coins kept', saved: (n) => (n ? `Your looking found ${n === 1 ? 'one line' : `${n} lines`} in time.` : 'Your looking found nothing here. That happens too.'), nolook: 'You did not look at all.', missed: 'One line was hit although you had looked there. No survey sees everything.', chart: 'For each road, from left to right. Black: spent on looking. White: saved by it. Red: lost when the digger hit a line.',
};
export const RESULTS = {
  wise: { headline: 'A few coins, in the right places', why: 'You looked where lids, patches and shops gave a reason, and there one coin often saved five.' },
  all: { headline: 'You looked nearly everywhere', why: 'The first looks paid back well, but looking at empty road cost coins and changed nothing.' },
  none: { headline: 'Saved on looking, paid for hitting', why: 'You spent almost nothing on finding out, so the digger found the lines, at full price.' },
  luck: { headline: 'This time the ground was unkind', why: 'Your looks were sensible, but a survey lowers the risk. It cannot take it away.' },
  off: { headline: 'Good will, wrong places', why: 'You paid for looking, but much of it went to parts of the road that gave no reason for it.' },
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The coins you kept have become trees.', street: { trees: 2 } },
    { when: '1 year', text: 'The town asks: “Where did you look, and why there?”', street: { trees: 2 } },
    { when: '10 years', text: 'Looking first is a normal line in each budget.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'No water until evening. The shops put out buckets.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The repairs have cost more than the road.', street: { patches: 4 } },
    { when: '10 years', text: 'The next budget still has no line for looking.', street: { patches: 5, cracks: 3 } },
  ],
};
