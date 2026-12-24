/** All numbers here are game values, invented for play. */
export const SECONDS = 90, TEAM_TIME = 1.7, SHOW = 2.1, IDLE_COST = 3;
export const STEPS = [
  { name: 'Normal', note: 'read the ground, not the phone', time: 6.5, claims: 0, proof: 0 },
  { name: 'A twist', note: 'the boss says it is safe. Is that proof?', time: 5.8, claims: 0.7, proof: 0 },
  { name: 'Expert', note: 'faster. Sometimes there is real proof', time: 5, claims: 0.6, proof: 0.35 },
];
/** What lies in front of the bucket. see: what the driver sees. right: what to do. hit / fine: what it turned out to be. */
export const SCENES = [
  { id: 'tape', right: 'stop', see: 'Coloured tape in the soil', stop: 'Good stop. The tape lies above a gas pipe.', dig: 'Hit. The tape was a warning.' },
  { id: 'sand', right: 'stop', see: 'Clean yellow sand', stop: 'Good stop. Someone packed a cable in sand.', dig: 'Hit. The sand was put there around a cable.' },
  { id: 'tiles', right: 'stop', see: 'A neat row of bricks', stop: 'Good stop. The bricks cover a power cable.', dig: 'Hit. The bricks were there to protect a cable.' },
  { id: 'nomark', right: 'stop', see: 'The paint marks end here', stop: 'Good stop. This part was never checked.', dig: 'Hit. Nobody had checked beyond the last mark.' },
  { id: 'under', right: 'stop', see: 'A paint line under the bucket', stop: 'Good stop. Here only hands may dig.', dig: 'Hit. The line was marked, right there.' },
  { id: 'pipe', right: 'stop', see: 'A pipe that is not on the plan', stop: 'Good stop. Nobody knows yet if it is live.', dig: 'Hit. The unknown pipe was full.' },
  { id: 'water', right: 'stop', see: 'Water rising in dry soil', stop: 'Good stop. A water pipe is leaking below.', dig: 'Hit. The leaking pipe has burst.' },
  { id: 'clear', right: 'dig', see: 'Checked ground, marks far away', stop: 'It was clear. The crew waited.', dig: 'Clear. A good scoop.' },
  { id: 'hole', right: 'dig', see: 'A hand-dug hole shows the pipe far to the side', stop: 'The pipe was already found. The crew waited.', dig: 'Clear. The pipe is where the hole showed it.' },
  { id: 'stones', right: 'dig', see: 'Loose stones, ground checked', stop: 'Only stones. The crew waited.', dig: 'Clear. Only stones.' },
];
export const PROOF = { id: 'proof', right: 'dig', see: 'A cut cable, both ends open, with the owner\u2019s paper', stop: 'The owner had proved it. The crew waited.', dig: 'Clear. The owner had cut it off and signed.' };
export const PRESSURE = ['Two lorries are waiting. Keep going.', 'The client is standing next to me.', 'Rain is coming at four. Please hurry.', 'We are two days late already.', 'The concrete is on its way.', 'The road must open tonight.', 'Every hour costs us money. Go on.', 'Everybody else has finished.'];
export const CLAIMS = ['That line is dead. I am quite sure.', 'We dug here last year. It was fine.', 'The old plan shows nothing there.', 'The other driver said it is safe.'];
export const THANKS = ['All right. Good that you called me.', 'Understood. I will tell the client.', 'OK. Get it checked, then go on.'];
export const TEXT = { title: 'Dig or Stop?', goal: 'Look at the ground, then choose. If you wait, the bucket goes down.', dig: 'Dig', stop: 'Stop', see: 'You see: ', boss: 'Boss: ', slow: 'You did not decide, so the bucket went down.' };
export const WHY = {
  good: 'You listened to the boss but decided by what the ground showed, and you stopped when there was no proof.',
  pressed: 'The calls sounded urgent and the digging went on, although the ground had already given a warning.',
  silent: 'You did not decide in time, and on a site under pressure no decision means that the digging goes on.',
  careful: 'You also stopped where the ground had been checked. That is safe, but a crew that waits for nothing listens less the next time.',
  none: 'No decision was made yet.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The line is checked in two hours. The boss moves the lorries to another job.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'New drivers hear it on the first day: here anyone may stop the work.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'The company has a name for finishing without hits.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The site is closed. The lorries, the client and the concrete all wait now.', street: { dark: true, barrier: true } },
    { when: '1 year', text: 'The boss remembers the calls and wishes that someone had said no.', street: { patches: 2, barrier: true } },
    { when: '10 years', text: 'The repair has cost more than all the hours that were saved.', street: { patches: 4, cracks: 2 } },
  ],
};
