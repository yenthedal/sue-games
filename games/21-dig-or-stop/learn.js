export const LEARN = {
  about: 'The boss was not a bad person. There were lorries, a client and a clock. But none of that changes what lies in the ground, and only the person at the lever can see it in time.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A balance. On one side reasons to hurry, on the other side proof that the ground is safe. Only the side with proof counts for digging">
    <path d="M0 0h340v190H0z" fill="#f1e6cc"/><path d="M170 26v132M120 160h100" stroke="#1c1a17" stroke-width="7"/><path d="M62 48L278 32" stroke="#1c1a17" stroke-width="6"/><g stroke="#1c1a17" stroke-width="2.500"><path d="M62 48L28 96h68zM278 32L240 80h76z" fill="none"/><path d="M20 96h84l-10 20H30z" fill="#f7c61b"/><path d="M232 80h92l-10 20h-72z" fill="#8fb56e"/></g>
    <g font-weight="700" text-anchor="middle"><text x="62" y="138">reasons to hurry</text><text x="62" y="158">late, costly, waiting</text><text x="278" y="122">proof</text><text x="278" y="142">seen, tested, signed</text></g></svg>`,
  caption: 'Hurry can be a good reason to call for help. It is never proof that the ground is safe.',
  points: [
    { term: 'Stop-work authority', text: 'The rule that every worker may stop the job when something looks dangerous, without being punished for it.',
      game: 'The red button was always there, whatever the phone said.', site: 'Ask on the first day: who may stop the work here? The right answer is "anyone".', pic: 'stophand' },
    { term: 'Warning signs in the soil', text: 'Tape, sand, bricks or covers were put there by people. They often mean that a line lies just below.',
      game: 'Tape, clean sand and a neat row of bricks were all reasons to stop.', site: 'Natural soil is mixed and uneven. Anything straight, clean or coloured deserves a stop.', pic: 'tapesoil' },
    { term: 'Pressure and evidence', text: 'A call tells you what someone wants or believes. Evidence is something that was seen, tested or signed.',
      game: '"That line is dead, I am sure" was a claim. The cut cable with the owner\u2019s paper was proof.', site: 'Ask one question: "How do we know?" If nobody can answer, the job waits.', pic: 'howknow' },
    { term: 'The default', text: 'What happens when nobody decides. On a busy site the machine simply goes on.',
      game: 'When you waited too long, the bucket went down by itself.', site: 'Agree before the shift: if in doubt, the bucket stays up until someone has looked.', pic: 'spotter' },
    { term: 'After the stop', text: 'A good stop has a next step: secure the place, tell the supervisor, get the line checked, then go on.',
      game: 'The boss answered: "OK. Get it checked, then go on."', site: 'Other work is often possible meanwhile. A stop at one place is not the end of the day.', pic: 'contacts' },
  ],
  facts: [
    { text: 'An international convention of 1981 says that workers who leave a situation because of a serious and immediate danger should be protected from punishment.', name: 'ILO, Occupational Safety and Health Convention, No. 155', url: 'https://www.ilo.org/resource/c155-occupational-safety-and-health-convention-1981-no-155' },
    { text: 'In the USA, a worker may have a legal right to refuse a task when there is a real danger of death or serious injury and no time for an inspection.', name: 'OSHA, workers\u2019 right to refuse dangerous work', url: 'https://www.osha.gov/workers/right-to-refuse' },
  ],
  checks: [
    { q: 'The boss calls: "We dug here last year, it was fine." You see clean sand. What do you do?', options: [['Go on, the boss knows the place', false, 'Last year\u2019s trench may have been one step away. The sand is in front of you now.'], ['Stop, and ask for the spot to be checked', true, 'A memory is a claim. The sand is evidence.']] },
    { q: 'You stopped and there was nothing. How should the crew see this?', options: [['A wasted hour, next time go on', false, 'Then nobody will stop when it matters.'], ['The right decision with what was known', true, 'A stop is judged by what you could see, not by what was found later.']] },
  ],
  can: ['Name four warning signs in the soil.', 'Tell pressure from evidence.', 'Say what to do after you stop.'],
};
