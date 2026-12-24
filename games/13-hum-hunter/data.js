/** All numbers here are game values, invented for play. */
export const SECONDS = 75;
export const SHORT = 6, LONG = 9, GATES = 5, FIRST = 1.1, GAP = 1.7;   // the ground and its chalk lines
export const NEAR = 0.36, WIDTH = 0.5;
export const MOVE_COST = 3;
export const STEPS = [
  { name: 'Normal', note: 'one line, one clear hum', fade: 0, other: false },
  { name: 'A twist', note: 'the hum fades far from the sender. You can move the sender', fade: 0.24, other: false },
  { name: 'Expert', note: 'fading, and a neighbour that hums a little too', fade: 0.24, other: true },
];
export const TEXT = {
  title: 'Hum Hunter', goal: 'On each chalk line, find the loudest spot and let go to mark it.', lift: (n) => (n ? `Lift the ground (${n} left)` : 'Lift the ground'), move: `Move sender here (${MOVE_COST} s)`,
  need: 'Mark every chalk line first.', good: 'All marks sit on the line!', some: (n) => `${n} of ${GATES} marks are on the line.`, moved: 'The sender is here now. Strong hum again.',
};
export const WHY = {
  peak: 'You swept past the loudest spot and came back to it, so your marks sit right above the line.',
  weak: 'Far from the sender the hum was weak and shaky, so the marks there slipped off the line.',
  early: 'You marked where the hum was loud, but not where it was loudest, so the marks lie beside the line.',
  none: 'No ground was finished, so nobody knows where the line runs.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'A row of paint marks crosses the ground, one step apart.', street: { patches: 0, trees: 3 } },
    { when: '1 year', text: 'The new pipe crosses at the mark, after a small hand-dug hole.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'The traced line is on the plan, with date and method.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The marks look tidy. Nobody asks how strong the signal was.', street: { patches: 0, trees: 2 } },
    { when: '1 year', text: 'The digger trusts the paint and finds the cable half a metre away.', street: { patches: 2, dark: true, barrier: true, trees: 2 } },
    { when: '10 years', text: 'The wrong marks are still on the plan.', street: { patches: 4, cracks: 2, trees: 1 } },
  ],
};
