/** Events, tiers and the table come from Vignesh. The table is simplified. Effort points and costs are game values, invented for play. */
export const SECONDS = 75, ACT = 1.1;
export const STEPS = [
  { name: 'Normal', note: 'ten effort points for eight stops', effort: 10 },
  { name: 'A twist', note: 'only seven effort points', effort: 7 },
  { name: 'Expert', note: 'five points, and the tools no longer say what they are good at', effort: 5, quiet: true },
];
/** What each tier tells you: position, material, function, condition. 0 = little, 3 = strong. */
export const TIERS = {
  T1: { name: 'Records / digital', tells: [1, 2, 2, 0], best: 'made of what, used for what' },
  T2: { name: 'Optical / visual', tells: [1, 2, 1, 2], best: 'made of what, how healthy' },
  T3: { name: 'Geospatial survey', tells: [3, 0, 0, 0], best: 'where it lies, exactly' },
  T4: { name: 'Geophysical / NDT', tells: [2, 1, 1, 1], best: 'roughly where it lies' },
  T5: { name: 'Intrusive / direct', tells: [3, 3, 3, 3], best: 'all four, by hand' },
};
export const KNOW = ['Where', 'Made of', 'Used for', 'Health'];
/** The story order. fade: years have passed, so knowledge about health gets weaker. tools: what is offered, with its cost. */
export const STOPS = [
  { id: 'E5', name: 'Open-cut installation', plain: 'Open trench', story: 'A new pipe lies in the open. The crew wants to close.', tools: { T2: ['Take photos', 1], T3: ['Survey it', 1], T5: ['Measure by hand', 3] } },
  { id: 'E7', name: 'Maintenance and repair', plain: 'Emergency repair', fade: true, story: 'Years later. The pipe leaks, and a short trench is open.', tools: { T2: ['Take photos', 1], T3: ['Survey it', 1], T5: ['Measure by hand', 2] } },
  { id: 'E1', name: 'Records review', plain: 'Old drawings', fade: true, story: 'More years. A new cable is planned. What do the files say?', tools: { T1: ['Search the files', 1] } },
  { id: 'E2', name: 'Reconnaissance', plain: 'Site walk', story: 'You walk along the street. The pipe is covered.', tools: { T2: ['Open the lids', 2], T3: ['Survey from above', 2] } },
  { id: 'E3', name: 'Non-intrusive investigation', plain: 'Scan the ground', story: 'A scan team could come. That is slow work.', tools: { T4: ['Scan it', 3] } },
  { id: 'E4', name: 'Intrusive verification', plain: 'Small test pit', story: 'One pit in finished asphalt. Expensive, but you would see it.', tools: { T5: ['Dig and measure', 5] } },
  { id: 'E6', name: 'Trenchless installation', plain: 'Drill under the road', story: 'The new cable is in. The drill still knows its own way.', tools: { T4: ['Save the drilled path', 1] } },
  { id: 'E8', name: 'Decommissioning', plain: 'Pipe retired', fade: true, story: 'The old pipe is switched off. It stays in the ground.', tools: { T1: ['Mark it as retired', 1] } },
];
export const SEARCH = 3, CHECK = 3, PATH = 2, SCRAPE = 2, HIT = 5;
export const TEXT = {
  title: 'City Memory', goal: 'Help the city remember one pipe. Your effort is limited.', stop: (n) => `Stop ${n} of 8`, points: (n) => `Effort: ${n}`, cost: (n) => `${n} ${n === 1 ? 'point' : 'points'}`, skip: 'Skip, we are in a hurry', risk: 'Now the drill must pass the old pipe, and the city does not know exactly where it lies.', check: 'Check first', checkSmall: 'a small hole at the crossing', take: 'Take the risk', takeSmall: 'no points',
  saved: 'The city remembers this.', kept: 'Skipped. The soil goes back.', retired: 'Retired, and still on the map.', lost: 'Skipped. The file still says “in use”.', path: 'The new path is saved.', searched: `Nobody knew where to dig. Searching cost ${SEARCH} points.`, safe: 'You know the place. The drill passes safely.', checked: 'The hole shows the pipe. The drill goes around it.', scrape: 'The drill passes, with a scrape on the pipe.', hit: 'The drill hits the pipe. The street is closed.', lift: 'Lift the road', real: 'the real pipe', ours: 'what the city remembers', team: 'Say aloud what you would save. Then show hands.',
};
export const IDEA = 'Every time the ground opens, the city can remember or forget.';
export const RESULTS = { best: { headline: 'The city remembers' }, good: { headline: 'The city remembers most of it' }, half: { headline: 'The city remembers a blur' }, lost: { headline: 'The city forgot its own pipe' } };
/** One sentence on the largest difference to the best plan. */
export const WHY = {
  same: 'You used both open trenches to record the pipe, and later you had to pay for almost nothing.',
  both: 'The ground was open twice and nobody wrote anything down, so the city had to pay later or guess.',
  E5: 'At the first open trench a quick survey cost one point, and without it the pipe had to be found again.',
  E7: 'The repair opened the ground anyway, and measuring there would have told the city what the pipe is and how healthy it is.',
  hit: 'The drill had to pass a pipe whose place was not known well, and a survey in the open trench would have cost only one point.',
  tool5: 'At the open trench you recorded something, but the survey gives the exact place for one point, and the rest can wait for the repair.',
  tool7: 'You recorded at the repair, but only measuring by hand saves all four kinds of knowledge at once.',
  E8: 'The pipe was not marked as retired, so the next crew will think that it is still in use.',
  E6: 'The way of the new cable was known for one moment, and saving it would have cost one point.',
  extra: 'You knew most of it already from the open trenches, so later effort bought the city little that was new.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'A new engineer opens the map and sees one sharp line, marked “retired”.', street: { trees: 2 } },
    { when: '1 year', text: 'A crew finds the old pipe where the map says, and works around it.', street: { barrier: true, trees: 2 } },
    { when: '10 years', text: 'The people who laid the pipe have left. What they knew has stayed.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'A new engineer opens the map and sees a question mark.', street: { trees: 1 } },
    { when: '1 year', text: 'A crew stops for a week in front of a pipe that nobody uses.', street: { barrier: true, patches: 3 } },
    { when: '10 years', text: 'The city pays to look for the pipe once more.', street: { patches: 5, cracks: 2 } },
  ],
};
