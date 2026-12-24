/** Story text and game values, invented for play. Nobody here is a villain: every reason is fair. */
export const SECONDS = 240;
export const ASK_COST = 3;
export const CARDS = 6;

export const STEPS = [
  { name: 'Normal', note: 'six excuses, four answers each', ask: false, stamps: Infinity },
  { name: 'A twist', note: `people give the short answer first. Ask why (${ASK_COST} seconds)`, ask: true, stamps: Infinity },
  { name: 'Expert', note: 'only three agreements can be signed. Spend them well', ask: true, stamps: 3 },
];

export const TEXT = {
  title: 'No Time, No Money',
  goal: 'Answer each excuse with something that really helps.',
  reader: (who) => `Reader, you are the ${who}. Say it like you mean it.`,
  vote: 'Everyone else: hands up for one answer, then tap it.',
  ask: `Ask why (${ASK_COST} seconds)`,
  noStamps: 'No agreements left',
};

export const KINDS = {
  rule: { label: 'Changes the rule', points: 2 },
  help: { label: 'Helps today', points: 1 },
  miss: { label: 'Solves a different problem', points: 0 },
  scold: { label: 'Blames the person', points: -1 },
};

/** type: the real reason behind the words. short: what they say before anyone asks why. */
export const EXCUSES = [
  { id: 'contractor', who: 'contractor', type: 'time', short: '“There is no time.”', says: '“My crew is paid by the metre. An hour of scanning is an hour without pay.”',
    rule: ['Pay for the survey as its own item in the contract', '“Then scanning is work, not waiting. Book them.”'],
    help: ['Scan tonight, while the crew rests', '“Good. That saves tomorrow. And the next street?”'],
    miss: ['Show them a chart of how radar works', '“Lovely chart. Still not paid.”'],
    scold: ['“Safety comes first. You should know that.”', '“I do know. My wage bill also knows.”'] },
  { id: 'city', who: 'city engineer', type: 'time', short: '“Not possible.”', says: '“The road must open before the festival. There is no week left for a survey.”',
    rule: ['Put survey days in the permit, before any opening date is announced', '“The date comes after the ground is known. I can defend that.”'],
    help: ['Survey only the two crossings we dig first', '“Two crossings by tomorrow? Yes.”'],
    miss: ['Find a cheaper survey company', '“I have the money. I do not have the week.”'],
    scold: ['“Dates are not important.”', '“Please come and tell the festival committee.”'] },
  { id: 'finance', who: 'finance officer', type: 'cost', short: '“Nice idea. No.”', says: '“The survey is not in the budget. I cannot invent a line.”',
    rule: ['Make the survey a fixed line in every road budget', '“A line I can sign. Finally.”'],
    help: ['Move a little from this street’s repair fund', '“This once. With a note. In three copies.”'],
    miss: ['Promise to finish in one night', '“Fast is nice. Who pays for the fast?”'],
    scold: ['“You only care about money.”', '“Yes. It is written on my door.”'] },
  { id: 'bidder', who: 'small contractor', type: 'cost', short: '“We do not need it.”', says: '“I gave the lowest price to win this job. If I add a survey, I lose the next one.”',
    rule: ['Ask every bidder to price the same survey', '“If everybody carries it, I can carry it too.”'],
    help: ['Share one survey with the cable company next door', '“Half the bill? Send me their number.”'],
    miss: ['Remind them that accidents happen', '“To people who win jobs. First let me win one.”'],
    scold: ['“Cheap work is bad work.”', '“Cheap work is how I got to this table.”'] },
  { id: 'operator', who: 'excavator operator', type: 'habit', short: '“No need.”', says: '“Twenty years I have dug by feel. The bucket tells me.”',
    rule: ['No bucket moves until the operator and the surveyor sign the marks together', '“My name on the marks? Then I will guard them.”'],
    help: ['Ask the operator to show the surveyor where the ground feels wrong', '“At last, somebody asks me.”'],
    miss: ['Offer overtime pay', '“Thank you. I will dig by feel for longer.”'],
    scold: ['Read out the definition of a utility survey', '“Very nice. Is there a film also?”'] },
  { id: 'engineer', who: 'site engineer', type: 'habit', short: '“It is already done.”', says: '“We always use the old drawing. It is in the file. The file is approved.”',
    rule: ['Approve a drawing only if it says who checked it, and when', '“Then ours is not approved. Oh.”'],
    help: ['Walk the street with the drawing and tick what you can see', '“That cover is not on here. Nor is that one.”'],
    miss: ['Print the drawing bigger', '“Now it is wrong in a larger size.”'],
    scold: ['“Throw that old paper away.”', '“That old paper is the only thing my boss signs.”'] },
  { id: 'foreman', who: 'foreman', type: 'luck', short: '“It will be fine.”', says: '“Last time we did not survey, and nothing happened.”',
    rule: ['Write down every near miss and share the list with all crews', '“That many? On our own street?”'],
    help: ['Ask the crew what they nearly hit last time', '“Nearly? Well. There was that one cable…”'],
    miss: ['Promise that the survey will be quick', '“Quick or slow, why check what is fine?”'],
    scold: ['“You were lucky, that is all.”', '“Good. Give me the lucky helmet again.”'] },
  { id: 'shop', who: 'shopkeeper', type: 'luck', short: '“Not in front of my shop.”', says: '“They dug here twice and my lights stayed on. Why block my door for a survey?”',
    rule: ['Agree one notice for every shop: survey day, digging day, number to call', '“If I know the day, I can plan my stock.”'],
    help: ['Survey the shopfront before opening time', '“Finished before my first tea? Fine.”'],
    miss: ['Show the contractor’s licence', '“Nice photo. I asked about my door.”'],
    scold: ['“You do not understand the risk.”', '“I understand that my shutter is down.”'] },
];

export const RESULTS = {
  rules: { headline: 'The table changed the rules', why: 'The excuses stopped because the reasons behind them were gone, not because anybody became a better person.' },
  favours: { headline: 'Sorted, for this street', why: 'Favours fixed today, but the same time and money problems will be waiting on the next street.' },
  wrong: { headline: 'Good answers, wrong questions', why: 'Each answer solved a problem nobody had, so the real reason to skip the survey stayed.' },
  lecture: { headline: 'Everyone agreed. Nobody changed.', why: 'People already knew the risk, so telling them again did not give them the time or the money.' },
  empty: { headline: 'The tea went cold', why: 'No excuse was answered, so every reason to skip the survey is still on the table.' },
};

export const LATER = {
  rules: [
    { when: '1 day', text: 'The survey starts. Nobody had to be brave to ask for it.', street: { patches: 0, trees: 3 } },
    { when: '1 year', text: 'New people sit at this table. The rules are still here, so the survey is too.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Nobody remembers the argument. They just survey first.', street: { patches: 1, trees: 3 } },
  ],
  favours: [
    { when: '1 day', text: 'The survey happens, thanks to a few kind people.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'Two of those people have moved to other jobs.', street: { patches: 3, cracks: 1, barrier: true } },
    { when: '10 years', text: 'Whether a street gets a survey depends on who is on duty.', street: { patches: 4, cracks: 2, shut: 1 } },
  ],
  poor: [
    { when: '1 day', text: 'Digging starts on time, without a survey.', street: { patches: 1, barrier: true } },
    { when: '1 year', text: 'Three teams have dug the same place, each one surprised.', street: { patches: 5, cracks: 2, wet: true, shut: 1 } },
    { when: '10 years', text: 'The same six excuses are read out at the same table.', street: { patches: 7, cracks: 4, sag: true, shut: 2, trees: 1 } },
  ],
};
