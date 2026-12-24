export const LEARN = {
  about: 'You traced a line from one end to the other. Under a road, it is not enough to know that “a cable” is there. Someone must know which cable, and what it feeds.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two buried lines cross under a road. A signal put on one end makes only that line sing, all the way to its other end">
    <path d="M0 0h340v190H0z" fill="#d8ecc0"/><path d="M0 40h340v110H0z" fill="#b9c0c2"/><path d="M40 28C40 90 300 90 300 162" stroke="#1f2a1a" stroke-width="13" fill="none"/><path d="M40 28C40 90 300 90 300 162" stroke="#f2c84b" stroke-width="8" fill="none"/><path d="M130 28C130 90 210 90 210 162" stroke="#1f2a1a" stroke-width="11" fill="none"/><path d="M130 28C130 90 210 90 210 162" stroke="#8a9298" stroke-width="6" fill="none"/>
    <g fill="none" stroke="#c81e1e" stroke-width="3"><path d="M58 60q-10 6-8 18M100 80q-6 10 0 20M168 82q-6 10 0 20M240 92q-6 10 0 20M276 112q-8 8-4 20"/></g><path d="M16 6h48v22H16z" fill="#ffe27a" stroke="#1f2a1a" stroke-width="2.500"/>
    <g text-anchor="middle" font-weight="700"><text x="40" y="21">signal</text><text x="240" y="24">only one line sings</text><text x="300" y="182">its other end</text></g></svg>`,
  caption: 'Put a signal on one end, then follow it. The other line stays quiet.',
  points: [
    { term: 'Tracing', text: 'Following one line along its whole way, from a place where you know it to the place where it ends.',
      game: 'You followed one strand with your eyes from the hungry house up to its pot.', site: 'A crew starts at a valve, a manhole or a meter, and walks along the line, marking every few steps.', pic: 'trace' },
    { term: 'Putting a signal on a line', text: 'A transmitter is joined to a metal line, or clamped around it. That line then carries a signal that a receiver can follow.',
      game: 'This was the tug. Three seconds, and only one strand moved.', site: 'You see a small box connected to a valve or cable, and a person walking with a hand-held receiver.', pic: 'wand' },
    { term: 'Crossings', text: 'Where lines cross, it is easy to follow the wrong one. The signal can also jump to a neighbour.',
      game: 'Most wrong pots came from swapping strands in the tangle or under the sauce.', site: 'At a crossing the crew slows down, checks from both sides, and may open a small pit.', pic: 'cross' },
    { term: 'Abandoned lines', text: 'Old pipes and cables that no longer serve anybody but were left in the ground.',
      game: 'The bitten strand looked like all the others at both ends, but it fed nobody.', site: 'Treat every line as live until its owner proves that it is dead. A wrong guess here can kill.', pic: 'dead' },
    { term: 'Labels at both ends', text: 'A name and a number at each end, and on the drawing, save the next team from tracing it all again.',
      game: 'Imagine each strand with a little flag. You would have needed no time at all.', site: 'Tags on cables in chambers, numbers on valves, and the same numbers on the plan.', pic: 'tags' },
  ],
  facts: [
    { text: 'A locator can put its signal on a metal line in three ways: by direct connection, with a clamp around the line, or from the surface by induction.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/utilities/utilityrelo/4.cfm' },
    { text: 'Plastic pipe cannot be found by this method on its own, so companies often lay a metal tracer line beside it.', name: 'FHWA InfoTechnology, cable and pipe locators', url: 'https://infotechnology.fhwa.dot.gov/?p=4074' },
  ],
  checks: [
    { q: 'Two cables lie side by side in a pit. One must be cut. How do you choose?', options: [['Cut the older-looking one', false, 'Looks do not tell you what it feeds. This could be a live cable.'], ['Trace each one to its end and have the owner prove which is dead', true, 'Only the ends, and the owner’s proof, tell you which is which.'], ['Cut the one the drawing shows on the left', false, 'Cables move and drawings age. Prove it first.']] },
    { q: 'Your signal suddenly gets weaker at a crossing. What may have happened?', options: [['The line you follow may have turned, or the signal jumped to a neighbour', true, 'Go back, check from both sides, and do not mark on a guess.'], ['The pipe has ended, so stop here', false, 'It might, but at a crossing a turn or a jump is just as likely.']] },
  ],
  can: ['Explain what tracing a line means.', 'Say why crossings need extra care.', 'Treat every line as live until its owner proves otherwise.'],
};
