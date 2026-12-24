export const LEARN = {
  about: 'You followed one pipe through its life. What is learned, measured and shared while a trench is open decides how hard every later job will be.',
  picture: `<svg viewBox="0 0 340 214" role="img" aria-label="A loop: survey, design space, record, share, then the next dig starts from known ground">
    <path d="M170 34a74 74 0 1 1-.1 0" fill="none" stroke="#cf5a3c" stroke-width="5"/><path d="M231 65L216 57L224 50zM219 164L226 149L234 156zM109 151L124 159L116 166zM121 52L114 67L106 60z" fill="#cf5a3c"/>
    <g fill="#fffdf2" stroke="#24402f" stroke-width="2"><path d="M120 12h100v36H120zM232 90h100v36H232zM120 166h100v36H120zM8 90h100v36H8z"/></g>
    <g text-anchor="middle"><text x="170" y="35" font-weight="700">1 survey</text><text x="282" y="113" font-weight="700">2 give space</text><text x="170" y="189" font-weight="700">3 record</text><text x="58" y="113" font-weight="700">4 share</text><text x="170" y="103">the next dig</text><text x="170" y="120">starts here</text></g></svg>`,
  caption: 'Four habits in a loop. Break one, and the next team starts from a guess again.',
  points: [
    { term: 'As-built record', text: 'A drawing or file of what was really built, measured before the trench is closed. The design shows only what was intended.',
      game: 'You chose between “measure it” and “close it tonight”. In year 4, that decided between one hole and three.',
      site: 'A surveyor holds a pole on the new pipe while the trench is still open, and stores its position and depth.', pic: 'measure' },
    { term: 'Utility corridor', text: 'Space planned for each service, so that one can be reached without moving the others.',
      game: '“Its own clear lane” cost more on the day. In year 8, there was room to replace a joint in one morning.',
      site: 'On the drawing, each service has its own strip along the road. In the trench, you can reach one without touching the next.', pic: 'lanes' },
    { term: 'Clearance', text: 'The gap kept between lines. The required distance depends on the utility, the owner and the country, so check the owner’s rules.',
      game: '“The nearest gap between the others” was free, but in year 8 three pipes had to be moved to reach one.',
      site: 'The gap is measured with a tape before the trench is filled, and compared with the owners’ rules.', pic: 'gap' },
    { term: 'Whole-life cost', text: 'The price of building plus every later repair, cut and closure. The cheapest trench is not always the cheapest street.',
      game: 'Each quick choice was free on the day, then came back once in the ten years.',
      site: 'You can read it on the road: patch on patch, sunken strips and cracks where the same place was opened again.', pic: 'patches' },
    { term: 'Shared records', text: 'A record locked in one office cannot warn another company. Shared maps can.',
      game: '“Into our own cupboard” meant that in year 6 the cable company knew nothing and cut your pipe.',
      site: 'A shared map shows each utility as its own layer, with valves and depths that a crew can open on site.', pic: 'map' },
  ],
  facts: [
    { text: 'There is now a standard for this. ASCE 75-22 describes what to record about utilities, mainly when they are newly installed or exposed.', name: 'American Society of Civil Engineers', url: 'https://www.asce.org/publications-and-news/civil-engineering-source/society-news/article/2022/07/newly-updated-asce-38-22-utility-engineering-standard-and-new-companion-standard-asce-75-22-now-available' },
    { text: 'In a US study of 71 highway projects, better utility data cost about 0.5% of construction and saved about 1.9%. It dates from 1999 and gives an average, not a promise.', name: 'FHWA, Purdue University study', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
    { text: 'In 2023 the Indian state of Nagaland required utility owners to map their buried lines, with coordinates, on the national PM GatiShakti platform.', name: 'Government of Nagaland notification', url: 'https://nagaland.gov.in/storage/PostFiles/CBuD%20Notification%20(1).pdf' },
  ],
  checks: [
    { q: 'When is the best time to measure a new pipe?', options: [['Before the trench is closed', true, 'The pipe is in plain view. Later, someone must search for it again.'], ['After the road has reopened', false, 'It is buried by then, and every measurement is a guess or a new hole.'], ['When it first needs repair', false, 'That is when the record is needed, not when it should be made.']] },
    { q: 'The design drawing shows the pipe on the left. The crew had to move it right. Which one should the city keep?', options: [['The design drawing', false, 'It shows the plan. The next digger would trust the wrong side.'], ['The as-built record', true, 'It shows where the pipe really is.']] },
  ],
  can: ['Tell a design drawing from an as-built record.', 'Explain who pays when a record is missing.', 'Name the one thing to do before any trench is closed.'],
};
