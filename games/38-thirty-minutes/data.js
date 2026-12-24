/** Case facts come only from docs/CASES.md, case 38. The scene before them is invented, and so are its minutes. */
export const SECONDS = 100, HOLE = 4, LAST = 30, SOON = 10, CREEP = 0.08;
export const STEPS = [
  { name: 'First look', note: 'the drill has hit something' },
  { name: 'Second look', note: 'the signs are weak, and the boss is calm' },
  { name: 'Third look', note: 'nobody in the cab has the number' },
];
export const TEXT = {
  title: 'Thirty Minutes', goal: 'Drill the first hole, 4 metres deep.', after: 'Something is wrong. What do you do, and in which order?',
  start: 'You sit in the cab of a drill. Today: twelve holes. This is the first one.', drill: 'Hold to drill', depth: (m) => `${m.toFixed(1)} m`, since: (m) => `${m} min since the jolt`, team: 'Say aloud what you would do first. Then show hands.',
  timeout: 'Nobody has decided, and the minutes go by.',
};
/** What the player notices at each step. */
export const JOLT = [
  'A jolt. The pressure falls. You hear a hiss from the hole.',
  'A short jolt. The pressure is a little low. It may only be a stone.',
  'A jolt. The pressure falls. There is a smell you do not like.',
];
/** min: how long it takes. */
export const ACTS = {
  look: { name: 'Climb down and check it yourself', min: 9, says: ['It hisses. You cannot see a pipe. Now you know no more than before.', 'You see mud, and a few bubbles. You stand there and wait for more.', 'The smell is stronger here. You should not be standing here.'] },
  boss: { name: 'Call the boss', min: 9, says: ['The boss asks: “Are you sure?” You are not sure. The boss will ring back.', 'The boss says: “Do not make a fuss. Look at it first.”', 'The boss is in a meeting. You wait for the call back.'] },
  board: { name: 'Find the number on the site board', min: 3, says: ['', '', 'It is there, half covered by a delivery note. You write it on your hand.'] },
  warn: { name: 'Walk away and call the gas company', min: 2, says: ['“Where exactly? We are coming. Keep everybody away.”', '“Better one call too many. Where are you?”', '“Where exactly? We are coming. Keep everybody away.”'] },
  clear: { name: 'Stop the engines, get everybody away', min: 3, says: ['It becomes quiet. People grumble, but they go.', 'Some people laugh about it. They go.', 'It becomes quiet. People grumble, but they go.'] },
};
export const CASE = {
  place: 'Daegu, South Korea', date: '28 April 1995',
  facts: [
    'Drilling at a building site pierced a city gas pipe.',
    'Gas travelled through a sewer into a subway construction site and exploded.',
    '101 people died, including 42 students of one school.',
    'The gas company was reportedly told about 30 minutes after the damage.',
  ],
  similar: 'A similar choice was made in Daegu, 1995.', different: 'In Daegu, 1995, it went another way.',
  basis: 'This comparison looks only at how soon the gas company was told. The time in Daegu is a reported one.',
  why: 'Gas moves on while people are still finding out what happened, so the call must come before the certainty.',
  note: 'Simplified for learning. The scene you played was invented. The disaster had more than one cause.',
  sources: [
    { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/1995_Daegu_gas_explosions' },
    { name: 'Study of disasters in Korea, PubMed Central', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7123863/' },
  ],
};
export const LINE = (m) => (m === null ? 'You did not call the gas company in these thirty minutes.' : `You called the gas company after about ${m} minutes.`);
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.',
  note: 'This is our interpretation, not a proven alternative. The drawing is not the real site.',
  points: [
    { id: 'mark', when: 'Before the drill arrives', change: 'Ask who has pipes here, and let them mark the ground', effect: 'The hole could have been moved to a place beside the pipe.' },
    { id: 'hand', when: 'Before the first hole', change: 'Dig the first part by hand', effect: 'The pipe might have been seen by a person before the drill reached it.' },
    { id: 'plan', when: 'On the first morning', change: 'Agree on one rule: whoever feels a jolt stops, clears and calls', effect: 'Nobody would have needed permission or certainty. The people in the open pit might have been warned earlier.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'If something hisses on your site tomorrow, who calls whom, and is the number in your pocket?', stay: 'Take a moment. If you are in a group, let each person say the number, or say that they do not have it.' };
