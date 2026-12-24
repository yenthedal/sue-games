/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about trust in paper. A list that is typed, complete and signed feels like a fact. But each entry was once written by a person, who saw the pipe, copied another list, or guessed. The list itself does not tell you which.',
  picture: `<svg viewBox="0 0 340 150" role="img" aria-label="Three ways to the word seamless in a list: a person saw the pipe, a person copied an older list, a person guessed. In the list all three look alike"><g fill="#f8f1da" stroke="#2a211a" stroke-width="2.5"><path d="M8 12h96v34H8zM8 58h96v34H8zM8 104h96v34H8z"/><path d="M212 34h120v82H212z"/></g><g text-anchor="middle"><text x="56" y="34">saw it</text><text x="56" y="80">copied it</text><text x="56" y="126">guessed</text><text x="272" y="66">Pipe:</text><text x="272" y="90" font-weight="700">seamless</text></g><path d="M108 29l96 38M108 75h96M108 121l96-38" stroke="#5a2420" stroke-width="3" fill="none"/><path d="M194 58l11 9-14 3M196 69l9 6-9 6M191 80l14 3-11 9" stroke="#5a2420" stroke-width="3" fill="none"/></svg>`,
  caption: 'Three very different ways, and one neat word at the end.',
  points: [
    { term: 'Source of an entry', text: 'The note that tells where a word comes from: seen in the ground, taken from an order, copied, or assumed.',
      game: 'The list said “seamless”. No paper on the desk told you who had seen that.', site: 'A column named “source” in the list. If it is missing, ask for it.', pic: 'sourcecol' },
    { term: 'Not known', text: 'An honest entry. It tells the next person that something must be found out.',
      game: 'In the third look you could write “not known”. The clean record looked better, and was worse.', site: 'Lists with a few open fields are often more honest than lists without any.', pic: 'unknown' },
    { term: 'As-built record', text: 'A record of what was really built, made while the trench is open. It can differ from the plan.',
      game: 'The plan and the list spoke about one pipe. The delivery slip spoke about six short pieces.', site: 'Photos with a scale, the numbers of the pieces, and a sketch with the date, taken before the soil goes back.', pic: 'steps' },
    { term: 'Conflict between papers', text: 'Two papers that do not agree are a finding. Do not choose the nicer one.',
      game: 'Your notes had “no seam” and “welded seam” one below the other.', site: 'Keep both papers, write the question on the list, and give it an owner and a date.', pic: 'twosources' },
    { term: 'Checking the thing itself', text: 'Open the ground, or use any repair nearby, to compare the pipe with the record.',
      game: '“Check the pipe itself” cost weeks. The word on the list cost nothing to believe.', site: 'When a trench is open for another reason, take five minutes to look, measure and take a photo.', pic: 'watchhole' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'In 2012 the US regulator reminded pipeline operators that records used for the allowed pressure must be traceable, verifiable and complete.', name: 'US Federal Register, advisory on pipeline records', url: 'https://www.federalregister.gov/documents/2012/05/07/2012-10866/pipeline-safety-verification-of-records' },
    { text: 'The US highway agency describes information that comes only from existing records or memories as the most basic level, and says both are typically unreliable.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
  ],
  factNote: 'These facts are general.',
  checks: [
    { q: 'A record is typed, complete and signed. What do you know now?', options: [['That the pipe is as described', false, 'You know that somebody has filled in and signed a list.'], ['That somebody wrote it. The source is still open', true, 'Ask: who saw it, and when?']] },
    { q: 'You find a gap in a list. What is the best entry?', options: [['The most likely value, so that the list is complete', false, 'In a few years nobody will know that it was a guess.'], ['“Not known”, with your name and the date', true, 'The gap stays visible until somebody has looked.']] },
  ],
  can: ['Ask where an entry comes from.', 'Write “not known” without shame.', 'Use an open trench to check a record.'],
};
