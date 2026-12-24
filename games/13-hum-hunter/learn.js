export const LEARN = {
  about: 'You used your ears to follow a cable. A real locator does the same: a sender puts a signal on a metal line, and a receiver on the surface hears where it is strongest.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A cable under the ground with rings of signal around it. Above it a curve of signal strength that peaks right over the cable">
    <path d="M0 0h340v190H0z" fill="#dfe3b4"/><path d="M0 104h340v86H0z" fill="#9a6b40"/><path d="M0 104h340" stroke="#3a2016" stroke-width="4"/><g fill="none" stroke="#b52a1d" stroke-width="2.500"><circle cx="170" cy="150" r="24"/><circle cx="170" cy="150" r="40" opacity=".7"/><circle cx="170" cy="150" r="60" opacity=".45"/></g><circle cx="170" cy="150" r="11" fill="#d5752a" stroke="#3a2016" stroke-width="3"/>
    <path d="M20 94C110 92 142 80 154 46q16-34 32 0c12 34 44 46 134 48" fill="none" stroke="#3a2016" stroke-width="4"/><path d="M170 30v96" stroke="#b52a1d" stroke-width="2.500" stroke-dasharray="6 5"/><g font-weight="700"><text x="182" y="22">loudest</text><text x="24" y="82">quiet</text><text x="282" y="82">quiet</text><text x="190" y="184" style="fill:#fff6dc">metal line with a signal</text></g></svg>`,
  caption: 'The signal spreads in rings around the line. On the surface it is strongest right above it.',
  points: [
    { term: 'Electromagnetic locating (EML)', text: 'A sender puts an alternating current on a metal line. The current makes a magnetic field, and the receiver picks up that field.',
      game: 'The red box was the sender. The yellow bar you moved was the receiver.', site: 'A box on the ground with a cable to a valve or clamp, and a person sweeping a long hand-held tool.', pic: 'wand' },
    { term: 'Peak', text: 'The place where the reading is highest. The line should lie below it.',
      game: 'Your chalk strokes grew taller and then shorter. The tallest one was the peak.', site: 'The operator sweeps left and right, slows down at the peak, and sprays a mark there.', pic: 'sweep' },
    { term: 'Active and passive', text: 'Active: you put your own signal on the line. Passive: you listen for signals that are already there, for example on a live power cable.',
      game: 'You always used your own sender. That is the active way, and it tells you which line you follow.', site: 'Crews often do both: a passive sweep for surprises first, then active tracing of each known line.', pic: 'passive' },
    { term: 'Signal strength', text: 'The signal gets weaker along the way. A weak and shaky reading means a less certain mark.',
      game: 'Far from the sender the needle trembled. Moving the sender made it steady again.', site: 'The operator moves the sender along the line and writes down where the signal was poor.', pic: 'weak' },
    { term: 'Approximate position', text: 'A mark from the surface is a good estimate, not a proof. In the quality levels of a survey, this is level B.',
      game: 'A mark counted when it was close. Nobody gets every mark exactly on the line.', site: 'Before digging close to the mark, a small trial pit shows the real line.', pic: 'trial' },
  ],
  facts: [
    { text: 'The US highway agency describes passive locating too: it finds lines that already carry a signal, such as powered cables.', name: 'FHWA InfoTechnology, cable and pipe locators', url: 'https://infotechnology.fhwa.dot.gov/?p=4074' },
    { text: 'The same agency lists cable and pipe locators among the main tools for finding utilities before a road is designed.', name: 'FHWA, site characterization and utility locating', url: 'https://www.fhwa.dot.gov/utilities/utilityrelo/4.cfm' },
  ],
  checks: [
    { q: 'The reading is high, and it still rises as you move on. What do you do?', options: [['Mark here, high is good enough', false, 'You are on the slope, so the line lies further on.'], ['Go on until it falls, then come back to the top', true, 'Only when you have passed the peak do you know where it was.']] },
    { q: 'At the far end of the street the needle jumps around. What is best?', options: [['Mark the middle of the jumps and go on', false, 'A guess in fresh paint looks as certain as a good mark.'], ['Move the sender closer and sweep again', true, 'A stronger signal gives a clear peak. If it stays poor, write that down.'], ['Turn the volume up', false, 'That makes the noise louder too.']] },
  ],
  can: ['Explain how a locator finds a metal line.', 'Find a peak by going past it and coming back.', 'Tell a certain mark from an uncertain one.'],
};
