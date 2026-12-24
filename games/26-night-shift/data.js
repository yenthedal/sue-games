/** All facts and times are invented for play. */
export const SECONDS = 300, ROUNDS = 2, SEE = 25, TALK = 20, SLIP = 2, ASKED = 4;
export const STEPS = [
  { name: 'Normal', note: 'four important things, one that can wait', facts: 4, chat: 1, noise: false },
  { name: 'A twist', note: 'more to tell, and a loud generator', facts: 5, chat: 2, noise: true },
  { name: 'Expert', note: 'six important things in the same 20 seconds', facts: 6, chat: 2, noise: true },
];
/** at: the place of the pin outside the window, 0..1. spots: one place for each answer. */
export const FACTS = {
  hole: { text: (a) => `The open hole ${a} has no cover`, q: 'Where is the open hole?', a: ['by the gate', 'by the lamp', 'by the tree'], spots: [[0.12, 0.56], [0.5, 0.45], [0.92, 0.52]], bad: 'Somebody stepped into the hole in the dark.' },
  cable: { text: (a) => `The ${a} cable in the trench is live`, q: 'Which cable in the trench is live?', a: ['left', 'middle', 'right'], spots: [[0.39, 0.66], [0.45, 0.66], [0.51, 0.66]], bad: 'The wrong cable was moved. It was live.' },
  valve: { text: (a) => `The ${a} valve must stay shut`, q: 'Which valve must stay shut?', a: ['round', 'square', 'long'], spots: [[0.09, 0.66], [0.17, 0.66], [0.25, 0.66]], bad: 'The valve was opened, and the trench filled with water.' },
  marks: { text: (a) => `The ground is checked only up to post ${a}`, q: 'Up to which post is the ground checked?', a: ['2', '4', '6'], spots: [[0.75, 0.6], [0.84, 0.64], [0.93, 0.69]], bad: 'The night shift dug where nobody had checked.' },
  pump: { text: (a) => `The pump must run until ${a}`, q: 'How long must the pump run?', a: ['midnight', '3 o\u2019clock', '6 o\u2019clock'], at: [0.6, 0.82], bad: 'The pump was switched off too early. The trench wall is wet.' },
  digger: { text: (a) => `The digger: its ${a} does not work`, q: 'What does not work on the digger?', a: ['brake', 'horn', 'rear light'], at: [0.74, 0.46], bad: 'The digger was used as if it were fine.' },
  visit: { text: (a) => `The ${a} company comes at night to check its line`, q: 'Who comes at night?', a: ['water', 'gas', 'power'], at: [0.3, 0.44], bad: 'The visitor found a locked gate and went home.' },
};
export const CHAT = ['The tea is in the blue flask', 'The cat sleeps under the desk', 'We won the cricket match', 'The biscuits are finished', 'The radio plays old songs after ten'];
export const TEXT = {
  title: 'Night Shift', goal: 'Tell the next shift what it must know. 20 seconds.', shift: (i) => `Handover ${i + 1} of ${ROUNDS}`, swap: 'Now change roles. ',
  ready: 'Split into two groups. The day shift takes the screen. The night shift turns away.', readyGo: 'We are the day shift', see: 'Remember all this. Tap two things to write on the slip.', write: 'write', written: 'on the slip', seeGo: 'We are ready to talk',
  talk: 'Day shift: tell the night shift now. Only talk. Do not show the screen.', talkGo: 'We have said everything', noise: 'The generator starts! Speak up.', take: 'Time is up. No more talking. Give the screen to the night shift.', takeGo: 'We are the night shift',
  slip: 'On the slip:', empty: 'The slip is empty.', q: (i) => `Question ${i + 1} of ${ASKED}`, none: 'Nobody told us. Call the day shift', right: 'Right', called: 'You called. They were still awake.', wrong: (a) => `It was: ${a}.`, look: 'What arrived, and what was lost?', next: 'Next handover', end: 'See the result',
};
export const WHY = {
  good: 'The important things arrived, because you chose what to say and what to write.',
  called: 'Not everything was told, but you noticed the gap and called instead of guessing.',
  guess: 'Something was lost in the handover, and a guess filled the gap.',
  none: 'The handover was not finished, so the night shift starts without knowing the site.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The morning shift reads the same log and adds two lines.', street: { barrier: true, dark: true } },
    { when: '1 year', text: 'The log book has a fixed page: live, open, shut, not checked.', street: { patches: 1, trees: 1 } },
    { when: '10 years', text: 'An old log explains why one valve was never opened.', street: { patches: 1, trees: 2 } },
  ],
  bad: [
    { when: '1 day', text: 'Both shifts say: "I thought you knew."', street: { dark: true, wet: true, barrier: true } },
    { when: '1 year', text: 'The report lists the cause in one line: not passed on.', street: { patches: 2, barrier: true } },
    { when: '10 years', text: 'The same words appear in three more reports.', street: { patches: 3, cracks: 1 } },
  ],
};
