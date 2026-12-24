/** All numbers here are game values, invented for play. */
export const SECONDS = 180, SEGS = 6, HALF = 3, REPAIR = 2;
/** days: working days before opening. rain: number of rain days. early: the date moves one day forward. */
export const STEPS = [
  { name: 'Normal', note: '8 days. The ribbon is already ordered', days: 8, rain: 1, early: 0 },
  { name: 'A twist', note: 'the opening moves one day forward', days: 8, rain: 1, early: 1 },
  { name: 'Expert', note: 'the opening moves forward and it rains twice', days: 8, rain: 2, early: 1 },
];
export const TEXT = {
  title: 'Road Opens Monday', goal: 'You are the city engineer. One job a day. Vote!', day: (n) => (n === 1 ? 'Last working day' : `${n} days left`), open: 'Open',
  acts: { look: ['Survey ahead', 'Shows the lines under the next 3 parts'], build: ['Build one part', 'Quick, if nothing is hit'], talk: ['Phone the minister', 'Ask to open it in two halves'], tar: ['Just tar over the rest', 'Looks finished on Monday'] },
  look: 'Now you know what lies under the next parts.', build: 'One more part is ready.', care: 'You knew about the line and dug by hand. Ready.', hit: (n) => `You hit a line that nobody looked for! ${n} days lost.`, rain: 'Rain. Nobody can work today.', early: 'The minister has a new plan: the road opens ONE DAY EARLIER.',
  yes: '"You have a map? Then I can explain it. Half on Monday, half later."', no: '"Give me a reason! Do you have any facts? No? Then Monday."', tar: 'Black, smooth and beautiful. Nobody will look under it before Monday.', next: 'Next day', end: 'It is Monday', deal: 'Agreed: half on Monday',
};
/** Everyone who calls has a fair reason. */
export const CALLS = [
  ['The minister\'s assistant', 'The cards are printed. 400 guests. Please tell me it will be open.'],
  ['The contractor', 'My people are paid until Monday. After that they go to the next job.'],
  ['The tea stall owner', 'No customers for three weeks. My cups are lonely. When do you finish?'],
  ['The traffic police', 'Your detour has made my crossing famous. Not in a good way.'],
  ['The water board', 'We have a pipe there. Where exactly? Well. There.'],
  ['The school head', 'The bus takes an hour now. The children know all songs by heart.'],
  ['The brass band', 'We have practised the opening song. All eleven of us are ready.'],
  ['Your own office', 'Sir or madam, the ribbon has come. It is the wrong colour, but it is long.'],
];
export const WHY = {
  deal: 'Facts from the survey let you change the promise, so half the road opened on time and nothing was broken.',
  bought: 'You got a new promise, but too few parts were ready when the guests came.',
  tar: 'The tar hid the work that was missing, so the street must be opened again.',
  blind: 'You dug where nobody had looked, and each hit took more days than a survey.',
  slow: 'You looked before you dug, but one fixed date for the whole road leaves no room for rain. The promise had to change too.',
  none: 'No part of the road was built, so there was nothing to open.',
};
export const LATER = {
  deal: [
    { when: '1 day', text: 'Buses use the first half. The band played the short version.', street: { trees: 1 } },
    { when: '1 year', text: 'The second half opened three weeks later. Hardly anyone remembers that.', street: { trees: 2 } },
    { when: '10 years', text: 'The city now names a date only after the survey.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The guests stand in front of a barrier. The ribbon is used to close the road.', street: { barrier: true, cracks: 1 } },
    { when: '1 year', text: 'A water pipe that was hit and patched leaks under the new tar.', street: { patches: 2, wet: true } },
    { when: '10 years', text: 'Every new road is promised in the same way.', street: { patches: 4, cracks: 2 } },
  ],
  tar: [
    { when: '1 day', text: 'A beautiful opening. Many photos.', street: { trees: 1 } },
    { when: '1 year', text: 'The road is dug up again to lay the missing drain.', street: { barrier: true, patches: 2 } },
    { when: '10 years', text: 'More patches than road.', street: { patches: 5, cracks: 3, sag: true } },
  ],
};
