/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const WIDE = 10;        // width of the street
export const REACH = 0.75;     // a lid must be this close to the cat
export const WRONG_COST = 5;
export const BARS = [0.75, 1.5, 2.5, 3.8, 5.6]; // distance for 5, 4, 3, 2 and 1 bars

export const STEPS = [
  { name: 'Normal', note: 'one cat under each street', cats: 1, pots: 0, quiet: 0 },
  { name: 'A twist', note: 'old pots answer too. Clonk is not a cat', cats: 1, pots: 2, quiet: 0 },
  { name: 'Expert', note: 'two cats, sleeping deep, so they answer softly', cats: 2, pots: 1, quiet: 1 },
];
export const TEXT = {
  title: 'Echo Cat', goal: 'Knock on the road, listen, and lift the lid over the cat.',
  first: 'Knock first', lift: 'Lift here', none: 'Nothing answers here.', hit: ['Miaow! Found you.', 'There you are!', 'Hello, cat.'], miss: 'Just an empty hole.', pot: 'Only an old pot.', more: 'One more cat here.',
};
export const WHY = {
  heard: 'You knocked, compared the answers, and opened the road only where the answer was strongest.',
  guess: 'You opened the road before the answers agreed, so some holes had nothing in them.',
  pots: 'Some answers came from old pots, because anything hard under the road sends sound back.',
  none: 'No cat was found, because the knocks were not followed towards the stronger answer.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One small lid is back in place. The cat has had breakfast.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The road is still smooth, because it was opened only where it had to be.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'People here knock before they dig.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The street is full of holes. The cat moved next door.', street: { patches: 4, barrier: true, trees: 3 } },
    { when: '1 year', text: 'Rain has found every patch.', street: { patches: 5, cracks: 2, wet: true, trees: 2 } },
    { when: '10 years', text: 'Bump, bump, bump. All that for one cat.', street: { patches: 7, cracks: 4, sag: true, trees: 2 } },
  ],
};
