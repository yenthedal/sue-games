/** All numbers here are game values, invented for play. */
export const SECONDS = 90, HOUSES = 4, FLY = 1.6, FIX = 0.8, SIGN = 6, PATIENCE = 10;
/** every: seconds between new problems. garden: share of problems between gate and wall. lost: share of lines that nobody owns. */
export const STEPS = [
  { name: 'Normal', note: 'three companies and the people who live there', every: 3.9, garden: 0.55, lost: 0 },
  { name: 'A twist', note: 'more problems between the gate and the wall', every: 3.4, garden: 0.7, lost: 0 },
  { name: 'Expert', note: 'some old lines have no owner at all', every: 3.4, garden: 0.55, lost: 0.25 },
];
export const OFFICES = {
  water: { name: 'Water board', col: '#2f5f7a', no: ['Behind the gate? Not ours.', 'Our pipe ends at the gate.', 'We only sell the water.'], yes: 'Fine. Only this once.' },
  power: { name: 'Power company', col: '#9a3c1d', no: ['After the gate it is private.', 'Did you ask the house?', 'Our plan ends there.'], yes: 'All right. We come.' },
  gas: { name: 'Gas company', col: '#a87a10', no: ['That is the garden\'s pipe.', 'We stop at the gate.', 'Interesting. Not ours.'], yes: 'We come. Send a bill?' },
  house: { name: 'House owners', col: '#57602a', no: ['Before my wall? Not mine!', 'I pay for water, not pipes.', 'It was here before me.'], yes: 'All right, I pay.' },
};
export const TEXT = {
  title: 'Not My Pipe', goal: 'Something leaks. Tap the office that must repair it.', far: 'That is not our pipe at all.', nobody: 'Never seen that pipe.', city: 'The city takes it, says the list.',
  rule: 'Sign the list of borders', ruleNote: 'All offices meet once', signing: 'All offices are meeting...', signed: 'The list is signed', flood: 'Nobody came. The street is closed there!', fixed: 'Repaired!', done: 'Signed! Now the colours show who repairs what.', pick: 'Tap a problem first.',
};
export const WHY = {
  list: 'After all offices had signed who owns which part, each problem went straight to the right door.',
  bounce: 'Nobody was lazy. The part between gate and wall had two possible owners, so every call bounced while the leak went on.',
  late: 'The list came, but late. Until then the calls bounced and the puddles grew.',
  none: 'No problem was solved, so nobody knows yet who is responsible.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One call, one repair. The caller asks if this is a joke.', street: { trees: 1 } },
    { when: '1 year', text: 'The border is painted on every new plan, and the city looks after the lost pipes.', street: { trees: 2 } },
    { when: '10 years', text: 'A digging crew finds a pipe and knows within a minute whom to ask.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Three offices have proved in writing that it is not their pipe.', street: { wet: true, barrier: true } },
    { when: '1 year', text: 'The leak has a name now. The children call it "the lake".', street: { wet: true, patches: 2 } },
    { when: '10 years', text: 'The road has sunk above it. The file is 400 pages thick.', street: { sag: true, patches: 3, cracks: 2 } },
  ],
};
