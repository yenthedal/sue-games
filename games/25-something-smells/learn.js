export const LEARN = {
  about: 'In an emergency people want to repair, look or explain. All of that can wait. The order of the first five actions protects lives, because gas spreads faster than anybody can think.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Five steps in order: no sparks, people away against the wind, call from a safe place, keep others out, wait for the gas company">
    <path d="M0 0h340v190H0z" fill="#f4f4f0"/><path d="M34 60h272" stroke="#16181a" stroke-width="6"/><g stroke="#16181a" stroke-width="4"><circle cx="34" cy="60" r="24" fill="#d9291c"/><circle cx="102" cy="60" r="24" fill="#d9291c"/><circle cx="170" cy="60" r="24" fill="#fff"/><circle cx="238" cy="60" r="24" fill="#fff"/><circle cx="306" cy="60" r="24" fill="#1d6a3a"/></g>
    <g font-weight="700" text-anchor="middle"><g font-size="24"><text x="34" y="69" style="fill:#fff">1</text><text x="102" y="69" style="fill:#fff">2</text><text x="170" y="69">3</text><text x="238" y="69">4</text><text x="306" y="69" style="fill:#fff">5</text></g><text x="34" y="106">no</text><text x="34" y="122">sparks</text><text x="102" y="106">people</text><text x="102" y="122">away</text><text x="170" y="106">call</text><text x="170" y="122">for help</text><text x="238" y="106">keep</text><text x="238" y="122">others out</text><text x="306" y="106">wait</text><text x="68" y="158">seconds</text><text x="204" y="158">from a safe place</text></g><path d="M12 138h112M144 138h124" stroke="#16181a" stroke-width="3"/></svg>`,
  caption: 'Steps 3 and 4 can happen at the same time, if two people share them.',
  points: [
    { term: 'Signs of a leak', text: 'A smell, a hiss, bubbles in water, dust blowing up, or plants that die in a line. One sign is enough.',
      game: 'Each alarm began with another sign. In the expert step nobody smelled anything.', site: 'Some gas has no smell, and some people cannot smell it. Trust the first sign you notice.', pic: 'leaksigns' },
    { term: 'Source of ignition', text: 'Anything that can light the gas: a flame, a cigarette, a switch, an engine that starts, a phone.',
      game: '"Drive the van away" and "Switch on a lamp" were dangerous cards.', site: 'Advice differs on engines that are already running. Ask the gas company in your training, before it happens.', pic: 'sparks' },
    { term: 'Upwind', text: 'The side that the wind comes from. There the gas is blown away from you.',
      game: 'The white streaks and the arrow showed the wind. In the later steps it turned.', site: 'Look at smoke, dust, leaves or a flag. Agree each morning where everybody will meet.', pic: 'upwind' },
    { term: 'Calling for help', text: 'Say where you are, what happened, what you notice, and if anybody is hurt. Then stay reachable.',
      game: 'A call from inside the gas was "too early".', site: 'Write the numbers of the fire service and the gas company on the site board, and save them in every phone.', pic: 'contacts' },
    { term: 'Do not repair or cover', text: 'Soil does not hold gas back. It finds its way along pipes and drains, and can come up inside a house.',
      game: '"Push the soil back" and "Close the valve yourself" cost time in the gas.', site: 'Tell the gas company what was damaged, even if nothing leaks. A bent pipe can break later.', pic: 'creep' },
  ],
  facts: [
    { text: 'The US workplace safety agency says an emergency plan should include leaving the area at once, and then calling the emergency number and the utility company from a safe place.', name: 'OSHA, avoiding underground utilities during drilling', url: 'https://www.osha.gov/sites/default/files/publications/SHIB031318.pdf' },
    { text: 'US federal rules say that an excavator who damages a pipeline must tell the pipeline company quickly, whether it leaks or not.', name: 'PHMSA, excavator rule', url: 'https://www.phmsa.dot.gov/pipeline/excavator-final-rule/rule-language' },
  ],
  checks: [
    { q: 'You hear a hiss from the trench but smell nothing. What do you do?', options: [['Look for the hole before you alarm everybody', false, 'You would stand in the gas, if it is gas.'], ['Stop, get everybody away, then call', true, 'A false alarm costs an hour. The other mistake can cost lives.']] },
    { q: 'Everybody is out. Someone wants to go back to fetch the van. What do you say?', options: [['No. Nobody goes back until the gas company says so', true, 'Starting the engine can light the gas, and a van can be replaced.'], ['Yes, but quickly', false, 'One spark takes less than a second.']] },
  ],
  can: ['Put the five first actions in order.', 'Name four signs of a gas leak.', 'Find the upwind side on any street.'],
};
