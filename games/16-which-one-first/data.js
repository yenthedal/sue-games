/** All numbers here are game values, invented for play. */
export const SECONDS = 210, SHORT = 6, LONG = 8, STREETS = 3;
export const TOOLS = ['records', 'walk', 'scan', 'hole'];
export const PRICE = { records: () => 2, walk: (n) => Math.ceil(n / 8), scan: (n) => Math.ceil(n / 2), hole: () => 8 };
export const STEPS = [
  { name: 'Normal', note: 'four tools, three streets', gapInRecords: 0, wet: 0 },
  { name: 'A twist', note: 'half of the old drawing is missing', gapInRecords: 4, wet: 0 },
  { name: 'Expert', note: 'half of the drawing is missing, and the scanner fails where the ground is wet', gapInRecords: 4, wet: 3 },
];
export const TEXT = {
  title: 'Which One First?', goal: 'Hands up: which tool next? Open one red coin with few coins spent.', names: { records: 'Old plans', walk: 'Walk', scan: 'Scan', hole: 'Hole' }, unit: 'coins',
  street: (i) => `Street ${i + 1} of ${STREETS}`, spent: (n) => `Spent: ${n} coins`, ask: 'Hands up: which tool first?', next: 'Hands up: what next?', pick: 'Now tap one coin to open the ground there.',
  records: 'The plans show about where the pipe should be.', walk: 'Valves and patches show the way.', scan: 'The scanner turned the likely places red.', wet: 'Red in the dry part. The wet part shows nothing.', miss: 'Nothing here. 8 coins gone.', hit: (n, b) => `Pipe found for ${n} coins. The best order costs ${b}.`,
};
export const WHY = {
  good: 'Each tool made the search smaller for the next one, so the costly tools had little left to do.',
  scan: 'The scanner had to cover ground that the plans or a walk could have ruled out for a few coins.',
  hole: 'Holes were opened while too many places were still possible, so some of them were empty.',
  lucky: 'You found the pipe with a guess. It was cheap this time, but the same guess can miss, or hit the pipe with a digger.',
  none: 'No pipe was found, so the team still does not know where to dig.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One small hole is open. The pipe is where everyone expected it.', street: { patches: 1, trees: 2 } },
    { when: '1 year', text: 'The new road was built without a surprise at this place.', street: { trees: 3 } },
    { when: '10 years', text: 'The next team starts with your plans, and saves the first steps.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Several empty holes are open, and the money for the survey is gone.', street: { patches: 3, barrier: true } },
    { when: '1 year', text: 'For the next street the office allows only one tool.', street: { patches: 4, cracks: 1, trees: 1 } },
    { when: '10 years', text: 'The old plans were never checked, and still say what they always said.', street: { patches: 4, cracks: 3 } },
  ],
};
