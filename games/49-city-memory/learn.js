export const LEARN = {
  about: 'A pipe meets many people in its life: those who lay it, repair it, look for it, drill past it and switch it off. Each meeting is an event, and each event is a chance to record something. If nobody uses it, the next team pays to find out what somebody already knew.',
  picture: `<svg viewBox="0 0 340 176" role="img" aria-label="A pipe with three events along its life. At each event a note goes up to the city map"><path d="M0 0h340v176H0z" fill="#123a63"/><path d="M0 92h340v84H0z" fill="#0c2b4c"/><path d="M96 12h148v34H96z" fill="#eaf3f7"/><path d="M0 134h340" stroke="#eaf3f7" stroke-width="20"/><path d="M0 134h340" stroke="#5f8db0" stroke-width="12"/><g stroke="#f0cf96" stroke-width="3" fill="none"><path d="M56 118V74l62-22M170 118V52M284 118V74l-62-22"/><path d="M110 60l8-8 3 11M164 62l6-10 6 10M219 63l3-11 8 8"/></g><g text-anchor="middle" font-weight="700"><text x="170" y="34" style="fill:#0c2b4c">the city remembers</text><text x="56" y="164" style="fill:#eaf3f7">laid</text><text x="170" y="164" style="fill:#eaf3f7">repaired</text><text x="284" y="164" style="fill:#eaf3f7">retired</text></g></svg>`,
  caption: 'Three events are shown. There are more, and they can come in any order, repeat or be skipped.',
  points: [
    { term: 'Event-based data capture', text: 'You record at the moments when the ground or the pipe is touched anyway, and not only in one big survey. The events are not a fixed sequence.',
      game: 'Your eight stops were eight events in the life of one pipe.', site: 'A line in each work order: “What did you see, and where is it saved?”', pic: 'logbook' },
    { term: 'The open trench', text: 'While the trench is open, the pipe can be seen, measured and photographed directly. After that it must be found again.',
      game: 'A survey cost one point at the open trench. A scan later cost three, and a pit five.', site: 'Somebody stands in the trench with a pole and a phone before the soil goes back. Ask who that is today.', pic: 'measure' },
    { term: 'Five technology tiers', text: 'Records, photos, survey, scanning and direct measurement. This is not a ladder. Each one is good at different things.',
      game: 'The survey told you exactly where the pipe lies, and nothing about its health. Photos did nearly the opposite.', site: 'A survey pole and a camera at the same trench. Together they tell more than each one alone.', pic: 'rover' },
    { term: 'Knowledge gets old', text: 'A pipe rarely moves, but it rusts and wears. So a note on its health needs a date.',
      game: 'The dots for “Health” became fewer as years passed. The other dots stayed.', site: 'Look for the date of an inspection, not only for its result.', pic: 'rust' },
    { term: 'Retired is not gone', text: 'A pipe that is out of use stays in the ground. It must stay on the map too, with its new state.',
      game: 'Without the last note, the file still said “in use”.', site: 'A dashed line in the plan with a word such as “abandoned”, and a date. Treat it as live until its owner has proved the opposite.', pic: 'dead' },
  ],
  facts: [
    { text: 'ASCE 75-22 is a standard for recording and sharing utility data, above all for lines that are newly laid or exposed.', name: 'ASCE, on standards 38-22 and 75-22', url: 'https://www.asce.org/publications-and-news/civil-engineering-source/society-news/article/2022/07/newly-updated-asce-38-22-utility-engineering-standard-and-new-companion-standard-asce-75-22-now-available' },
    { text: 'One US university asks its contractors to survey each pipe before backfill, to record the position and the height of the top of the pipe.', name: 'University of Arkansas, criteria for utility as-builts', url: 'https://fama.uark.edu/_resources/documents/ae-guide/part2_planning/criteria-for-Utility-As-Builts.pdf' },
  ],
  checks: [
    { q: 'An emergency repair is finished. The trench is still open. It is late. What is worth ten minutes?', options: [['Nothing. The leak is closed', false, 'Then the next team starts from zero, in closed asphalt.'], ['Position, photos and a short note on the pipe', true, 'The ground is open now. Later the same facts cost far more.']] },
    { q: 'You know exactly where a pipe lies. What do you know about its health?', options: [['Nothing yet', true, 'A survey gives the place. For health you need to see, scan or touch the pipe.'], ['It is probably fine', false, 'A sharp line on a map can still be a rusty pipe.']] },
  ],
  can: ['Name moments in the life of a pipe when recording is cheap.', 'Choose a tool by the question that you have.', 'Say what must be recorded when a pipe is retired.'],
};
