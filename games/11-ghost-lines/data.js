/** Game values, invented for play. Widths and depths are units for drawing, not survey guidance. */
export const SECONDS = 60;
export const WIDTH = 6;      // the street, in game metres
export const DEEP = 2.2;     // bottom of the picture
export const TOL = 0.3;      // how close a mark must be, sideways

export const STEPS = [
  { name: 'Normal', note: 'three quiet streets', pipes: [1, 2, 2], stones: 0, layer: false, clay: false },
  { name: 'A twist', note: 'crowded ground, and not every line is a pipe', pipes: [2, 3, 3], stones: 2, layer: true, clay: false },
  { name: 'Expert', note: 'wet clay hides part of the picture. Tap there to paint “?”', pipes: [1, 2, 2], stones: 1, layer: true, clay: true },
];

export const TEXT = {
  title: 'Ghost Lines',
  goal: 'Paint a mark over every buried pipe.',
  push: 'Push the cart all the way across first.',
  lift: 'Lift the road',
  pushFirst: 'Scan the whole street first',
  notScanned: 'The cart has not been there yet.',
  tag: { found: 'on the pipe', arm: 'on the arm', stone: 'a stone', layer: 'a soil layer', empty: 'nothing here', unsure: 'good question', missed: 'missed' },
};

export const WHY = {
  perfect: 'The curve peaks when the cart stands right over the pipe, so a mark at the peak sits on the pipe.',
  arm: 'The arms of a curve are the same pipe seen from further away, so a mark on an arm misses the pipe.',
  clay: 'Wet clay swallowed the signal there, so an empty picture did not mean empty ground.',
  missed: 'Some curves had no mark, so the digging crew would not know those pipes are there.',
  noise: 'Stones and soil layers send back echoes too, so not every line is a pipe.',
  none: 'With no paint on the road, the next crew has no warning at all.',
};

export const LATER = {
  good: [
    { when: '1 day', text: 'The crew reads your paint and digs by hand near each mark.', street: { patches: 1, barrier: true, trees: 3 } },
    { when: '1 year', text: 'The new cable is in and nothing was cut to get it there.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Your marks were drawn on a plan, so nobody has to guess on this street.', street: { patches: 1, trees: 3 } },
  ],
  poor: [
    { when: '1 day', text: 'The crew trusts your paint and digs where you left the road blank.', street: { patches: 2, barrier: true, wet: true } },
    { when: '1 year', text: 'The road has been opened three times to fix one mistake.', street: { patches: 4, cracks: 2, shut: 1 } },
    { when: '10 years', text: 'The wrong marks were copied onto a plan, and people still believe them.', street: { patches: 6, cracks: 3, shut: 1, sag: true } },
  ],
};
