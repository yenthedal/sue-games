/** All numbers here are game values, invented for play. Strength of a mark runs from 0 (gone) to 1 (fresh). */
export const SECONDS = 80, LINES = 7, SEEN = 0.25, DIG = 60, SPRAY = 1.5, CALL = 5, SHORT = 6.6, LONG = 9;
export const STEPS = [
  { name: 'Normal', note: 'showers wash the paint away', base: 0.012, rain: 0.17, truck: 0, old: 0 },
  { name: 'A twist', note: 'showers, and lorries that wear the paint off', base: 0.012, rain: 0.17, truck: 13, old: 0 },
  { name: 'Expert', note: 'the permission for some marks runs out, even when the paint looks fresh', base: 0.012, rain: 0.18, truck: 16, old: 2 },
];
export const KINDS = ['power', 'water', 'gas', 'data'];
export const TEXT = {
  title: 'Fading Paint', goal: 'Keep every mark readable until the digger is past it. Hold a mark to spray it.', stop: 'Stop digger', go: 'Digger waits', wait: (n) => `Waited: ${n} s`,
  gone: 'Gone. Do not guess. The locator is coming back.', old: 'Too old. Asking for a new check.', back: 'Marked again.', hit: (k) => `Hit! Nobody could see the ${k} line.`, stale: (k) => `Dug by an old ${k} mark. It had run out.`,
};
export const NAMES = { power: 'power', water: 'water', gas: 'gas', data: 'phone' };
export const WHY = {
  good: 'You renewed the marks while they could still be read, and asked for a new check when one was gone or too old.',
  gone: 'The digger reached lines whose marks had washed away, and the driver had nothing to see.',
  old: 'The paint was still there, but the check behind it had run out, and nobody asked for a new one.',
  wait: 'Every line is safe, but the digger stood still for a long time while marks were made again.',
  none: 'The digger did not reach a line, so nothing was tested yet.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The trench is open and every line in it is whole.', street: { barrier: true, dark: true } },
    { when: '1 year', text: 'The crew photographs its marks each morning. It takes two minutes.', street: { patches: 1, trees: 1 } },
    { when: '10 years', text: 'The lines are on the plan with depths, measured when the trench was open.', street: { patches: 1, trees: 2 } },
  ],
  bad: [
    { when: '1 day', text: 'The street has no supply. The locator says: "I marked it three weeks ago."', street: { dark: true, wet: true, barrier: true } },
    { when: '1 year', text: 'Two firms still argue whether the paint was there that morning. There is no photo.', street: { patches: 2, wet: true } },
    { when: '10 years', text: 'The repair joint has failed twice.', street: { patches: 4, cracks: 2 } },
  ],
};
