export const LEARN = {
  about: 'A mark on the road is a message to the digger driver. Rain, traffic and time erase it, and an empty road says "nothing here", which is the most dangerous message of all.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Three road surfaces. A fresh mark, a faded mark that should be renewed now, and an empty road where a new check is needed">
    <path d="M0 0h340v190H0z" fill="#2b3337"/><g stroke="#4fb0e8" stroke-width="11" stroke-dasharray="26 12"><path d="M14 70h90"/><path d="M125 70h90" opacity=".35" stroke-dasharray="9 7"/></g><path d="M114 14v150M225 14v150" stroke="#7d8b90" stroke-width="2"/><path d="M276 54q0-14 14-14t14 13c0 11-14 10-14 22m0 11v3" fill="none" stroke="#ffb04a" stroke-width="6"/>
    <g font-weight="700" text-anchor="middle"><text x="58" y="122" style="fill:#fff">readable</text><text x="170" y="122" style="fill:#fff">fading</text><text x="286" y="122" style="fill:#fff">gone</text><text x="58" y="148" style="fill:#8fd16a">dig with care</text><text x="170" y="148" style="fill:#ffb04a">renew now</text><text x="286" y="148" style="fill:#ff8d73">stop, ask again</text></g></svg>`,
  caption: 'An empty road is not a safe road. Someone may have marked it last week.',
  points: [
    { term: 'Marks fade', text: 'Paint and chalk are washed off by rain, worn by wheels, and removed together with the asphalt.',
      game: 'The paint lost its grains in the shower, and each lorry took more of it.', site: 'Dashes in the wheel tracks go first. Offset marks on the kerb or on stakes last longer.', pic: 'fade' },
    { term: 'Renew while you can read it', text: 'Refresh a mark only while its line is still clear. Do not redraw a lost one from memory.',
      game: 'Holding a weak mark brought it back. A lost one showed "?" and could not be sprayed.', site: 'Rules differ by country and region on who may touch the marks. Ask before you spray.', pic: 'coat' },
    { term: 'New locate request', text: 'If a mark is gone, the work there stops, and the line is located again.',
      game: 'The locator needed 5 seconds in the game.', site: 'On a real site it can take days. That is why crews renew marks early.', pic: 'contacts' },
    { term: 'Marks run out', text: 'In many places marks are valid only for a fixed time. After that a new request is needed, even if the paint is fresh.',
      game: 'In the expert step a red clock appeared on marks that still looked good.', site: 'The date is on the ticket or on the road beside the mark. The number of days depends on local rules.', pic: 'expiry' },
    { term: 'Stop the machine', text: 'If the driver cannot see the mark, the bucket does not go down.',
      game: 'The button cost waiting time, but a waiting digger hits nothing.', site: 'A walk along the marks each morning, with photos, avoids most of these stops.', pic: 'spotter' },
  ],
  facts: [
    { text: 'In Colorado, locate marks are valid for 30 calendar days and must stay visible in that time.', name: 'Colorado, best practice for locating and marking', url: 'https://ops.colorado.gov/sites/ops/files/documents/BestPracticeLocatingMarking_0.pdf' },
    { text: 'In Virginia, the advice is not to dig when the marks cannot be seen, until they have been made again.', name: 'Virginia 811, questions from excavators', url: 'https://va811.com/?p=756' },
  ],
  checks: [
    { q: 'It rained all night. In the morning one mark has disappeared. What do you do?', options: [['Spray it where you remember it', false, 'Memory is often off by a step, and new paint looks certain to everybody.'], ['Work somewhere else and ask for a new check', true, 'The crew stays busy, and the line is found again by someone with the tools.'], ['Dig slowly there', false, 'A slow bucket cuts a cable too.']] },
    { q: 'The paint is bright, but the date beside it has passed. May you dig?', options: [['Yes, the paint is what counts', false, 'New lines may have been laid since then, and the permission has run out.'], ['No, first renew the request', true, 'The date is part of the mark.']] },
  ],
  can: ['Say what makes marks disappear.', 'Decide when to renew a mark and when to ask again.', 'Explain why a date belongs to every mark.'],
};
