/** Coins, needs and results are game values, invented for play. */
export const SECONDS = 120;
export const STEPS = [
  { name: 'Normal', note: 'five jobs, a few coins to spare', spare: 3 },
  { name: 'A twist', note: 'wet clay at one place, one spare coin', spare: 1, clay: true },
  { name: 'Expert', note: 'no spare coin, and a job will change', spare: 0, clay: true, news: true },
];
/** From least to most. Each one includes the ones before it. */
export const LEVELS = [
  { name: 'Old records', small: 'read the files', cost: 1 },
  { name: 'And a walk', small: 'compare with the lids', cost: 2 },
  { name: 'And locators', small: 'trace lines from above', cost: 4 },
  { name: 'And a test hole', small: 'see and measure it', cost: 7 },
];
/** need: index of the level that is enough. dig: how deep the job goes, 0 = not at all. */
export const JOBS = [
  { id: 'lines', name: 'New road lines', text: 'Fresh paint on the road. Nobody digs.', need: 0, dig: 0, why: 'Nothing goes into the ground.' },
  { id: 'lamp', name: 'New lamp heads', text: 'Change the lamps. The old posts stay where they are.', need: 0, dig: 0, why: 'The posts stay, so nobody digs.' },
  { id: 'tram', name: 'A tram, one day', text: 'Compare two streets for a tram. Nothing is built yet.', need: 1, dig: 0, why: 'You only choose a street. A first picture is enough.' },
  { id: 'price', name: 'A first price', text: 'Guess the cost of a new pavement for next year.', need: 1, dig: 0, why: 'It is a first guess, and it will be looked at again.' },
  { id: 'trees', name: 'Ten trees', text: 'Draw places for ten trees. Each place can still move a little.', need: 2, dig: 0.38, why: 'The places can move, if you know where the lines run.' },
  { id: 'water', name: 'A new water pipe', text: 'Draw the way of a new pipe. The way can still change.', need: 2, dig: 0.45, why: 'You can go around lines, if you know where they run.' },
  { id: 'pier', name: 'A bridge pier', text: 'Drill a deep foundation. It cannot move.', need: 3, dig: 0.95, why: 'It is deep, and it cannot move. Near is not enough.' },
  { id: 'drain', name: 'A tight drain', text: 'A new drain must pass between two old pipes. A hand of space is all there is.', need: 3, dig: 0.7, why: 'With so little space you need the measured depth.' },
];
export const CLAY = 'Wet clay here: radar sees almost nothing.';
export const NEWS = { lines: 'the new lines get a traffic island with a foundation, and the place is fixed', lamp: 'the old posts are rusty. New ones come, with deep feet, at fixed places' };
export const TEXT = {
  title: 'How Sure Is Enough?', goal: 'Give each job just enough looking. Then build.', coins: (n) => `${n} ${n === 1 ? 'coin' : 'coins'} left`, go: 'Build the street', news: 'News: ', team: 'One person speaks for each job. Argue for your coins.', empty: 'Give each job at least one level.', short: 'Not enough. ', fit: 'Just right. ', over: 'Safe, but more than it needed. ', lift: 'Lift the road',
};
export const RESULTS = {
  fit: { headline: 'Enough, and no more', why: 'You looked hardest where a job goes deep and cannot move, and lightly where nobody digs.' },
  close: { headline: 'Nearly the right measure', why: 'Most jobs had what they needed, but one job got less than its risk asked for.' },
  flat: { headline: 'The coins went to the wrong places', why: 'Some jobs were searched more than they needed, so the deep and fixed ones had to guess.' },
  thin: { headline: 'Too many guesses under one street', why: 'Records tell you what somebody once wrote, and that was not enough for jobs that dig deep.' },
  over: { headline: 'Safe, but heavy', why: 'Nothing was hit, but some looking changed no decision, and those coins are gone.' },
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The drill goes down beside the old main, not through it.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The trees stand a little to the left of the plan. Nobody minds.', street: { trees: 2 } },
    { when: '10 years', text: 'The next team finds your notes, with one line on how sure each line is.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The drill stops. The water does not.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The pier has been moved on paper three times.', street: { barrier: true, patches: 2 } },
    { when: '10 years', text: 'The file still says “position approximate”.', street: { patches: 4, cracks: 2 } },
  ],
};
