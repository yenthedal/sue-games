export const LEARN = {
  about: 'You worked with a drawing that was true once. Drawings of buried pipes grow old in the same way: the street changes, and the paper does not.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Left: a drawing measures a pipe from the road edge. Right: the road was widened, so the same measurement points to the wrong place">
    <path d="M0 0h340v190H0z" fill="#cfd6a2"/><path d="M168 0v190" stroke="#4a2a14" stroke-width="2"/>
    <path d="M40 30h74v120H40zM222 30h108v120H222z" fill="#e2cb9b" stroke="#4a2a14" stroke-width="2"/><path d="M88 30v120" stroke="#2f6a4f" stroke-width="6"/><path d="M304 30v120" stroke="#2f6a4f" stroke-width="6"/><path d="M270 30v120" stroke="#b3240f" stroke-width="4" stroke-dasharray="8 6"/>
    <path d="M42 90h42m-8-6l8 6-8 6M224 90h42m-8-6l8 6-8 6" fill="none" stroke="#4a2a14" stroke-width="3"/>
    <g text-anchor="middle" font-weight="700"><text x="80" y="20">when it was drawn</text><text x="256" y="20">road made wider</text><text x="66" y="80">3 m</text><text x="246" y="80">3 m</text><text x="256" y="172">red: drawing, green: pipe</text></g></svg>`,
  caption: 'Same drawing, same measurement, wrong place, because the edge it was measured from has moved.',
  points: [
    { term: 'Utility records', text: 'Drawings, lists and memories of what was buried. In the quality levels of a survey this is level D, the lowest.',
      game: 'Grandpa’s map was your record. It was useful, but not enough by itself.', site: 'Paper rolls, scans and files from many owners, in different scales and from different years.', pic: 'records' },
    { term: 'Reference point', text: 'The thing a measurement starts from, such as a kerb, a wall or a pole. If it moves, every measurement from it is wrong.',
      game: 'The well, the tree and the shrine were reference points. Some had moved, so they pulled the X with them.', site: 'A note such as “1 metre from the kerb” is only as good as the kerb. Ask if the road was widened.', pic: 'kerb' },
    { term: 'Drift between record and ground', text: 'Pipes are moved during building, repairs are not drawn, and old lines are removed but stay on paper.',
      game: 'The map did not say that anything had changed. You had to look at the street.', site: 'A crew finds a pipe a little to one side, a second pipe nobody drew, or nothing at all.', pic: 'drift' },
    { term: 'Walk the site', text: 'Compare the record with the covers, poles and valves you can see. This lifts the information to quality level C.',
      game: 'Tapping a landmark told you if it was old or new. That was your site walk.', site: 'Someone walks with the drawing in hand, ticks what matches, and circles what does not.', pic: 'walk' },
    { term: 'Fixed coordinates', text: 'A position measured in a map system, not from a tree. It can be found again even when the street changes.',
      game: 'If the map had carried real coordinates, you would not have needed the well at all.', site: 'A surveyor measures the open pipe with a satellite receiver or a total station and stores the numbers.', pic: 'measure' },
  ],
  facts: [
    { text: 'The US highway agency describes information that comes only from existing records or memories as the most basic level, and says both are typically unreliable.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
    { text: 'A study for the same agency found that drawings often do not show what was really built, and that removed lines often stay on the drawing.', name: 'FHWA, Purdue University study', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
  ],
  checks: [
    { q: 'A drawing says, “Pipe 1 metre from the kerb.” The road was widened last year. What do you do?', options: [['Measure 1 metre from today’s kerb', false, 'Today’s kerb is not the one the drawing means.'], ['Find out where the old kerb was, then check with an instrument', true, 'The reference point moved. The pipe probably did not.'], ['Throw the drawing away', false, 'It still tells you that a pipe is there, and roughly where.']] },
    { q: 'Two landmarks agree with the drawing and two do not. Whom do you trust first?', options: [['The ones that show signs of having stayed in place', true, 'Age, wear and old photos show which points can still be used.'], ['The newest ones, they are in better condition', false, 'New things were built or moved after the drawing was made.']] },
  ],
  can: ['Explain why an old drawing can be honest and still wrong.', 'Ask what a measurement was measured from.', 'Compare a drawing with the street before trusting it.'],
};
