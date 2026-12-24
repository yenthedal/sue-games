/** All costs are game values, invented for play. */
export const SECONDS = 240, YEARS = 4, ASK_AFTER = 2, WORK = 1, STOLEN = 2, DIGGER = 4, OWNER = 1;
/** thefts: how many open maps are misused each year. */
export const STEPS = [
  { name: 'Normal', note: 'you may talk before each vote', thefts: 1, talk: true },
  { name: 'A twist', note: 'nobody may talk before a vote', thefts: 1, talk: false },
  { name: 'Expert', note: 'no talking, and open maps are misused more often', thefts: 2, talk: false },
];
/** The private reason of each owner. All of them are fair. */
export const OWNERS = [
  { id: 'water', name: 'Water', col: '#4f8fb8', fear: 'Our map is from 1987. If we show it, everybody will see how bad it is.' },
  { id: 'gas', name: 'Gas', col: '#e0a93a', fear: 'A map of all gas valves in the wrong hands? I cannot sleep.' },
  { id: 'power', name: 'Power', col: '#c93d4c', fear: 'Last year somebody copied a map, dug at night and took our copper.' },
  { id: 'phone', name: 'Phone', col: '#5fae8d', fear: 'The other phone company would love to know where our cables are.' },
];
export const RULES = {
  club: { name: 'Common rules', text: 'Log in, see only the street you dig, and only if you share too', next: 'Now a shared map is safe, and hiding makes you blind.' },
  open: { name: 'All maps on the internet', text: 'Everybody can see everything, all the time', next: 'So can the copper thieves. More maps are misused.' },
  word: { name: 'We promise to share', text: 'A nice handshake, nothing written', next: 'A lovely afternoon. Nothing has changed.' },
};
export const TEXT = {
  title: 'Share or Hide', goal: 'Four owners, four maps. Vote in secret: share your map, or hide it?', year: (n) => `Year ${n} of ${YEARS}`, pass: (o) => `Give the device to ${o}`, away: 'All others look away.', talk: 'You may talk first.', quiet: 'No talking now.', ready: 'I am alone', share: 'Share', shareNote: (r) => (r === 'club' ? 'costs 1, and you can see the others' : 'costs 1, and may be misused'), hide: 'Hide', hideNote: (r) => (r === 'club' ? 'costs nothing, but you dig blind' : 'costs nothing. Today'),
  look: 'See what happened', res: 'What the year has cost', shared: 'shared', hid: 'hid', hits: (n) => (n ? `${n} ${n === 1 ? 'line' : 'lines'} hit. Nobody told the digger.` : 'No line was hit.'), theft: (o) => `Someone copied the map of ${o}. Two holes, no copper.`, theft2: (o) => `The map of ${o} was misused.`, next: 'Next year', rule: 'The four owners meet', ruleAsk: 'Vote by show of hands. What do you agree on?', end: 'Finish', people: 'Fewer than four players? One person can be two owners. More? Play in pairs.',
};
export const WHY = {
  club: 'With rules about who sees what, sharing became safe and hiding became expensive, so the maps came out by themselves.',
  open: 'Open maps saved pipes, but the owners who had a good reason to worry were punished for sharing.',
  hide: 'For each owner alone hiding looked free, but the street paid for every line that nobody had shown.',
  luck: 'You shared without any rules. That is brave, and it lasts until the first map is misused or a new person comes.',
  none: 'No year was finished, so the maps are still in the drawers.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'A digging crew logs in and sees one street, four colours, no secrets.', street: { trees: 1 } },
    { when: '1 year', text: 'Water has corrected its map of 1987. The others found the mistakes.', street: { trees: 2 } },
    { when: '10 years', text: 'New companies join because digging without the map costs more.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Four owners know a quarter of the street each.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'All four write letters: why did nobody tell us?', street: { patches: 3 } },
    { when: '10 years', text: 'Each has paid for the same street four times.', street: { patches: 5, cracks: 2 } },
  ],
};
