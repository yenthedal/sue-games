/** Case facts come only from docs/CASES.md, case 41. The scene before them is invented. */
export const SECONDS = 100;
export const STEPS = [
  { name: 'First look', note: 'flags and an old drawing' },
  { name: 'Second look', note: 'the flags are new, the drawing is old' },
  { name: 'Third look', note: 'the drawing is torn, and the welders wait' },
];
export const PATHS = [['first'], ['first', 'doubt'], ['first', 'welders']];
/** Where the old drawing lies at the start, as part of the picture. 0, 0 is the right place. */
export const START = { x: 0.24, y: 0.3 }, SNAP = 0.075;
export const TEXT = {
  title: 'The Missing Bend', goal: 'Drag the old drawing onto the field. Then decide: dig on, or stop?', lay: 'Lay the old drawing on the field', laid: 'The corners fit. Look at the line near the tree.', torn: 'The corners fit. The part near the tree is torn off, but the line has begun to turn.', off: 'Take the drawing away', on: 'Lay it down again', team: 'One of you speaks for the flags, one for the drawing. Then vote.', timeout: 'Nobody decides, so the digger goes on along the flags.', trench: 'your trench', flags: 'flags: fuel line', corner: 'corner',
};
export const ASKS = {
  first: { text: 'You dig a trench for a new water pipe. Flags show a fuel line beside it. They run straight, past the tree.', options: [{ text: 'Stop here and have the line confirmed', next: true }, { text: 'Dig on. The flags are clear', next: false }] },
  doubt: { text: 'You call the office. “The flags are from this week. The drawing is thirty years old. Trust the new one.”', options: [{ text: 'They do not agree. Dig a hole by hand to see', next: true }, { text: 'New is better. Dig on', next: false }] },
  welders: { text: 'Welders stand at the trench and wait. The owner of the fuel line can come in two hours.', options: [{ text: 'Wait the two hours', next: true }, { text: 'Go on slowly. Somebody can watch the bucket', next: false }] },
};
export const CASE = {
  place: 'Walnut Creek, USA', date: '9 November 2004',
  facts: [
    'An excavator on a water pipeline project punctured a fuel pipeline.',
    'Welding nearby ignited the fuel. Five workers died and four were seriously injured.',
    'The state safety agency found that a bend in the pipeline had not been marked.',
    'Several companies were cited.',
  ],
  similar: 'A similar choice was made in Walnut Creek, 2004.', different: 'In Walnut Creek, 2004, it went another way.',
  basis: 'We do not know what the crew there knew or saw. The comparison is only about digging next to a line whose bend was not marked.',
  why: 'Marks show what somebody has found, and a gap or a straight line between marks can hide a bend.',
  note: 'Simplified for learning. The scene you played was invented, also the old drawing and the tree.',
  sources: [
    { name: 'EHS Today', url: 'https://www.ehstoday.com/archive/article/21913566/cal-osha-gas-explosion-that-killed-5-was-completely-preventable' },
    { name: 'Center for Progressive Reform', url: 'https://progressivereform.org/?p=15116' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real site.',
  points: [
    { id: 'bend', when: 'When the line is marked', change: 'Mark each bend, and put the flags close together there', effect: 'The turn could have been seen by everybody, also by those without a drawing.' },
    { id: 'walk', when: 'On the morning before digging', change: 'Walk along the line together, with drawing and flags', effect: 'A difference between paper and ground might have come up while the machine was still quiet.' },
    { id: 'hole', when: 'Before the machine comes near', change: 'Dig small holes by hand to see the line itself', effect: 'The holes could have shown that the line was not where the flags said.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'When did the marks and the drawing disagree on your site, and which one did you believe?', stay: 'Take a moment. If you are in a group, let each person tell one example.' };
