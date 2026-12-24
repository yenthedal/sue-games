/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 60;
export const CHANCE = [0.05, 0.35, 0.65, 0.95];                 // by number of signs
export const PLACES = { field: { harm: 1, name: 'field' }, homes: { harm: 3, name: 'homes' }, school: { harm: 5, name: 'school' }, hospital: { harm: 7, name: 'hospital' } };
export const STEPS = [
  { name: 'Normal', note: 'eight places, four bars', spots: 8, bars: 4, wet: 0 },
  { name: 'A twist', note: 'wet places drink two bars', spots: 10, bars: 5, wet: 3 },
  { name: 'Expert', note: 'twelve places, still five bars', spots: 12, bars: 5, wet: 4 },
];
export const TEXT = {
  title: 'Low Battery', goal: 'Few bars, many places. Check where a surprise would hurt most.', send: 'Send crew',
  empty: 'Battery empty. Send the crew.', low: 'Not enough bars for a wet place.', found: 'A line! The crew will be careful here.', clear: 'Nothing here.',
  hit: (p) => ({ field: 'Crack! Only a field, luckily.', homes: 'Crack! Homes without water.', school: 'Crack! The school goes home early.', hospital: 'Crack! The hospital is in the dark!' }[p]), safe: 'The crew got through!',
};
export const WHY = {
  wise: 'You spent your bars where a line was likely and where many people would suffer, so little was left to luck.',
  likely: 'You checked places with many signs but forgot to ask who would be hurt there.',
  harm: 'You checked important buildings even where nothing hinted at a line, and left riskier places open.',
  spread: 'The bars went to places where a line was unlikely or did little harm, so the risky ones were dug blind.',
  none: 'No crew was sent, so no street was finished.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'Battery empty, lights on, hospital open.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'The places you did not check are still marked “not checked”.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'The next crew has more bars and starts with your open places.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The bars were used, and the wrong place broke.', street: { patches: 2, dark: true, barrier: true, trees: 2 } },
    { when: '1 year', text: 'Nobody remembers the field you checked so well.', street: { patches: 3, cracks: 2, trees: 2 } },
    { when: '10 years', text: 'Checks are now spread evenly, “to be fair”. Things still break.', street: { patches: 4, cracks: 3, sag: true, trees: 1 } },
  ],
};
