import { rng, between, pick, shuffle } from '../../shared/random.js';
import { clamp5 } from '../../shared/kit.js';
import { HALF, KINDS, LOAD, STEPS, TIE } from './data.js';

/** One trench. A line comes free when the digger has passed it. */
export function makeTrench({ step = 0, index = 0, seed }) {
  const s = STEPS[step], r = rng(seed * 67 + step * 23 + index * 149), kinds = shuffle(r, ['clay', 'steel', pick(r, ['plastic', 'cable']), pick(r, ['clay', 'plastic', 'cable']), pick(r, ['steel', 'plastic', 'cable']), 'steel']).slice(0, s.lines); if (!kinds.includes('clay')) kinds[1] = 'clay';
  const gap = (HALF * 2 - 1.6) / (s.lines - 1); return { step, r, cfg: s, t: 0, over: false, tie: null, wish: null, bag: s.bags ? between(r, 4, s.bags) : Infinity, rain: s.rain ? between(r, 6, 8) : Infinity, badOrder: 0,
    lines: kinds.map((kind, i) => ({ i, kind, x: -HALF + 0.8 + i * gap, at: 0.6 + i * s.every, free: false, sag: 0, broke: false, bag: false, tied: KINDS[kind].rings.map(() => false) })) };
}
/** Where the digger works now. */
export const front = (t) => { const g = t.lines[1].x - t.lines[0].x; return Math.min(HALF, t.lines[0].x + 0.55 + ((t.t - 0.6) / t.cfg.every) * g); };
export const missing = (l) => l.tied.filter((q) => !q).length;
export const safe = (l) => l.free && !l.broke && !missing(l) && !l.bag;
/** Seconds until this line breaks if nobody helps. */
export function left(l) { const k = KINDS[l.kind], rate = (missing(l) / l.tied.length + (l.bag ? (LOAD - 1) * 0.6 : 0)) / k.hold; return l.free && !l.broke && rate ? (1 - l.sag) / rate : Infinity; }
/** Ask for a strap at a ring. One strap is tied at a time, and one more may wait. */
export function tap(t, i, ring) { const l = t.lines[i]; if (!l.free || l.broke || l.tied[ring]) return false; const w = { i, ring, p: 0 }; if (!t.tie) t.tie = w; else if (t.tie.i !== i || t.tie.ring !== ring) t.wish = w; return true; }
export function unhook(t, i) { const l = t.lines[i]; if (!l.bag) return false; l.bag = false; return true; }
export function tick(t, dt) {
  const ev = []; if (t.over) return ev; t.t += dt;
  for (const l of t.lines) { if (!l.free && t.t >= l.at) { l.free = true; ev.push(['free', l]); } if (!l.free || l.broke) continue; const s = left(l); if (s < Infinity) l.sag += ((1 - l.sag) / s) * dt; if (l.sag >= 1) { l.sag = 1; l.broke = true; l.bag = false; if (t.tie?.i === l.i) t.tie = null; if (t.wish?.i === l.i) t.wish = null; if (t.lines.some((q) => q !== l && q.free && !q.broke && !missing(q) && left(q) === Infinity && KINDS[q.kind].hold > KINDS[l.kind].hold && q.at > l.at)) t.badOrder += 1; ev.push(['broke', l]); } }
  if (t.tie) { t.tie.p += dt / TIE; if (t.tie.p >= 1) { const l = t.lines[t.tie.i]; l.tied[t.tie.ring] = true; ev.push(['tied', l]); t.tie = t.wish; t.wish = null; if (t.tie && t.lines[t.tie.i].tied[t.tie.ring]) t.tie = null; } } else if (t.wish) { t.tie = t.wish; t.wish = null; }
  const whole = t.lines.filter((l) => l.free && !l.broke); t.bag -= dt; if (t.bag <= 0) { t.bag = t.cfg.bags + between(t.r, -1, 2); const l = whole.filter((q) => !q.bag); if (l.length) { const q = pick(t.r, l); q.bag = true; ev.push(['bag', q]); } } t.rain -= dt; if (t.rain <= 0) { t.rain = t.cfg.rain + between(t.r, 0, 2); const l = whole.filter((q) => q.tied.some(Boolean)); if (l.length) { const q = pick(t.r, l), on = q.tied.map((z, j) => (z ? j : -1)).filter((j) => j >= 0); q.tied[pick(t.r, on)] = false; ev.push(['loose', q]); } }
  if (t.lines.every((l) => l.broke || safe(l))) { t.over = true; ev.push(['over']); } return ev;
}
export function summary(list) {
  const lines = list.flatMap((t) => t.lines.filter((l) => l.free)), n = lines.length, broke = lines.filter((l) => l.broke).length, held = lines.filter(safe).length, saggy = lines.filter((l) => !l.broke && l.sag > 0.6).length, bad = list.reduce((a, t) => a + t.badOrder, 0), why = !n ? 'none' : broke ? (bad >= broke ? 'order' : 'late') : 'good', done = list.filter((t) => t.over).length;
  return { why, n, broke, held, saggy, done, good: why === 'good', headline: !n ? 'Nothing is free yet' : broke ? `${broke} of ${n} lines broke` : `${held} ${held === 1 ? 'line' : 'lines'} held, none broken`, meters: { cost: clamp5(n ? 5 - broke * 1.4 - saggy * 0.3 : 3), time: clamp5(n ? 1 + held * 0.28 - broke * 0.4 : 1), safety: clamp5(n ? 5 - broke * 1.4 - saggy * 0.2 : 3), trust: clamp5(n ? 5 - broke * 1.3 : 2) } };
}
