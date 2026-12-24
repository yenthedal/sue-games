/** All numbers here are game values, invented for play. */
export const SECONDS = 85, HALF = 6, WIDE = 2, TIE = 0.85, BREAK_COST = 5, LOAD = 2.6;
/** rings: where straps are needed across the trench. hold: seconds until it breaks without any strap. */
export const KINDS = {
  steel: { name: 'steel pipe', rings: [0], hold: 17, r: 0.3 },
  plastic: { name: 'plastic pipe', rings: [-0.85, 0.85], hold: 11.5, r: 0.24 },
  cable: { name: 'bundle of cables', rings: [-0.85, 0.85], hold: 10, r: 0.17 },
  clay: { name: 'clay pipe', rings: [-1.3, 0, 1.3], hold: 9, r: 0.36 },
};
export const STEPS = [
  { name: 'Normal', note: 'five lines in each trench', lines: 5, every: 3.1, bags: 0, rain: 0 },
  { name: 'A twist', note: 'somebody hangs tool bags on the pipes. Tap them away', lines: 5, every: 3.1, bags: 6, rain: 0 },
  { name: 'Expert', note: 'faster digging, and rain loosens a strap now and then', lines: 6, every: 2.7, bags: 7, rain: 6.5 },
];
export const TEXT = {
  title: 'Hanging Pipes', goal: 'Tap each ring to tie a strap, before the pipe sags and breaks.', tally: (n) => `Lines held: ${n}`, broke: (k) => `The ${k} broke under its own weight.`, bag: 'A tool bag hangs on the pipe! Tap it away.', off: 'Bag gone. A pipe is not a hook.', loose: 'The rain has loosened a strap!', done: 'All lines hang safely. Next trench.', part: 'Trench finished. Not every line is whole.',
};
export const WHY = {
  good: 'You supported the weakest lines first, soon after they came free, so no line had to carry its own weight for long.',
  late: 'The soil had carried these pipes for years, and when it was gone nothing held them.',
  order: 'You tied strong pipes while a weak one was hanging free, and the weak one could not wait.',
  none: 'No line was free yet, so there was nothing to hold.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The new line is laid below. The old ones have not moved.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'Soil was packed carefully under each pipe before the straps came off.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'No leak at any of the crossings.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The trench is full of water, and nobody touched the pipe.', street: { wet: true, dark: true, barrier: true } },
    { when: '1 year', text: 'A joint that only sagged a little has started to leak.', street: { patches: 2, wet: true } },
    { when: '10 years', text: 'The road has sunk exactly above the old trench.', street: { patches: 3, sag: true, cracks: 2 } },
  ],
};
