/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const ROWS = 9;     // bricks shown below today's ground
export const STEPS = [
  { name: 'Normal', note: 'the ground changed once', changes: 1, before: 0, mixed: false },
  { name: 'A twist', note: 'the ground changed twice', changes: 2, before: 0, mixed: false },
  { name: 'Expert', note: 'notes out of order, and one is older than the pipe', changes: 2, before: 1, mixed: true },
];
export const TEXT = {
  title: 'Deeper Than It Looks', goal: 'How many bricks down is the pipe today? Set the hook.',
  dig: (n) => `Dig ${n}`, laid: (n) => `Pipe laid, ${n} bricks deep`, up: (n) => `${n} ${n === 1 ? "brick" : "bricks"} of soil added`, down: (n) => `${n} ${n === 1 ? "brick" : "bricks"} of soil taken away`,
  hit: ['Exactly there!', 'You found it.', 'Clean and careful.'], deep: 'Crack! It was higher up than that.', short: 'Not deep enough. It lies lower.',
};
export const WHY = {
  sharp: 'You counted from today’s ground, so added soil made the pipe deeper and removed soil brought it closer.',
  broke: 'The pipe never moved, but the ground above it did, so the old depth was too deep and the hook broke it.',
  missed: 'The old note told how deep the pipe was on the day it was laid, not how deep it is today.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The pipe is open and measured. Today’s ground level is written next to its depth.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The road is raised again. Someone adds one line to the note.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Three lines on the note, and the depth is still right.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Water runs down the street. “But the paper said four bricks!”', street: { patches: 2, wet: true, barrier: true, trees: 2 } },
    { when: '1 year', text: 'The same paper is copied for the next job.', street: { patches: 3, cracks: 2, trees: 2 } },
    { when: '10 years', text: 'The paper still says four bricks. The ground has changed twice more.', street: { patches: 5, cracks: 3, sag: true, trees: 1 } },
  ],
};
