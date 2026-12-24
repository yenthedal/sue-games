/** All sums are game values, invented for play. The clauses are examples, not legal advice. */
export const SECONDS = 240, CASES = 5, BILL = 10, LAWYER = 1, GIVES = 3, RISK = 5;
/** limits: how much each seat pays without a contract. grow: seconds of arguing until the bill grows by one (0 = never). */
export const STEPS = [
  { name: 'Normal', note: 'five bills, four people, no contract yet', limits: [3, 2, 1, 1], grow: 0 },
  { name: 'A twist', note: 'the street stays closed while you argue, so the bill grows', limits: [3, 2, 1, 1], grow: 12 },
  { name: 'Expert', note: 'everybody pays even less, and the bill grows faster', limits: [2, 1, 1, 1], grow: 9 },
];
export const SEATS = [
  { id: 'contractor', name: 'Contractor', col: '#c0672a', no: ['I dug where the paper said!', 'My profit is already gone.', 'Tell me what I should have seen.'] },
  { id: 'client', name: 'Client', col: '#2c5d8a', no: ['I ordered a road, not a hole.', 'This was not in the budget.', 'I trusted all of you.'] },
  { id: 'owner', name: 'Line owner', col: '#8a2f46', no: ['It is my pipe that is broken!', 'We sent a plan. In 2009.', 'Did anybody phone us?'] },
  { id: 'insurer', name: 'Insurer', col: '#5b6630', no: ['Page 40, small print. Sorry.', 'Was it reported in time?', 'We feel with you. Not with money.'] },
];
/** split: coins for contractor, client, owner, insurer. */
export const CLAUSES = {
  unknown: { name: 'Unknown lines', text: 'Nobody could know it? The client pays, if it is reported the same day.', split: [0, 8, 0, 2] },
  marked: { name: 'Marked lines', text: 'Whoever digs by machine next to a mark pays.', split: [7, 0, 0, 3] },
  plan: { name: 'Wrong plans', text: 'The owner who gave a wrong plan pays.', split: [1, 0, 9, 0] },
  wait: { name: 'Waiting days', text: 'A fixed price for each day that the crew must wait.', split: [2, 4, 4, 0] },
  dump: { name: 'The contractor pays for everything', text: 'One line, very simple.', split: [10, 0, 0, 0] },
  nice: { name: 'We will all be careful', text: 'Sounds good. Everybody likes it.', split: null },
};
export const STORIES = {
  unknown: ['A brick drain that is on no plan. The digger is now inside it.', 'A cable from an army camp, 1944. No plan, no owner, a lot of sparks.'],
  marked: ['The blue line on the road was clear. The bucket did not care.', 'There was a flag. The flag is still there. The pipe is not.'],
  plan: ['The plan says two metres to the left. The pipe says no.', 'On the plan the cable goes around the tree. It never did.'],
  wait: ['The crew waits nine days until the gas company moves its pipe. Tea for twelve, every day.', 'The valve can only be closed by one person. That person is at a wedding.'],
};
export const TEXT = {
  title: 'Who Pays?', goal: 'Tap the seats to share the bill. All coins must go.', bill: (i) => `Bill ${i} of ${CASES}`, start: 'Who puts down the first coin?', left: (n) => `${n} ${n === 1 ? 'coin' : 'coins'} still to pay`, law: 'Call the lawyers', lawNote: 'The bill grows by 1, somebody gives in', covered: (n) => `The contract says: ${n}.`, use: 'Pay by contract', paid: (n) => `Paid. This bill cost ${n}.`, extra: (n) => `${n} of it for the argument.`, sign: 'Sign one sentence for the next time:', signed: 'In the contract:', none: 'nothing yet', next: 'Next bill', end: 'Close the cafe', grow: 'Still closed. The bill grows.', dump: 'The contractor signs, and quietly adds 5 to the price.', nice: 'Everybody smiles. Nobody knows what it means.', no: 'No more!',
};
export const WHY = {
  clauses: 'Who pays for what was written down before it happened, so the later bills were settled in a minute.',
  dump: 'Putting every risk on one person is quick, but that person raises the price, or hides the next damage.',
  argue: 'Nothing was agreed before, so each bill became a fight, and the fight was added to the bill.',
  none: 'No bill was paid, so the street is still closed.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'One phone call, one page, and the repair begins.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'Damage is reported at once, because nobody is afraid of it.', street: { trees: 2 } },
    { when: '10 years', text: 'The four still have tea together.', street: { trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Four people take photos of the same hole, from four sides.', street: { barrier: true, wet: true } },
    { when: '1 year', text: 'The court has a date. In spring. Maybe.', street: { barrier: true, patches: 1 } },
    { when: '10 years', text: 'Small damage is covered with soil now. Nobody says a word.', street: { patches: 4, sag: true, cracks: 2 } },
  ],
};
