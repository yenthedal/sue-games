export const LEARN = {
  about: 'You worked at two speeds. That is how good crews dig: quickly where the ground is known to be clear, and slowly, by hand, beside a marked line.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A buried line with a slow zone on each side. Machines stay outside the zone, hand tools work inside it">
    <path d="M0 0h340v190H0z" fill="#deb776"/><path d="M0 62h340v66H0z" fill="#f2e6cc"/><path d="M0 62h340M0 128h340" stroke="#97251f" stroke-width="3" stroke-dasharray="9 6"/><path d="M0 95h340" stroke="#14283f" stroke-width="13"/><path d="M0 95h340" stroke="#24517b" stroke-width="8"/>
    <g fill="#e9b43d" stroke="#14283f" stroke-width="2.500"><path d="M28 14h54v26H28zM82 22l26-12 12 22"/><path d="M28 150h54v26H28zM82 158l26-12 12 22"/></g>
    <path d="M250 66v18m-9 0h18l-4 12h-10z" fill="#9aa3a8" stroke="#14283f" stroke-width="2.500"/><g text-anchor="middle" font-weight="700"><text x="230" y="36">machine: work normally</text><text x="230" y="172">machine: work normally</text><text x="112" y="82">slow zone: hand tools</text></g></svg>`,
  caption: 'Seen from above. The snake is the buried line. The dashed lines are the edge of its slow zone.',
  points: [
    { term: 'Tolerance zone', text: 'A strip on both sides of a marked line where crews work differently, because the mark shows only roughly where the line is.',
      game: 'Around each snake there was an invisible distance where it could hear you. Outside it, speed did no harm.', site: 'The strip is measured from the paint mark on the road. Its width is set by local rules or by the owner of the line, so ask.', pic: 'zone' },
    { term: 'Soft digging', text: 'Digging in a way that will not break a pipe: hand tools used gently, or a machine that loosens soil with air or water and sucks it up.',
      game: 'Slow rubbing took longer for each bell, but it never woke anything.', site: 'You see spades and small tools beside the mark, while the excavator waits outside the strip.', pic: 'trial' },
    { term: 'Speed where it is safe', text: 'Being careful everywhere is slow and tiring. Knowing where the lines are lets a crew hurry in the right places.',
      game: 'The best rounds were fast in open sand. If you were slow everywhere, you ran out of time.', site: 'The plan shows clear ground and slow zones, so the operator knows when to change the way of working.', pic: 'lanes' },
    { term: 'Marks wear off', text: 'Paint and chalk fade with rain, traffic and digging. When the mark is gone, so is the warning.',
      game: 'In the expert garden, the chalk was wearing off and you had to remember the line.', site: 'Crews photograph the marks, measure them from fixed points, and ask for new marks when they fade.', pic: 'spray' },
    { term: 'Spotter', text: 'A person whose only job is to watch the ground and the bucket near a line, and to stop the machine.',
      game: 'The red ring and the “Shh” did this job for you. They warned you before the hiss.', site: 'One person stands where the operator can see them, watches the hole, and gives a clear stop signal.', pic: 'spotter' },
  ],
  facts: [
    { text: 'In many US states, the careful strip is about 18 to 24 inches (45 to 60 cm) on each side of a marked line, and power equipment is generally kept out of it. The width differs from place to place.', name: '811beforeyoudig.com, for professionals', url: 'https://811beforeyoudig.com/for-professionals/' },
    { text: 'If the marks can no longer be seen, the advice in the US is to stop digging and ask for them to be marked again.', name: '811beforeyoudig.com, for professionals', url: 'https://811beforeyoudig.com/for-professionals/' },
    { text: 'In US damage reports for 2022, not keeping a safe distance from a known line was one of the top root causes.', name: 'Common Ground Alliance, DIRT Report 2022', url: 'https://dirt.commongroundalliance.com/2022-DIRT-Report/Damage-Root-Causes-Remain-Consistent' },
  ],
  factNote: 'These are US figures. Use the rule of your own city, state or utility owner on site.',
  checks: [
    { q: 'A paint mark shows a cable. The digger is two bucket widths away and going fast. What should change?', options: [['Nothing until the bucket touches something', false, 'By then the damage is done. The mark is the warning.'], ['Stop the machine outside the slow zone and go on by hand', true, 'The mark is only roughly right, so the last part is done gently.'], ['Dig slowly across the whole street', false, 'Clear ground does not need it. Save the care for the slow zone.']] },
    { q: 'Rain has washed the marks away overnight. What now?', options: [['Dig where you remember them', false, 'Memory drifts, and a new person on the crew never saw them.'], ['Stop and ask for new marks', true, 'The line is still there. Only the warning has gone.']] },
  ],
  can: ['Explain why a crew works at two speeds.', 'Say why a paint mark needs a strip on both sides of it.', 'Know what to do when marks fade.'],
};
