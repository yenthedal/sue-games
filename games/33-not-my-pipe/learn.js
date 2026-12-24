export const LEARN = {
  about: 'A pipe does not change when it passes a gate, but its owner may. If nobody has written down where that happens, every problem starts with the question "whose is it?", while the water keeps running.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A pipe runs from the street through a gate and a garden to a house. The part in the garden has two possible owners">
    <path d="M0 0h340v190H0z" fill="#ece4d0"/><path d="M0 0h90v190H0z" fill="#b9b5a6"/><path d="M104 0h126v190H104z" fill="#c9cc9f"/><path d="M230 0h110v190H230z" fill="#e3cdb0"/><path d="M104 0v190M230 0v190" stroke="#a5803a" stroke-width="7"/><path d="M0 96h104" stroke="#2f5f7a" stroke-width="18"/><path d="M104 96h126" stroke="#26251c" stroke-width="18"/><path d="M107 96h120" stroke="#fffdf4" stroke-width="12" stroke-dasharray="12 8"/><path d="M230 96h110" stroke="#57602a" stroke-width="18"/><path d="M112 128h52M222 128h-52" stroke="#9a3c1d" stroke-width="3"/>
    <g text-anchor="middle"><text x="48" y="28" font-weight="700">street</text><text x="167" y="28" font-weight="700">garden</text><text x="286" y="28" font-weight="700">house</text><text x="48" y="74">company</text><text x="286" y="74">house owner</text><text x="167" y="74">who?</text><text x="167" y="150">gate? or wall?</text></g></svg>`,
  caption: 'The dashed part is where the calls bounce.',
  points: [
    { term: 'Point where ownership ends', text: 'The place on the line where one owner stops and the next begins. Often it is a meter, a valve, a gate or a wall.',
      game: 'White dots appeared on the map after the list was signed. They were at the gate or at the wall.', site: 'Look for a meter box or a stop valve near the gate, and ask what the supply contract says.', pic: 'meterpoint' },
    { term: 'Private line', text: 'A line that belongs to a house, a school or a factory. The big companies do not have it in their plans.',
      game: 'The green parts belonged to the house owners, and no office wanted to talk about them.', site: 'Ask the people who live there about pumps, garden lights, a second house or an old well.', pic: 'privatelines' },
    { term: 'Lost line', text: 'Also called orphan line. The company closed or was sold, the plan is gone, and the pipe is still there.',
      game: 'In the expert step "Never seen that pipe" was the honest answer of every office.', site: 'Treat it as live. Write it down with a photo and a place, and give it to one named person.', pic: 'tags' },
    { term: 'List of borders', text: 'A page that all owners sign: which line, which border, whom to call, and who takes what nobody owns.',
      game: 'The meeting cost six seconds, and then each call went straight to the right door.', site: 'It belongs in the office of the city and in the folder of each digging job.', pic: 'signedlist' },
    { term: 'One door for reports', text: 'One phone number for everyone who sees a problem. The offices sort it out behind the door.',
      game: 'You were that door. Without the list you could only guess.', site: 'The number is on the barrier and on the site board, and somebody answers it at night too.', pic: 'onedoor' },
  ],
  facts: [
    { text: 'In Colorado, USA, pipes and wires after the meter usually belong to the customer, and the owner must arrange to have them found before digging.', name: 'Colorado 811, private and public utilities', url: 'https://www.colorado811.org/resources/blog/private-v-public-utilities-whats-the-difference' },
    { text: 'The British safety guide warns that some lines, such as the short connections to houses, may be missing on the plans.', name: 'Health and Safety Executive, HSG47', url: 'https://www.hse.gov.uk/pubns/books/hsg47.htm' },
  ],
  checks: [
    { q: 'You find a pipe that is on no plan. Water board, gas and power say "not ours". What does this prove?', options: [['The pipe is dead and may be cut', false, 'It proves only that three offices do not know it. It can be private, or lost, and full.'], ['Only that its owner is not known yet', true, 'Protect it, record it, and ask on: the houses, the old companies, the city.']] },
    { q: 'What stops the calls from bouncing for good?', options: [['A written border for each line, signed by all owners', true, 'Then the answer does not depend on who picks up the phone.'], ['Friendlier people on the phone', false, 'They were already friendly. They simply did not know.']] },
  ],
  can: ['Explain where a pipe can change its owner.', 'Say what to do with a line that nobody knows.', 'Name what belongs on a list of borders.'],
};
