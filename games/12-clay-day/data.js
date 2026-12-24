/** All numbers here are game values, invented for play. Depths and reach are game units, not metres. */
export const SECONDS = 60;
export const LEN = 3;            // length of field for each buried thing
export const DEEP = 3;           // depth shown on the screen
export const TUNE = 0.45;        // seconds to change the wave
export const NEAR = 0.42;        // how close the cart must be
export const REACH = { sand: { high: 1.35, low: 3 }, loam: { high: 1.05, low: 2.3 }, clay: { high: 0.5, low: 0.9 } };
export const STEPS = [
  { name: 'Normal', note: 'dry sand and garden soil', soils: ['sand', 'loam'], speed: 0.95, dim: false },
  { name: 'A twist', note: 'wet clay swallows the waves. Flag what you cannot see', soils: ['sand', 'loam', 'clay', 'clay'], speed: 0.95, dim: false },
  { name: 'Expert', note: 'faster, and the soil shows only on the surface', soils: ['sand', 'loam', 'clay', 'clay'], speed: 1.2, dim: true },
];
export const TEXT = {
  title: 'Clay Day', goal: 'Switch to the wave that can find the next dashed shape.', high: ['High', 'fine, not deep'], low: ['Low', 'deep, but blurry'], flag: ['Flag', 'not clear here'],
  blurry: 'Missed. Low waves are too blurry for a thin cable.', shallow: 'Missed. High waves did not go that deep.', clay: 'Missed. Wet clay swallowed the waves. Flag it!', flagged: 'Good. “Not clear” is an honest answer.', early: 'Too early. A better wave would have found it.',
};
export const WHY = {
  sharp: 'You used low waves for deep things, high waves for thin things, and said so when the clay let nothing through.',
  one: 'One wave cannot do everything: low waves go deep but blur thin cables, and high waves stay near the surface.',
  silent: 'Wet clay swallowed the signal, and places without a flag will be read as “nothing there”.',
  quit: 'Many flags stood where another wave would have worked, so a tool was blamed for a wrong setting.',
  none: 'The cart did not reach anything in time.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The report shows what was found, and hatching where it was not clear.', street: { patches: 0, wet: true, trees: 3 } },
    { when: '1 year', text: 'The crew opened trial pits at the flags and found two drains.', street: { patches: 2, trees: 3 } },
    { when: '10 years', text: 'Teams here check the soil first, then choose the tool.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The report says “nothing found” across the clay.', street: { patches: 0, wet: true, trees: 2 } },
    { when: '1 year', text: 'An excavator finds the drain that the report did not mention.', street: { patches: 2, wet: true, barrier: true, trees: 2 } },
    { when: '10 years', text: 'People say, “That radar never works.” Nobody asks about the soil.', street: { patches: 4, cracks: 2, sag: true, trees: 1 } },
  ],
};
