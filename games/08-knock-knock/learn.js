export const LEARN = {
  about: 'You went from door to door because each person knew only their own line. A street works the same way: many owners, and no single person who knows everything.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Four owners stand around one street. Each one holds a drawing with only one line. Together they make the full picture">
    <path d="M0 0h340v190H0z" fill="#63bfae"/><g fill="#fff" stroke="#2a1733" stroke-width="2.500"><path d="M10 14h70v46H10zM92 14h70v46H92zM174 14h70v46h-70zM256 14h74v46h-74zM60 104h220v74H60z"/></g>
    <g fill="none" stroke-width="6"><path d="M16 44h58M66 124h208" stroke="#1f8fc4"/><path d="M98 44h58M66 140h208" stroke="#e0a400"/><path d="M180 44h58M110 110v36" stroke="#e0352b"/><path d="M262 44h62M220 110v36" stroke="#2f9e5b"/></g>
    <path d="M45 62v14h248V62M127 62v14M209 62v14M170 76v20m-8-8l8 9 8-9" fill="none" stroke="#2a1733" stroke-width="3"/>
    <g text-anchor="middle" font-weight="700"><text x="45" y="32">water</text><text x="127" y="32">gas</text><text x="209" y="32">power</text><text x="293" y="32">internet</text><text x="168" y="168">the whole street</text></g></svg>`,
  caption: 'Each owner has one part of the picture. Only together do they show the street.',
  points: [
    { term: 'Utility owner', text: 'The company or office that a buried line belongs to. A normal street has several, public and private.',
      game: 'Each door with a line was one owner.', site: 'Names on covers, cabinets and marker posts tell you whom to look for.', pic: 'owners' },
    { term: 'Signs on the surface', text: 'Covers, meters, valves, poles and cabinets show that something goes into the ground, even if no drawing says so.',
      game: 'You looked beside each door for a pipe or cable going into the ground.', site: 'A cable running down a pole into the road means that somebody owns a cable below.', pic: 'covers' },
    { term: 'Records request', text: 'A written question to every owner in the area: “What do you have here? Please send your drawing.”',
      game: 'This was each knock. A quick “no” was useful too.', site: 'A list with one row for each owner: asked on, answered on, drawing received.', pic: 'asklist' },
    { term: 'No answer is not a no', text: 'When an owner does not reply, you still do not know. Call again and note it as open.',
      game: 'The note on the door meant one more call, not a free pass.', site: 'The drawing shows that owner as “no reply yet”, so nobody reads the empty space as safe.', pic: 'contacts' },
    { term: 'Private lines', text: 'Lines on private land, such as from a meter to a house or a garden light, may be missing from every company’s records.',
      game: 'Some lines started at a home, not at a company. Only that person could tell you.', site: 'Ask the land owner, look for meters and garden taps, and check with an instrument.', pic: 'private' },
  ],
  facts: [
    { text: 'In the USA, one call to 811 reaches many owners at once. But the service in Virginia warns that private lines are not marked by it.', name: 'Virginia 811', url: 'https://va811.com/?p=224' },
    { text: 'A notice from the state of Nagaland, India, makes it a condition of permission to report the place of digging on the “Call Before u Dig” app.', name: 'Government of Nagaland, CBuD notification', url: 'https://nagaland.gov.in/storage/PostFiles/CBuD%20Notification%20(1).pdf' },
  ],
  checks: [
    { q: 'The water office says, “Only our pipe is in this street.” What do you do?', options: [['Dig, because an official told you', false, 'The water office can only speak for water.'], ['Thank them, and ask the other owners too', true, 'Each owner knows its own lines. You need all the answers.'], ['Ask the water office to write it down, then dig', false, 'On paper it is still only their own view.']] },
    { q: 'The internet company has not answered for two weeks. How do you show that on the plan?', options: [['Leave it empty, since there is nothing to draw', false, 'Everybody will read the empty space as “nothing here”.'], ['Write “no reply yet” and keep asking', true, 'An unknown that people can see is much safer than a hidden one.']] },
  ],
  can: ['Name the kinds of owners who may have lines in one street.', 'Look for signs that somebody owns a line below.', 'Write down who has answered and who has not.'],
};
