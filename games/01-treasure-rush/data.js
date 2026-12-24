/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const ASK_COST = 3;

export const HIDDEN = {
  water: { lose: 7, shout: 'Splash! Something wet was down there!', name: 'Water pipe', say: 'burst a water pipe' },
  power: { lose: 6, shout: 'Zap! Who turned out the lights?', name: 'Power cable', say: 'cut a power cable' },
  phone: { lose: 5, shout: 'Snap! The whole street lost its internet!', name: 'Phone cable', say: 'cut a phone cable' },
};

export const TREASURES = ['pot', 'coin', 'key', 'car', 'ring', 'spoon'];

export const STEPS = [
  { name: 'Normal', note: 'soft soil', treasures: 3, hidden: 3, long: 2, stones: 0, fade: 0 },
  { name: 'A twist', note: 'stones, and longer surprises', treasures: 3, hidden: 4, long: 3, stones: 7, fade: 0 },
  { name: 'Expert', note: 'Mole’s picture fades, so remember it', treasures: 4, hidden: 5, long: 3, stones: 9, fade: 4 },
];

export const TEXT = {
  title: 'Treasure Rush',
  goal: 'Dig up as much treasure as you can in one minute.',
  ask: `Ask Mole (${ASK_COST} seconds)`,
  found: ['Got one!', 'Shiny!', 'Into the bag!', 'Finders keepers!'],
  next: 'All found! Next street.',
  pass: 'All found! Pass the spade to the next player.',
  sue: 'Finding what is buried before anyone digs is a real job. It is called subsurface utility engineering, or SUE.',
};

export const LATER = {
  clean: [
    { when: '1 day', text: 'The holes are filled. Nobody on the street noticed you were there.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The road is smooth and the shops are open.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'When someone else needs to dig, they ask first too.', street: { patches: 1, trees: 3 } },
  ],
  messy: [
    { when: '1 day', text: 'Repair crews are digging your holes again, wider this time.', street: { patches: 3, wet: true, barrier: true, dark: true, shut: 2 } },
    { when: '1 year', text: 'The patches have sunk and one shop has not reopened.', street: { patches: 4, cracks: 2, shut: 1, sag: true, trees: 1 } },
    { when: '10 years', text: 'Nobody wrote down what was hit, so the next digger is guessing as well.', street: { patches: 6, cracks: 4, shut: 1, sag: true, trees: 1 } },
  ],
};
