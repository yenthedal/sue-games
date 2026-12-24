/** Case facts come only from docs/CASES.md, case 39. The scene before them is invented. */
export const SECONDS = 110;
export const STEPS = [
  { name: 'First look', note: 'three marks, two digs' },
  { name: 'Second look', note: 'the report calls one mark harmless' },
  { name: 'Third look', note: 'one dig only' },
];
export const DIGS = [2, 2, 1];
export const TEXT = {
  title: 'Five Years Quiet', goal: 'Pull the tool through the pipe and look for marks.', judge: 'Three marks. Choose which ones to dig up and check.', start: 'An inspection tool travels inside a fuel pipe. It draws a line when the wall is not smooth.', drag: 'Drag the tool to the right', pull: 'Pull the tool', works: 'Show old building work', worksOn: 'Hide old building work', dig: 'Dig and check', note: 'Note it, move on', none: 'No digs left. The road crew has other work.', left: (n) => `${n} ${n === 1 ? 'dig' : 'digs'} left`, done: 'Send the plan', mark: (n) => `Mark ${n}`, open: 'Decide on every mark first.', team: 'Give each mark to one person. Each speaks for it. Then vote.', timeout: 'No plan was sent, so the marks were noted and nobody dug.', oldwork: 'building work, 5 years ago',
};
/** old: the mark that lies under the old building work. */
export const MARKS = {
  weld: { text: 'A small, even bump at a joint. It was there in the last inspection too.', wave: 'even' },
  thin: { text: 'The wall is a little thinner here, on the underside. It grows slowly and is measured each time.', wave: 'low' },
  dent: { text: 'An odd mark on top of the pipe. It was not in the older list. The pipe has run quietly for years.', wave: 'sharp' },
};
export const REPORT = ['', 'The report adds: “Probably a measuring error.” There is no name under it.', 'A dig here closes a farm road in harvest time.'];
export const CASE = {
  place: 'Bellingham, USA', date: '10 June 1999',
  facts: [
    'A fuel pipeline ruptured. Three people died.',
    'US investigators listed damage from a 1994 water treatment plant project as part of the probable cause, along with the operator’s inadequate inspection and other failures.',
    'The contractor’s representatives denied causing the damage.',
  ],
  similar: 'A similar choice was made in Bellingham, 1999.', different: 'In Bellingham, 1999, it went another way.',
  basis: 'This comparison looks at one of several causes: inspection that the investigators called inadequate.',
  why: 'A pipe can carry damage from old work for years without a sign, so a quiet pipe is not proof of a sound pipe.',
  note: 'Simplified for learning. The scene you played was invented.',
  sources: [
    { name: 'US National Transportation Safety Board, report PAR-02/02', url: 'https://webarchive.library.unt.edu/eot2008/20090118102036/http://ntsb.gov/Publictn/2002/PAR0202.htm' },
    { name: 'The Herald, Everett', url: 'https://www.heraldnet.com/news/pipeline-damage-in-dispute' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real site.',
  points: [
    { id: 'watch', when: 'On the day of the building work', change: 'Somebody from the pipeline stands next to the digger', effect: 'A touch might have been seen, reported and repaired within days.' },
    { id: 'record', when: 'After the building work', change: 'Write on the pipeline map where other people have dug', effect: 'Whoever reads an odd mark later could have seen at once why it might matter.' },
    { id: 'open', when: 'When the inspection shows a mark', change: 'Open the ground there and look at the pipe', effect: 'The damage might have been found while there was still time to repair it.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'Who has dug near your lines in the last five years, and did anybody look at the pipe afterwards?', stay: 'Take a moment. If you are in a group, let each person name one place.' };
