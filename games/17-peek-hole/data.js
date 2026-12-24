/** All numbers here are game values, invented for play. Depth runs from 0 (road) to 1 (bottom of the picture). */
export const SECONDS = 80, PLACES = 7, HOLES = 3, HALF = 0.05, CLASH = 0.09;
export const KINDS = { power: 'power', gas: 'gas', water: 'water', data: 'phone' };
export const STEPS = [
  { name: 'Normal', note: 'three lines may be in the way. Which three?', over: 3, known: 0, small: 0 },
  { name: 'A twist', note: 'one line was measured in an open hole last year', over: 3, known: 1, small: 0 },
  { name: 'Expert', note: 'five may be in the way, and you still have three holes', over: 5, known: 0, small: 2 },
];
export const TEXT = {
  title: 'Peek Hole', goal: 'The yellow pipe goes in here. Peek where it may hit something.', holes: 'Holes', build: 'Lift and build',
  bend: 'In the way! Now go around it.', free: 'Not in the way. Now you know.', far: 'That one was never near the new pipe.', known: 'This one was measured already.', ok: 'Built without a hit.', hit: (n) => (n === 1 ? 'One hit!' : `${n} hits!`),
};
export const WHY = {
  good: 'You opened the ground where the new pipe and an uncertain line could meet, and where a hit would hurt most.',
  far: 'Some holes were opened where the new pipe never came close, so there was none left for the places that mattered.',
  known: 'One hole went to a line that was measured already, so another line stayed unknown.',
  small: 'The holes went to small lines, and a big one that serves many people stayed unchecked.',
  few: 'You built before all three holes were used, so a possible clash stayed unknown.',
  none: 'Nothing was built, so the new pipe is still only a drawing.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'Three small holes are closed again. The drawing is changed in two places.', street: { patches: 1, trees: 2 } },
    { when: '1 year', text: 'The new pipe is in. Nobody in the street lost water or power.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'The measured depths are on the plan and save the next team a hole.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The digger has hit a line. The street waits for the repair crew.', street: { dark: true, barrier: true } },
    { when: '1 year', text: 'The pipe was moved during the work. That cost far more than three holes.', street: { patches: 3, trees: 1 } },
    { when: '10 years', text: 'A kink in the new pipe still blocks after heavy rain.', street: { patches: 3, wet: true, cracks: 1 } },
  ],
};
