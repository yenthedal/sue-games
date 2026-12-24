const pipe = [170, 128];
const cart = (x) => `<path d="M${x - 13} 34h26v9h-26z" fill="#e2470f" stroke="#1c2a2b" stroke-width="2"/><circle cx="${x - 8}" cy="47" r="4"/><circle cx="${x + 8}" cy="47" r="4"/><path d="M${x} 52L${pipe[0]} ${pipe[1] - 10}" stroke="#e2470f" stroke-width="2.500" stroke-dasharray="${x === 170 ? '' : '5 4'}" fill="none"/>`;
const curve = Array.from({ length: 29 }, (_, i) => { const x = 30 + i * 10, d = Math.hypot(66, x - 170); return `${i ? 'L' : 'M'}${x} ${(166 + (d - 66) * 0.42).toFixed(1)}`; }).join('');
export const LEARN = {
  about: 'You were reading a radar picture. The cart hears the pipe before it arrives and after it has passed, so one round pipe is drawn as a whole curve.',
  picture: `<svg viewBox="0 0 340 236" role="img" aria-label="Three cart positions above one pipe. The echo path is shortest when the cart is right above it, which makes the top of the curve">
    <path d="M0 52h340v98H0z" fill="#d3b88c"/><path d="M0 52h340" stroke="#1c2a2b" stroke-width="4"/>${cart(60)}${cart(170)}${cart(280)}
    <circle cx="170" cy="128" r="11" fill="#fff" stroke="#1c2a2b" stroke-width="5"/><g text-anchor="middle"><text x="60" y="22">long path</text><text x="170" y="22" font-weight="700">shortest path</text><text x="280" y="22">long path</text></g>
    <path d="M0 150h340v86H0z" fill="#8f968f"/><path d="${curve}" fill="none" stroke="#1c2a2b" stroke-width="6"/><path d="M170 139v24" stroke="#fff" stroke-width="2.500" stroke-dasharray="4 3"/><text x="170" y="190" text-anchor="middle" font-weight="700" fill="#fff">peak = pipe</text><text x="8" y="229" fill="#fff">arm</text><text x="306" y="229" fill="#fff">arm</text></svg>`,
  caption: 'Top: the real ground. Bottom: what the screen shows. The peak is where the path is shortest.',
  points: [
    { term: 'GPR: ground penetrating radar', text: 'The cart sends radio waves down. Where the ground changes, for example at a pipe, some energy bounces back.',
      game: 'You pushed this cart across the street, and the picture grew as it moved.',
      site: 'The operator walks many straight lines, often on a chalk grid, so that a pipe shows up on several of them.', pic: 'grid' },
    { term: 'Time, not depth', text: 'The screen measures how long the echo takes. Depth is worked out from the wave’s speed in that soil, so a wrong speed gives a wrong depth.',
      game: 'Down the screen meant “later echo”. You marked the position from side to side, not the depth.',
      site: 'Crews check the speed, for example at a small pit where the pipe’s real depth can be measured.', pic: 'time' },
    { term: 'Hyperbola', text: 'The curve made by a pipe that you cross. The peak marks the pipe. The arms are the same pipe heard from the side.',
      game: 'A mark at the peak said “on the pipe” when you lifted the road. A mark on the side said “on the arm”.',
      site: 'The operator rolls the cart back until the peak is under it, then paints that spot.', pic: 'peak' },
    { term: 'Attenuation', text: 'The signal fades as it travels. Wet or clay-rich soil conducts electricity and soaks up the signal, so deeper pipes can vanish.',
      game: 'On expert, wet clay hides part of the picture. Painting “?” there is the honest answer.',
      site: 'The screen goes pale or blank below the clay. A good report shows that area as “not proven clear”.', pic: 'fade' },
    { term: 'Use a second method', text: 'A cable and pipe locator finds a signal on metal lines. GPR can also show plastic. A test hole confirms either one.',
      game: 'Stones and soil layers also drew lines, and only lifting the road settled it. Real crews cannot lift the road.',
      site: 'A transmitter puts a signal on a metal pipe, and a hand-held wand follows it along the road.', pic: 'wand' },
  ],
  facts: [
    { text: 'A buried pipe tends to show up as a distinct hyperbola against the background echoes.', name: 'FHWA InfoTechnology, GPR for utilities', url: 'https://infotechnology.fhwa.dot.gov/gpr-ground-penetrating-radar-utility-general' },
    { text: 'In wet clay, one US review found that GPR cannot detect utilities deeper than about 3 to 4 feet (roughly 1 metre). It works well in dry soil that does not conduct.', name: 'National Academies Press', url: 'https://www.nap.edu/read/22265/chapter/9' },
    { text: 'Ideal ground for GPR is rare in nature, because water and clay minerals are so common.', name: 'US EPA, archived geophysics guide', url: 'https://archive.epa.gov/esd/archive-geophysics/web/html/ground-penetrating_radar.html' },
  ],
  checks: [
    { q: 'You see one tidy curve. Where do you paint the mark?', options: [['At the lowest end of an arm', false, 'An arm is the pipe heard from the side. The cart was not above it.'], ['Under the peak', true, 'The echo is quickest when the cart is right above the pipe.'], ['Along the whole curve', false, 'The curve is one pipe crossed once, not a wide object.']] },
    { q: 'The picture is blank over wet clay. What do you report?', options: [['“No pipes here”', false, 'The signal may never have reached the pipe.'], ['“GPR could not see here. Check another way.”', true, 'No echo is not proof of empty ground. Use a locator or a test hole.']] },
  ],
  can: ['Find a pipe’s position from a hyperbola.', 'Say why the arms are not separate pipes.', 'Name one ground condition where GPR goes blind, and what to do next.'],
};
