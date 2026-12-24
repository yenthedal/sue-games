/** All situations are invented for play. The order follows general advice and must be checked against local rules. */
export const SECONDS = 240, ROUNDS = 3;
/** The five right actions. "call" and "block" may change places: two people can do them at once. */
export const ORDER = ['stop', 'away', 'call', 'block', 'wait'];
export const STEPS = [
  { name: 'Normal', note: 'three alarms, a steady wind', pool: ['hiss', 'smell', 'bubbles'], turn: false },
  { name: 'A twist', note: 'the wind turns in the middle', pool: ['hiss', 'brown', 'bubbles'], turn: true },
  { name: 'Expert', note: 'nothing smells. Is it still gas?', pool: ['quiet', 'brown', 'smell'], turn: true },
];
export const ALARMS = {
  hiss: { title: 'The bucket pulled at a pipe. Now it hisses.', source: 'pit', digger: true, stop: 'Stop digging. Leave the machine where it is' },
  smell: { title: 'Nobody is digging. But the crossing smells of gas.', source: 'cover', stop: 'Nobody lights or switches anything' },
  bubbles: { title: 'Rain water in the trench is bubbling, and it smells.', source: 'pond', digger: true, stop: 'Stop the work. No flames, no switches' },
  brown: { title: 'The trench was filled last week. The plants above it are brown, and it smells.', source: 'brown', stop: 'Stop all work here. No flames, no switches' },
  quiet: { title: 'Dust blows up from the drill hole with a whistle. Nobody smells anything.', source: 'pit', digger: true, stop: 'Stop the drill. Treat it as gas' },
};
export const CARDS = { away: 'Take everybody away from here, on foot', call: 'Call the fire service and the gas company', block: 'Keep other people out of the street', wait: 'Wait until the gas company says it is safe' };
export const GOOD = { stop: 'No new sparks, and no more damage.', away: 'Everybody is out of the gas.', call: 'Help is on its way, called from a safe place.', block: 'Nobody walks into the gas by accident.', wait: 'The gas company has closed it and tested the air.' };
/** Right things at the wrong moment. */
export const EARLY = { away: 'First stop what makes sparks. It takes one second.', call: 'Not here. Get everybody out first, then call from a safe place.', block: 'You are still in the gas yourself. Out first.', wait: 'Something is still missing before you wait.' };
export const WRONG = {
  cover: ['Push the soil back over it', 'Gas does not stop under soil. It creeps along pipes and drains into houses.'], valve: ['Close the valve in the road yourself', 'The wrong valve can make it worse. The gas company does this.'], engine: ['Drive the van out of the way', 'Starting an engine can make a spark.'],
  photo: ['Go close and take a photo', 'A photo is useful later. Now it puts you in the gas.'], lamp: ['Switch on a lamp to see better', 'A switch can make a spark.'], tape: ['Wrap tape around the pipe', 'Nobody repairs a gas pipe with tape. You would stand right in the gas.'], see: ['Wait and see if it gets stronger', 'The gas spreads while you wait.'], boss: ['Ask the boss first, from right here', 'You need no permission to leave, and a phone does not belong in the gas.'],
};
export const WAY = { ask: 'Which way do you all go? Tap a street.', up: 'Against the wind. The gas blows away from you.', side: 'Better than staying, but the gas is still near. Go against the wind.', down: 'The wind carries the gas after you. Turn round.' };
export const TEXT = { title: 'Something Smells', goal: 'Agree on the next action. Every mistake gives the gas more time.', round: (i) => `Alarm ${i + 1} of ${ROUNDS}`, vote: 'Read the cards aloud, one each. Vote: what is next?', yes: 'Right.', no: 'Not now.', turn: 'The wind has turned!', safe: 'Safe. The gas company takes over.', next: 'Next alarm', end: 'See the result' };
export const WHY = {
  good: 'People came first: no sparks, everybody away against the wind, and then the call from a safe place.',
  order: 'You chose the right actions, but some came too early, and each detour kept people near the gas.',
  repair: 'You tried to solve the leak yourselves, and that kept people in the gas instead of getting them out.',
  none: 'No alarm was finished, so people are still standing near the gas.',
};
export const LATER = {
  good: [
    { when: '1 day', text: 'The street is open again. The gas company has replaced one short piece of pipe.', street: { barrier: true, trees: 1 } },
    { when: '1 year', text: 'The emergency number is painted on every site board.', street: { patches: 1, trees: 2 } },
    { when: '10 years', text: 'New workers practise the five steps on their first morning.', street: { patches: 1, trees: 3 } },
  ],
  bad: [
    { when: '1 day', text: 'Two people are still in hospital for observation. The street is closed.', street: { dark: true, barrier: true, shut: true } },
    { when: '1 year', text: 'The neighbours ask what the crew was waiting for.', street: { patches: 2, shut: true } },
    { when: '10 years', text: 'The crew now has a plan on the wall. It came one alarm too late.', street: { patches: 2, trees: 1 } },
  ],
};
