/** Case facts come only from docs/CASES.md, case 42. The scene and all papers before them are invented. */
export const SECONDS = 110;
export const STEPS = [
  { name: 'First look', note: 'two papers do not agree' },
  { name: 'Second look', note: 'only a hint, and checking costs a lot' },
  { name: 'Third look', note: 'nothing is wrong, but something is missing' },
];
export const PATHS = [['first'], ['first', 'cost'], ['missing', 'cost']];
export const TEXT = {
  title: 'What the File Says', goal: 'Read the papers. Then stamp the record.', start: 'Tap a paper to read it.', notes: 'Your notes', team: 'Each person reads one paper aloud. Then vote on the stamp.', timeout: 'It is five o’clock. The record goes out as it is.', down: 'Tap the paper again to put it back.', yes: 'ACCEPTED', no: 'CHECK THE PIPE',
};
/** Where each paper lies on the desk, in percent, and its angle. */
export const PLACE = { list: [3, 5, 29, 46, -4], map: [36, 3, 30, 44, 2], slip: [69, 7, 28, 42, 5], photo: [14, 52, 32, 43, 3], memo: [55, 53, 30, 40, -3] };
/** Papers for each step: what they show, and what you write down. */
export const PAPERS = {
  list: { kind: 'typed', name: 'Pipe list', body: ['Section 12', 'Pipe: seamless', 'Wall: good', 'Checked: yes', 'Signed: yes'], note: 'The pipe has no seam.' },
  map: { kind: 'map', name: 'Map card', body: ['Section 12', 'Moved to this street when the houses came.', 'Pieces: see delivery slip'], note: 'The line was moved once, and new pieces were put in.' },
  slip: [
    { kind: 'slip', name: 'Delivery slip', body: ['For Section 12:', '6 short pieces', 'from the old store', 'with welded seam'], note: 'Six short pieces, with a welded seam.' },
    { kind: 'slip', name: 'Delivery slip', body: ['For Section 12:', '6 short pieces', 'from the old store', 'w . . . . . . . m', '(water stain)'], note: 'Six short pieces from the old store. The rest cannot be read.' },
    { kind: 'slip', name: 'Delivery slip', body: ['For Section 12:', 'see other file.', '', 'No other file is here.'], note: 'It points to another file. Nobody has that file.' },
  ],
  photo: [
    { kind: 'photo', name: 'Photo', body: 'plain', note: 'Six short pieces in an open trench.' },
    { kind: 'photo', name: 'Photo', body: 'seam', note: 'A thin line runs along the pipe. A scratch, or a seam?' },
    { kind: 'photo', name: 'Photo', body: 'fog', note: 'Only fog and a shovel. The pipe cannot be seen.' },
  ],
  memo: { kind: 'note', name: 'Note', body: ['I need the record at five.', 'This line has worked for many years.', 'Thank you!'], note: 'It is needed at five. The line has always worked.' },
};
export const ASKS = {
  first: { text: 'The office wants to run the line at its full pressure. The record says that the pipe is seamless.', options: [{ text: 'Check the pipe itself', next: true }, { text: 'Accept the record', next: false }] },
  cost: { text: 'To check means an open street and lower pressure for weeks. “For one word in an old list?”', options: [{ text: 'Yes. We do not know what is in the ground', next: true }, { text: 'Accept it, with a small question mark', next: false }] },
  missing: { text: 'The record is complete and clean. You only cannot find out where the word “seamless” comes from.', options: [{ text: 'Write “not known” and check the pipe', next: true }, { text: 'Accept the record. Nothing speaks against it', next: false }] },
};
export const CASE = {
  place: 'San Bruno, USA', date: '9 September 2010',
  facts: [
    'A gas transmission pipeline ruptured in a neighbourhood. Eight people died and 38 homes were destroyed.',
    'The operator’s records listed the pipe as seamless. It had welded seams.',
    'The probable cause includes poor quality control when the line was moved in 1956.',
    'This was not a digging accident.',
  ],
  similar: 'A similar choice was made in San Bruno, 2010.', different: 'In San Bruno, 2010, it went another way.',
  basis: 'The comparison is only about one thing: a wrong word stood in the record. We do not know who saw it or had doubts.',
  why: 'A neat record shows that somebody wrote it neatly. It does not show that somebody looked at the pipe.',
  note: 'Simplified for learning. The scene and the papers were invented. The case had several causes.',
  sources: [
    { name: 'US National Transportation Safety Board, investigation page', url: 'https://www.ntsb.gov/investigations/pages/dca10mp008.aspx' },
    { name: 'US National Transportation Safety Board, report summary', url: 'https://webarchive.library.unt.edu/web/20121014020133/http:/www.ntsb.gov/investigations/summary/PAR1101.html' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real pipe.',
  points: [
    { id: 'day', when: 'On the day the pipe is laid', change: 'Write down what is really there, with photos of each piece', effect: 'The seams could have been in the record from the first day.' },
    { id: 'source', when: 'When the list is typed', change: 'Write next to each word where it comes from', effect: 'A word without a source could have been seen as an open question.' },
    { id: 'look', when: 'Whenever the ground is open', change: 'Compare the pipe with the record, and correct the record', effect: 'A chance look, during any other repair, might have shown the seam.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'Which entry in your records do you trust only because it looks neat?', stay: 'Take a moment. If you are in a group, let each person name one record that they would like to check.' };
