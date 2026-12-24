import { rng, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { CALL, CHAIN, DIG, HIT, MOVE, NEED, SPOTS, STEPS, TALK, TEXT } from './data.js';

/** One place with five spots. lines: spots with something below. says: what each person in the chain tells you. */
export function place({ step = 0, seed, i }) {
  const s = STEPS[step], r = rng(seed * 59 + step * 13 + i * 101), n = pick(r, s.lines), lines = n > 1 ? [pick(r, [1, 2]), pick(r, [4, 5])].sort() : [pick(r, [1, 2, 3, 4, 5])], turn = r() < s.flip, side = lines[0] < 3 ? 'left' : 'right', told = n > 1 ? TEXT.both : lines[0] === 3 ? TEXT.middle : TEXT.planner(turn ? (side === 'left' ? 'right' : 'left') : side);
  return { i, lines, asked: 0, spots: Array.from({ length: SPOTS }, () => null), good: 0, hits: 0, says: [TEXT.start[(i + seed) % TEXT.start.length], TEXT.office(n), told, TEXT.surveyor(lines)] };
}
/** wait: { kind, left, of, at } while something is going on. */
export const begin = ({ step = 0, seed }) => ({ step, seed, cfg: STEPS[step], job: place({ step, seed, i: 0 }), wait: null, talk: false, age: 0, talks: 0, done: 0, hits: 0, blind: 0, calls: 0, t: 0 });
export const knows = (g) => g.talk || g.job.asked >= CHAIN.length - 1;
export function dig(g, spot) { if (g.wait || g.job.spots[spot - 1]) return false; g.wait = { kind: 'dig', left: DIG, of: DIG, at: spot }; if (!knows(g)) g.blind += 1; return true; }
export function call(g) { if (g.wait || g.talk || g.job.asked >= CHAIN.length - 1) return false; g.wait = { kind: 'call', left: CALL, of: CALL, at: g.job.asked + 1 }; g.calls += 1; return true; }
export function talk(g) { if (g.wait || g.talk) return false; g.wait = { kind: 'talk', left: TALK, of: TALK }; g.talks += 1; return true; }
export function tick(g, dt) {
  g.t += dt; const w = g.wait; if (!w) return []; w.left -= dt; if (w.left > 0) return []; g.wait = null; const j = g.job;
  if (w.kind === 'call') { j.asked = w.at; return ['answer']; } if (w.kind === 'talk') { g.talk = true; g.age = 0; return ['talk']; } if (w.kind === 'stop') return ['ready'];
  if (w.kind === 'dig') { if (j.lines.includes(w.at)) { j.spots[w.at - 1] = 'hit'; j.hits += 1; g.hits += 1; g.wait = { kind: 'stop', left: HIT, of: HIT }; return ['hit']; } j.spots[w.at - 1] = 'ok'; j.good += 1; if (j.good >= NEED) { g.done += 1; g.wait = { kind: 'move', left: MOVE, of: MOVE }; return ['done']; } return ['dug']; }
  g.job = place({ step: g.step, seed: g.seed, i: j.i + 1 }); if (g.talk && ++g.age >= g.cfg.fresh) { g.talk = false; return ['old']; } return ['place'];
}
export function summary(g) {
  const why = !g.done && !g.hits ? 'none' : g.hits ? 'hit' : g.talks ? 'talk' : 'calls'; return { why, good: why === 'talk', headline: why === 'none' ? 'Not one place finished' : `${g.done} ${g.done === 1 ? 'place' : 'places'} finished${g.hits ? `, ${g.hits} ${g.hits === 1 ? 'line' : 'lines'} hit` : ', nothing hit'}`, meters: { cost: clamp5(5 - g.hits * 1.3), time: clamp5(g.done * 0.5), safety: clamp5(g.done || g.hits ? 5 - g.hits * 1.5 - (g.blind > 3 ? 1 : 0) : 3), trust: clamp5((g.talks ? 5 : 3) - g.hits) } };
}
