export const LEARN = {
  about: 'Nobody in this game was lazy or careless. The date was promised first, and everything that needed time had to fit in front of it. The survey was the easiest thing to leave out, because nobody sees it.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two time lines. In the first the date is fixed first and the survey falls out. In the second the survey comes first and the date after it">
    <path d="M0 0h340v190H0z" fill="#f7dfa3"/><g stroke="#2b2a20" stroke-width="2"><path d="M20 40h60v30H20z" fill="#7a1f2b"/><path d="M92 40h228v30H92z" fill="#6e6a62"/><path d="M196 76l60 8-5 26-60-8z" fill="#fffaf0" stroke-dasharray="4 3"/><path d="M20 140h78v30H20z" fill="#fffaf0"/><path d="M110 140h60v30h-60z" fill="#7a1f2b"/><path d="M182 140h138v30H182z" fill="#6e6a62"/></g>
    <g text-anchor="middle"><text x="50" y="60" style="fill:#fff">date</text><text x="206" y="60" style="fill:#fff">build, repair, build again</text><text x="224" y="98">survey</text><text x="59" y="160">survey</text><text x="140" y="160" style="fill:#fff">date</text><text x="251" y="160" style="fill:#fff">build</text></g><g font-weight="700"><text x="20" y="28">Date first: the survey falls out</text><text x="20" y="128">Survey first: the date holds</text></g></svg>`,
  caption: 'The work is the same. Only the order of the promise is different.',
  points: [
    { term: 'Fixed opening date', text: 'A date that was promised before anyone knew the ground. All unknown things must now fit in front of it.',
      game: 'You had 8 days, and the full road with a survey and one day of rain needs 9.', site: 'Look for a date in the invitation, the press or the contract that is older than the first survey.', pic: 'fixeddate' },
    { term: 'Survey in the programme', text: 'The survey is a job of its own in the work plan, with a start, an end and a person. It is not "when there is time".',
      game: 'One survey day showed three parts of the road at once. One hit cost two extra days.', site: 'In the bar chart, the survey bar ends before the design bar ends, and well before the first digging.', pic: 'barchart' },
    { term: 'Opening in stages', text: 'The road is opened part by part. People get something early, and the hard part gets the time it needs.',
      game: 'The minister agreed to one half on Monday. That was the only sure way to a good result.', site: 'Each stage needs its own safe barriers, signs and a way for people to walk.', pic: 'stages' },
    { term: 'Facts for the decision maker', text: 'A person who promised a date in public can change it, if there is a clear reason to show.',
      game: 'Without a survey the minister said "Give me a reason". With the map the answer was yes.', site: 'One page is enough: a plan with the lines, the risk, and two choices with dates.', pic: 'onepage' },
    { term: 'Cosmetic finish', text: 'The top looks ready, but the work below is missing or untested.',
      game: 'Tarring over the rest was offered in the last two days, when it was most tempting.', site: 'Ask for the record of the layers and pipes below, not only for a photo of the surface.', pic: 'patches' },
  ],
  facts: [
    { text: 'In a review of US road projects in 1999, short time for planning and design was among the reasons given for delays when pipes and cables had to be moved.', name: 'US General Accounting Office, report RCED-99-131', url: 'https://www.gao.gov/products/rced-99-131' },
    { text: 'The same review says that some utility companies did not start to move their lines until the building contract was advertised or signed.', name: 'Texas DOT, summary of the report', url: 'https://www.txdot.gov/manuals/row/utl/chapter-1--introduction/section-3--liaison-between-txdot-and-utilities/general-accounting-office-report.html' },
  ],
  checks: [
    { q: 'The opening is in ten days. The survey needs two. The office says there is no time. What helps most?', options: [['Show what one hit would cost in days, and offer to open one part on time', true, 'This gives the office a promise that it can keep.'], ['Tell them that they are careless', false, 'They have a real problem, a public date. Blame does not solve it.']] },
    { q: 'How can a city stop this from happening on every road?', options: [['Choose stronger engineers', false, 'Even a strong engineer cannot make ten days out of eight.'], ['Announce the date only after the survey is done', true, 'A rule works for every road, whoever is the engineer.']] },
  ],
  can: ['Explain how a fixed date pushes out a survey.', 'Offer a decision maker a promise that can be kept.', 'Say why a finished surface proves little.'],
};
