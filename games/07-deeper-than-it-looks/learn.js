export const LEARN = {
  about: 'You worked out a depth that no note told you directly. A pipe stays where it was laid, but the ground above it is raised, cut, washed away and paved again.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="The same pipe at the same height three times. The ground above it is at the old level, then higher, then lower">
    <path d="M0 0h340v190H0z" fill="#e0a02c"/><path d="M0 70h113v120H0zM113 34h114v156H113zM227 104h113v86H227z" fill="#15110c"/><path d="M0 70h113M113 34h114M227 104h113" stroke="#f1e4c6" stroke-width="5"/><path d="M0 140h340" stroke="#f1e4c6" stroke-width="16"/><path d="M0 140h340" stroke="#9c6a10" stroke-width="4"/>
    <g stroke="#f1e4c6" stroke-width="2.500" fill="none"><path d="M94 76v52m-5-7l5 7 5-7M208 40v88m-5-7l5 7 5-7M322 110v18m-5-6l5 6 5-6"/></g>
    <g text-anchor="middle" font-weight="700"><text x="56" y="60">when laid</text><text x="170" y="24">soil added</text><text x="283" y="94">soil removed</text></g><g text-anchor="middle" font-weight="700"><text x="50" y="106" style="fill:#f1e4c6">3</text><text x="164" y="88" style="fill:#f1e4c6">5</text><text x="279" y="124" style="fill:#f1e4c6">1</text></g></svg>`,
  caption: 'One pipe, never moved. Its depth is 3, then 5, then 1.',
  points: [
    { term: 'Depth of cover', text: 'The distance from the ground surface down to the top of the pipe. It changes when the surface changes.',
      game: 'This is what you set with the hook. The note gave the old one.', site: 'A crew puts a staff on top of the opened pipe and reads it at ground level.', pic: 'cover2' },
    { term: 'Raised or cut ground', text: 'New road layers, filling and gardens add cover. Road cutting, digging and rain take it away.',
      game: 'These were the notes with the arrows. Only those after the pipe was laid counted.', site: 'Old steps that now lie below the road, tree roots in the air, or a manhole cover that stands too high.', pic: 'raised' },
    { term: 'Level, not only depth', text: 'A level is a height measured from a fixed mark. The pipe keeps its level even when the ground moves.',
      game: 'The pipe itself never moved on your screen. Only “today’s ground” did.', site: 'A surveyor writes the level of the pipe’s top, and the ground level on the same day.', pic: 'level' },
    { term: 'Trial pit', text: 'A small, careful hole, dug by hand or with vacuum, that shows the real pipe. This gives quality level A, the best one.',
      game: 'This was the end of each round, when the hook went down and the pipe came into view.', site: 'A narrow pit with the pipe exposed, a tape measure in it, and someone writing down the numbers.', pic: 'pit' },
    { term: 'Marks show the way, not the depth', text: 'Paint on the road shows roughly where a line runs. It normally does not say how deep it lies today.',
      game: 'You got an old depth and had to correct it. Often there is no depth at all.', site: 'A coloured line on the road, with letters for the type of line. No safe depth can be read from it.', pic: 'spray' },
  ],
  facts: [
    { text: 'A US power and gas company warns that landscaping can make a buried line deeper, and that wind, rain and landslides can make it shallower.', name: 'National Grid, depth of utilities flyer', url: 'https://outreach.ngridsafety.com/wp-content/uploads/2024/09/14871_95415_NGrid_DP_ToT_Utility_depth_flyer_cmb_0924.pdf' },
    { text: 'The consumer office of Maryland, USA, says that the painted marks do not show depth.', name: 'Maryland Office of People’s Counsel', url: 'https://opc.maryland.gov/Consumer-Learning/Local-Utility-Contact-Information/Miss-Utility' },
  ],
  checks: [
    { q: 'A note from 1990 says “cable, 1 metre deep”. Since then, the road was cut down by 40 cm. What is true?', options: [['It is still 1 metre deep', false, 'That was measured from a surface that is gone.'], ['It may be only about 60 cm deep now, so check it in a trial pit', true, 'Less soil lies above it. The sum gives a guess, and the pit gives the truth.'], ['It is 1.4 metres deep', false, 'Taking soil away brings the cable closer to you.']] },
    { q: 'What makes a depth on a drawing useful for many years?', options: [['A level from a fixed mark, and the date', true, 'With these two, anyone can work out today’s depth.'], ['Writing the depth in larger letters', false, 'It would still be the depth of one day only.']] },
  ],
  can: ['Explain why depth changes when a pipe does not move.', 'Ask from which surface, and on which day, a depth was measured.', 'Never assume a depth. Open a trial pit and look.'],
};
