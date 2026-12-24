/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const SHOPS = 5, ROWS = 5;
export const TAKES = { peek: 1, dig: 0.5, under: 1.7, broken: 2.2 };   // seconds
export const STEPS = [
  { name: 'Normal', note: 'one cable feeds all the shops. Two covers show its way', lines: 1, covers: 2, old: 0 },
  { name: 'A twist', note: 'a cable from the left and a pipe from the right', lines: 2, covers: 1, old: 0 },
  { name: 'Expert', note: 'few covers, and an old empty pipe to fool you', lines: 2, covers: 1, old: 1 },
];
export const LINES = { power: { name: 'cable', dark: 'without light' }, water: { name: 'pipe', dark: 'without water' }, old: { name: 'old empty pipe' } };
export const TEXT = {
  title: 'Ice Cream Street', goal: 'Bring the new pipe to the shop with the flag. Keep all the shops open.',
  acts: [['peek', 'Peek', 'look first'], ['dig', 'Dig', 'fast'], ['under', 'Go under', 'slow, safe']],
  cut: (n, k) => `Oh no! ${n === 5 ? 'The whole street is' : `${n} ${n === 1 ? 'shop is' : 'shops are'}`} ${LINES[k].dark}!`, oldCut: 'Only an old empty pipe. Lucky!', done: ['Kulfi for everyone!', 'New pipe, happy shops.', 'Nothing melted!'], melted: (n) => `${n} ${n === 1 ? 'shop' : 'shops'} melted for one new pipe.`,
  see: (k) => ({ power: 'A cable! It feeds many shops.', water: 'A pipe! It feeds many shops.', old: 'An old empty pipe. It feeds nobody.' }[k] || 'Only soil here.'),
};
export const WHY = {
  kept: 'You looked before you dug and went under the shared line, so one new pipe closed nobody’s shop.',
  many: 'The line you cut did not belong to one shop. It fed everybody further down the street.',
  slow: 'You kept the street safe but looked at every single tile. The covers already told you where to look.',
  none: 'The new pipe did not reach a shop in time.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The new shop opens. Nobody else even noticed your work.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The way of the cable is on a drawing, with a note: “feeds five shops”.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'The street has ten shops now, and still one drawing for all.', street: { patches: 2, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The street smells of sour milk. One shop paid you, and five are angry.', street: { patches: 2, dark: true, shut: 3, trees: 2 } },
    { when: '1 year', text: 'Two shops never opened again after the bad week.', street: { patches: 3, cracks: 1, shut: 2, trees: 2 } },
    { when: '10 years', text: 'People say, “This used to be Ice Cream Street.”', street: { patches: 4, cracks: 3, shut: 4, sag: true, trees: 1 } },
  ],
};
