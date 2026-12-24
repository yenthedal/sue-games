/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 75;
export const KNOCK = 1.1, CALL = 2.2, MISS_COST = 5;
export const STEPS = [
  { name: 'Normal', note: 'four doors, and everyone is at home', doors: 4, lines: 2, sure: false, away: 0 },
  { name: 'A twist', note: 'somebody says there is no need to ask the others', doors: 5, lines: 3, sure: true, away: 0 },
  { name: 'Expert', note: 'six doors, a wrong promise, and somebody is out', doors: 6, lines: 4, sure: true, away: 1 },
];
export const LINES = {
  water: { name: 'water', yes: 'Yes, my water pipe goes under here. Thank you for asking!' },
  gas: { name: 'gas', yes: 'Careful! My gas pipe is right there.' },
  power: { name: 'power', yes: 'My power cable crosses here. I will show you.' },
  net: { name: 'internet', yes: 'My internet line! Please do not cut it, I have an exam.' },
};
export const DECOR = ['pots', 'cycle', 'broom', 'bucket'];
export const MOTIFS = ['lotus', 'boat', 'lamp', 'mango', 'umbrella', 'key'];
export const TEXT = {
  title: 'Knock Knock', goal: 'Ask everyone who has a line in the ground. Then dig.', dig: 'Dig now',
  no: ['Nothing of mine is in the ground. But thank you for asking.', 'Not me! Have you tried next door?', 'Only my flowers live down there.'],
  sure: (n) => `Only my ${n} is here. No need to ask anyone else!`, note: 'A note on the door: “I am out. Please call me.” Tap again to call.', call: (n) => `“Hello? Yes, my ${n} line is there. Wait for my drawing!”`,
  clean: 'All asked, all safe.', miss: (l) => `Nobody asked about the ${l}!`, asked: 'You have already asked here.',
};
export const WHY = {
  asked: 'You looked for every line going into the ground and asked each owner, so nobody had a surprise.',
  one: 'One person was sure that nobody else had a line here, but people know only their own.',
  hasty: 'You dug before everybody was asked, so you met lines that nobody had told you about.',
  none: 'The hole was never dug, because the lane was not finished in time.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The hole is closed. Everybody still has water, light and internet.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The names and numbers hang on a list at the corner shop.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'New people live there. Their names are on the list too.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Half the lane is dark. Everybody is at your door now.', street: { patches: 1, dark: true, barrier: true, shut: 2, trees: 2 } },
    { when: '1 year', text: 'They still talk about it at every wedding.', street: { patches: 2, cracks: 1, trees: 2 } },
    { when: '10 years', text: 'The next digger asks one door, and stops there.', street: { patches: 4, cracks: 2, dark: true, trees: 1 } },
  ],
};
