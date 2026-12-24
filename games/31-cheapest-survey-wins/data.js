/** All prices are game values, invented for play. */
export const SECONDS = 210, JOBS = 3, HIT = 45;
export const STEPS = [
  { name: 'Normal', note: 'the careful company tells you what you forgot', tip: true, back: true },
  { name: 'A twist', note: 'nobody tells you what you forgot. You may change the list once', tip: false, back: true },
  { name: 'Expert', note: 'no hints, and the list cannot be changed', tip: false, back: false },
];
export const ITEMS = {
  records: ['Records', 'ask every owner for plans', 10], trace: ['Locator', 'finds metal pipes and cables', 15], radar: ['Radar', 'finds plastic too, but is weak in clay', 20], holes: ['Test holes', 'show the real depth', 30], covers: ['Open the covers', 'measure each drain', 10], drone: ['Drone film', 'the street from above, with music', 15],
};
/** x: place along the street, 0 to 1. need: the item that finds the line. */
export const STREETS = [
  { name: 'Fish Market Lane', text: 'We want a deep drain here. A steel water main crosses the lane. Last year somebody added a plastic gas pipe. How deep? Nobody knows.', lines: [[0.24, 'trace', 'steel water main'], [0.52, 'radar', 'plastic gas pipe'], [0.8, 'holes', 'old pipe, much higher than drawn']] },
  { name: 'Temple Road', text: 'Three companies have dug here, and each has its own plans in its own cupboard. Copper power cables cross at the flower shop.', lines: [[0.3, 'records', 'cable that only one company knew'], [0.68, 'trace', 'copper power cable']] },
  { name: 'Mill Street', text: 'Heavy clay, all the way. The old mill left steel pipes. The new sewer must join the drains, so their levels must fit.', lines: [[0.22, 'trace', 'steel pipe of the mill'], [0.55, 'covers', 'drain, lower than expected'], [0.82, 'trace', 'second steel pipe']] },
  { name: 'College Road', text: 'Dry sand. The phone company pushed plastic tubes under the road, and nobody watched. There are drain covers everywhere.', lines: [[0.27, 'radar', 'plastic phone tubes'], [0.5, 'covers', 'drain between two covers'], [0.78, 'radar', 'one more plastic tube']] },
  { name: 'Station Road', text: 'Steel, copper and plastic, all squeezed together in dry sand. The new bridge needs deep feet, so depth matters.', lines: [[0.18, 'trace', 'steel gas main'], [0.42, 'radar', 'plastic water pipe'], [0.64, 'holes', 'cable, deeper than drawn'], [0.85, 'trace', 'copper cable']] },
  { name: 'Garden Lane', text: 'A quiet lane with one steel pipe. A family laid its own wire to the pump in 1998. The owner of the lane has kept every paper.', lines: [[0.34, 'trace', 'steel water pipe'], [0.7, 'records', 'wire to the pump']] },
];
/** plus: price against the plain cost of the list. blank: what comes if the list is empty. */
export const FIRMS = [
  { name: 'Quick & Sons', plus: 0.8, blank: ['records'], blankPrice: 9, line: 'Full survey, best price, trust us.' },
  { name: 'Three Friends Survey', plus: 1, blank: ['records', 'trace'], blankPrice: 27, line: 'A survey as usual.' },
  { name: 'Careful & Daughter', plus: 1.3, blank: ['records', 'trace', 'radar', 'holes'], blankPrice: 98, line: 'We come twice and we ask a lot.' },
];
export const TEXT = {
  title: 'Cheapest Survey Wins', goal: 'You buy the survey. Tick what this street needs, then choose an offer.', job: (i) => `Notice ${i} of ${JOBS}`, ask: 'What do you ask for?', send: 'Send the request', blank: 'Send it: "One survey, please"', offers: 'Three offers have come', inc: 'In the price', change: 'Change the list', unclear: 'What exactly is in the price? It does not say.', tip: (a) => `"You did not ask for: ${a}. This street needs it."`, price: 'Survey', hit: (l) => `Hit: ${l}`, unused: (a) => `Paid, but not needed: ${a}`, total: 'The street pays', next: 'Next notice', end: 'Close the paper', found: 'Every line was found before digging.',
};
export const WHY = {
  list: 'You asked for exactly what each street needed, so all offers meant the same work and the lowest price was a fair one.',
  gap: 'What is not on the list is not in the price, and the digger finds it later for much more money.',
  blank: 'Without a list, each company priced a different survey, and the cheapest one had left out the most.',
  waste: 'Nothing was hit, but the street paid for things it did not need.',
  none: 'No survey was bought, so nothing is known yet.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The digger works between the marked lines. It is almost boring.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The city prints a standard list. Small careful companies start to win jobs.', street: { trees: 2 } },
    { when: '10 years', text: 'Nobody sells an empty survey here any more.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The cheapest survey has become the most expensive hole.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The careful company has closed. It never had the lowest price.', street: { patches: 2, shut: 1 } },
    { when: '10 years', text: 'All offers are cheap now, and nobody believes the drawings.', street: { patches: 4, cracks: 2 } },
  ],
};
