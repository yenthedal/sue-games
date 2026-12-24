/** Case facts come only from docs/CASES.md, case 43. The scene before them is invented. */
export const SECONDS = 100;
export const STEPS = [
  { name: 'First look', note: 'a pipe in the way' },
  { name: 'Second look', note: 'nobody knows whose pipe it is' },
  { name: 'Third look', note: 'the wall is already closed around it' },
];
export const PATHS = [['first'], ['first', 'owner'], ['late', 'owner']];
export const TEXT = {
  title: 'Inside the Drain', goal: 'Walk through your new drain and look for problems.', judge: 'Something crosses the drain. Decide what to do.', start: 'You build a drain below the road. This part is nearly ready. Take your torch and check it.', walk: 'Hold to walk', aim: 'Move over the picture to point the torch.', shine: 'Look at it closely', team: 'Look together. Then show hands.', timeout: 'Nobody decides. At two the concrete comes, and the work goes on.',
};
export const SEEN = ['There is no name and no number on it. The metal is clean. Drops of water hang below it.', 'No name, no number. It is cold, and wet on the underside.', 'The mortar around it is smooth. The pipe is brown where the wall is damp.'];
export const ASKS = {
  first: { text: 'A pipe runs from wall to wall. It is on none of your drawings. The concrete for the next part comes at two o’clock.', options: [{ text: 'Stop here and find the owner', next: true }, { text: 'Build the drain around it', next: false }] },
  late: { text: 'A pipe runs from wall to wall. Another crew has already closed the wall around it, very neatly. It is on no drawing.', options: [{ text: 'Ask whose pipe this is, and why it is here', next: true }, { text: 'Leave it. The work is neat', next: false }] },
  owner: { text: 'You call three companies. Nobody knows the pipe. “If nobody misses it, it cannot be important.”', options: [{ text: 'Keep it open and report it as unknown, in writing', next: true }, { text: 'Close the wall and go on', next: false }] },
};
export const CASE = {
  place: 'Kaohsiung, Taiwan', date: '31 July 2014',
  facts: [
    'Propene leaked from an underground pipeline and exploded beneath city roads. 32 people died and 321 were injured.',
    'Prosecutors said that the pipe had been enclosed in a drainage culvert for more than 20 years, where damp conditions sped up corrosion.',
    'A city official said that the city had no records of that company’s pipeline.',
  ],
  similar: 'A similar choice was made in Kaohsiung, before 2014.', different: 'In Kaohsiung, before 2014, it went another way.',
  basis: 'This comparison rests on what the prosecutors said. An indictment is not a final finding.',
  why: 'A pipe that is built into another structure is hard to see, hard to protect and easy to forget.',
  note: 'Simplified for learning. The scene you played was invented.',
  sources: [
    { name: 'Taiwan High Prosecutors Office, press text', url: 'https://www.tph.moj.gov.tw/5520/5522/5524/5536/206454/post' },
    { name: 'South China Morning Post', url: 'https://www.scmp.com/news/china/article/1564903/buildings-jumped-kaoshiung-gas-blasts-ripped-roads-residents-recall' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real drain.',
  points: [
    { id: 'move', when: 'While the drain is planned', change: 'Lead the pipe around the drain, or the drain around the pipe', effect: 'The pipe could have stayed in dry soil, where its owner can reach and protect it.' },
    { id: 'record', when: 'On the day somebody finds the pipe', change: 'Write it on the city map, with owner, content and date', effect: 'Later workers and officials could have known what crosses the drain.' },
    { id: 'visit', when: 'In each year after that', change: 'Go in with a torch and look at the metal', effect: 'Rust might have been seen while the wall of the pipe was still thick enough.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'What passes through your drains, ducts and chambers that does not belong there?', stay: 'Take a moment. If you are in a group, let each person name one place where nobody has looked for years.' };
