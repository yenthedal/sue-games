export const LEARN = {
  about: 'A site does not sleep, but people do. When one shift goes home, everything it knows goes home too, unless it is said, written and repeated.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Six facts leave the day shift. Four arrive at the night shift. Two fall through the gap between them">
    <path d="M0 0h340v190H0z" fill="#dfe5cf"/><path d="M0 128h122v62H0zM218 128h122v62H218z" fill="#1a262c"/><g fill="#c4531d" stroke="#1a262c" stroke-width="3"><circle cx="24" cy="96" r="13"/><circle cx="60" cy="96" r="13"/><circle cx="96" cy="96" r="13"/><circle cx="244" cy="96" r="13"/><circle cx="280" cy="96" r="13"/><circle cx="316" cy="96" r="13"/><circle cx="152" cy="142" r="13" fill="#ffcf8a"/><circle cx="186" cy="168" r="13" fill="#ffcf8a"/></g><path d="M112 76Q170 26 230 74" fill="none" stroke="#1a262c" stroke-width="4" stroke-dasharray="8 6"/><path d="M222 60l10 15-18-2" fill="none" stroke="#1a262c" stroke-width="4"/>
    <g font-weight="700" text-anchor="middle"><text x="61" y="164" style="fill:#fff">day shift</text><text x="279" y="164" style="fill:#fff">night shift</text><text x="170" y="34">the handover</text><text x="170" y="112">lost</text></g></svg>`,
  caption: 'What falls into the gap is still true. It is only that nobody knows it now.',
  points: [
    { term: 'Handover', text: 'The moment when one shift gives its work and its knowledge to the next.',
      game: 'You had 20 seconds for four or more important facts.', site: 'Plan real time for it, at the place itself, with both shifts present. Twenty seconds are not enough.', pic: 'handover' },
    { term: 'What matters first', text: 'Start with what can hurt someone or cause damage: live, open, shut, not checked, broken.',
      game: 'The live cable and the open hole mattered. The tea and the cat could wait.', site: 'Many crews use a fixed list, so that nobody has to decide when tired what is important.', pic: 'asklist' },
    { term: 'Say it and write it', text: 'Speech is quick and allows questions. Writing stays when people are tired or the place is loud.',
      game: 'The generator covered your voice, but the slip still told the truth.', site: 'A log book in the cabin, one page for each shift, with the time and a name.', pic: 'logbook' },
    { term: 'Repeat back', text: 'The listener says it again in their own words. Only then do both know that it arrived.',
      game: 'If the night shift repeated "round valve stays shut", the answer was easy later.', site: 'Ask: "What will you do first?" It shows much more than "Did you understand?"', pic: 'repeat' },
    { term: 'A known gap', text: 'It is no shame not to know. It is dangerous to fill the gap with a guess.',
      game: '"Nobody told us. Call the day shift" cost a little time and never hurt anybody.', site: 'Leave a phone number in the log. The day shift should expect a call.', pic: 'contacts' },
  ],
  facts: [
    { text: 'The British safety authority says that handovers should be face to face, that both sides share the responsibility, and that they should be spoken and written.', name: 'HSE, human factors: shift handover', url: 'https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm' },
    { text: 'The inquiry into the fire on the Piper Alpha oil platform in 1988 found that a failure to pass on information at a shift handover was one of many causes.', name: 'HSE, human factors: shift handover', url: 'https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm' },
  ],
  checks: [
    { q: 'You start the night shift. The log says only: "All fine." What do you do?', options: [['Start. The day shift would have written any problem', false, '"All fine" does not say what was checked, what is live and what is open.'], ['Call and ask what is live, open, shut and not checked', true, 'Four questions close most gaps.']] },
    { q: 'You have one minute left before you go home. What do you tell first?', options: [['What you finished today', false, 'It is nice to hear, but it does not keep anyone safe tonight.'], ['What can hurt someone tonight', true, 'Then what must not be touched, then the rest.']] },
  ],
  can: ['Name what a handover must include.', 'Explain why you say it and write it.', 'Say what to do when you were not told.'],
};
