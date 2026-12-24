/** All numbers here are game values, invented for play. The trench runs from x = -6 to 6, z is across it. */
export const SECONDS = 80, HALF = 6, WIDTH = 1.75, HOLD = 0.4, REACH = 0.85;
export const STEPS = [
  { name: 'Normal', note: 'the soil comes from one end', points: 5, crossings: 1, fill: 15, both: false },
  { name: 'A twist', note: 'two trucks fill from both ends', points: 5, crossings: 2, fill: 12, both: true },
  { name: 'Expert', note: 'two trucks, and much more to scan', points: 7, crossings: 2, fill: 12, both: true },
];
export const TEXT = {
  title: 'Scan Before Cover', goal: 'Scan every ring before the soil covers it. Tap or drag.', count: (n, of) => `${n} of ${of} scanned`, all: 'All on the record! Now look at the road.', some: (n) => `${n} covered without a scan. Look at the map line.`,
};
export const WHY = {
  good: 'You recorded every bend and crossing while it was still in the open, so the line on the map follows the real pipe.',
  order: 'You began where there was still time, and the soil covered the first bends before you came.',
  slow: 'Some bends were covered before they were scanned, so the map draws a straight line where the pipe turns.',
  none: 'Nothing was recorded, so the pipe is lost again on its first day.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The road is closed. The record goes to the owner on the same day.', street: { patches: 1, trees: 2 } },
    { when: '1 year', text: 'A new cable is planned beside the pipe, without one test hole too many.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'A repair crew opens the road once, right above the valve.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The road is closed. The crew says: "We will draw it from memory."', street: { patches: 1, trees: 2 } },
    { when: '1 year', text: 'The map shows a straight pipe. The digger finds the bend.', street: { wet: true, barrier: true, patches: 2 } },
    { when: '10 years', text: 'The same pipe has been searched for four times.', street: { patches: 5, cracks: 2 } },
  ],
};
