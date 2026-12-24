/** Coins, grid and distances are game values, invented for play. They are not clearances. */
export const SECONDS = 130, ROUNDS = 3, PARTS = 4, SIDES = 4, DEPTHS = 4, MOVE = 5, HOLE = 1, PURSE = 20;
export const STEPS = [
  { name: 'Normal', note: 'three streets, a drain that may go up and down', along: 3, across: 1 },
  { name: 'A twist', note: 'water must run down, never up', along: 3, across: 2, fall: true },
  { name: 'Expert', note: 'the depth of one old pipe is not sure', along: 3, across: 2, fall: true, unsure: true },
];
export const TEXT = {
  title: 'Move the Line', goal: 'Drag the red line until it touches no old pipe. Then approve the plan.', street: (n) => `Street ${n} of 3`, clash: (n) => (n ? `${n} ${n === 1 ? 'clash' : 'clashes'}` : 'no clash'), coins: (n) => `${n} coins`, up: 'Up', down: 'Down', back: 'Back', front: 'Front', go: 'Approve the plan',
  free: 'On paper, each move is free.', old: 'Move the old pipe: 5 coins', hole: 'Dig a test hole: 1 coin', unsure: 'The blurred pipe lies somewhere in this band.', sure: 'Now you know how deep it lies.', moved: 'The old pipe moves. The street is closed for a week.', fall: 'Water runs from left to right, so the line may not climb.', good: 'The plan fits. Nothing has to move.', done: 'The plan is approved.', team: 'One person drags. The others look for clashes.', broke: 'No coins left for that.',
};
export const RESULTS = {
  paper: { headline: 'Only the pencil had to move', why: 'You changed the new line while it was still a drawing, so no old pipe had to be touched.' },
  some: { headline: 'It fits, but the street paid', why: 'Moving an old pipe solved the clash, but it cost coins, closed the street and needed its owner.' },
  part: { headline: 'Some streets are still on the table', why: 'Each clash that stays in the drawing waits for the crew, and there it is far harder to solve.' },
  none: { headline: 'No plan was approved', why: 'The clashes are still in the drawing. If nobody moves the line now, somebody must move a pipe later.' },
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The crew opens the plan and finds nothing to argue about.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The drain runs. The old pipes never noticed it.', street: { trees: 2 } },
    { when: '10 years', text: 'The next designer finds a model with each line in its place.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The crew stands in the trench and phones the office.', street: { barrier: true } },
    { when: '1 year', text: 'Three owners, four letters, one pipe that must move.', street: { barrier: true, patches: 3 } },
    { when: '10 years', text: 'The moved pipe has more joints than before. One of them drips.', street: { patches: 4, wet: true } },
  ],
};
