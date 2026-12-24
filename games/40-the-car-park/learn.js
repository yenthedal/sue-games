/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about the end of a project. At the start everybody thinks of the pipeline. Months later the ground has changed, new crews have come, and the last job is “only the surface”.',
  picture: `<svg viewBox="0 0 340 150" role="img" aria-label="Two cuts through the ground with one pipe. At the start of the project it is deep. At the end the ground is lower and the pipe is near the surface"><path d="M0 0h340v150H0z" fill="#dcc7a4"/><path d="M8 36h156v106H8z" fill="#8f7356"/><path d="M176 78h156v64H176z" fill="#8f7356"/><path d="M176 36h156" stroke="#7d3f22" stroke-width="3" stroke-dasharray="7 5"/><circle cx="86" cy="112" r="14" fill="#d9b03a" stroke="#2c2a2b" stroke-width="3"/><circle cx="254" cy="112" r="14" fill="#d9b03a" stroke="#2c2a2b" stroke-width="3"/><path d="M116 38v58M111 45l5-8 5 8M111 90l5 8 5-8M284 80v16M279 86l5-7 5 7M279 91l5 7 5-7" stroke="#2c2a2b" stroke-width="2.5" fill="none"/><g text-anchor="middle" font-weight="700"><text x="86" y="26">at the start</text><text x="254" y="62">at the end</text></g></svg>`,
  caption: 'The pipe did not move. The ground did.',
  points: [
    { term: 'Depth of cover', text: 'The soil between the top of the pipe and the surface. It can change when soil is taken away, washed off or pressed together.',
      game: 'A dashed line showed where the ground was last year. The machine worked well below it.', site: 'Do not read the depth from an old drawing. Ask for a new measurement after each change of level.', pic: 'covershift' },
    { term: 'Soil stabilising', text: 'A machine mixes cement or lime into the top soil to make it strong. Its drum works below the surface.',
      game: 'You drove such a machine. It looks like surface work, but the drum was in the ground.', site: 'Ask for the working depth of each “surface” machine: mixer, roller, ripper, post driver.', pic: 'mixdrum' },
    { term: 'Marker post', text: 'A post that shows that a pipeline is near. It does not show the depth or the exact line.',
      game: 'The post stood in the way. In the third look it was already gone.', site: 'A post is never “in the way”. Do not move it. Call the number on it.', pic: 'markerpost' },
    { term: 'Consent of the operator', text: 'The pipeline operator says in writing which machines may work above the pipe, and how.',
      game: 'Somebody could come “tomorrow at nine”.', site: 'Look for a permit or letter with the names of the machines. A new machine needs a new question.', pic: 'permit' },
    { term: 'Induction for late crews', text: 'Crews that arrive in the last weeks were not at the first meeting. They need the warning that the first crews had.',
      game: 'The radio said: “Bigger machines have been here all year.” That was no answer about today.', site: 'A short talk at the gate for each new crew, also for those who stay only one day.', pic: 'onepage' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'In Canada, work that reduces the soil cover above a pipeline counts as disturbing the ground.', name: 'Canada Energy Regulator, damage prevention guidance', url: 'https://neb-one.gc.ca/en/safety-environment/damage-prevention/damage-prevention-guidance-municipal-operations-maintenance-activities' },
    { text: 'The Canadian regulator warns that soil cover can become thinner over the years, for example by erosion, settling and soil removal.', name: 'Canada Energy Regulator, safety advisory 2022-01', url: 'https://cer-rec.gc.ca/en/safety-environment/industry-performance/information-safety-advisories/safety-advisory/2022/safety-advisory-sa-2022-01-depth-cover-agricultural-areas.html' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Ghislenghien.',
  checks: [
    { q: 'Large machines worked above the pipe for months without a problem. What does that prove?', options: [['That the pipe is deep enough for your machine too', false, 'The ground may be lower now, and your drum works below the surface.'], ['Only that nothing was seen until now', true, 'Damage can also stay without a sign. Ask for the depth today.']] },
    { q: 'A marker post stands exactly where you must work. What do you do?', options: [['Leave it, stop and call the operator', true, 'The post tells you that you do not know enough yet.'], ['Take it out and put it back later', false, 'The next driver sees a free way, and the post may return to a wrong place.']] },
  ],
  can: ['Explain how a deep pipe can become a shallow one.', 'Name three surface machines that work in the ground.', 'Say what you do with a post that stands in the way.'],
};
