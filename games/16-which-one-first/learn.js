export const LEARN = {
  about: 'Every tool in the game could help, but the order changed the price. A survey works the same way: start wide and cheap, end narrow and certain.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A funnel of four steps: records, surface signs, geophysics and exposure. Each step is narrower than the one before">
    <path d="M0 0h340v190H0z" fill="#ecd09a"/><g stroke="#221a1a" stroke-width="3" stroke-linejoin="round"><path d="M20 12h300l-26 38H46z" fill="#cfe3ea"/><path d="M50 56h240l-26 34H76z" fill="#fff6dd"/><path d="M80 96h180l-28 34H108z" fill="#ffce5c"/><path d="M112 136h116l-34 44h-48z" fill="#b3261e"/></g>
    <g font-weight="700" text-anchor="middle"><text x="170" y="37">records: quality level D</text><text x="170" y="79">surface signs: level C</text><text x="170" y="119">geophysics: B</text><text x="170" y="158" style="fill:#fff6dd">exposure: A</text></g></svg>`,
  caption: 'Each step rules out ground, so the next and dearer step has less to do.',
  points: [
    { term: 'Records first', text: 'Old plans and owner drawings. They are cheap and show what to expect, but they can be old, wrong or incomplete.',
      game: 'For 2 coins the plans took half of the coins off the board. In step 2 a part of the drawing was missing.', site: 'Ask every owner for drawings before anyone goes out. Survey standards call this quality level D.', pic: 'steps' },
    { term: 'Surface features next', text: 'Valves, lids, poles and patches that can be seen and measured. They are compared with the records.',
      game: 'The grey lids on the board showed which way the pipe really runs.', site: 'A team walks the street with the drawings in hand and measures every lid. This is level C.', pic: 'covers' },
    { term: 'Geophysics third', text: 'Locators and radar find lines from the surface. The work takes time for every metre covered.',
      game: 'The scanner cost half a coin for each place still open. After two cheap tools it was much cheaper.', site: 'Tools are chosen for the soil and the material, using what the first two steps told. This is level B.', pic: 'grid' },
    { term: 'Exposure last', text: 'Open the ground carefully and see the line. It is certain, but only for that one place.',
      game: 'Each hole cost 8 coins and told you about one place only.', site: 'Test holes are made by hand or with vacuum, at the few places that matter for the design. This is level A.', pic: 'trial' },
    { term: 'Why not skip a step?', text: 'Without records you may look for the wrong thing. Without a walk you may trust an old drawing. Without exposure you never know the depth for sure.',
      game: 'A guess could win one street. Over three streets it seldom did.', site: 'A good survey report says which level each line has, so nobody takes a guess for a fact.', pic: 'records' },
  ],
  facts: [
    { text: 'The US highway agency describes four quality levels, from D (records) through C and B to A (exposed and measured).', name: 'FHWA, Subsurface Utility Engineering', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
    { text: 'A study of 71 US road projects found that 4.62 dollars were saved for every dollar spent on this kind of survey.', name: 'FHWA and Purdue University', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
  ],
  checks: [
    { q: 'You have one day and a radar cart. What do you do first?', options: [['Start scanning at once, to save time', false, 'You would scan ground that a drawing could have ruled out.'], ['Look at the drawings and walk the street', true, 'Then you know where to scan, and what you should find.']] },
    { q: 'The scan and the drawing disagree by one metre. What next?', options: [['Trust the drawing, it is official', false, 'Drawings are often made before the work and never corrected.'], ['Trust the scan, it is newer', false, 'A scan is an estimate and can be pulled aside by other lines.'], ['Open a small hole where it matters', true, 'Exposure settles it, and both papers can then be corrected.']] },
  ],
  can: ['Put the four steps of a survey in order.', 'Explain why the order saves money.', 'Match each step to a quality level, D to A.'],
};
