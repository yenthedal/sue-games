import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CLAIMS, PRESSURE, PROOF, SCENES, STEPS } from './data.js';

/** The order of scenes for one game. Six of every ten need a stop. Each block of five has both kinds. */
export function makeShift({ step = 0, seed, count = 30 }) {
  const s = STEPS[step], r = rng(seed * 83 + step * 41), stops = shuffle(r, SCENES.filter((q) => q.right === 'stop')), digs = shuffle(r, SCENES.filter((q) => q.right === 'dig')), out = []; let a = 0, b = 0;
  while (out.length < count) for (const k of shuffle(r, ['stop', 'stop', 'stop', 'dig', 'dig'])) {
    const proof = k === 'dig' && r() < s.proof, scene = k === 'stop' ? stops[a++ % stops.length] : proof ? PROOF : digs[b++ % digs.length];
    const call = k === 'stop' && r() < s.claims ? { claim: true, text: pick(r, CLAIMS) } : r() < 0.75 || k === 'stop' ? { claim: false, text: pick(r, PRESSURE) } : null; out.push({ ...scene, call });
  }
  return out;
}
/** choice: dig, stop, or null when the time ran out. Then the digging goes on. */
export function decide(scene, choice) { const did = choice || 'dig'; return { choice, right: did === scene.right, hit: did === 'dig' && scene.right === 'stop', idle: did === 'stop' && scene.right === 'dig', text: scene[did] }; }
export function summary(log) {
  const n = log.length, right = log.filter((d) => d.right).length, hits = log.filter((d) => d.hit).length, slow = log.filter((d) => d.hit && !d.choice).length, idle = log.filter((d) => d.idle).length, stops = log.filter((d) => d.right && d.choice === 'stop').length;
  const why = !n ? 'none' : hits ? (slow > hits / 2 ? 'silent' : 'pressed') : idle > n / 5 ? 'careful' : 'good';
  return { why, n, right, hits, idle, stops, good: why === 'good' || why === 'careful', headline: !n ? 'The shift has not begun' : hits ? `${hits} ${hits === 1 ? 'line' : 'lines'} hit` : `${stops} good ${stops === 1 ? 'stop' : 'stops'}, no line hit`, meters: { cost: clamp5(n ? 5 - hits * 1.7 - idle * 0.4 : 3), time: clamp5(n ? 1 + right * 0.45 - idle * 0.4 - hits * 0.6 : 1), safety: clamp5(n ? 5 - hits * 2 : 3), trust: clamp5(n ? 5 - hits * 1.6 - idle * 0.5 : 2) } };
}
