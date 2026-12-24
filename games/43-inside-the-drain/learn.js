/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about a pipe that was not yours. It stood in your way, and building around it was the quick and tidy answer. But from that day on it is out of sight, in a damp place, and on nobody’s map.',
  picture: `<svg viewBox="0 0 340 150" role="img" aria-label="Two drains. In the first a pipe passes through the damp drain. In the second the pipe passes below the drain in soil"><path d="M0 0h340v150H0z" fill="#c9b79a"/><g><path d="M40 28h86v84H40z" fill="#8b938e"/><path d="M52 40h62v60H52z" fill="#26343b"/><path d="M52 86h62v14H52z" fill="#5f8fa3"/><path d="M6 56h154v18H6z" fill="#e6e3c8" stroke="#1e282e" stroke-width="2.5"/><path d="M52 56h9v18h-9zM105 56h9v18h-9z" fill="#a35a34"/></g><g><path d="M214 28h86v84h-86z" fill="#8b938e"/><path d="M226 40h62v60h-62z" fill="#26343b"/><path d="M226 86h62v14h-62z" fill="#5f8fa3"/><path d="M180 62c26 0 8 66 34 66h86c26 0 8-66 34-66" fill="none" stroke="#1e282e" stroke-width="20"/><path d="M180 62c26 0 8 66 34 66h86c26 0 8-66 34-66" fill="none" stroke="#e6e3c8" stroke-width="15"/></g><g text-anchor="middle" font-weight="700"><text x="83" y="18" style="fill:#1e282e">built in</text><text x="257" y="18" style="fill:#1e282e">led around</text></g></svg>`,
  caption: 'Leading it around costs days. Building it in costs nothing on that day.',
  points: [
    { term: 'Utility conflict', text: 'Two structures need one place. The answer is a decision with the owner: move one, change the other, or protect both.',
      game: 'The pipe ran through your drain, and the concrete was due at two.', site: 'A row in the conflict list: what, where, owner, decision, name, date. No row means no decision.', pic: 'clash' },
    { term: 'Corrosion', text: 'Metal is eaten by water and air. In damp places it can go faster, above all where the coating is broken.',
      game: 'Drops hung below the pipe. In the third look it was brown near the wall.', site: 'Look for brown stains, bubbles in the paint and wet places where a pipe passes a wall.', pic: 'rustpass' },
    { term: 'Cathodic protection', text: 'A weak electric current that protects buried steel. It works through the soil around the pipe. In air it does not work.',
      game: 'Inside the drain the pipe hung in air, not in soil.', site: 'Small posts or boxes with test wires along steel pipelines. Ask the owner what they are for.', pic: 'cpost' },
    { term: 'Unknown line', text: 'A line that nobody claims. It is treated as live and important until somebody has proved what it is.',
      game: 'Somebody said: “If nobody misses it, it cannot be important.” That is a wish.', site: 'Take photos, measure the place, report it in writing to the city, and keep it open.', pic: 'unknown' },
    { term: 'Record at the place', text: 'A plate on the pipe and an entry on the map. Both tell the next person what crosses here.',
      game: 'There was no name and no number on the pipe.', site: 'A small plate with owner, content and a telephone number, at each place where a pipe passes a wall.', pic: 'tags' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'The US regulator names coatings and cathodic protection as main ways to prevent corrosion on the outside of pipelines.', name: 'PHMSA fact sheet, external corrosion', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fsexternalcorrosion' },
    { text: 'It also says that cathodic protection is not used against corrosion in open air.', name: 'PHMSA fact sheet, cathodic protection', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fscathodicprotection' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Kaohsiung.',
  checks: [
    { q: 'A steel pipe is well protected in the soil. Now it will pass through a damp drain. Is it still protected there?', options: [['Yes, it is the pipe of a good owner', false, 'In open air the current through the soil does not help. The place has changed.'], ['Not for sure. Ask the owner before you close anything', true, 'Only the owner can say how the pipe is protected and how it can be checked.']] },
    { q: 'You find a pipe that is on no plan. Three companies say that it is not theirs. What is it?', options: [['An unknown line, to be treated as live', true, 'Three times “not mine” does not prove that it is empty.'], ['An old pipe without use', false, 'Perhaps. But nobody has shown it yet.']] },
  ],
  can: ['Explain why a pipe should not be built into a drain.', 'Act when you find a line that nobody claims.', 'Name what belongs on a plate at a pipe.'],
};
