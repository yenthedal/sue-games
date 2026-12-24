const step = (x, n, a, b) => `<circle cx="${x}" cy="40" r="17" fill="#f1eee6" stroke="#2a2a29" stroke-width="2.500"/><text x="${x}" y="45" text-anchor="middle" font-weight="700">${n}</text><text x="${x}" y="78" text-anchor="middle" font-weight="700">${a}</text><text x="${x}" y="95" text-anchor="middle">${b}</text>`;
/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about one missing conversation. A road holds pipes from several owners, and a crew usually has the drawing of only one: its own.',
  picture: `<svg viewBox="0 0 340 112" role="img" aria-label="Four steps before the machine: tell the owners, get the lines marked, look by hand, then dig"><path d="M36 40h268" stroke="#2a2a29" stroke-width="2.500"/>${step(40, 1, 'tell', 'the owners')}${step(127, 2, 'mark', 'the lines')}${step(213, 3, 'look', 'by hand')}${step(300, 4, 'dig', 'with care')}</svg>`,
  caption: 'General good practice before a machine opens the ground. An urgent job shortens the steps. It does not remove them.',
  points: [
    { term: 'Utility owner', text: 'The body that runs a pipe or cable and holds its records. One street often has many owners.',
      game: 'Your drawing showed the water pipe only. The gas company’s pipes were missing from it.',
      site: 'Look for names on covers and marker posts. They tell you whom to ask, though not every line has one.', pic: 'owners' },
    { term: 'Notice before digging', text: 'Tell every owner where and when you will dig, and wait for a clear answer. “I think they were told” is not an answer. Ask for a name and a time.',
      game: 'The first choice was to call the gas company or to begin. On a later look, someone says, “I think they were told.”',
      site: 'A simple log has one row for each owner: who was told, by whom, and when. An empty row means wait.', pic: 'log' },
    { term: 'Marking', text: 'The owner or a surveyor shows on the road where the line is believed to run.',
      game: 'In “What could have helped”, one call leads to the gas pipe being marked on the road.',
      site: 'Sprayed lines, letters or small flags on the road. Colours and letters differ from place to place, so ask what they mean.', pic: 'spray' },
    { term: 'Trial hole', text: 'A small hole dug by hand to see the line before a machine comes near.',
      game: 'In “What could have helped”, a small hole by hand lets the crew see the pipe before the digger reaches it.',
      site: 'A narrow hole across the marked line, dug with hand tools while the machine stays back.', pic: 'trial' },
    { term: 'Agree for emergencies early', text: 'A burst pipe leaves little time. Shared contacts and drawings, agreed on a calm day, make the urgent call short.',
      game: 'On the second look, the phone rings and nobody answers while the street waits.',
      site: 'A board in the site office lists a main contact and a second contact for every utility.', pic: 'contacts' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'India has a national app, “Call Before u Dig”, that links agencies who dig with the owners of buried lines. It was launched on 22 March 2023.', name: 'Press Information Bureau, India', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1909105' },
    { text: 'In US damage reports, failing to keep clear of a known line and failing to dig a trial hole were both among the top six root causes in 2022.', name: 'Common Ground Alliance, DIRT Report 2022', url: 'https://dirt.commongroundalliance.com/2022-DIRT-Report/Damage-Root-Causes-Remain-Consistent' },
  ],
  factNote: 'These facts are general. They are not findings about the Bengaluru case.',
  checks: [
    { q: 'Your drawing shows only your own pipe. What does the empty space around it mean?', options: [['The ground there is free', false, 'It is only free of your own pipes, as far as you know.'], ['We do not know yet', true, 'Other owners keep their own records. Ask them before you dig.']] },
    { q: 'Someone says the gas company has been told. What do you ask?', options: [['Who was told, by whom, and when?', true, 'A name and a time can be checked. A feeling cannot.'], ['Is the digger ready?', false, 'That starts the work, but the question stays open.']] },
  ],
  can: ['List the owners you would contact for your own street.', 'Turn “I think so” into a name and a time.', 'Suggest one thing to agree before the next emergency.'],
};
