/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const SHORT = 10, LONG = 14;   // size of the garden
export const DIG = 26;                // how much rubbing one heap needs
export const HEAR = 1.8;              // how far a sleeping snake can hear
export const WAKE_COST = 7;

export const STEPS = [
  { name: 'Normal', note: 'two sleeping snakes', snakes: 2, near: 4, far: 4, calm: 10, look: 'plain' },
  { name: 'A twist', note: 'the snakes are under the sand. Only chalk marks show', snakes: 2, near: 5, far: 4, calm: 10, look: 'chalk' },
  { name: 'Expert', note: 'three light sleepers, and the chalk is wearing off', snakes: 3, near: 6, far: 3, calm: 7.5, look: 'faded' },
];

export const TEXT = {
  title: 'Don’t Wake the Snake', goal: 'Rub the sand away to find the bells. Shh near the snakes!',
  found: ['Ting!', 'A bell!', 'Ting ting!'], wake: 'Hisss! Too fast, too close!', next: 'All the bells! Next garden.', shh: 'Shh… slower',
};
export const WHY = {
  calm: 'You rubbed fast in open sand and slowly beside the snakes, so nobody woke and hardly any time was lost.',
  woke: 'Rushing beside a snake saved a second or two, and each hiss cost seven.',
  slow: 'The snakes slept well, but you were slow in the open sand too, where there was nothing to be careful about.',
  none: 'The bells are still in the sand, because hardly any of it was rubbed away.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The bells are home. The garden looks untouched.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The next digger sees your chalk and slows down too.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Slowing down near the marks is simply how it is done here.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Everyone has run away, and the digging has stopped.', street: { patches: 2, barrier: true, shut: 2 } },
    { when: '1 year', text: 'Nobody wants to lend you a spade.', street: { patches: 3, cracks: 1, shut: 1, trees: 2 } },
    { when: '10 years', text: 'The street still tells the story of the day you hurried.', street: { patches: 4, cracks: 2, shut: 1, trees: 2 } },
  ],
};
