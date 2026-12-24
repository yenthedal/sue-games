/** All numbers here are game values, invented for play. */
export const SECONDS = 150, DAYS = 5, MAX = 6, SHOW = 6.5;
/** lines: lines in the way each day. target: metres that the office expects each day. */
export const STEPS = [
  { name: 'Normal', note: 'six coins for the crew, five days', coins: 6, lines: 3, target: 7 },
  { name: 'A twist', note: 'more lines in the ground', coins: 6, lines: 4, target: 7 },
  { name: 'Expert', note: 'only five coins, and a higher target', coins: 5, lines: 4, target: 8 },
];
export const JARS = {
  metres: ['Metres', 'per metre dug'], look: ['Looking', 'checking first'], tell: ['Telling', 'saying it aloud'], clean: ['No accidents', 'no bad report'],
};
export const TEXT = {
  title: 'Overtime', goal: 'You cannot tell the crew what to do. You can only choose what to pay for.', day: (n) => `Day ${n} of ${DAYS}`, coins: (n) => (n ? `${n} ${n === 1 ? 'coin' : 'coins'} left` : 'all coins placed'), start: 'Start the day', place: 'Place all coins', old: 'This is the old rule: all for metres. Try it, or change it.', metres: 'Metres today', known: 'Hits that you know of', came: 'Old damage that came up', target: 'Expected', next: 'Next day', end: 'Pay day', less: 'one less', more: 'one more',
  found: ['Stop! Something is here. By hand now.', 'A line! Good. That is a coin for looking.'], hit: ['Crash. We say it honestly: we hit it.', 'It broke. I phone the office now.'], hidden: ['Quick, soil on it. Nobody saw that.', 'What pipe? I see no pipe.'], stone: ['A very suspicious stone! One coin, please.', 'We checked the spoon. The spoon is safe.'], paper: ['Report 41: the tea was too cold.', 'Report 17: it is Tuesday.'], run: ['Faster! Each metre is a coin!', 'No time to look. Metres, metres!'], late: 'The road sinks! There was something under the soil.', calm: ['Good pace. Good eyes.', 'Steady, steady.'],
};
export const WHY = {
  mix: 'You paid for metres, for looking and for telling, so careful work was no longer a loss for the crew.',
  metres: 'The crew was paid only for speed, so speed is what you got, and the lines were in the way.',
  hidden: 'A reward for "no accidents" did not stop accidents. It stopped the reports, and the damage came up later.',
  slow: 'Nobody was hurt, but so little was dug that the street stays open for weeks more.',
  half: 'The crew was not careless. The coins still made it cheaper to dig on than to stop and look.',
  none: 'No day was worked, so nobody knows yet what your rule does.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The crew shows you a pipe that is on no plan. They are proud of it.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'Other sites copy your three jars.', street: { trees: 2 } },
    { when: '10 years', text: 'Nobody remembers that metres were once the only thing that paid.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'A record in metres. A small lake at metre forty.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The road sinks at each place where nobody said anything.', street: { sag: true, patches: 3 } },
    { when: '10 years', text: 'The crew has changed four times. The rule has not.', street: { patches: 5, cracks: 3 } },
  ],
};
