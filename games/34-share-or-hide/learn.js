export const LEARN = {
  about: 'Every owner had a good reason to hide the map. The reasons did not go away because somebody was nice. They went away when there were rules about who can see what, and what you get in return.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Four closed drawers with one map each, and one shared map with a lock that four owners feed">
    <path d="M0 0h340v190H0z" fill="#f1e7d8"/><g stroke="#1b2547" stroke-width="3"><path d="M20 40h50v40H20z" fill="#4f8fb8"/><path d="M78 40h50v40H78z" fill="#e0a93a"/><path d="M20 90h50v40H20z" fill="#c93d4c"/><path d="M78 90h50v40H78z" fill="#5fae8d"/><path d="M200 44h116v88H200z" fill="#fffaf0"/></g><path d="M38 60h14M96 60h14M38 110h14M96 110h14" stroke="#1b2547" stroke-width="5"/><path d="M200 74h116" stroke="#4f8fb8" stroke-width="6"/><path d="M200 104h116" stroke="#e0a93a" stroke-width="6"/><path d="M238 44v88" stroke="#c93d4c" stroke-width="6"/><path d="M280 44v88" stroke="#5fae8d" stroke-width="6"/><path d="M142 85h42l-10-9M184 85l-10 9" fill="none" stroke="#1b2547" stroke-width="4"/><path d="M246 142h26v20h-26z" fill="#1b2547"/><path d="M251 142v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#1b2547" stroke-width="4"/>
    <g text-anchor="middle"><text x="74" y="26" font-weight="700">four drawers</text><text x="258" y="26" font-weight="700">one map</text><text x="74" y="154">each sees a quarter</text><text x="259" y="180">with a lock</text></g></svg>`,
  caption: 'The lock is the reason why the owners put their maps in.',
  points: [
    { term: 'Data sharing agreement', text: 'A written text that says who may see the data, for what, how long, and what happens if somebody misuses it.',
      game: '"Common rules" changed the votes. "We promise to share" changed nothing.', site: 'You sign it once, before you receive the first map. Ask for it if nobody offers it.', pic: 'agreement' },
    { term: 'Access by need', text: 'A person sees the part that the job needs, not the map of the whole city.',
      game: 'With the common rules you saw only the street that you dig.', site: 'You draw the area of your work, and get the lines in this area for some days.', pic: 'window' },
    { term: 'Give to get', text: 'Only those who put their own data in can take data out. So nobody can enjoy the map and keep a drawer closed.',
      game: 'Under the common rules an owner who hid the map also dug blind.', site: 'Your own new pipe goes into the map before the job is closed.', pic: 'givetake' },
    { term: 'Data quality mark', text: 'A sign next to each line that tells how old it is and how it was found. A bad map with a mark is more useful than a hidden one.',
      game: 'Water was ashamed of its map from 1987. The others would have been glad about it.', site: 'Look for a year, a quality level or a note such as "from memory".', pic: 'stampline' },
    { term: 'Security', text: 'A map of important lines can help thieves and attackers. This is a fair worry, and it needs a technical answer.',
      game: 'An open map was copied each year. With a login it was not.', site: 'Do not post photos of plans in chat groups. Return or delete them after the job.', pic: 'private' },
  ],
  facts: [
    { text: 'Britain is building one register of buried pipes and cables. Agreements and access control decide who can see the data.', name: 'Centre for Digital Built Britain, case study on the register', url: 'https://www.cdbb.cam.ac.uk/news/case-study-NUAR-pilot-programme' },
    { text: 'India started the app "Call Before u Dig" in March 2023. It connects people who want to dig with the owners of lines below.', name: 'Prime Minister\'s Office, press release', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1909105' },
  ],
  checks: [
    { q: 'The power company says: "We cannot share, somebody may steal the copper." What is a good answer?', options: [['"You must share. It is for the common good"', false, 'The worry stays, so the map will be late, old or incomplete.'], ['"Then let us agree who can see it, and record who looked"', true, 'The worry is taken seriously and gets a real solution.']] },
    { q: 'An owner has only an old and doubtful map. Should it be shared?', options: [['Yes, with the year and a note that it is doubtful', true, 'It tells the digger that something is there and must be looked for.'], ['No, first make it perfect', false, 'Perfect may take ten years. The digging starts tomorrow.']] },
  ],
  can: ['Name three fair reasons why owners hide maps.', 'Explain which rules make sharing safe.', 'Say why hiding looks free and is not.'],
};
