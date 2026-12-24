import { rng, between, pick } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { FIX, FLY, HOUSES, PATIENCE, SIGN, STEPS } from './data.js';

export const KINDS = ['water', 'power', 'gas'];
/** Each house has its own border for each line: the gate or the wall. Nobody can guess it. Some lines are lost. */
export function begin({ step = 0, seed }) {
  const cfg = STEPS[step], r = rng(seed * 47 + step * 11), lines = Array.from({ length: HOUSES }, () => Object.fromEntries(KINDS.map((k) => [k, { border: r() < 0.5 ? 'gate' : 'wall', lost: r() < cfg.lost }])));
  return { step, cfg, r, t: 0, lines, probs: [], id: 0, next: 0.6, sel: null, list: false, sign: 0, fixed: 0, floods: 0, bounces: 0, before: 0 };
}
/** Who really has to repair it. part: street, branch, garden or house. */
export function owner(g, p) { const l = g.lines[p.house][p.kind]; if (l.lost && p.part !== 'street' && p.part !== 'house') return 'city'; if (p.part === 'street' || p.part === 'branch') return p.kind; if (p.part === 'house') return 'house'; return l.border === 'wall' ? p.kind : 'house'; }
/** Which button is right when the list is signed. The city sends its own people, whoever takes the call. */
export const doorFor = (g, p) => { const o = owner(g, p); return o === 'city' ? p.kind : o; };
/** The answer of an office: yes, no, far (another kind of line), nobody. */
export function ask(g, p, office) {
  const o = owner(g, p); if (office !== 'house' && office !== p.kind) return 'far'; if (g.list) return doorFor(g, p) === office ? (o === 'city' ? 'city' : 'yes') : 'no';
  if (o === 'city') return p.asked.length >= 3 ? 'yes' : 'nobody'; if (p.part !== 'garden') return o === office ? 'yes' : 'no'; return p.asked.length >= 2 && o === office ? 'yes' : 'no';
}
export function send(g, office) { const p = g.probs.find((q) => q.id === g.sel && q.at === 'wait'); if (!p || g.sign > 0) return null; p.at = 'fly'; p.to = office; p.left = FLY; g.sel = null; return p; }
export function sign(g) { if (g.list || g.sign > 0) return false; g.sign = SIGN; g.before = g.t; return true; }
function spawn(g) {
  const used = new Set(g.probs.map((p) => p.house + p.kind)), free = []; for (let h = 0; h < HOUSES; h++) for (const k of KINDS) if (!used.has(h + k)) free.push([h, k]); if (!free.length) return null; const [house, kind] = pick(g.r, free), a = g.r(), part = g.lines[house][kind].lost ? pick(g.r, ['branch', 'garden']) : a < g.cfg.garden ? 'garden' : pick(g.r, ['street', 'branch', 'house']);
  const p = { id: ++g.id, house, kind, part, at: 'wait', age: 0, left: 0, to: null, asked: [] }; g.probs.push(p); return p;
}
export function tick(g, dt) {
  const ev = []; g.t += dt; if (g.sign > 0) { g.sign -= dt; if (g.sign <= 0) { g.sign = 0; g.list = true; ev.push(['signed']); } } g.next -= dt; if (g.next <= 0) { g.next = g.cfg.every * between(g.r, 0.85, 1.15); const p = spawn(g); if (p) ev.push(['new', p]); }
  for (const p of [...g.probs]) {
    if (p.at !== 'fix') p.age += dt; if (p.at === 'fly' || p.at === 'back' || p.at === 'fix') { p.left -= dt; if (p.left <= 0) { if (p.at === 'fly') { const a = ask(g, p, p.to); p.asked.push(p.to); if (a === 'yes' || a === 'city') { p.at = 'fix'; p.left = FIX; } else { p.at = 'back'; p.left = FLY; g.bounces += 1; } ev.push([a, p]); } else if (p.at === 'back') { p.at = 'wait'; } else { g.fixed += 1; g.probs.splice(g.probs.indexOf(p), 1); ev.push(['fixed', p]); continue; } } }
    if (p.age > PATIENCE && p.at !== 'fix') { g.floods += 1; g.probs.splice(g.probs.indexOf(p), 1); ev.push(['flood', p]); }
  }
  if (!g.probs.some((p) => p.id === g.sel && p.at === 'wait')) g.sel = g.probs.filter((p) => p.at === 'wait').sort((a, b) => b.age - a.age)[0]?.id ?? null; return ev;
}
export function summary(g) {
  const why = !g.fixed && !g.floods ? 'none' : g.list ? (g.floods > 4 ? 'late' : 'list') : 'bounce'; return { why, good: why === 'list', headline: why === 'none' ? 'Nothing repaired yet' : `${g.fixed} repaired${g.floods ? `, ${g.floods} flooded` : ''}`, meters: { cost: clamp5(5 - g.floods * 0.45 - g.bounces * 0.05), time: clamp5(5 - g.bounces * 0.18), safety: clamp5(g.fixed || g.floods ? 5 - g.floods * 0.6 : 3), trust: clamp5((g.list ? 5 : 3) - g.floods * 0.35) } };
}
