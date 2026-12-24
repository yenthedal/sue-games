/** All rules, squares and months are game values, invented for play. They are not clearances. */
export const SECONDS = 240, DEEP = 5, MONTHS = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
/** wide: squares across the trench. off: owners who cannot come in the best month. favours: owners you may ask to wait. */
export const STEPS = [
  { name: 'Normal', note: 'five owners, one trench', ids: ['drain', 'water', 'gas', 'power', 'phone'], wide: 5, off: 1, favours: 1 },
  { name: 'A twist', note: 'an empty tube for the future comes too', ids: ['drain', 'water', 'gas', 'power', 'phone', 'tube'], wide: 5, off: 2, favours: 2 },
  { name: 'Expert', note: 'a narrow street, and one owner cannot wait', ids: ['drain', 'water', 'gas', 'power', 'phone', 'tube'], wide: 4, off: 2, favours: 1 },
];
export const OWNERS = {
  drain: { name: 'Drain', col: '#5b3a2c', size: 2, wish: 'I lie at the very bottom, because my water runs by itself.' },
  water: { name: 'Water', col: '#2f6e84', size: 1, wish: 'I do not touch the drain, and I stay out of the top row.' },
  gas: { name: 'Gas', col: '#d3982c', size: 1, wish: 'I touch neither power nor the drain, and I stay out of the top row.' },
  power: { name: 'Power', col: '#94271b', size: 1, wish: 'I touch neither water nor gas, and I stay out of the top row.' },
  phone: { name: 'Phone', col: '#4d7a4a', size: 1, wish: 'I lie in the top row, and I do not touch power.' },
  tube: { name: 'Empty tube', col: '#f3e2c8', size: 1, wish: 'Nothing lies above me, so that a later line can reach me.' },
};
export const TEXT = {
  title: 'One Dig', goal: 'Choose one month for all. Then lay all lines in one trench, so that each owner says yes.', date: 'Which month suits most owners?', cannot: (a) => `${a.join(' and ')} cannot come then.`, all: 'All can come.', ask: (n) => `Ask ${n} to wait`, favours: (n) => `Favours left: ${n}`, start: 'Open the street', other: 'Another month', pick: 'Choose a line. Then tap a square in the trench.', yes: 'yes', no: 'not yet', close: 'Close the trench', team: 'Each person speaks for one or two owners. Say yes only when your owner can say yes.', late: (n) => `${n} digs alone later.`, end: 'The street closes.', touch: 'Touching means side by side, or one above the other.',
};
export const RESULTS = {
  one: { headline: 'One trench, and then quiet', why: 'All owners shared one month and one trench, so the street was opened once and nobody has to come back.' },
  few: { headline: 'Fewer holes than before', why: 'Most owners shared one trench. Each one who could not agree will open the street again alone.' },
  many: { headline: 'One street, many trenches', why: 'Too few owners found one date and one place, so the street will be opened again and again.' },
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One barrier, one crew, one bill for the asphalt.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The tea seller has not moved the stall once.', street: { trees: 2 } },
    { when: '10 years', text: 'A new cable slides in, and no spade is needed.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The asphalt is still warm when the next crew marks it.', street: { barrier: true } },
    { when: '1 year', text: 'The children know all the crews by name.', street: { barrier: true, patches: 4 } },
    { when: '10 years', text: 'It is hard to say where the road ends and the patches begin.', street: { patches: 6, cracks: 3 } },
  ],
};
