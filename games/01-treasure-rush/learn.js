export const LEARN = {
  about: 'You were digging without knowing what is below. Real crews face the same choice, and the answer is to investigate in steps, each one surer than the last.',
  picture: `<svg viewBox="0 0 340 214" role="img" aria-label="Four steps from a guess to certainty: D records, C surface signs, B detection, A test hole">
    <path d="M0 62h340v152H0z" fill="#c96a33"/><path d="M0 62h340v9H0z" fill="#5f9a2f"/>
    <g fill="#fff4d8" stroke="#3b1d12" stroke-width="2"><path d="M22 14h38v42H22zM28 22h26M28 30h26M28 38h16"/><path d="M106 50h40v8h-40zM112 50v-7h28v7" /><path d="M193 40h38v16h-38zM231 40l16-26M198 56a5 5 0 1 0 .1 0M226 56a5 5 0 1 0 .1 0"/></g>
    <path d="M276 60h38l-8 92h-22z" fill="#4a1d10"/>
    <g stroke="#3b1d12" stroke-width="2"><circle cx="41" cy="150" r="15" fill="none" stroke-dasharray="3 5" stroke-width="3"/><circle cx="126" cy="150" r="15" fill="none" stroke-dasharray="8 4" stroke-width="3"/><path d="M126 58v76" stroke-dasharray="3 4"/><circle cx="212" cy="150" r="15" fill="#2f8fd6" fill-opacity=".45"/><path d="M200 78q12 8 24 0M196 92q16 11 32 0M192 106q20 13 40 0" fill="none" stroke="#fff"/><circle cx="295" cy="150" r="15" fill="#2f8fd6"/></g>
    <g text-anchor="middle" font-weight="700"><path d="M0 178h340v36H0z" fill="#fff4d8"/><text x="41" y="193">D</text><text x="126" y="193">C</text><text x="212" y="193">B</text><text x="295" y="193">A</text><text x="41" y="208">records</text><text x="126" y="208">surface</text><text x="212" y="208">detect</text><text x="295" y="208">see it</text></g></svg>`,
  caption: 'The four quality levels, from a guess on paper (D) to a pipe you have seen (A).',
  points: [
    { term: 'SUE: subsurface utility engineering', text: 'Finding, checking and recording buried pipes and cables, so that design and digging start from known ground.',
      game: 'Every surprise you hit was a pipe or cable nobody had told you about. SUE is the work that tells you first.',
      site: 'You would see a plan where each line carries a letter, D to A, that says how far to trust it.', pic: 'steps' },
    { term: 'Quality level D: records', text: 'Old drawings and what people remember. Useful for early planning, not for digging.',
      game: 'You had no records at all, only soil. Even an old drawing would have hinted that something was there.',
      site: 'Someone collects drawings from every owner and asks people who worked on the street. Pipes may have moved since.', pic: 'records' },
    { term: 'Quality level C: surface signs', text: 'Survey the covers, valves and poles you can see, then compare them with the records.',
      game: 'You saw houses and grass but no signs. Homes with lights and taps are a clue: something must feed them.',
      site: 'Walk the street and look for manhole covers, valve covers, poles and marker posts. A row of covers suggests a line below.', pic: 'covers' },
    { term: 'Quality level B: detection', text: 'Use instruments from the surface to find where a line runs, side to side.',
      game: 'This is “Ask Mole”. For 3 seconds, Mole showed what was hidden without anyone digging. Real instruments are less perfect than Mole.',
      site: 'A crew pushes a radar cart or carries a locator, then paints marks on the road above each line.', pic: 'detect' },
    { term: 'Quality level A: exposure', text: 'Uncover the line carefully at chosen points, then measure its exact position and depth.',
      game: 'When your spade hit a pipe, you learned exactly where it was, the expensive way. Level A finds it gently.',
      site: 'A small pit is opened by hand or with vacuum equipment. The pipe is seen, measured and written down.', pic: 'pit' },
  ],
  facts: [
    { text: 'Utility information is graded in four quality levels, from D (lowest) to A (highest).', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
    { text: 'India’s “Call Before u Dig” app was launched on 22 March 2023 to connect people who dig with the owners of what is buried.', name: 'Press Information Bureau, India', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1909105' },
    { text: 'A 2023 news report, quoting government figures, put telecom cable cuts in India at about ten lakh (one million) a year.', name: 'The Free Press Journal', url: 'https://www.freepressjournal.in/india/what-is-call-before-u-dig-application-launched-by-pm-modi-to-whom-will-it-benefit' },
  ],
  checks: [
    { q: 'You have only an old drawing of the street. Which quality level is that?', options: [['Level A', false, 'Level A means the pipe has been uncovered and measured.'], ['Level B', false, 'Level B needs an instrument reading from the surface.'], ['Level D', true, 'Records alone are the lowest level. They tell you what to look for, not where to dig.']] },
    { q: 'You must know the exact depth of a pipe at one crossing. What do you need?', options: [['A test hole at that point', true, 'Only careful exposure (level A) lets you measure the real depth.'], ['A photo of the manhole cover', false, 'That is level C. It hints at a line but gives no exact depth between covers.']] },
  ],
  can: ['Explain why digging first is not the fast option.', 'Name the four quality levels, D to A.', 'Ask “which level is this information?” before trusting a drawing.'],
};
