/** All numbers here are game values, invented for play. The width of the careful zone is not a rule for a real site. */
export const SECONDS = 85, COLS = 11, ROWS = 4, HIT_COST = 5;
/** time: seconds for one bite. setup: seconds to bring it. wide, deep: soil it takes, in blocks. */
export const TOOLS = {
  machine: { name: 'Machine', note: 'very fast', time: 0.55, setup: 0, wide: 2, deep: 2 },
  vacuum: { name: 'Vacuum', note: '3 s to bring', time: 0.42, setup: 3, wide: 1, deep: 4 },
  spade: { name: 'Hand spade', note: 'slow, always here', time: 0.36, setup: 0, wide: 1, deep: 1 },
};
export const STEPS = [
  { name: 'Normal', note: 'one marked line in each trench', lines: 1, half: [1, 1, 2], stones: 0 },
  { name: 'A twist', note: 'stones. The vacuum cannot lift them', lines: 1, half: [1, 2, 2], stones: 3 },
  { name: 'Expert', note: 'two lines, and some marks are less exact', lines: 2, half: [1, 1, 2], stones: 2 },
];
export const TEXT = {
  title: 'First Scoop', goal: 'Dig the trench empty, but leave the pipe whole. Pick a tool, then tap the soil.', count: (n) => `Trenches: ${n}`, zone: 'careful zone',
  hit: 'The bucket pulled the pipe apart.', near: 'Too close! The machine is in the careful zone.', found: 'There it is. Gently.', stone: 'A stone. The vacuum cannot lift it.', bring: 'Bringing the vacuum...', done: 'Trench finished. The line is whole.',
};
export const WHY = {
  good: 'You used the machine where it was far from the line, and gentle tools where the line could be.',
  hit: 'The machine cannot feel a pipe, and it dug inside the zone where the pipe could be.',
  risk: 'No pipe broke, but the machine dug inside the careful zone, so this was luck.',
  slow: 'Every line is safe, but gentle tools were also used far away, where the machine is fine.',
  none: 'No trench was finished, so the line is still only a mark on the road.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The pipe is measured and photographed while it is open.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'No repair, no letter from the owner. Nobody remembers this trench.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'The next crew has an exact depth to start from.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The street is closed, and the machine stands still for three days.', street: { dark: true, wet: true, barrier: true } },
    { when: '1 year', text: 'The repair joint is wet again after the monsoon.', street: { patches: 2, wet: true } },
    { when: '10 years', text: 'The same place has been opened four times.', street: { patches: 4, cracks: 2 } },
  ],
};
