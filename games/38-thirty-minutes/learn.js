const box = (x, t1, t2, n) => `<path d="M${x} 24h72v62h-72z" fill="#f0ecdc" stroke="#1c2622" stroke-width="2.500"/><text x="${x + 36}" y="50" text-anchor="middle" font-weight="700">${t1}</text><text x="${x + 36}" y="70" text-anchor="middle">${t2}</text><text x="${x + 36}" y="108" text-anchor="middle">${n}</text>`;
/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about the time between a jolt and a phone call. People want to be sure before they raise an alarm. But finding out takes minutes, and the people who can close the gas are not told in that time.',
  picture: `<svg viewBox="0 0 340 122" role="img" aria-label="Four steps after a hit: stop the machine, move everybody away, call emergency services and the owner, wait until the owner says it is safe"><path d="M20 55h300" stroke="#1c2622" stroke-width="2.500"/>${box(4, 'stop', 'the machine', 'at once')}${box(90, 'away', 'everybody', 'at once')}${box(176, 'call', 'the owner', 'from far')}${box(262, 'wait', 'for a clear', 'answer')}</svg>`,
  caption: 'A general order after a hit on a gas line. Your country and your gas company have their own rules. Learn those.',
  points: [
    { term: 'Signs of a hit', text: 'A jolt, a sudden change of pressure, a hiss, a smell, bubbles in mud. One sign is enough to stop.',
      game: 'The needle fell and you heard a hiss. In the second look the signs were weak.', site: 'Ask the operator: “What did you feel?” Take the answer seriously, even if nothing can be seen.', pic: 'leaksigns' },
    { term: 'Sources of fire', text: 'Engines, welding, switches, cigarettes and phones close to the gas can light it. Move away before you call.',
      game: 'The choice said: “Walk away and call”. It did not say: “Call from the edge of the hole.”', site: 'The crew leaves on foot and calls from a safe place. The gas company tells how far that is.', pic: 'sparks' },
    { term: 'Gas follows open ways', text: 'Leaking gas does not have to come up where the pipe is broken. It can move through soil, drains, sewers and ducts.',
      game: 'In the drawing you saw the gas go from the hole to a sewer and then to a pit.', site: 'Think of manholes, basements and other pits near you. Warn the people there too.', pic: 'creep' },
    { term: 'Permission to stop', text: 'A rule, agreed before the work, that anybody may stop the work and call without asking.',
      game: 'The boss asked: “Are you sure?” That took nine minutes.', site: 'Said aloud in the morning talk, and never punished when it was only a stone.', pic: 'stophand' },
    { term: 'Emergency number at the machine', text: 'The number of the gas company and of the emergency services, where the operator can see it.',
      game: 'In the third look the number was on a board, half covered.', site: 'A sticker in the cab. Check once a month that the number still works.', pic: 'contacts' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'US rules say: if digging damages a pipeline and gas or dangerous liquid comes out, the digger must promptly call 911.', name: 'PHMSA, excavator rule', url: 'https://www.phmsa.dot.gov/pipeline/excavator-final-rule/rule-language' },
    { text: 'These US rules also ask for a report to the pipeline operator after any damage, also when nothing leaks.', name: 'PHMSA, excavator rule', url: 'https://www.phmsa.dot.gov/pipeline/excavator-final-rule/rule-language' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Daegu.',
  checks: [
    { q: 'The drill jolts. You hear nothing and smell nothing. What now?', options: [['Stop, and treat it as a hit until someone has shown that it is not', true, 'A wrong alarm costs an hour. A late one can cost much more.'], ['Drill on carefully and watch', false, 'The drill may open the damage further.']] },
    { q: 'You are 5 metres from the hole and you smell gas. Your phone is in your pocket.', options: [['Call at once from here', false, 'The call is right, the place is not. Walk away first.'], ['Walk away with everybody, then call', true, 'Distance first. Then the call reaches the people who can close the gas.']] },
  ],
  can: ['Name four signs that a line was hit.', 'Say in which order you act after a hit.', 'Explain why a call must not wait for certainty.'],
};
