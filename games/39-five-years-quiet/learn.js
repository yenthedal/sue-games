/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about a mark that nobody can explain. The pipe works, the day is full, and digging costs money. The mark gets its meaning only when you know what happened above it years ago.',
  picture: `<svg viewBox="0 0 340 130" role="img" aria-label="A line of time: a pipe is touched during building work, years pass without a sign, then it fails. An inspection with a dig in between can end the line"><path d="M20 62h300" stroke="#38291c" stroke-width="3"/><g fill="#f4f4e8" stroke="#38291c" stroke-width="3"><circle cx="40" cy="62" r="13"/><circle cx="180" cy="62" r="13"/><circle cx="300" cy="62" r="13"/></g><path d="M34 56l12 12M46 56l-12 12M294 56l12 12M306 56l-12 12" stroke="#8a4a2a" stroke-width="4"/><path d="M173 62l5 6 9-12" fill="none" stroke="#38291c" stroke-width="4"/><path d="M68 62h84M208 62h64" stroke="#38291c" stroke-width="3" stroke-dasharray="5 6"/><g text-anchor="middle"><text x="42" y="98" font-weight="700">touched</text><text x="110" y="42">quiet years</text><text x="180" y="98" font-weight="700">look at it</text><text x="180" y="114">repair</text><text x="298" y="98" font-weight="700">fails</text></g></svg>`,
  caption: 'Between the touch and the failure there can be years. They are the time in which somebody can still look.',
  points: [
    { term: 'Delayed damage', text: 'A dent or a scratch weakens the wall. Pressure goes up and down, water gets in, and the weak place can grow for years.',
      game: 'The odd mark had been quiet for years. The card said so, and it sounded like good news.', site: 'A pipe that was touched but does not leak is still damaged. Report it on that day.', pic: 'gouge' },
    { term: 'In-line inspection', text: 'A tool travels inside the pipe and records dents, thin places and other odd spots in the wall.',
      game: 'You pulled the tool, and the pen jumped at three places.', site: 'You may see a wide pipe end with a door at a pipeline station. The tool goes in there.', pic: 'pigtool' },
    { term: 'Checking dig', text: 'The ground is opened at a mark, so that a person can see, clean and measure the pipe.',
      game: '“Dig and check” was one button. You had two digs, later only one.', site: 'A short, fenced hole in a field with a clean piece of pipe in it, often far from any leak.', pic: 'watchhole' },
    { term: 'Record of work by others', text: 'A list or map that shows who dug near the pipe, when, and whether the pipe was seen afterwards.',
      game: '“Show old building work” put the trench over the odd mark.', site: 'Ask for it before you judge a mark. If there is none, ask people who have worked there for long.', pic: 'dugmap' },
    { term: 'Signed judgement', text: 'A mark may be left alone, but then somebody must say why, with name and date.',
      game: 'In the second look the report said “probably a measuring error”, with no name under it.', site: 'Look for a name next to each “no action”. A “probably” without a name is an open question.', pic: 'approved' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'Inspection tools that travel through a pipe can record corrosion, cracks, and changes of shape such as dents and gouges.', name: 'PHMSA fact sheet, in-line inspections', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fssmartpig' },
    { text: 'US rules ask diggers to report any damage to a pipeline to its operator, also when nothing leaks.', name: 'PHMSA, excavator rule', url: 'https://www.phmsa.dot.gov/pipeline/excavator-final-rule/rule-language' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Bellingham.',
  checks: [
    { q: 'Your digger touched a pipe three weeks ago. It never leaked. Is it still worth a call?', options: [['No, it would have leaked by now', false, 'Damage can stay without a sign for years.'], ['Yes, today', true, 'The owner can look at it while it is still only a scratch.']] },
    { q: 'You can check only one of three marks. Which one?', options: [['The one at a place where others have dug', true, 'There is a possible reason for damage, and nobody has looked yet.'], ['The one that is measured each year', false, 'It is watched already. The unexplained one is not.']] },
  ],
  can: ['Explain why a quiet pipe may still be damaged.', 'Say what you do after a light touch.', 'Ask who has dug near a line before you judge a mark.'],
};
