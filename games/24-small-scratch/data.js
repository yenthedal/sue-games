/** Game values and story text, invented for play. */
export const SECONDS = 60;

export const STEPS = [
  { name: 'Normal', note: 'one scratch, one minute', trickle: 0, needNumber: false },
  { name: 'A twist', note: 'soil is already sliding back in', trickle: 1 / 30, needNumber: false },
  { name: 'Expert', note: 'soil slides in, and you do not have the owner’s number', trickle: 1 / 26, needNumber: true },
];

export const TEXT = {
  title: 'Small Scratch',
  goal: 'Your spade scratched a pipe. Settle it before the truck fills the trench.',
  start: 'Clunk. That was a pipe.',
  team: 'Hands up before every tool. The majority decides.',
};

/** Voices from the edge of the trench. Everyone has a fair reason. */
export const VOICES = [
  { at: 3, text: '“No leak. Nobody saw. Come on up.”' },
  { at: 13, text: '“Truck is here. The driver has two more loads today.”' },
  { at: 24, text: '“It is only the skin of the pipe. Not even a hole.”' },
  { at: 35, text: '“If we report it, all of us stay late again.”' },
  { at: 47, text: '“Backing up now. Filling in ten seconds!”' },
];

export const TOOLS = [
  { id: 'phone', name: 'Phone' },
  { id: 'board', name: 'Stop board' },
  { id: 'tape', name: 'Tape' },
  { id: 'spade', name: 'Cover it' },
];

export const PHONE = {
  photo: { label: 'Take a photo', seconds: 0 },
  supervisor: { label: 'Call the site supervisor', seconds: 3, reply: '“Okay. Good that you said it. Have you told the owner?”' },
  owner: { label: 'Call the pipe owner', seconds: 4, reply: '“Do not cover it. We are sending someone to look.”' },
  number: 'No number for the pipe owner. Is it written somewhere on site?',
  ringing: 'Ringing…',
};

export const SAY = {
  look: 'A thin line in the black coating. No hiss, no smell. You cannot tell how deep it goes.',
  photoOk: 'Photo saved. Now others can see it too.',
  photoMiss: 'Missed it. Put the scratch inside the frame.',
  photoBuried: 'Soil is over the scratch. Brush it off first.',
  board: 'Stop board up. The truck waits.',
  tape: 'Tape on. It looks fine now. Is it?',
  number: 'Marker post found. You have the owner’s number.',
  brushed: 'You can see the scratch again.',
};

export const RESULTS = {
  reported: { headline: 'Small scratch, big favour', why: 'A pipe’s coating keeps water off the metal, so the owner needs to check even a thin scratch before it is buried again.' },
  reportedClosed: { headline: 'They know, but it is buried', why: 'You told the owner, but the trench was filled, so someone must now dig again to look at the scratch.' },
  supervisor: { headline: 'It stopped one step short', why: 'Your supervisor knows, but nobody who looks after this pipe was told, so nobody will check it.' },
  taped: { headline: 'Taped, buried, unknown', why: 'Tape hides a scratch from people, but the owner cannot check damage they never hear about.' },
  covered: { headline: 'Covered, and nobody knows', why: 'The scratch did not go away when you covered it; only the chance to check it did.' },
  open: { headline: 'Open, but unexplained', why: 'You kept the trench open, but told nobody why, so the next crew will simply fill it.' },
  filled: { headline: 'The truck decided for you', why: 'Not choosing had the same result as hiding it: the scratch is buried and nobody was told.' },
};

export const LATER = {
  good: [
    { when: '1 day', text: 'The owner’s crew looks at the scratch, repairs the coating and signs it off. The truck comes a day late.', street: { patches: 1, barrier: true } },
    { when: '1 year', text: 'The road is closed and quiet. The repair is on the owner’s map.', street: { patches: 1, trees: 3 } },
    { when: '10 years', text: 'Nothing happens here. That is the whole reward.', street: { patches: 1, trees: 3 } },
  ],
  half: [
    { when: '1 day', text: 'The trench is filled. A note about a scratch sits in somebody’s phone.', street: { patches: 1 } },
    { when: '1 year', text: 'The person with the note has moved to another job.', street: { patches: 2, cracks: 1 } },
    { when: '10 years', text: 'The pipe is leaking. Someone finds the old note and wishes it had travelled further.', street: { patches: 4, cracks: 2, wet: true, barrier: true, shut: 1 } },
  ],
  bad: [
    { when: '1 day', text: 'The truck was on time. Everybody went home early.', street: { patches: 1, trees: 3 } },
    { when: '1 year', text: 'Water has found the scratch. Nothing shows on the road yet.', street: { patches: 1, cracks: 1, trees: 3 } },
    { when: '10 years', text: 'The pipe leaks at exactly that spot, and nobody can say why.', street: { patches: 4, cracks: 4, wet: true, barrier: true, shut: 2, sag: true, trees: 1 } },
  ],
};
