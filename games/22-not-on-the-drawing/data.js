/** All cases, hours and answers are invented for play. */
export const SECONDS = 300, CASES = 3;
export const HOURS = { look: 1, tool: 1, crew: 1, owner: 3 };
export const STEPS = [
  { name: 'Normal', note: 'three unknown pipes, one after the other', pool: ['rust', 'grey', 'clay', 'iron'] },
  { name: 'A twist', note: 'a cut end, and an owner who does not answer', pool: ['cut', 'silent', 'grey', 'hum'] },
  { name: 'Expert', note: 'a list can be wrong too', pool: ['list', 'cut', 'silent', 'hum', 'iron'] },
];
/** proof: the owner\u2019s answer really proves that it is dead. */
export const PIPES = {
  rust: { name: 'A rusty steel pipe', see: 'Brown, flaky and dented. It looks a hundred years old.', live: true, proof: false, inside: 'Full of drinking water. It feeds the clinic.', look: 'Deep rust everywhere, but no hole. The soil around it is dry.', tool: 'No hum. That means no power signal. It says nothing about water.', crew: '"That one has been dead since the flood," says an older worker.', owner: 'The water office: "It is in use. It feeds the clinic."' },
  grey: { name: 'A thin grey plastic tube', see: 'Light, clean and unmarked. It sounds hollow.', live: true, proof: false, inside: 'Glass fibre. It carries the phones and the bank machines.', look: 'No name, no date. One end goes into the wall of the trench.', tool: 'Silent. The tool cannot hear plastic.', crew: 'Nobody on the crew has seen it before.', owner: 'A phone company: "That is our fibre line. It is live."' },
  clay: { name: 'A cracked clay pipe', see: 'Dry and empty at the crack. A spider lives in it.', live: true, proof: false, inside: 'Empty today. In the monsoon it drains the whole street.', look: 'Dry dust inside, but a clean water line half way up.', tool: 'Silent. The tool cannot hear clay.', crew: '"I only saw water in it when it rained," says the watchman.', owner: 'The city: "It is a storm drain. We need it every monsoon."' },
  iron: { name: 'A heavy iron pipe', see: 'Black and thick, with an old bolted joint.', live: false, proof: true, inside: 'Empty. Both ends are sealed and signed for.', look: 'The joint has an old gas mark, half worn away.', tool: 'No hum. A gas pipe does not hum.', crew: '"I think they changed this for a new one," says the driver.', owner: 'The gas company comes, opens both ends, and gives you a signed paper: "Empty and cut off."' },
  cut: { name: 'A black cable with a cut end', see: 'One end hangs free in the trench. It was cut years ago.', live: true, proof: false, inside: 'Live. The power comes from the other end.', look: 'The cut end is taped. The other side runs on under the road.', tool: 'No hum today. A cable without load may give no hum.', crew: '"It is cut, so it is dead. Is it not?" asks the helper.', owner: 'The power company: "The cut end is ours. The other end is still joined to the supply."' },
  silent: { name: 'A smooth steel pipe', see: 'Painted, with no name on it.', live: true, proof: false, inside: 'Live. Fuel for the pumps next door. The owner calls back a week later.', look: 'The paint is quite new. No label within reach.', tool: 'A weak hum. It may come from a line nearby.', crew: 'Nobody knows it. One worker says: "Probably left over."', owner: 'Four offices say "not ours". The fifth does not answer.' },
  hum: { name: 'A steel pipe that hums', see: 'The tool in your hand hums loudly over it.', live: false, proof: true, inside: 'Empty. The hum came from a power cable beside it.', look: 'Clean steel. A power cable lies close beside it.', tool: 'A strong hum, just as strong over the cable next to it.', crew: '"It hums, so it must be live," says the helper.', owner: 'The water office comes and shows both ends, open and empty, and signs for it.' },
  list: { name: 'A long grey pipe', see: 'Dusty, with a number painted on it: 14.', live: true, proof: false, inside: 'In use. Number 14 was joined again two years ago.', look: 'The number is clear. One joint looks newer than the rest.', tool: 'Silent. The tool cannot hear this material.', crew: '"Number 14? That is on the list of dead pipes," says the foreman.', owner: 'The office: "Our list says dead since 2009. Nobody has looked at the ends."' },
};
export const ORDER = ['look', 'tool', 'crew', 'owner'];
export const TEXT = {
  title: 'Not on the Drawing', goal: 'A pipe that nobody expected. Decide together: protect it or cut it?', names: { look: 'Look closely', tool: 'Use the tool', crew: 'Ask the crew', owner: 'Ask the owners' }, hour: (n) => `${n} ${n === 1 ? 'hour' : 'hours'}`,
  pipe: (i) => `Pipe ${i + 1} of ${CASES}`, vote: 'First feeling. Hands up:', live: 'It is live', dead: 'It is dead', reader: 'Next player reads aloud', find: 'What do you want to find out?', protect: 'Protect it', protect2: 'and work around it', cut: 'Cut it out', cut2: 'it is dead', next: 'Next pipe', end: 'See the result', used: (n) => `Used so far: ${n}\u00a0h`,
  hit: 'You cut a live line.', lucky: 'It was dead. But you did not know that.', proven: 'Right. It was proved dead, so it could go.', safe: 'Right. It is live, and it is still whole.', kept: 'Safe. It was dead, but without proof you could not know.', needless: 'Safe, but the owner had proved that it was dead.',
};
export const WHY = {
  good: 'You treated each unknown pipe as live until someone who could know had proved the opposite.',
  guess: 'A hint was taken for proof: old, rusty, silent or cut does not mean dead.',
  lucky: 'No live line was cut, but only by luck, because one pipe was cut before anyone had proved that it was dead.',
  none: 'No decision was made, so the crew still stands around the hole.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The new line goes around the unknown one. A photo and its position go to the office.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The unknown pipe has a name and an owner on the plan.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'The next crew finds it on the drawing.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'The clinic has no water. The crew says: "But it was all rust."', street: { wet: true, dark: true, barrier: true } },
    { when: '1 year', text: 'The repaired pipe is still not on any drawing.', street: { patches: 2, barrier: true } },
    { when: '10 years', text: 'Another crew stands in front of the same pipe and asks: live or dead?', street: { patches: 3, cracks: 2 } },
  ],
};
