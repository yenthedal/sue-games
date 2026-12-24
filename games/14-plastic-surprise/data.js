/** All numbers here are game values, invented for play. */
export const SECONDS = 75, SLOTS = 6, RADAR_COST = 3, CLIP_COST = 3;
export const STEPS = [
  { name: 'Normal', note: 'a beeper, and your own eyes', metal: 2, seen: 2, hidden: 0, traced: 0, wet: false, radar: false },
  { name: 'A twist', note: 'one plastic pipe leaves no sign above. You also get a radar', metal: 2, seen: 1, hidden: 1, traced: 0, wet: false, radar: true },
  { name: 'Expert', note: 'wet ground blinds the radar. A loose wire may help', metal: 1, seen: 1, hidden: 1, traced: 1, wet: true, radar: true },
];
export const CLUES = ['tap', 'meter', 'lid', 'strip'];     // things that a buried plastic pipe leaves above
export const PROPS = ['cycle', 'plant', 'bench', 'buckets'];  // things that mean nothing below
export const TEXT = {
  title: 'Plastic Surprise', goal: 'Find a clear place, then dig. The beeper hears only metal.', radar: `Radar here (${RADAR_COST} s)`, clip: `Join the wire (${CLIP_COST} s)`, dig: 'Dig here', slide: 'Slide the beeper first.',
  metal: 'You hit a metal pipe. The beeper told you!', plastic: 'Plastic! The beeper stayed silent.', clear: 'Clear ground. Good dig!', lucky: 'Clear, but you did not check. Lucky!', noise: 'The wet ground hides everything here.', clipped: 'The wire hums now. Slide the beeper again.',
};
export const WHY = {
  good: 'You did not trust the silence alone. You also used what you could see and other tools, so your holes were in clear ground.',
  silence: 'The beeper only hears metal, so the silence over a plastic pipe sounded just like clear ground.',
  ignored: 'The beeper found metal there, but the hole was dug anyway.',
  lucky: 'Your holes were clear, but some were not checked with the radar. That was luck, not knowledge.',
  none: 'No hole was dug, so the work did not start.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The hole is open and the plastic pipe beside it is safe.', street: { barrier: true, trees: 2 } },
    { when: '1 year', text: 'The plastic pipe is on the drawing now, with a note: "no wire".', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'New plastic pipes in this lane are laid with a wire above them.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Water fills the hole. The crew says: "But the machine was silent."', street: { wet: true, barrier: true } },
    { when: '1 year', text: 'The repair is plastic again, without a wire. The next crew will not hear it either.', street: { patches: 2, wet: true, trees: 1 } },
    { when: '10 years', text: 'The lane has been opened many times for the same silent pipe.', street: { patches: 5, cracks: 2 } },
  ],
};
