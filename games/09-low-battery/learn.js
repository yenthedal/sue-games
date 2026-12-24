export const LEARN = {
  about: 'You could not check everything, so you had to choose. Surveys work the same way: money and time are limited, and they should go where the risk is highest.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A square with four fields. Harm grows upward, chance grows to the right. The top right field says check first">
    <path d="M0 0h340v190H0z" fill="#b4c284"/><path d="M60 14h130v72H60zM190 86h130v72H190z" fill="#94a466"/><path d="M60 86h130v72H60z" fill="#d3dfa8"/><path d="M190 14h130v72H190z" fill="#1d2612"/><path d="M60 14h260v144H60zM190 14v144M60 86h260" fill="none" stroke="#1d2612" stroke-width="3"/>
    <g text-anchor="middle"><text x="125" y="46">hospital,</text><text x="125" y="64">no signs</text><text x="255" y="118">field,</text><text x="255" y="136">many signs</text><text x="125" y="118">field,</text><text x="125" y="136">no signs</text><text x="255" y="46" style="fill:#d3dfa8">hospital, many signs</text><text x="255" y="66" style="fill:#d3dfa8">CHECK FIRST</text><text x="190" y="180">how likely is a line? →</text><text x="28" y="90">harm ↑</text></g></svg>`,
  caption: 'Risk has two parts. The top right corner has both.',
  points: [
    { term: 'Risk', text: 'How likely something is, together with how bad it would be. Both parts are needed.',
      game: 'Signs on the road showed how likely. The building showed how bad.', site: 'A simple table with a mark for “likely” and a mark for “harm” for every part of the job.', pic: 'risk' },
    { term: 'Likelihood', text: 'Hints that a line may be there: covers, poles, valves, old drawings, or repairs in the road.',
      game: 'A cover, a pole and a folded map were the three signs. Three together meant almost surely.', site: 'Walk the route before the instruments come, and mark every sign you see.', pic: 'covers' },
    { term: 'Consequence', text: 'What happens to people if this line is hit: a hospital without power, or a field with a wet corner.',
      game: 'A break at the field was a small thing. The same break at the hospital was not.', site: 'Ask who hangs on this line, and for how long they can manage without it.', pic: 'harm' },
    { term: 'Choosing the survey level', text: 'Records and a walk may be enough in some parts. Risky parts need instruments (level B), and the critical points need a trial pit (level A).',
      game: 'Each bar was one check with an instrument. You could not afford it everywhere.', site: 'A plan with level B along the whole crossing and trial pits only at the points of conflict.', pic: 'zones' },
    { term: 'Not checked is not empty', text: 'Places without a check stay unknown. Write that down so the crew works with more care there.',
      game: 'The crew drove over your unchecked places too. Some of them broke.', site: 'Hatching on the plan with the words “not surveyed”, not a clean white space.', pic: 'unknown' },
  ],
  facts: [
    { text: 'A study for the state road department of Pennsylvania, USA, worked on a rating that tells which projects need a more detailed utility survey.', name: 'PennDOT utility impact rating study, TRID record', url: 'https://trid.trb.org/View/849654' },
    { text: 'The road department of Georgia, USA, has a form that rates how strongly utilities affect a project before it picks the survey level.', name: 'Georgia DOT, utility impact rating form', url: 'https://www.dot.ga.gov/PartnerSmart/utilities/Documents/SUEUtilityImpactRating_RequestForm.pdf' },
  ],
  checks: [
    { q: 'You can afford one trial pit. Where do you open it?', options: [['In the empty field, where four covers show a line', false, 'A line is likely there, but a break would harm few people.'], ['At the hospital, where a cable and your new drain seem to cross', true, 'It is likely, and the harm would be great. Both parts are high.'], ['In the middle of the route, to be fair', false, 'Risk is not spread evenly, so checks should not be either.']] },
    { q: 'You chose well, but a line broke in an unchecked place. Was the choice wrong?', options: [['No. A good choice lowers risk, it does not remove it', true, 'Look at the choice and the luck separately. Then learn from the break.'], ['Yes. A good choice never fails', false, 'With limited checks, some risk is always left. That is why the crew must know what is unchecked.']] },
  ],
  can: ['Explain risk with two questions: how likely, and how bad?', 'Say why checks should not be spread evenly.', 'Mark places that were not checked, so nobody thinks they are empty.'],
};
