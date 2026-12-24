export const LEARN = {
  about: 'Drilling under a street is quiet and quick, and the road stays open. But nobody can see the drill head. Whatever you do not know before you start, the drill finds for you.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A drill goes under a street. On the drawing the pipe is deep, in the open hole it is shallow. The safe path goes below the real pipe">
    <path d="M0 0h340v46H0z" fill="#f5edd8"/><path d="M0 46h340v60H0z" fill="#d9b98a"/><path d="M0 106h340v84H0z" fill="#c2b27a"/><path d="M0 46h340M0 106h340" stroke="#3a2418" stroke-width="2"/><path d="M148 46h54v104h-54z" fill="#fbf6e8" stroke="#3a2418" stroke-width="2"/><circle cx="175" cy="86" r="16" fill="#d9a51f" stroke="#3a2418" stroke-width="3"/><circle cx="252" cy="140" r="16" fill="none" stroke="#3a2418" stroke-width="2" stroke-dasharray="5 4"/><path d="M8 60Q90 136 175 134T332 66" fill="none" stroke="#3a2418" stroke-width="11"/><path d="M8 60Q90 136 175 134T332 66" fill="none" stroke="#e9dcc0" stroke-width="6"/>
    <g font-weight="700" text-anchor="middle"><text x="175" y="28">open hole</text><text x="175" y="66">real line</text><text x="276" y="176">depth on the drawing</text><text x="62" y="150">bore path</text></g></svg>`,
  caption: 'The hole is small, but it replaces a guess with a measurement.',
  points: [
    { term: 'Horizontal directional drilling (HDD)', text: 'A steered drill goes in on one side of a road and comes out on the other. Then it pulls the new pipe back.',
      game: 'You tapped the ground, and the drill bent slowly towards your mark. It cannot turn sharply.', site: 'A small rig stands at the kerb, with long steel rods and a tank of drilling mud.', pic: 'rig' },
    { term: 'Test hole at a crossing', text: 'A small hole, dug by hand or vacuum, that shows the line and its real depth before the drill arrives.',
      game: 'The button took a moment, then the dashed circle became a real pipe, often at another depth.', site: 'The hole stays open while the drill passes, so that someone can watch the head go by.', pic: 'watchhole' },
    { term: 'Clearance', text: 'The free space between the drill and the line. It must also fit the wider pipe that comes later.',
      game: 'In the expert step the pipe was thicker, and "very close" was closer than before.', site: 'The owner of each line says how much space is needed. Ask before you plan the path.', pic: 'pullback' },
    { term: 'Locating the head', text: 'A transmitter in the drill head sends a signal. A person walks above with a receiver and calls out place and depth.',
      game: 'In the expert step the head was seen only at each ping.', site: 'Metal, cables and depth can disturb the signal. The reading is good, but not perfect.', pic: 'walkover' },
    { term: 'Cross bore', text: 'A new pipe that was drilled straight through an old one, often a sewer. Nobody may notice for years.',
      game: 'Passing without a hole was "by luck", even when nothing broke.', site: 'After drilling near sewers, a camera check shows if they are still whole.', pic: 'crossbore' },
  ],
  facts: [
    { text: 'The US workplace safety agency advises more than one method to find lines before drilling, and test holes along the planned path where possible.', name: 'OSHA, avoiding underground utilities during drilling', url: 'https://www.osha.gov/sites/default/files/publications/SHIB031318.pdf' },
    { text: 'The US sewer association says that the marked places of house sewers are often wrong, and recommends a camera check before drilling.', name: 'NASSCO, tech tips, December 2017', url: 'https://www.nassco.org/wp-content/uploads/2021/02/NASSCO_TechTipsDec2017_Web.pdf' },
  ],
  checks: [
    { q: 'The drawing shows a gas pipe 1.5 m deep. You want to drill at 2.5 m. Is that enough?', options: [['Yes, one metre is a lot of space', false, 'The metre exists only on paper. The road may have been raised, or the pipe laid deeper.'], ['Only after a test hole has shown the real depth', true, 'Then the space is measured, not hoped for.']] },
    { q: 'The drill went through without any problem. A sewer lies near the path. Are you done?', options: [['Yes, we would have noticed a hit', false, 'A drill passes through a clay sewer with hardly any sign.'], ['No, a camera should check the sewer', true, 'A cross bore can stay hidden until the sewer blocks, or someone tries to clear it.']] },
  ],
  can: ['Explain why drilling is called blind.', 'Say what a test hole at a crossing gives you.', 'Describe what a cross bore is.'],
};
