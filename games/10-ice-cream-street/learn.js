export const LEARN = {
  about: 'You dug for one shop, but the line in your way belonged to the whole street. That is why a small hit can become a big story.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="One main line feeds five shops through small branches. It is cut at the second shop, so the second, third, fourth and fifth shop are dark">
    <path d="M0 0h340v190H0z" fill="#fbd3d6"/><path d="M0 96h340v94H0z" fill="#8a5a48"/><g stroke="#4a2c3a" stroke-width="2.500"><path d="M16 44h48v52H16z" fill="#ffe08a"/><g fill="#8d8390"><path d="M80 44h48v52H80zM144 44h48v52h-48zM208 44h48v52h-48zM272 44h48v52h-48z"/></g></g>
    <path d="M0 146h84M40 146V96" stroke="#e8612c" stroke-width="8" fill="none"/><path d="M106 146h234M118 146V96M168 146V96M232 146V96M296 146V96" stroke="#c9b6ae" stroke-width="7" fill="none" stroke-dasharray="9 5"/><path d="M84 132l22 28M106 132l-22 28" stroke="#fff" stroke-width="6"/>
    <g text-anchor="middle" font-weight="700"><text x="40" y="34">open</text><text x="200" y="34">four shops closed by one cut</text></g><text x="112" y="180" font-weight="700" style="fill:#fff6e0">one cut in the shared line</text></svg>`,
  caption: 'Everybody after the cut is lost, not only the shop beside it.',
  points: [
    { term: 'Main and service line', text: 'A main runs along the street and feeds many. A service line is the small branch from the main to one building.',
      game: 'The thick line along the street was the main. The thin ones to each shop were service lines.', site: 'Mains often follow the road. Service lines cross it towards the houses.', pic: 'mains' },
    { term: 'Downstream', text: 'Everything that is fed after a certain point. If the line is cut there, all of it is lost.',
      game: 'When you cut the cable at the second shop, the shops behind it went dark too.', site: 'Before you dig, ask the owner: “If this line breaks here, who loses supply?”', pic: 'harm' },
    { term: 'Indirect cost', text: 'Loss that is not on the repair bill: closed shops, traffic jams, spoiled food, lost working hours.',
      game: 'Mending the cable was quick. The melted ice cream was the real price.', site: 'The repair takes a day. The shop owners count their losses for weeks.', pic: 'bill' },
    { term: 'Careful digging near a line', text: 'Close to a known line, crews put big machines away and use hand tools, or vacuum that sucks the soil out.',
      game: '“Peek” was a small careful opening before the fast digging.', site: 'A small hole with the line in view before the excavator comes near.', pic: 'pit' },
    { term: 'Going under', text: 'A new pipe can be pushed or drilled below existing lines. First somebody must know exactly how deep they lie.',
      game: '“Go under” was slow but safe. In real life it is only safe when the depth is proven.', site: 'A drilling machine at one side of the road, and open trial pits where the drill passes other lines.', pic: 'bore' },
  ],
  facts: [
    { text: 'Researchers at the University of Birmingham, UK, studied 16 utility strikes. For each 1 of direct repair cost there was about 29 of indirect and social cost.', name: 'University of Birmingham, cost of utility strikes', url: 'https://research.birmingham.ac.uk/en/publications/cost-estimation-of-utility-strikes-towards-proactive-management-o' },
    { text: 'When India’s “Call Before u Dig” app was launched, a newspaper reported about one million cuts of telecom cables a year.', name: 'Free Press Journal, March 2023', url: 'https://www.freepressjournal.in/india/what-is-call-before-u-dig-application-launched-by-pm-modi-to-whom-will-it-benefit' },
  ],
  checks: [
    { q: 'A crew cuts a cable at one house and says, “Only one house is affected.” What would you ask?', options: [['What else does this cable feed further along?', true, 'If it is a main, everything after the cut is lost too.'], ['How much does one metre of cable cost?', false, 'The cable is the small part. The people behind it are the large part.'], ['Is the house empty?', false, 'It may not be about this house at all.']] },
    { q: 'Why was looking at every single tile not the best plan either?', options: [['Because looking is useless', false, 'Looking saved the street. It only needs to be in the right places.'], ['Because the covers already hinted where the line runs', true, 'Use signs and records first, then look closely where they point.']] },
  ],
  can: ['Tell a main from a service line.', 'Ask who is fed after the point where you dig.', 'Explain why the repair bill is only a small part of the damage.'],
};
