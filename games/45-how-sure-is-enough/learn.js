export const LEARN = {
  about: 'Looking into the ground costs time and money, so nobody can look everywhere with everything. The question is not “survey or no survey”. It is: what can go wrong here, and how sure must I be before I decide?',
  picture: `<svg viewBox="0 0 340 172" role="img" aria-label="Four steps down into the ground. From records, to a walk, to locators, to a test hole, the question mark over a pipe becomes smaller until the pipe is seen">
    <path d="M0 0h340v62H0z" fill="#dfe7ec"/><path d="M0 62h340v110H0z" fill="#e3c088"/><path d="M0 62h340" stroke="#22305a" stroke-width="3"/><g stroke="#22305a" stroke-width="2"><ellipse cx="46" cy="118" rx="31" ry="25" fill="#cfd8dd" stroke-dasharray="4 4"/><ellipse cx="128" cy="116" rx="21" ry="17" fill="#cfd8dd" stroke-dasharray="4 4"/><ellipse cx="128" cy="63" rx="13" ry="5" fill="#5d6584"/><path d="M200 92h20v48h-20z" fill="#b9cbd8" stroke="none"/><circle cx="210" cy="116" r="11" fill="#6d95b8"/><path d="M283 62h22v44h-22z" fill="#f7efdd"/><circle cx="294" cy="116" r="11" fill="#6d95b8"/></g><g text-anchor="middle" font-weight="700"><text x="46" y="124" font-size="20">?</text><text x="128" y="122" font-size="16">?</text><text x="46" y="28">records</text><text x="46" y="46">D</text><text x="128" y="28">+ a walk</text><text x="128" y="46">C</text><text x="210" y="28">+ locators</text><text x="210" y="46">B</text><text x="294" y="28">+ a hole</text><text x="294" y="46">A</text></g></svg>`,
  caption: 'Each step includes the ones before it. The letters D to A are used by a well known US guideline.',
  points: [
    { term: 'Quality levels', text: 'Four grades that say how a line was found: D from records, C with surface signs, B with locating tools, A seen and measured in a hole.',
      game: 'These were your four buttons.', site: 'A letter next to each line in the drawing. If there is none, ask how the line was found.', pic: 'levelsline' },
    { term: 'Risk', text: 'How likely something goes wrong, and how bad it would be. Both together tell you where to look harder.',
      game: 'Fresh paint does not dig. The bridge pier goes deep.', site: 'Look for the deepest work, the biggest pipes and the places with no second way.', pic: 'risk' },
    { term: 'Fixed or free', text: 'If a design can still move, you need to know where the lines run. If it cannot move, you need to know exactly.',
      game: 'The trees could move a little. The pier could not.', site: 'Ask the designer: “If a cable is here, can this shift by one step?”', pic: 'around' },
    { term: 'Soil that blinds a tool', text: 'Wet clay weakens radar strongly. Other tools or a hole must fill the gap.',
      game: 'In the later rounds, locators were not enough in the clay.', site: 'Sticky soil in the last trench or on your shoes. Tell the survey team before they come.', pic: 'claypit' },
    { term: 'Looking again', text: 'When the job changes, the old level may no longer be enough.',
      game: 'In the expert round, a small job suddenly got deep foundations.', site: 'A new drawing with a new date. Ask: “Does it dig deeper or somewhere else now?”', pic: 'expiry' },
  ],
  facts: [
    { text: 'The US highway agency writes that quality levels may be thought of as degrees of risk: how much information is needed to design and build a project well.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/sueindex.cfm' },
    { text: 'The current US guideline for this is ASCE 38-22. It is about investigating and documenting existing utilities.', name: 'Minnesota Department of Transportation, on ASCE 38-22', url: 'https://dot.state.mn.us/stateaid/scene/2023/11/asce38-22.html' },
  ],
  checks: [
    { q: 'You draw a first idea for a tram. Nothing will be dug this year. What is a sensible start?', options: [['Test holes along the whole street', false, 'Most holes would be in the wrong place once the route changes.'], ['Records and a walk along the street', true, 'It shows the big problems early. You look harder when the route is chosen.']] },
    { q: 'A survey gave quality level B for a street. Tomorrow a machine digs there. May it start?', options: [['Yes, the street has been surveyed', false, 'A survey for the design does not replace the marks and answers of the owners before digging.'], ['Only after the owners have answered and the lines are marked', true, 'Survey levels help you to plan. Safe digging has its own steps.']] },
  ],
  can: ['Choose a survey level from the risk of the job.', 'Ask how a line in a drawing was found.', 'Notice when a changed job needs a new look.'],
};
