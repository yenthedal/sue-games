/** Case facts come only from docs/CASES.md, case 37. The scene before them is invented. */
export const SECONDS = 90;

export const STEPS = [
  { name: 'First look', note: 'one decision' },
  { name: 'Second look', note: 'you call, and nobody answers' },
  { name: 'Third look', note: 'somebody thinks it is already done' },
];

export const TEXT = {
  title: 'The Water Repair',
  goal: 'Water is running down the street. Decide what to do first.',
  scene: 'A water pipe has burst. You lead the repair crew. A gas company also has pipes in this area.',
  team: 'Hear each side first. Then show hands and tap the choice of the majority.',
  timeout: 'No decision was made, so the crew began.',
};

export const LOOK = [
  { id: 'phone', name: 'Messages', text: 'Homes here have had no water since morning. The calls keep coming.' },
  { id: 'crew', name: 'Crew', text: 'The crew and the digger are ready. Other repairs are waiting for them.' },
  { id: 'plan', name: 'Drawing', text: 'It shows the water pipe only. Nothing about anyone else’s pipes.' },
];

/** Decision points. `tell` is where each answer leads: true or false ends the scene. */
export const ASKS = {
  first: { text: TEXT.scene, options: [{ text: 'Tell the gas company first', next: true }, { text: 'Start the urgent repair', next: false }] },
  noAnswer: { text: 'You call the gas company. It rings and rings. The street is watching.', options: [{ text: 'Keep the crew waiting and try again', next: true }, { text: 'Begin now and call later', next: false }] },
  hearsay: { text: 'Before you call, someone in the crew says: “I think they were told.” No name, no time.', options: [{ text: 'Find out who was told, and when', next: true }, { text: 'Take it as told and begin', next: false }] },
};

export const CASE = {
  place: 'Bengaluru, India',
  date: '16 March 2023',
  facts: [
    'In HSR Layout, a water board crew was digging for a repair. The digging damaged a gas pipeline.',
    'Leaking gas led to explosions in nearby homes. People were injured.',
    'The gas company said it had not been informed before the digging. This is one side’s statement.',
  ],
  similar: 'A similar choice was made in Bengaluru, 2023.',
  different: 'In Bengaluru, 2023, it went another way.',
  basis: 'This comparison rests on the gas company’s statement.',
  why: 'A crew can only avoid a pipe it knows about, and the people who know are the ones who own it.',
  note: 'Simplified for learning. The scene you played was invented. These facts come from news reports.',
  sources: [
    { name: 'The News Minute', url: 'https://www.thenewsminute.com/article/two-injured-bengaluru-hsr-layout-underground-gas-pipe-explodes-174642' },
    { name: 'Deccan Herald', url: 'https://www.deccanherald.com/amp/city/bengaluru-infrastructure/after-pipeline-blast-gail-slams-bwssb-1201198.html' },
  ],
};

export const REWIND = {
  title: 'What could have helped',
  lead: 'Go back to one moment and change it.',
  note: 'This is our interpretation, not a proven alternative. The drawing is not the real site.',
  points: [
    { id: 'before', when: 'Long before the leak', change: 'The two utilities share drawings and keep a number to call', effect: 'The crew could have known whose pipe was near, and whom to ring, before anything burst.' },
    { id: 'call', when: 'Before the road is opened', change: 'One call, and the gas company marks its pipe on the road', effect: 'The digger could have started with the gas pipe already marked.' },
    { id: 'hand', when: 'At the first scoop', change: 'Open a small hole by hand to look before using the machine', effect: 'The pipe might have been seen before a machine reached it.' },
  ],
};

export const NOW = { title: 'Then and now', question: 'On your own site, who else has something under the road, and do you have their number?', stay: 'Take a moment. If you are in a group, let each person answer.' };
