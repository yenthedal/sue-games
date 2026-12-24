/** Game values and story text, invented for play. Not a forecast. */
export const SECONDS = 90;

export const STEPS = [
  { name: 'Normal', note: 'choose freely, then watch', coins: 4, forecast: false },
  { name: 'A twist', note: 'money for only two careful choices', coins: 2, forecast: false },
  { name: 'Expert', note: 'two careful choices, and news about what is coming', coins: 2, forecast: true },
];

/** care: costs one coin today. quick: free today. Order on screen changes, so read both. */
export const CHOICES = [
  { id: 'look', ask: 'A new water pipe is needed. What do you dig from?', care: 'A fresh survey of the ground', quick: 'The old drawing in the file' },
  { id: 'space', ask: 'Where does the new pipe go?', care: 'Its own clear lane, a longer way round', quick: 'The nearest gap between the others' },
  { id: 'record', ask: 'The pipe is in. What happens before the trench closes?', care: 'Measure it and draw what was really built', quick: 'Close it tonight, everyone is tired' },
  { id: 'share', ask: 'Where does the new record go?', care: 'To every utility on this street', quick: 'Into our own cupboard' },
];

/** What each choice turns into. `year` is when the street finds out. */
export const EVENTS = {
  look: { year: 2, good: 'Heavy rain. The old pipe that your survey found holds.', bad: 'Heavy rain. An old pipe nobody knew about, nicked on day one, starts to leak.', news: 'A very wet monsoon is expected' },
  record: { year: 4, good: 'A valve needs repair. One small hole, right place, first time.', bad: 'A valve needs repair. Three holes before anyone finds it.', news: 'The valves on this street are due for repair' },
  share: { year: 6, good: 'A cable company arrives, reads your record and goes round.', bad: 'A cable company arrives, knows nothing about your pipe and cuts it.', news: 'A cable company is moving in' },
  space: { year: 8, good: 'A joint is replaced in one morning. There is room to work.', bad: 'A joint fails. Three pipes must be moved to reach one.', news: 'Old joints on this street will be replaced' },
};

export const TEXT = {
  title: 'Ten Years Later',
  goal: 'Make four quick choices for this street. Then watch ten years pass.',
  coins: (n) => `Careful choices you can still pay for: ${n}`,
  noCoins: 'No money left for this',
  news: 'Heard on the street:',
  team: 'Show hands for each choice. The majority decides.',
  end: 'Ten years. Lift the road.',
};

export const RESULTS = {
  calm: { headline: 'A street with nothing to report', why: 'You paid a little at the start, so each later job knew what was there and stayed small.' },
  mixed: { headline: 'Some years were kinder than others', why: 'Every shortcut came back once, at the moment somebody else had to dig.' },
  rough: { headline: 'The savings did not last', why: 'The shortcuts were free on the day, but the street paid for each one later, with interest.' },
};
