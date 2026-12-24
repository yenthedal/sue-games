const row = (y, a, b, c) => `<path d="M6 ${y}h92v34H6zM124 ${y}h92v34h-92zM242 ${y}h92v34h-92z" fill="${c}" stroke="#1c2f6b" stroke-width="1.800"/><path d="M100 ${y + 17}h20M218 ${y + 17}h20M114 ${y + 12}l7 5-7 5M232 ${y + 12}l7 5-7 5" fill="none" stroke="#a31f2b" stroke-width="2.500"/><g text-anchor="middle"><text x="52" y="${y + 21}" font-weight="700">${a[0]}</text><text x="170" y="${y + 21}">${a[1]}</text><text x="288" y="${y + 21}">${b}</text></g>`;
export const LEARN = {
  about: 'You were removing reasons, not winning arguments. People skip surveys because of how work is paid, dated and approved. Change that, and the survey happens by itself.',
  picture: `<svg viewBox="0 0 340 196" role="img" aria-label="Each excuse, its cause and the lever that removes it">
    <g text-anchor="middle"><text x="52" y="16" font-weight="700">you hear</text><text x="170" y="16" font-weight="700">the cause</text><text x="288" y="16" font-weight="700">the lever</text></g>
    ${row(26, ['no time', 'fixed date'], 'the permit', '#fffbee')}${row(68, ['no money', 'no budget line'], 'the contract', '#fdf3d4')}${row(110, ['no need', 'habit'], 'the sign-off', '#eef3f8')}${row(152, ['it was fine', 'luck unseen'], 'near misses', '#fffbee')}</svg>`,
  caption: 'Four excuses, the cause under each one, and the thing somebody can really change.',
  points: [
    { term: 'Pay item', text: 'A line in the contract that is measured and paid. If the survey is a pay item, doing it earns money instead of losing it.',
      game: 'The contractor said an hour of scanning is an hour without pay. “Pay for the survey as its own item” ended that.',
      site: 'The price list has a line called “utility survey” with a quantity and a rate, like digging or pipe laying.', pic: 'bill' },
    { term: 'Level bidding', text: 'When the tender asks every bidder to price the same survey, careful bidders are no longer punished for a higher price.',
      game: 'The small contractor feared losing the next job. “Ask every bidder to price the same survey” made it fair.',
      site: 'Every bid carries the same survey line. A bid that leaves it empty is easy to spot.', pic: 'bids' },
    { term: 'Permit condition', text: 'If permission to dig needs survey results, the survey enters the programme before any opening date is promised.',
      game: 'The city engineer had a festival and no week left. Survey days in the permit solve that before the date is announced.',
      site: 'The survey result is attached to the permit. No result, no digging date.', pic: 'permit' },
    { term: 'Near miss', text: 'Something almost went wrong. Unless near misses are recorded, luck looks exactly like skill.',
      game: 'The foreman said nothing happened last time. A shared list showed how often something nearly did.',
      site: 'A book or phone form in the site office: where, what, how close, and a photo. It is read out at the morning meeting.', pic: 'register' },
    { term: 'Who pays, who saves', text: 'The team that skips the survey saves today. Another team often pays for the damage. Good rules put both on the same table.',
      game: 'The finance officer could not invent a line. The shopkeeper feared a closed door. Each saw only one part of the cost.',
      site: 'A planning meeting puts the survey cost and the likely repair costs on one sheet, with everybody in the room.', pic: 'table' },
  ],
  facts: [
    { text: 'In US damage reports, digging without first notifying the utilities was the most persistent single root cause, year after year.', name: 'Common Ground Alliance, DIRT Report 2022', url: 'https://dirt.commongroundalliance.com/2022-DIRT-Report/Damage-Root-Causes-Remain-Consistent' },
    { text: 'A 1999 US study of 71 highway projects found USD 4.62 saved for every USD 1 spent on SUE. It is an average from US highways, not a promise for other projects.', name: 'FHWA, Purdue University study', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
    { text: 'This lever is already in use. In 2023 Nagaland told its departments to add a condition to every digging approval: report the location on the “Call Before u Dig” app before work starts.', name: 'Government of Nagaland notification', url: 'https://nagaland.gov.in/storage/PostFiles/CBuD%20Notification%20(1).pdf' },
  ],
  checks: [
    { q: 'A bidder says, “If I add a survey, I lose the job.” What removes that reason?', options: [['A safety poster in the office', false, 'The bidder already knows the risk. The price is the problem.'], ['The tender asks all bidders to price the same survey', true, 'Now nobody loses the job for being careful.'], ['A reminder to be honest', false, 'This is not about honesty. Careful bids lose under the present rule.']] },
    { q: '“Nothing happened last time.” What would test that claim?', options: [['A record of near misses', true, 'It shows how close last time really was.'], ['A longer working day', false, 'That changes the hours, not what people believe about the risk.']] },
  ],
  can: ['Ask “why?” before you offer an answer.', 'Tell a favour from a lasting fix.', 'Name one contract, permit or approval that could make the survey automatic.'],
};
