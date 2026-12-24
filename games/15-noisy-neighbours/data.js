/** All numbers here are game values, invented for play. */
export const SECONDS = 80, WIDE = 6, NEAR = 0.38, SWITCH_COST = 1, HOLE_COST = 7;
export const STEPS = [
  { name: 'Normal', note: 'two lines hum. Change the sender until they part', jam: 0, tied: 0 },
  { name: 'A twist', note: 'some valves are stuck, so only the pitch can help', jam: 0.5, tied: 0 },
  { name: 'Expert', note: 'some lines are joined together. Then no setting helps', jam: 0.25, tied: 0.5 },
];
export const TEXT = {
  title: 'Noisy Neighbours', goal: 'Find the green pipe and mark it. The pink one hums along.', sender: ['Sender on the road', 'Sender on the valve'], pitch: ['High pitch', 'Low pitch'], mark: 'Mark it', hole: `Small hole (${HOLE_COST} s)`,
  yours: 'Yes! Your green pipe.', between: 'Nothing here. The mark is between the two.', other: 'That is the neighbour!', hole2: 'The hole shows it: green pipe found.', jam: 'This valve is stuck.', same: 'The hum hardly changes. Are the two pipes joined?',
};
export const WHY = {
  good: 'You changed the sender until the two hums parted, and only then you made your mark.',
  mixed: 'The signal jumped to the pipe next door, so the loudest spot was pulled away from your pipe.',
  tied: 'The two pipes were joined, so both hummed the same. There only a small hole could show which is which.',
  none: 'No pipe was marked, so nobody knows whose hum it was.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The mark stands over the right pipe, with a note on how it was found.', street: { trees: 2 } },
    { when: '1 year', text: 'The valve is changed through one small opening.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'Both pipes are on the plan, side by side, each with its own name.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The crew opens the road at the mark and finds the wrong pipe.', street: { barrier: true, patches: 1 } },
    { when: '1 year', text: 'The wrong pipe was cut once. Both neighbours still talk about it.', street: { patches: 3, wet: true, trees: 1 } },
    { when: '10 years', text: 'The plan still shows one pipe where there are two.', street: { patches: 4, cracks: 2, trees: 1 } },
  ],
};
