export const LEARN = {
  about: 'The phone drew the pipe in the right shape but in the wrong place. A phone knows its position only roughly, and everything it draws moves with that error.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A person's true position is a dot. The phone places it anywhere inside a large circle. A drawn pipe is moved by the same amount as the drawn lamp">
    <path d="M0 0h340v190H0z" fill="#ffd6a3"/><circle cx="92" cy="96" r="74" fill="#0b6f78" opacity=".18"/><circle cx="92" cy="96" r="74" fill="none" stroke="#0b6f78" stroke-width="3" stroke-dasharray="7 5"/><circle cx="92" cy="96" r="7" fill="#a8261c" stroke="#3b1720" stroke-width="2"/><g fill="#0b6f78"><circle cx="126" cy="60" r="5"/><circle cx="58" cy="128" r="5"/><circle cx="110" cy="136" r="5"/><circle cx="48" cy="72" r="5"/></g>
    <path d="M220 40v120M280 40v120" stroke="#3b1720" stroke-width="9"/><path d="M244 40v120M304 40v120" stroke="#0b6f78" stroke-width="6" stroke-dasharray="8 6"/><path d="M222 26h20m-6-5l6 5-6 5M282 26h20m-6-5l6 5-6 5" fill="none" stroke="#a8261c" stroke-width="3"/>
    <g font-weight="700" text-anchor="middle"><text x="92" y="86">you</text><text x="220" y="178">lamp</text><text x="284" y="178">pipe</text></g></svg>`,
  caption: 'Left: the phone may put you anywhere in the circle. Right: lamp and pipe are moved by the same error.',
  points: [
    { term: 'GNSS position', text: 'A position worked out from satellites. GPS is one of these systems. A normal phone is right only to within a few metres.',
      game: 'At the start of each street the blue drawing stood several steps beside the real things.', site: 'The blue dot on your map sits on the wrong side of the road. For a pipe, that is far too much.', pic: 'phonedot' },
    { term: 'What makes it worse', text: 'Houses, trees and bridges block the signals or bounce them back. The position then jumps.',
      game: 'From step 2 the drawing jumped while you were lining it up.', site: 'Narrow lanes with tall houses, and places under a flyover.', pic: 'bounce' },
    { term: 'Augmented reality (AR)', text: 'A drawing shown on top of the camera picture. It looks real, even when the position behind it is wrong.',
      game: 'The turquoise pipe looked just as sharp when it was two steps off.', site: 'Useful for talking with a crew or a family about what lies below. Not a mark to dig by.', pic: 'arview' },
    { term: 'Control points', text: 'Fixed things with a known position, such as a survey nail or a corner of a building. They show the error, and let you remove it.',
      game: 'You dragged the drawing until lamp, tree or lid fitted. In step 3 two of them agreed and one did not.', site: 'Surveyors set nails or use fixed corners, and check with more than one.', pic: 'control' },
    { term: 'Survey-grade position', text: 'Special receivers use a second station or a correction service. They reach centimetres when the sky is open.',
      game: 'Nothing in this game was that good. You had to correct by eye.', site: 'A pole with a round antenna on top, held upright on the pipe or on the mark.', pic: 'rover' },
  ],
  facts: [
    { text: 'GPS-enabled smartphones are typically accurate to within 4.9 metres under open sky, and worse near buildings, bridges and trees.', name: 'GPS.gov, GPS accuracy', url: 'https://www.gps.gov/systems/gps/performance/accuracy/' },
    { text: 'A European research project joined a survey-grade receiver with motion sensors to show buried pipes in AR, and reports an accuracy of a few centimetres.', name: 'LARA project, CORDIS (European Commission)', url: 'https://cordis.europa.eu/article/id/227892-advanced-mobile-technology-to-manage-underground-utilities' },
  ],
  checks: [
    { q: 'The app shows the pipe exactly under the kerb. The app says nothing about accuracy. What do you do?', options: [['Compare something you can see, like a lid, with the app', true, 'If the lid is off by two metres, so is the pipe.'], ['Dig one step away from the picture to be safe', false, 'The error can be several steps, and in any direction.']] },
    { q: 'Two lids fit the drawing, the lamp does not. What is most likely?', options: [['The lamp was moved or drawn wrongly', true, 'Two points that agree count more than one. Write down the odd one.'], ['The phone is broken', false, 'Then the lids would not fit either.'], ['The lids were moved', false, 'Both would have to move by the same distance.']] },
  ],
  can: ['Say how exact a phone position is.', 'Use fixed points to find and remove an error.', 'Tell a sharp picture from a right position.'],
};
