export const LEARN = {
  about: 'You changed the wave to fit the target and the soil. Ground penetrating radar has no single best setting, and in some soils it has none at all.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Three beams. A high frequency beam is short and fine. A low frequency beam is long and coarse. In wet clay the beam stops near the top">
    <path d="M0 0h340v190H0z" fill="#5b7180"/><path d="M0 40h226v150H0z" fill="#c49a56"/><path d="M226 40h114v150H226z" fill="#566771"/><path d="M0 40h340" stroke="#14191d" stroke-width="4"/>
    <g fill="#f2b705" fill-opacity=".5" stroke="#f2b705" stroke-width="2.500"><path d="M52 40h12l14 58H38zM162 40h12l28 132h-68zM278 40h12l14 28h-40z"/></g><g stroke="#fff3c4" fill="none"><path d="M50 50h16M48 58h20M46 66h24M44 74h28M42 82h32M40 90h36" stroke-width="2"/><path d="M158 60h20M152 86h32M146 114h44M140 144h56" stroke-width="7"/></g>
    <circle cx="58" cy="84" r="6" fill="#e4452d" stroke="#14191d" stroke-width="2"/><circle cx="168" cy="154" r="15" fill="#dfe6e4" stroke="#14191d" stroke-width="3"/><circle cx="284" cy="128" r="14" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
    <g text-anchor="middle" font-weight="700" font-size="14"><text x="58" y="26" style="fill:#fff">high</text><text x="168" y="26" style="fill:#fff">low</text><text x="284" y="26" style="fill:#fff">wet clay</text><text x="284" y="164" style="fill:#fff">not seen</text></g></svg>`,
  caption: 'High: fine but short. Low: deep but coarse. Wet clay: the signal is swallowed near the top.',
  points: [
    { term: 'Frequency', text: 'How fast the radar wave swings, given in megahertz (MHz). It is set by the antenna that you use.',
      game: '“High” and “Low” were two antennas. Changing took a moment.', site: 'Carts often carry two antennas and record both at once, so nobody has to choose in the field.', pic: 'freq' },
    { term: 'Depth against detail', text: 'Low frequency goes deeper, but small things blur or vanish. High frequency shows small things, but only near the surface.',
      game: 'Low waves rolled over the thin cable without seeing it. High waves stopped above the deep drain.', site: 'The report should say which antenna was used, and how deep it could really see that day.', pic: 'detail' },
    { term: 'Signal loss', text: 'Wet clay carries electricity well, so it turns the radar’s energy into heat. The signal dies after a short way.',
      game: 'You saw the beam shrink as soon as the cart reached the grey clay.', site: 'Puddles, cracked mud and sticky soil on your boots are warnings. Ask for a soil report before the survey.', pic: 'claypit' },
    { term: 'Test line first', text: 'Before the real survey, run the cart over a pipe that you know, at a known depth, in the same soil.',
      game: 'The first metres told you how far each beam reached in that soil.', site: 'Roll over a pipe between two manholes. If you cannot see it, you will not see its neighbours.', pic: 'testline' },
    { term: 'Reporting the limit', text: 'Where the signal did not reach, write “not clear” and use another method, such as a locator or a trial pit.',
      game: 'This was your flag. Without it, the place counted as missed.', site: 'Hatching on the plan, a note about the soil, and a proposal for what to do next.', pic: 'unknown' },
  ],
  facts: [
    { text: 'For good ground, the US highway agency gives up to about 100 feet (30 m) of depth at 100 MHz, but only about 12 feet (3.7 m) at 400 MHz. Water and clay make it much less.', name: 'FHWA InfoTechnology, ground penetrating radar', url: 'https://infotechnology.fhwa.dot.gov/gpr-ground-penetrating-radar-utility-general' },
    { text: 'A US research report says that in wet clay, radar may see only 3 to 4 feet deep (about 1 m).', name: 'National Academies Press, utility locating report', url: 'https://www.nap.edu/read/22265/chapter/9' },
  ],
  checks: [
    { q: 'The radar picture over wet clay is empty. What do you write?', options: [['“No utilities found”', false, 'The waves may never have reached them. This sentence can hurt somebody.'], ['“Not clear below this depth, wet clay. Check with a locator or a trial pit”', true, 'It says what you know, what you do not know, and what to do next.'], ['Nothing, since there is nothing to show', false, 'An empty place on a plan is read as empty ground.']] },
    { q: 'You look for a thin cable near the surface in dry sand. Which antenna do you try first?', options: [['High frequency', true, 'The cable is small and shallow, so detail matters more than depth.'], ['Low frequency, because deeper is always better', false, 'It goes deeper than you need and may blur the cable away.']] },
  ],
  can: ['Explain why no single radar setting works for everything.', 'Recognise soil where radar will struggle.', 'Report “not clear” instead of “nothing found”.'],
};
