export const LEARN = {
  about: 'Everybody in this game did a part of the job well. But knowledge that sits in an office does not protect a pipe. It must reach the one pair of hands that moves the bucket.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Above, a message shrinks from the surveyor through planner, office and foreman to the operator. Below, all stand around one drawing at the machine">
    <path d="M0 0h340v190H0z" fill="#5cc7bd"/><g stroke="#17130f" stroke-width="3"><path d="M12 30h56v40H12z" fill="#d8412f"/><path d="M84 35h48v30H84z" fill="#ee7f5f"/><path d="M148 40h40v20h-40z" fill="#f3b52f"/><path d="M204 45h30v10h-30z" fill="#fff6c9"/><circle cx="286" cy="50" r="17" fill="#fffdf4"/><path d="M120 128h100v44H120z" fill="#fffdf4"/><path d="M170 128v44" stroke="#d8412f" stroke-width="7"/></g><g fill="#8a5a3a" stroke="#17130f" stroke-width="3"><circle cx="100" cy="134" r="11"/><circle cx="100" cy="166" r="11"/><circle cx="240" cy="134" r="11"/><circle cx="240" cy="166" r="11"/><circle cx="170" cy="112" r="11"/></g>
    <g text-anchor="middle"><text x="40" y="20">surveyor</text><text x="108" y="20">planner</text><text x="168" y="20">office</text><text x="222" y="20">foreman</text><text x="286" y="20">operator</text><text x="286" y="55">?</text><text x="50" y="154">one drawing,</text><text x="292" y="154">all together</text></g></svg>`,
  caption: 'Above: each step drops a part of the message. Below: there are no steps.',
  points: [
    { term: 'Information chain', text: 'The way that a fact travels from the person who found it to the person who needs it. Each step can shorten, delay or turn it.',
      game: 'The office knew "a line", the planner knew the side, the surveyor knew the number. You sat at the end.', site: 'Ask the operator, not the office, what is under the next hole. The answer shows how good the chain is.', pic: 'chainnote' },
    { term: 'Toolbox talk', text: 'A short meeting at the place of work before the work starts. Everyone hears the same thing and can ask.',
      game: 'The yellow button cost nine seconds once. After that every mark was visible.', site: 'It takes place at the machine, not in the office, with the drawing on the bonnet of a car.', pic: 'bonnet' },
    { term: 'Drawing in the cab', text: 'The current plan of the buried lines, small enough to read in the seat, with a date on it.',
      game: 'In the expert step the plan changed at noon, and the old marks were worth nothing.', site: 'Check the date and the version. Take the old sheet out when a new one comes.', pic: 'cabplan' },
    { term: 'Left and right', text: 'Words that change when you turn around. Use a fixed point, a mark on the ground or a compass direction.',
      game: 'The planner said "left" while looking at the drawing from the other side.', site: '"Two steps from the lamp post, towards the school" is better than "a bit left".', pic: 'leftright' },
    { term: 'Spotter', text: 'A second person who watches the bucket and the ground, and can stop the machine with one sign.',
      game: 'You were alone in the cab. Nobody could warn you between the phone calls.', site: 'Agree on the stop sign before you start. Only one person gives signs, but everyone may give stop.', pic: 'spotter' },
  ],
  facts: [
    { text: 'The British safety guide on buried services speaks to everyone involved: those who order the work, plan it, manage it and carry it out.', name: 'Health and Safety Executive, HSG47', url: 'https://www.hse.gov.uk/pubns/books/hsg47.htm' },
    { text: 'The US damage prevention guide recommends a meeting on site before large jobs, with the digging company, the owners of the lines and the people who mark them.', name: 'Common Ground Alliance, pre-excavation meeting', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/504-Pre-excavation-Meeting' },
  ],
  checks: [
    { q: 'A cable was hit. The report says "operator error". The surveyor had marked the cable on a plan that stayed in the office. What is the better cause?', options: [['The operator should have asked more', false, 'You cannot ask about a plan that you do not know exists.'], ['The plan never reached the cab', true, 'Repair the chain, and the next operator is safe too.']] },
    { q: 'A new drawing arrives at noon. What must happen before the next bucket?', options: [['Send it to everybody by e-mail', false, 'The operator is digging and will read it in the evening, or never.'], ['Stop, go to the machine, show the change and take away the old sheet', true, 'Now the hands and the plan agree again.']] },
  ],
  can: ['Explain how a true fact can get lost on the way.', 'Lead a short talk at the machine.', 'Look for the gap in the chain before you blame a person.'],
};
