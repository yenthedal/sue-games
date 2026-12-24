const fl = (x, y) => `<path d="M${x} ${y + 4}v-18l14 5-14 6" fill="#c4622b" stroke="#2b2f1e" stroke-width="2"/>`;
/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about two sources that do not agree. New flags look more certain than old paper. But flags are only as good as the search that placed them, and an old drawing can know something that the search has missed.',
  picture: `<svg viewBox="0 0 340 140" role="img" aria-label="Two fields. With few flags a bend stays hidden between them. With flags at the bend the turn can be seen"><path d="M6 26h158v106H6zM176 26h158v106H176z" fill="#a6aa7e"/><path d="M6 58h50c18 0 18 44 36 44h12c18 0 18-44 36-44h24M176 58h50c18 0 18 44 36 44h12c18 0 18-44 36-44h24" fill="none" stroke="#57432e" stroke-width="8"/>${[[20, 58], [84, 58], [146, 58], [186, 58], [220, 58], [240, 76], [262, 102], [280, 100], [298, 74], [320, 58]].map(([x, y]) => fl(x, y)).join('')}<g text-anchor="middle" font-weight="700"><text x="85" y="18">three flags</text><text x="255" y="18">flags at the bend</text></g></svg>`,
  caption: 'One line, two fields. Only the marks are different.',
  points: [
    { term: 'Marks show findings', text: 'A flag says: “Somebody found a signal here.” It does not say what happens between two flags.',
      game: 'The flags ran straight past the tree. The line did not.', site: 'Look along the marks. A long gap, or a straight row past a tree or a wall, is a reason to ask.', pic: 'gap' },
    { term: 'Bends', text: 'Pipes turn around trees, chambers, old houses and other pipes. At a sharp bend a locator signal can become weak or jump.',
      game: 'The old drawing showed the turn towards your trench.', site: 'Ask the locator: “Did you follow the bend, or did you go straight on after it?”', pic: 'bendflags' },
    { term: 'Conflict between sources', text: 'If two sources do not agree, neither of them wins by age. The question goes to the owner and into the ground.',
      game: 'The office said: “Trust the new one.” That was a guess, not an answer.', site: 'Write the difference on the plan, with a question mark, a name and a date.', pic: 'twosources' },
    { term: 'Test hole', text: 'A small hole by hand or by vacuum, which shows the line itself.',
      game: 'In the second look, the careful choice was a hole dug by hand.', site: 'A row of small holes near the expected place, before the machine comes close.', pic: 'trial' },
    { term: 'Hot work', text: 'Welding, cutting and grinding. Near fuel or gas lines it is stopped until the lines are confirmed and the air is checked.',
      game: 'In the third look the welders were waiting at the trench.', site: 'A permit for hot work, and somebody who measures the air. Ask who that is today.', pic: 'sparks' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'The US pipeline regulator writes that pipeline markers show only that a line is there. They cannot be used to find its exact place.', name: 'PHMSA, briefing on pipeline markers', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/markersbrief' },
    { text: 'In US damage reports, failing to keep clear of a known line and failing to dig a test hole were both among the top six root causes in 2022.', name: 'Common Ground Alliance, DIRT Report 2022', url: 'https://dirt.commongroundalliance.com/2022-DIRT-Report/Damage-Root-Causes-Remain-Consistent' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Walnut Creek.',
  checks: [
    { q: 'The flags are one day old. The drawing is thirty years old. They do not agree. Which one is right?', options: [['The flags, because they are new', false, 'New marks can miss a bend. Age alone decides nothing.'], ['We do not know yet', true, 'So the machine stops, and somebody looks at the line itself.']] },
    { q: 'You see five flags in a straight row and then none for 30 metres. What do you do?', options: [['Ask the locator what is in the gap', true, 'A gap can mean “nothing found”, “not searched” or “it bends away”.'], ['Go on in the straight line', false, 'That is your guess, not a finding.']] },
  ],
  can: ['Say what a flag tells you, and what it does not.', 'Act when marks and drawing do not agree.', 'Find places where a bend may hide.'],
};
