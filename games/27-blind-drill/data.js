/** All numbers here are game values, invented for play. One unit has no real length. */
export const SECONDS = 85, DEPTH = 8, GAP = 5.6, SPEED = 0.78, HOLE = 2.4, HIT_COST = 4, R = 0.42, TOP = 1, LOW = 7.2;
/** head: half height of what must pass. pair: share of crossings with two lines. ping: seconds between signals, 0 = always seen. */
export const STEPS = [
  { name: 'Normal', note: 'one line at each crossing', head: 0.26, pair: 0, ping: 0 },
  { name: 'A twist', note: 'some crossings have two lines', head: 0.26, pair: 0.5, ping: 0 },
  { name: 'Expert', note: 'a thicker pipe, and you see the drill only by its signal', head: 0.44, pair: 0.4, ping: 1.1 },
];
export const KINDS = { water: 'water pipe', gas: 'gas pipe', power: 'power cable', sewer: 'sewer' };
export const TEXT = {
  title: 'Blind Drill', goal: 'Steer the drill past the lines. Tap the ground where it should go.', open: 'Open a hole', openNote: 'The drill waits a moment', none: 'No crossing in reach', busy: 'Digging the hole...', count: (n) => `Passed: ${n}`, plan: 'plan',
  hit: (k) => `Hit! That was the ${k}.`, lucky: 'Missed it, by luck. Nobody looked.', near: 'Very close. Give it more room.', ok: 'Safely past.', seen: 'There it is. Now steer.', high: 'Too shallow. The road would lift.', low: 'Hard rock. Not deeper.',
};
export const WHY = {
  good: 'You opened a hole at the crossings, saw the real depth, and steered with room to spare.',
  hit: 'A drill sends no picture back, so you have to know the real depth of a line before you reach it.',
  luck: 'Nothing broke, but you passed lines that nobody had looked at, so this was luck.',
  none: 'The drill did not reach a crossing, so nothing was tested yet.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The new pipe is pulled in. The road above was never closed.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'A camera check shows that every sewer is clear.', street: { patches: 0, trees: 2 } },
    { when: '10 years', text: 'The route is on the plan with a measured depth at each crossing.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The drill was chosen to keep the street whole. Now it is dug up from wall to wall.', street: { barrier: true, dark: true, wet: true } },
    { when: '1 year', text: 'A second hit is found: the new pipe runs right through a sewer.', street: { patches: 2, wet: true } },
    { when: '10 years', text: 'The repair has cost more than an open trench.', street: { patches: 4, cracks: 2 } },
  ],
};
