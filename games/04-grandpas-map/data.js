/** All numbers here are game values, invented for play. Level 1: no technical words before the result. */
export const SECONDS = 75;
export const SHORT = 10, LONG = 13;   // the street seen from above
export const SHEET = 3.3;             // half the width of the map sheet
export const CLOSE = 0.62;            // how near the spade must be
export const WRONG_COST = 6;

export const STEPS = [
  { name: 'Normal', note: 'one thing has moved since Grandpa drew this', marks: 4, moved: 1, together: false },
  { name: 'A twist', note: 'two things have moved', marks: 5, moved: 2, together: false },
  { name: 'Expert', note: 'three have moved, and two of them moved together', marks: 5, moved: 3, together: true },
];
export const KINDS = {
  well: { name: 'well', old: 'Moss on the well. It has been here for ever.', new: 'Fresh cement. This well was dug last year.' },
  tree: { name: 'tree', old: 'A thick old trunk. Grandpa sat here as a boy.', new: 'A thin young tree, planted after the storm.' },
  shrine: { name: 'shrine', old: 'Worn stone steps. Nobody moved this.', new: 'New paint and a new base. It was shifted for the road.' },
  tank: { name: 'water tank', old: 'Rusty legs. This tank is older than the shops.', new: 'Shiny bolts. They built this tank over here.' },
  gate: { name: 'gate', old: 'Cracked old pillars. The gate still stands.', new: 'The wall was rebuilt, and the gate with it.' },
};
export const TEXT = {
  title: 'Grandpa’s Map', goal: 'Slide the old map until it fits. Then dig at the X.',
  dig: 'Dig at the X', hit: 'Clang! The sweet tin!', miss: 'Only soil. Which landmark lied?', next: 'Here is another map.',
};
export const WHY = {
  sharp: 'You trusted the old, worn things and ignored the shiny new ones, so the X landed in the right place.',
  fooled: 'Some landmarks had moved since the map was drawn, so a map that fitted them pointed to the wrong spot.',
  none: 'No tin was found, because the map never settled on the landmarks that had stayed where they were.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The tin is open. The sweets are, sadly, forty years old.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'You wrote today’s date on a new map, and what you measured from.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Your grandchild finds your tin at the first try.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Holes everywhere. The map is still “correct”, everyone says.', street: { patches: 4, barrier: true, trees: 2 } },
    { when: '1 year', text: 'Nobody corrected the map. It goes back in the drawer.', street: { patches: 4, cracks: 1, trees: 2 } },
    { when: '10 years', text: 'Someone else takes the map out of the drawer.', street: { patches: 6, cracks: 2, sag: true, trees: 1 } },
  ],
};
