/** Case facts come only from docs/CASES.md, case 40. The scene before them is invented. */
export const SECONDS = 100, POST = 0.62;
export const STEPS = [
  { name: 'First look', note: 'the last strip of a car park' },
  { name: 'Second look', note: 'the answer comes tomorrow' },
  { name: 'Third look', note: 'the ground looks free' },
];
export const PATHS = [['first'], ['first', 'waiting'], ['gone', 'waiting']];
export const TEXT = {
  title: 'The Car Park', goal: 'Drive the machine and finish the last strip.', judge: 'The machine stands still. Decide how to go on.', start: 'Your machine mixes the soil so that cars can stand on it. One strip is left. Opening is on Friday.', drive: 'Hold to drive',
  team: 'Hear all three sides first. Then show hands.', timeout: 'Nobody decides, so the machine drives on.', on: 'The strip is finished. Nothing happens.', stop: 'The machine stays where it is.', old: 'ground level last year',
};
export const LOOK = [
  { id: 'plan', name: 'Drawing', text: 'The drawing is some years old. It says: gas pipeline, deep under the field.' },
  { id: 'soil', name: 'Ground', text: 'Last winter much soil was taken away here to make it flat. Nobody wrote down how much.' },
  { id: 'boss', name: 'Radio', text: '“Bigger machines than yours have been here all year. The tar crew is right behind you.”' },
];
export const ASKS = {
  first: { text: 'A yellow post stands in the strip. It marks a gas pipeline. The heavy digging was finished months ago.', options: [{ text: 'Stop. Ask how deep the pipeline lies today', next: true }, { text: 'Take the post out and finish the strip', next: false }] },
  waiting: { text: 'The pipeline operator can send somebody tomorrow at nine. The tar crew is paid today.', options: [{ text: 'Leave this strip until tomorrow', next: true }, { text: 'Mix less deep and go on slowly', next: false }] },
  gone: { text: 'The way is free. There is only a small patch of fresh soil, as if something had been pulled out.', options: [{ text: 'Ask what stood here, and wait for the answer', next: true }, { text: 'Drive on. Nothing is in the way', next: false }] },
};
export const CASE = {
  place: 'Ghislenghien, Belgium', date: '30 July 2004',
  facts: [
    'A high-pressure gas pipeline ruptured after earlier damage from construction work.',
    '24 people died and 132 were injured, many of them emergency responders.',
    'The UK safety regulator says that the damage probably came from a soil stabilising machine during the last stages of a car park project.',
    'Accounts differ on the machine, and on whether earlier damage had been reported. Court findings on responsibility also changed over time.',
  ],
  similar: 'A similar choice was made in Ghislenghien, 2004.', different: 'In Ghislenghien, 2004, it went another way.',
  basis: 'We do not know who decided what there, and this page blames nobody. The comparison is only about one thing: a machine worked close to the pipeline in the last stages.',
  why: 'The ground can change during a project, so a pipe that was deep at the start may not be deep at the end.',
  note: 'Simplified for learning. The scene you played was invented, also the post and the removed soil.',
  sources: [
    { name: 'UK Health and Safety Executive', url: 'https://www.hse.gov.uk/pipelines/ukopa.htm' },
    { name: 'French accident database ARIA, no. 27681', url: 'https://www.aria.developpement-durable.gouv.fr/wp-content/files_mf/A27681_ips27681_002.pdf' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real site.',
  points: [
    { id: 'depth', when: 'After the ground is levelled', change: 'Measure again how deep the pipeline lies, and write it on the drawing', effect: 'Everybody who came later could have seen how little soil was left.' },
    { id: 'strip', when: 'Before the last machines come', change: 'Keep the strip above the pipeline closed until the operator agrees', effect: 'No machine would have worked there by habit, not even on the last day.' },
    { id: 'tell', when: 'At the first touch', change: 'Report every touch at once, without fear of blame', effect: 'The pipeline could have been checked, and the pressure lowered, before the metal gave way.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'Which job on your site is “only the surface”, and what lies under it?', stay: 'Take a moment. If you are in a group, let each person name one late, small job near a line.' };
