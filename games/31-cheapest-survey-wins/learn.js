export const LEARN = {
  about: 'The cheap company did not lie. You asked for "one survey", and it gave you one survey. A price can only be compared when everybody prices the same work, and the buyer decides what that work is.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Without a list three offers have different contents and prices. With a list all three have the same contents">
    <path d="M0 0h340v190H0z" fill="#f7d9cb"/><path d="M170 10v170" stroke="#1d1a1c"/><g stroke="#1d1a1c" stroke-width="2"><path d="M20 126h34v30H20zM66 100h34v56H66zM112 44h34v112h-34z" fill="#5c93b0"/><path d="M194 84h34v72h-34zM240 74h34v82h-34zM286 62h34v94h-34z" fill="#5c93b0"/><path d="M194 108h34M240 104h34M286 98h34M194 132h34M240 130h34M286 128h34M112 82h34M112 120h34M66 128h34"/></g>
    <g text-anchor="middle"><text x="85" y="26" font-weight="700">no list</text><text x="256" y="26" font-weight="700">same list</text><text x="37" y="174">9</text><text x="83" y="174">27</text><text x="129" y="174">98</text><text x="256" y="174">same work, fair prices</text></g></svg>`,
  caption: 'On the left you compare three different things. On the right you compare three prices.',
  points: [
    { term: 'Scope of work', text: 'The written list of what the company must do and hand over. What is not on it is not in the price.',
      game: 'You ticked the boxes. An empty list gave prices from 9 to 98 for the same street.', site: 'It names the area, the methods, the depth work, the drawing and who signs it.', pic: 'scope' },
    { term: 'Quality level', text: 'A grade for how a line was found: from records only, up to seen in a test hole. The buyer can ask for a level at each place.',
      game: 'Records found a different line than the test hole did. No single tool found all.', site: 'On the drawing each line carries its level, D, C, B or A.', pic: 'levelsline' },
    { term: 'Method and ground', text: 'A locator needs metal. Radar can see plastic, but it is weak in wet clay. So the ground decides about the tools.',
      game: 'In Mill Street the radar would have been wasted money, because the notice said "heavy clay".', site: 'Ask the company why it chose each tool for your ground. A good one has an answer.', pic: 'waveclay' },
    { term: 'Selection by skill', text: 'First choose the company that can do the work, then agree on a fair price. This is another way to buy a survey.',
      game: 'Careful & Daughter was the only one who told you what was missing.', site: 'Ask for an old report as a sample, the names of the people, and one client to phone.', pic: 'bids' },
    { term: 'Cost of the whole street', text: 'The price of the survey plus the price of everything that it missed.',
      game: 'At the end of each notice the bill showed both parts. One hit cost 45.', site: 'Keep the bill for a repair next to the bill for the survey. They are often in different offices.', pic: 'twobills' },
  ],
  facts: [
    { text: 'In US road projects with federal money, survey companies must be ranked by their qualifications first. A fair price is then agreed with the best one.', name: 'US Federal Highway Administration, selecting SUE providers', url: 'https://www.fhwa.dot.gov/programadmin/suebrook.cfm' },
    { text: 'A US guideline sorts the information about buried lines into four quality levels, from D, records only, to A, seen in an open hole.', name: 'US Federal Highway Administration, on the ASCE guideline', url: 'https://www.fhwa.dot.gov/programadmin/asce.cfm' },
  ],
  checks: [
    { q: 'Three offers come: 20, 60 and 100. All say "complete survey". What do you do first?', options: [['Take the one in the middle, it is usually fair', false, 'You still do not know what any of them will do.'], ['Send all three the same list and ask for a new price', true, 'Now the prices can be compared, and gaps show up.']] },
    { q: 'All three offers now follow your complete list. May you take the cheapest?', options: [['Yes, if the company can show that it is able to do it', true, 'The lowest price is not bad by itself. The missing work was the problem.'], ['No, cheap is always bad', false, 'With the same work and enough skill, a lower price is simply a better price.']] },
  ],
  can: ['Say what must be on a request for a survey.', 'Match the method to the ground and the pipe.', 'Compare offers by the cost for the whole street.'],
};
