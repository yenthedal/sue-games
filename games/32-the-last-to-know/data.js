/** All numbers here are game values, invented for play. */
export const SECONDS = 90, SPOTS = 5, NEED = 3, DIG = 0.8, CALL = 2.3, TALK = 9, HIT = 5, MOVE = 1.1, HIT_COST = 4;
/** flip: the office sometimes says left when it means right. fresh: jobs until the plan changes and the morning talk is out of date. */
export const STEPS = [
  { name: 'Normal', note: 'one line under each place', lines: [1, 1], flip: 0, fresh: 99 },
  { name: 'A twist', note: 'one or two lines, and the planner mixes up left and right', lines: [1, 2], flip: 0.5, fresh: 99 },
  { name: 'Expert', note: 'the plan changes during the day', lines: [1, 2], flip: 0.5, fresh: 5 },
];
/** Who can be asked, in this order. Each one knows a little more. Nobody is hiding anything. */
export const CHAIN = [
  { id: 'foreman', name: 'Foreman', no: 'Ask further' }, { id: 'office', name: 'Site office' }, { id: 'planner', name: 'Planner' }, { id: 'surveyor', name: 'Surveyor' },
];
export const TEXT = {
  team: 'One digs. The others read the lines aloud in each role.',
  title: 'The Last to Know', goal: `Dig ${NEED} good holes at each place. Tap a number to dig.`,
  start: ['Dig three holes here. Quick, quick!', 'Three holes, please. I heard something about a pipe, but that was on Tuesday.', 'Three holes. The office says it is easy ground.', 'Three holes. There was a paper. It is in my other shirt.', 'Three holes here. If you see something funny, call me.'],
  office: (n) => (n > 1 ? 'There are two lines there. It is in the e-mail. Did you not get the e-mail?' : 'There is a line there. It is in the e-mail. Did you not get the e-mail?'), planner: (side) => `On my drawing it is on the ${side} side. My drawing is very beautiful.`, both: 'One on the left, one on the right. My drawing is very beautiful.', middle: 'About in the middle. My drawing is very beautiful.',
  surveyor: (l) => `Number ${l.join(' and number ')}! I painted it myself. Did nobody tell you?`, call: (n) => `Phone: ${n}`, calling: (n) => `Calling the ${n.toLowerCase()}...`, all: 'Nobody left to ask', rule: 'Morning talk at the machine', ruleNote: 'Everybody comes, once', again: 'The plan has changed. Talk again?', talking: 'Everybody stands at your machine, with one drawing.', marked: 'Thanks to the morning talk, the marks are on the ground.', hit: 'CRUNCH! Everybody knew. Except you.', done: 'Good. Next place!', old: 'The plan changed at noon. The marks are gone!', count: (n) => `Places finished: ${n}`,
};
export const WHY = {
  talk: 'One talk at the machine put all the knowledge in the cab, so you could work fast without guessing.',
  calls: 'You asked until you knew, which kept the lines whole, but the same question again and again cost most of the day.',
  hit: 'The information was there the whole time, but it stopped before it reached the person who digs.',
  none: 'No place was finished, so the information had no chance to help.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The operator points at a mark and says: this one is wrong. And is right.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'Every machine in the city starts the day with a talk and one drawing.', street: { trees: 2 } },
    { when: '10 years', text: 'Operators now sign the drawing before the job begins.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Four people say: but I sent an e-mail.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The e-mail list is longer. The operator is still not on it.', street: { patches: 2 } },
    { when: '10 years', text: 'The reports say "operator error" every time.', street: { patches: 4, cracks: 2 } },
  ],
};
