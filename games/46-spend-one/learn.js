export const LEARN = {
  about: 'This was about the price of knowing. A look costs a little, always. A hit costs a lot, sometimes. So a look is worth its coin where a line is likely and a hit would be expensive, and it is wasted where nothing gives you a reason.',
  picture: `<svg viewBox="0 0 340 178" role="img" aria-label="A curve of coins saved. The first looks save much, the later looks save less and less">
    <path d="M0 0h340v178H0z" fill="#fbeecb"/><path d="M40 20v124h284" fill="none" stroke="#2b1712" stroke-width="3"/><path d="M40 144C70 60 130 42 190 40c50-1 90 8 130 22" fill="none" stroke="#8c2a1c" stroke-width="5"/><g fill="#d99a1f" stroke="#2b1712" stroke-width="2.5"><circle cx="66" cy="93" r="9"/><circle cx="112" cy="55" r="9"/><circle cx="190" cy="40" r="9"/><circle cx="304" cy="57" r="9"/></g><g text-anchor="middle"><text x="182" y="168">more and more looking</text><text x="86" y="126" text-anchor="start">first looks: much gain</text><text x="262" y="92">last looks:</text><text x="262" y="108">cost more than they save</text></g><text x="46" y="16" font-weight="700">coins kept</text></svg>`,
  caption: 'This curve is a picture of the idea, not measured data.',
  points: [
    { term: 'Expected loss', text: 'The chance of a hit times the cost of a hit. If this is more than the price of a look, look.',
      game: 'A lid meant: a line in 7 of 10 cases. A hit cost 5 coins. So a coin for a look was a good deal.', site: 'Ask for each part of the road: “How likely is a line here, and what would it cost us to break it?”', pic: 'risk' },
    { term: 'Surface signs', text: 'Lids, patches, poles, valves and shops. They cost nothing to see, and they tell you where to spend.',
      game: 'You could read the signs before you paid.', site: 'Walk the street first and mark each sign on the plan. Then order the survey.', pic: 'covers' },
    { term: 'New asphalt', text: 'A new surface hides old signs. “I see nothing” is then no proof.',
      game: 'In the later rounds, black asphalt covered some signs.', site: 'A dark, smooth strip without patches. Ask what was there before, and look at older photos.', pic: 'covered' },
    { term: 'Limits of a survey', text: 'No tool sees everything. A survey makes a hit less likely. It does not make it impossible.',
      game: 'In the expert round, the digger sometimes hit a line where you had looked.', site: 'Good reports have a part called “limits”: where the tool did not work, and why. Read it first.', pic: 'reportphoto' },
    { term: 'An average is not a promise', text: 'Studies give a mean for many projects. Your road can be far better or far worse.',
      game: 'On the road by the field you may have found nothing at all.', site: 'If somebody shows you “1 spent, 4 saved”, ask: where, when, and for how many projects?', pic: 'riskprice' },
  ],
  facts: [
    { text: 'A US study from 1999 looked at 71 highway projects in four states. On average, each dollar for this kind of survey saved 4.62 dollars. This is an average for US highways, not a promise for your project.', name: 'FHWA, Purdue University study', url: 'https://www.fhwa.dot.gov/programadmin/pus.cfm' },
    { text: 'The US highway agency writes that quality levels may be thought of as degrees of risk: how much information is needed to design and build a project well.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
  ],
  checks: [
    { q: 'A look costs 1. A hit costs 5. In one part of the road, a line is there in 1 of 20 cases. Is a look worth it, in coins?', options: [['Yes, always look', false, 'One in twenty times five is a quarter of a coin. The look costs four times as much.'], ['No, only in coins', true, 'But coins are not all. If a hit could hurt people, you look anyway.']] },
    { q: 'Your boss says: “The study promises 4.62 for each 1.” What do you say?', options: [['Good, then we will save that', false, 'The number is an average from US highways in the 1990s.'], ['It is an average. Let us look at our own risks', true, 'Use it to show that looking can pay. Do not put it into your budget.']] },
  ],
  can: ['Explain when a look is worth its price.', 'Read the free signs before you pay for a survey.', 'Use the number from the study fairly.'],
};
