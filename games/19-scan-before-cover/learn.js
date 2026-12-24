export const LEARN = {
  about: 'While the trench was open, everything could be seen and measured in seconds. After the soil came, the same information would have cost a survey.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Left: an open trench where the pipe with its bend is scanned. Right: the same trench closed. A map that missed the bend shows a straight line beside the real pipe">
    <path d="M0 0h340v190H0z" fill="#dfe9c4"/><path d="M14 44h148v102H14z" fill="#6e3a20" stroke="#2c2a16" stroke-width="3"/><path d="M18 122L88 68L158 118" fill="none" stroke="#1f8f8a" stroke-width="14"/><g fill="none" stroke="#fff" stroke-width="4"><circle cx="24" cy="118" r="13"/><circle cx="88" cy="68" r="15"/><circle cx="152" cy="114" r="13"/></g>
    <path d="M178 44h148v102H178z" fill="#9b5a34" stroke="#2c2a16" stroke-width="3"/><path d="M182 122L252 68L322 118" fill="none" stroke="#1f8f8a" stroke-width="12" opacity=".45"/><path d="M182 122L322 118" stroke="#fff" stroke-width="6" stroke-dasharray="12 8"/><path d="M252 82v34" stroke="#e9a51f" stroke-width="4"/>
    <g font-weight="700" text-anchor="middle"><text x="88" y="32">open: easy to see</text><text x="252" y="32">closed: only the map</text><text x="252" y="170">the map missed the bend</text></g></svg>`,
  caption: 'Miss one bend and the map draws a straight line. The pipe does not follow it.',
  points: [
    { term: 'As-laid record', text: 'A record of where the pipe really lies, made while it is still visible. It replaces the design drawing as the truth.',
      game: 'Your scans became the white line on the closed road.', site: 'The best moment is after laying and before filling. On many sites that is only a few hours.', pic: 'laid' },
    { term: 'Points that matter', text: 'Bends, joints, valves, ends and crossings. Between them a pipe runs straight, so these points are enough.',
      game: 'Each ring was a bend, the red valve or a place where a cable crosses.', site: 'The surveyor sets the pole on every bend and fitting, and at steps along a curve.', pic: 'rover' },
    { term: 'Position and depth', text: 'Each point needs a place on the map and a height for the top of the pipe. A photo alone gives neither.',
      game: 'The frame stood for a scan with real coordinates, not only a picture.', site: 'Look for a scale, a fixed point or a satellite antenna in the photo. Without them it cannot be measured.', pic: 'gauge' },
    { term: 'Attributes', text: 'What it is: owner, material, size, date, and who measured it, and how.',
      game: 'The game showed them only as colours and shapes.', site: 'A small board in the photo with the date, the size and the street name.', pic: 'board' },
    { term: 'Backfill', text: 'Filling the trench again. After this the pipe can be found only with tools, or by digging.',
      game: 'The toy trucks never waited for you.', site: 'Make "no filling before the survey" a hold point in the contract, so the crew does not have to choose.', pic: 'claypit' },
  ],
  facts: [
    { text: 'ASCE 75-22 is a standard for recording and sharing utility data, above all for lines that are newly laid or exposed.', name: 'ASCE, on standards 38-22 and 75-22', url: 'https://www.asce.org/publications-and-news/civil-engineering-source/society-news/article/2022/07/newly-updated-asce-38-22-utility-engineering-standard-and-new-companion-standard-asce-75-22-now-available' },
    { text: 'One US university asks its contractors to survey each pipe before backfill, to record the position and the height of the top of the pipe.', name: 'University of Arkansas, criteria for utility as-builts', url: 'https://fama.uark.edu/_resources/documents/ae-guide/part2_planning/criteria-for-Utility-As-Builts.pdf' },
  ],
  checks: [
    { q: 'The crew wants to fill the trench now. The surveyor comes in the evening. What is best?', options: [['Fill it, the design drawing shows the pipe', false, 'The design shows the plan. The pipe may have moved around an obstacle.'], ['Measure the bends and fittings now, before the soil goes in', true, 'It takes minutes now, and days later.'], ['Take one photo from the road', false, 'Better than nothing, but without a scale or fixed points it cannot be measured.']] },
    { q: 'Time is short. Which point is it worst to miss?', options: [['A bend', true, 'Without it the map draws a straight line where there is no pipe.'], ['A place in the middle of a straight part', false, 'The points on both sides already describe it.']] },
  ],
  can: ['Say when an as-laid record should be made, and why.', 'Choose the points that must be measured.', 'Tell a design drawing from an as-laid record.'],
};
