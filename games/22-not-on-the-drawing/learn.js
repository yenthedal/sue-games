export const LEARN = {
  about: 'Some lines are on no drawing. Rust, silence or a cut end can make them look dead. The safe rule is simple: an unknown line is live until someone has proved the opposite.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A decision path. An unknown line is treated as live. Only when the owner has shown both ends may it be removed">
    <path d="M0 0h340v190H0z" fill="#f3f6ef"/><g stroke="#2e3a42" stroke-width="3"><path d="M96 10h148v38H96z" fill="#fff"/><path d="M170 48v20" fill="none"/><path d="M56 68h228v40H56z" fill="#cfe6ee"/><path d="M110 108v28M230 108v28" fill="none"/><path d="M22 136h146v42H22z" fill="#2e3a42"/><path d="M184 136h140v42H184z" fill="#fff"/></g>
    <g font-weight="700" text-anchor="middle"><text x="170" y="35">unknown line</text><text x="170" y="86">treat it as LIVE</text><text x="170" y="102">stop, protect, ask the owners</text><text x="95" y="154" style="fill:#fff">no proof:</text><text x="95" y="171" style="fill:#fff">it stays live</text><text x="254" y="154">both ends shown</text><text x="254" y="171">and signed: dead</text></g></svg>`,
  caption: 'There is no third box for "it looks dead".',
  points: [
    { term: 'Unknown line', text: 'A pipe or cable that is on no drawing and has no known owner. Every city has them.',
      game: 'Each of the three pipes came as a surprise in the trench.', site: 'Stop, keep clear, take a photo with a scale, and mark the spot.', pic: 'unknown' },
    { term: 'Live until proven dead', text: 'You act as if the line were in use. If you are wrong, you lose some time. The other mistake can cost far more.',
      game: '"Protect it" was never dangerous. "Cut it out" without proof was a bet.', site: 'Support the line, keep machines away, and go around it if you can.', pic: 'support' },
    { term: 'Hints are not proof', text: 'Old looks, no signal, a cut end or a memory can all mislead.',
      game: 'The tool was silent over plastic and clay. The cut cable was still fed from the other end.', site: 'Write down each hint with its source, and do not add hints up until they feel like proof.', pic: 'howknow' },
    { term: 'What proof looks like', text: 'The owner finds both ends, shows that the line is cut off and empty or without power, and signs for it.',
      game: 'Only two of the pipes had an owner who came, showed both ends and signed.', site: 'The owner tests at the place where you will work, just before the work starts. A list in an office is not enough.', pic: 'bothends' },
    { term: 'Put it on the map', text: 'Dead or live, record it: place, depth, size, material, owner. The next crew should not have to guess.',
      game: 'In "See later" the same pipe surprised another crew when nobody had written it down.', site: 'It takes five minutes while the trench is open.', pic: 'laid' },
  ],
  facts: [
    { text: 'The US damage prevention body describes how some call centres handle a line that was dug up and that nobody knows, for example with a special "dig up" ticket in Texas.', name: 'Common Ground Alliance, identification of unknown lines', url: 'https://bestpractices.commongroundalliance.com/-3-811-Center/325-Identification-of-Unknown-Lines' },
    { text: 'The US highway agency notes that drawings are often not updated, and that lines taken out of use may still be in the ground.', name: 'FHWA and Purdue University', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
  ],
  checks: [
    { q: 'A cable has a cut end in your trench. Is it dead?', options: [['Yes, no power can pass through a cut', false, 'Power can come from the other end, up to the cut.'], ['Not proven. The other end may still be connected', true, 'Treat it as live until the owner has shown and tested both ends.']] },
    { q: 'Five offices say: "Not ours." What does this prove?', options: [['Nothing. The line stays live for you', true, 'It only says that you have not found the owner yet.'], ['It belongs to nobody, so it can go', false, 'Every line was laid by someone, and someone may still use it.']] },
  ],
  can: ['Say what to do in the first minute with an unknown line.', 'Name three hints that can mislead.', 'Describe what real proof looks like.'],
};
