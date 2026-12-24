/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 90;
export const OPEN = 3;        // seconds the road stays open: anyone who arrives can still join
export const PHONE = 1.2;     // seconds for one call
export const CREWS = [{ id: 'water', name: 'Water' }, { id: 'gas', name: 'Gas' }, { id: 'power', name: 'Power' }, { id: 'net', name: 'Internet' }];
export const STEPS = [
  { name: 'Normal', note: 'you can see when each crew will come', hidden: false, groups: 1 },
  { name: 'A twist', note: 'nobody tells you. Tap a crew to phone it', hidden: true, groups: 1 },
  { name: 'Expert', note: 'phone them, and this time one opening is not enough', hidden: true, groups: 2 },
];
export const TEXT = {
  title: 'Same Street Again', goal: 'Open the road as few times as you can. Hold the crews together.',
  open: 'Open the road', opened: 'Open! Anyone who arrives now can join.', alone: (n) => `${n} got tired of waiting and dug alone.`, nobody: 'Nobody is here yet.',
  clean: 'One hole for everyone!', year: (n) => `Year ${n}`, holes: (n) => `${n} ${n === 1 ? 'opening' : 'openings'}`,
};
export const WHY = {
  joined: 'You made the crews wait for each other, so one opening served several of them.',
  split: 'The road was opened for one crew at a time, so the same street was cut again and again.',
  tired: 'Some crews waited too long without an answer, so they gave up on the plan and dug alone.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One patch, four happy crews. The bus runs on time.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The road is still smooth. The crews now share one calendar.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'It lasted, because it was opened so rarely.', street: { patches: 2, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The tar was still warm when the next crew cut it.', street: { patches: 4, barrier: true, trees: 2 } },
    { when: '1 year', text: 'Water gets in at every patch edge. Scooters ride around the bumps.', street: { patches: 6, cracks: 3, wet: true, trees: 1 } },
    { when: '10 years', text: 'The whole road must be rebuilt, and every crew says it was the others.', street: { patches: 7, cracks: 5, sag: true, trees: 1 } },
  ],
};
