/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const TUG_COST = 3, WRONG_COST = 5;
export const STEPS = [
  { name: 'Normal', note: 'four strands on the plate', strands: 4, mess: 2, sauce: false, dead: 0 },
  { name: 'A twist', note: 'sauce hides the middle. A tug may help', strands: 5, mess: 2, sauce: true, dead: 0 },
  { name: 'Expert', note: 'sauce, and one bitten strand that goes nowhere', strands: 6, mess: 3, sauce: true, dead: 1 },
];
export const HOMES = ['kite', 'bell', 'moon', 'fish', 'star', 'leaf'];
export const HOME_NAMES = { kite: 'kite', bell: 'bell', moon: 'moon', fish: 'fish', star: 'star', leaf: 'leaf' };
export const TEXT = {
  title: 'Spaghetti', goal: 'Which pot feeds the hungry house? Follow its strand.',
  ask: (h) => `The ${h} house is hungry. Tap its pot.`, tug: `Tug it (${TUG_COST} seconds)`, hit: ['Slurp! Right pot.', 'Dinner is served!', 'Yes, all the way through.'], miss: (h) => `Oops! The ${h} house got it.`, bitten: 'That strand is bitten off. It feeds nobody.',
};
export const WHY = {
  traced: 'You followed each strand from one end to the other, so dinner reached the right house.',
  guess: 'Strands cross and swap sides in the middle, so the nearest pot was often the wrong one.',
  none: 'Nobody ate, because no strand was followed all the way to its pot.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'Everyone had dinner. Each strand now has a little flag with a name.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'A new cook arrives, reads the flags and turns the right tap.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'More strands, same flags, no surprises.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The wrong houses went dark, one after another.', street: { patches: 2, dark: true, shut: 2 } },
    { when: '1 year', text: 'Nobody dares to touch the tangle, so it keeps growing.', street: { patches: 3, cracks: 1, shut: 1 } },
    { when: '10 years', text: 'Half the strands feed nobody. Nobody knows which half.', street: { patches: 5, cracks: 3, shut: 1, sag: true } },
  ],
};
