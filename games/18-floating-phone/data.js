/** All numbers here are game values, invented for play. Positions run from 0 to 10 across the view. */
export const SECONDS = 75, NEAR = 0.36, CLOSE = 1;
export const STEPS = [
  { name: 'Normal', note: 'the phone is off, but it drifts slowly', drift: 0.07, jump: 0, moved: false },
  { name: 'A twist', note: 'tall houses make the drawing jump', drift: 0.1, jump: 5.5, moved: false },
  { name: 'Expert', note: 'it jumps, and one thing in the street was moved after the drawing was made', drift: 0.1, jump: 7, moved: true },
];
export const THINGS = { lamp: 0.95, tree: 1.35, lid: 0.42, box: 1.1 };   // how far away each thing stands
export const TEXT = {
  title: 'Floating Phone', goal: 'Drag the blue lines onto the real things. Then spray the pipe.', spray: 'Spray here', hit: 'Right above the pipe!', near: 'Close, but beside the pipe.', off: 'Far off! The phone had floated away.', jump: 'It jumped!',
};
export const WHY = {
  good: 'You used things that you could see to pull the drawing back into place, and sprayed before it floated away again.',
  raw: 'You trusted the position of the phone as it was, and it was several steps off.',
  drift: 'The drawing was not in line with the street when you sprayed, so the paint landed beside the pipe.',
  moved: 'You lined up with a thing that had been moved. The other two agreed with each other, and they were right.',
  none: 'Nothing was sprayed, so nobody knows where the pipe is.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The marks are checked with a tape from two fixed points.', street: { trees: 2 } },
    { when: '1 year', text: 'The hole was opened at the right place at the first try.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'The plan has fixed points on it, so any phone can be put right.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The picture on the phone looked so real that nobody measured.', street: { trees: 2 } },
    { when: '1 year', text: 'Three holes in the road, and the pipe lies next to all of them.', street: { patches: 3, barrier: true, trees: 1 } },
    { when: '10 years', text: 'The wrong position was saved to the map and copied many times.', street: { patches: 4, cracks: 2 } },
  ],
};
