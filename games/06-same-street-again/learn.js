export const LEARN = {
  about: 'You made four crews share one hole. On real streets each owner often plans alone, and the same road is cut again and again.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two roads over the same years. The first has four patches from four crews, the second has one patch from one shared opening">
    <path d="M0 0h340v190H0z" fill="#ffdf7e"/><path d="M0 32h340v52H0zM0 122h340v52H0z" fill="#43454d"/><path d="M0 58h340M0 148h340" stroke="#fff3c4" stroke-width="3" stroke-dasharray="14 12"/>
    <g fill="#17181c" stroke="#fff3c4" stroke-width="1.500"><path d="M24 38h50v36H24zM100 44h50v34h-50zM182 36h50v36h-50zM264 42h50v36h-50zM132 126h76v44h-76z"/></g>
    <g font-weight="700"><text x="8" y="22">Each crew plans alone</text><text x="8" y="112">One shared plan</text></g><g  text-anchor="middle" font-weight="700"><text style="fill:#fff3c4" x="49" y="61">water</text><text style="fill:#fff3c4" x="125" y="66">gas</text><text style="fill:#fff3c4" x="207" y="59">power</text><text style="fill:#fff3c4" x="289" y="65">internet</text><text style="fill:#fff3c4" x="170" y="153">all four</text></g></svg>`,
  caption: 'The same work, with four cuts or with one.',
  points: [
    { term: 'Coordination', text: 'Owners and road builders share their plans early, and agree who works where and when.',
      game: 'You held the crews until most of them were there. That was coordination.', site: 'A regular meeting where every owner puts next year’s work on the same map.', pic: 'table' },
    { term: 'Dig once', text: 'Opening the road one time for several owners, or laying an empty pipe so that the next cable needs no digging.',
      game: 'One press of “Open the road” served everybody who was waiting.', site: 'A trench with several lines side by side, and empty ducts with caps for later.', pic: 'joint' },
    { term: 'Road opening permit', text: 'Permission from the road owner to cut the road. It is the moment when somebody can ask, “Who else is coming?”',
      game: 'You were the permit office. Without you, crews dug alone.', site: 'A paper or an app with dates, a sketch, and the rules for filling the hole again.', pic: 'permit' },
    { term: 'Reinstatement', text: 'Filling the hole in thin, pressed layers and repairing the top. A poor repair sinks and cracks.',
      game: 'Every opening left a dark patch, and the cars slowed down.', site: 'Sunken strips across the road, and cracks around the edge of a patch.', pic: 'patches' },
    { term: 'Utility survey for all', text: 'One survey of what is already buried, shared by everybody who plans to work there.',
      game: 'When you lifted the road, all four lines were in one picture. No crew had that picture alone.', site: 'One plan with every owner’s lines, their quality level and the date of the survey.', pic: 'others' },
  ],
  facts: [
    { text: 'A US highway agency manual on utility cuts says that the public pays when cuts make a road wear out early. It suggests coordination committees and shared trenches.', name: 'US Federal Highway Administration, manual on utility cuts', url: 'https://www.fhwa.dot.gov/utilities/utilitycuts/man05.cfm' },
    { text: 'India’s “Call Before u Dig” app, launched in March 2023, puts people who want to dig in touch with the owners of buried lines.', name: 'Press Information Bureau, Government of India', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1909105' },
  ],
  checks: [
    { q: 'The road will get new tar in March. The water company plans a new pipe there in June. What is best?', options: [['Tar in March, as planned. Water is a separate project', false, 'The new tar would be cut after three months.'], ['Talk now, and lay the pipe before the new tar', true, 'The order of the work changes, and the new road stays whole.'], ['Cancel the pipe', false, 'People still need water. The order is the problem, not the pipe.']] },
    { q: 'Holding crews for too long also went wrong. Why?', options: [['Because waiting costs them too, so the plan must come early and give a date', true, 'Coordination works when people know the date, not when they are simply stopped.'], ['Because crews should never wait', false, 'A short wait saved several cuts. A wait without an answer broke the plan.']] },
  ],
  can: ['Explain why the same street gets cut again and again.', 'Ask “Who else is planning work here?” before a road is opened.', 'Say why a plan needs an early date, not only a stop sign.'],
};
