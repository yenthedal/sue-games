export const LEARN = {
  about: 'A digger has the strength to lift a car and no feeling in its teeth. So the question is not "which tool is best?" but "how close am I to the line?"',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="A side cut of a road. Far from the mark the machine digs. Close to the mark, in the careful zone, only a spade or vacuum is used. The pipe is not exactly below the mark">
    <path d="M0 0h340v66H0z" fill="#d9eee4"/><path d="M0 66h340v124H0z" fill="#3a3534"/><path d="M0 62h340v7H0z" fill="#6d7b80"/><path d="M112 69h116v121H112z" fill="#fff6d8" fill-opacity=".2"/><path d="M112 40v150M228 40v150" stroke="#fff6d8" stroke-width="3" stroke-dasharray="8 6"/><path d="M112 40v22M228 40v22" stroke="#15232a" stroke-width="3" stroke-dasharray="8 6"/><path d="M156 57h28v8h-28z" fill="#f1b52a" stroke="#15232a" stroke-width="2"/><circle cx="200" cy="138" r="16" fill="#f1b52a" stroke="#15232a" stroke-width="3"/><circle cx="200" cy="138" r="8" fill="#15232a"/>
    <g font-weight="700" text-anchor="middle"><text x="56" y="30">machine</text><text x="170" y="30">spade or vacuum</text><text x="284" y="30">machine</text><text x="170" y="50">mark</text><text x="160" y="98" style="fill:#fff6d8">careful zone</text><text x="56" y="122" style="fill:#fff6d8">far away</text><text x="284" y="122" style="fill:#fff6d8">far away</text></g></svg>`,
  caption: 'The pipe is seldom exactly below the paint. The zone is there for this error.',
  points: [
    { term: 'Careful zone (tolerance zone)', text: 'A strip on both sides of the mark. The line may be anywhere in it, so only gentle digging is allowed there.',
      game: 'It was the hatched band between the two dashed lines. The pipe was often beside the mark.', site: 'Its width is fixed by local rules or by the owner of the line. Ask, and paint it on the road before the machine starts.', pic: 'zonewide' },
    { term: 'Machine digging', text: 'Fast and strong. The driver cannot feel a pipe through the bucket.',
      game: 'One bite took four blocks, and a pipe broke at the first touch.', site: 'A second person stands beside the trench, watches the bucket, and can stop the driver at any time.', pic: 'spotter' },
    { term: 'Digging by hand', text: 'Slow, but you feel and hear each change in the soil.',
      game: 'The spade took one block at a time and stopped at the pipe.', site: 'Use a spade with a blunt edge and a wooden or insulated handle. Slide it in from the side, and do not stab down.', pic: 'spadeside' },
    { term: 'Vacuum excavation', text: 'Air or water loosens the soil and a strong hose sucks it up. No blade touches the line.',
      game: 'It needed 3 seconds to arrive, then cleared a whole column at once. Stones stopped it.', site: 'It comes on a lorry. Big stones, sticky clay and narrow lanes make it slow. Water or air pressure must suit the line.', pic: 'vactruck' },
    { term: 'Expose before you go on', text: 'When you see the line with your own eyes, you know its place. Until then you only guess.',
      game: 'A trench counted only when the pipe was found.', site: 'Measure its place and depth, take a photo, and support it before the work goes on.', pic: 'measure' },
  ],
  facts: [
    { text: 'The US damage prevention guide names hand digging, soft digging and vacuum excavation among the ways to work inside the tolerance zone.', name: 'Common Ground Alliance, excavation within tolerance zone', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/520-Excavation-within-Tolerance-Zone' },
    { text: 'It also calls vacuum excavation a safe and effective alternative to hand digging, when it is used in the right way and local rules allow it.', name: 'Common Ground Alliance, vacuum excavation', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/532-Vacuum-Excavation' },
  ],
  checks: [
    { q: 'You are digging by machine and reach the edge of the careful zone. No pipe so far. What now?', options: [['Go on with the machine, but slowly', false, 'A slow bucket is just as strong, and the driver still feels nothing.'], ['Put the bucket down and change to a gentle tool', true, 'From here on, the next bite could hold the line.']] },
    { q: 'You dug by hand exactly below the mark and found nothing. What does it mean?', options: [['The mark is wrong, so the area is free', false, 'The line may lie a little to the side or deeper.'], ['Keep looking by hand across the whole zone, and ask the locator', true, 'The zone is empty only when all of it has been checked.']] },
  ],
  can: ['Choose the tool by the distance to the line.', 'Explain why the zone is wider than the pipe.', 'Name one strong and one weak point of vacuum digging.'],
};
