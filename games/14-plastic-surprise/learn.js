export const LEARN = {
  about: 'The beeper was not broken. It hears metal, and plastic carries no signal. So its silence can mean two things: nothing is there, or something that it cannot hear.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Three pipes under a road. The tool beeps over metal, is silent over plastic, and beeps over plastic that has a wire above it">
    <path d="M0 0h340v190H0z" fill="#ffd24a"/><path d="M0 74h340v116H0z" fill="#c9875a"/><path d="M0 74h340" stroke="#15304a" stroke-width="8"/><g fill="#e8402f" stroke="#15304a" stroke-width="3"><path d="M36 58h48v10H36zM146 58h48v10h-48zM256 58h48v10h-48z"/></g>
    <circle cx="60" cy="132" r="20" fill="#7f8f9c" stroke="#15304a" stroke-width="4"/><circle cx="170" cy="132" r="20" fill="#1f6fd0" stroke="#15304a" stroke-width="4"/><circle cx="280" cy="132" r="20" fill="#1f6fd0" stroke="#15304a" stroke-width="4"/><circle cx="280" cy="103" r="5" fill="#ffd24a" stroke="#15304a" stroke-width="3"/>
    <g font-weight="700" text-anchor="middle"><text x="60" y="42">beep</text><text x="170" y="42">silent</text><text x="280" y="42">beep</text><text x="60" y="176" style="fill:#fff">metal</text><text x="170" y="176" style="fill:#fff">plastic</text><text x="280" y="176" style="fill:#fff">plastic + wire</text></g></svg>`,
  caption: 'The tool follows metal. A thin wire laid with the plastic pipe gives it something to follow.',
  points: [
    { term: 'Non-metallic pipe', text: 'Pipes of plastic, clay or concrete. They do not carry the signal of an electromagnetic locator.',
      game: 'You slid over a blue pipe and heard nothing. The bag hid it until the road was lifted.', site: 'Many newer water and gas pipes are plastic, so a silent tool is common on site.', pic: 'plastic' },
    { term: 'Tracer wire', text: 'A thin metal wire laid along a plastic pipe. Join a sender to it and the locator can follow the pipe.',
      game: 'In the expert step you joined the loose wire at the white post, and the silent pipe began to beep.', site: 'Look for a wire end in a valve box, at a meter or on a marker post.', pic: 'tracer' },
    { term: 'Surface signs', text: 'Things above the ground that show what lies below: taps, meters, lids, and strips of newer road.',
      game: 'The tap, the meter, the lid and the dark strip stood right over plastic pipes. The bicycle meant nothing.', site: 'Walk the street first and write down every lid, valve and patch.', pic: 'covers' },
    { term: 'Ground penetrating radar', text: 'Radar sends waves into the ground and shows what reflects them. It can find plastic as well as metal, but wet or clayey soil can hide everything.',
      game: 'The radar drew a curve over a pipe, and only a mess over the wet place.', site: 'A cart with a screen is pushed across the road in lines. The operator says where the ground was too poor to see.', pic: 'peak' },
    { term: 'Limits in the report', text: 'A good survey says which methods were used and what they could not find.',
      game: 'A clear hole without a check was called lucky. Nobody knew it was clear.', site: 'Look for notes such as "plastic pipe expected here, not found". That note is worth a trial pit.', pic: 'trial' },
  ],
  facts: [
    { text: 'In the USA, rules for gas pipes ask for a wire or another way to find a plastic pipe while it is underground.', name: 'US pipeline agency PHMSA, answer on rule 192.321', url: 'https://www.phmsa.dot.gov/regulations/title49/interp/PI-73-018' },
    { text: 'The US highway agency notes that plastic lines need a metal tracer line before a pipe locator can follow them.', name: 'FHWA, site characterization and utility locating', url: 'https://www.fhwa.dot.gov/utilities/utilityrelo/4.cfm' },
  ],
  checks: [
    { q: 'The locator is silent along the whole trench line. What do you know?', options: [['There is nothing in the ground', false, 'Plastic, clay and concrete pipes are silent too.'], ['No metal line was heard here', true, 'That is all. Look for signs, ask the owners, and try another method.']] },
    { q: 'You are laying a new plastic water pipe. What helps the next crew most?', options: [['Lay a tracer wire with it and record where it is', true, 'The pipe can then be found again, for as long as the wire is whole.'], ['Paint the pipe a bright colour', false, 'Useful in an open trench, but nobody can see it from the road.'], ['Bury it a little deeper', false, 'It is still silent, and now it is harder to reach.']] },
  ],
  can: ['Say why a locator is silent over plastic.', 'Name three other ways to find a plastic pipe.', 'Tell "nothing found" from "nothing there".'],
};
