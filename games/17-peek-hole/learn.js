export const LEARN = {
  about: 'You had three holes for seven lines. Real projects have the same problem: seeing is certain but costly, so it is kept for the places where a mistake would hurt.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A new pipe passes three lines. One range of possible depth touches it and gets a test hole. The other two do not touch it and need no hole">
    <path d="M0 0h340v190H0z" fill="#fbfaf2"/><path d="M0 44h340v146H0z" fill="#1d56b8"/><path d="M0 44h340" stroke="#0a2f7a" stroke-width="8"/><path d="M0 108h340" stroke="#ffd91a" stroke-width="16"/>
    <path d="M152 40h36v82h-36z" fill="#fbfaf2" stroke="#0a2f7a" stroke-width="3"/><circle cx="170" cy="110" r="11" fill="#d8331a" stroke="#0a2f7a" stroke-width="3"/><g fill="rgb(251 250 242 / .3)" stroke="#fbfaf2" stroke-width="3" stroke-dasharray="6 4"><path d="M38 130h44v46H38zM258 56h44v36h-44z"/></g>
    <g font-weight="700" text-anchor="middle"><text x="60" y="28">no hole</text><text x="170" y="28">hole here</text><text x="280" y="28">no hole</text></g></svg>`,
  caption: 'Open the ground where a line may touch the new work. Elsewhere, knowing the range is enough.',
  points: [
    { term: 'Test hole', text: 'A small, careful opening that shows the line itself: its exact place, depth, size, material and condition.',
      game: 'Each hole turned a striped box into one clear circle.', site: 'About the size of a bucket or a tray, dug by hand or with vacuum, measured, photographed and closed again.', pic: 'trial' },
    { term: 'Uncertain depth', text: 'Surface tools and drawings give a range, not one number. The line may be anywhere inside it.',
      game: 'The striped boxes were these ranges. Some reached the yellow pipe, some did not.', site: 'Plans may say "depth not known" or give an old value. Ask how it was measured.', pic: 'depthband' },
    { term: 'Conflict point', text: 'A place where the new work and an existing line may meet.',
      game: 'A box that touched the yellow band. Those were the places for your holes.', site: 'Designers list all crossings in a table, and mark which are clear, which clash, and which are not known.', pic: 'clash' },
    { term: 'Likelihood and harm', text: 'Two questions for each place: how likely is a hit, and how bad would it be?',
      game: 'The red triangles showed the harm. With five possible clashes, the big lines came first.', site: 'A line that feeds a hospital gets a hole before a garden pipe.', pic: 'risk' },
    { term: 'Design around it', text: 'If the line is known early, the drawing can still change. During the digging, a change is slow and costly.',
      game: 'When you had seen the line, the yellow pipe went around it. Unseen ones were hit.', site: 'The designer moves the new pipe a little, and the old line can stay where it is.', pic: 'around' },
  ],
  facts: [
    { text: 'On an 18-mile road project in North Carolina, 40 vacuum holes cost less than 10,000 dollars. They showed that about 21,000 feet of a water line could stay in place.', name: 'FHWA, case studies of subsurface utility engineering', url: 'https://www.fhwa.dot.gov/programadmin/case.cfm' },
    { text: 'US guidance suggests choosing the test holes together with the road designers, at the points where the design and the utilities may clash.', name: 'FHWA, sample scope of work', url: 'https://www.fhwa.dot.gov/programadmin/htmldoc4.cfm' },
  ],
  checks: [
    { q: 'Which line should get your last hole?', options: [['A water main whose depth range touches the new pipe', true, 'It may clash, and a hit would hurt many people.'], ['A gas main far below the new pipe', false, 'Harmful, but it cannot be hit by this work.'], ['A cable that was measured last year', false, 'You already know where it is.']] },
    { q: 'Why not open a hole at every crossing?', options: [['Each hole costs money and disturbs the street', true, 'So they go where they answer an open question.'], ['Holes are less exact than radar', false, 'It is the other way round. A hole shows the real line.']] },
  ],
  can: ['Say what a test hole tells that a scan cannot.', 'Find the conflict points on a drawing.', 'Rank them by likelihood and harm.'],
};
