import { mountGame, fitCanvas } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { BREAK_COST, KINDS, LATER, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { left, makeTrench, safe, summary, tap, tick, unhook } from './logic.js';
import { hang } from './world2d.js';

const snd = { free: () => noise({ f: 420, to: 180, q: 0.7, dur: 0.35, gain: 0.2 }), tie: () => { noise({ f: 1700, q: 3, dur: 0.05, gain: 0.24 }); tone({ f: 370, to: 470, dur: 0.12, type: 'triangle', gain: 0.2, wait: 0.05 }); }, creak: () => tone({ f: 118, to: 150, dur: 0.3, type: 'sawtooth', gain: 0.045 }), broke: () => { noise({ f: 1300, to: 120, q: 0.6, dur: 0.6, gain: 0.42 }); tone({ f: 92, to: 60, dur: 0.6, type: 'triangle', gain: 0.24 }); }, bag: () => [0, 0.13].forEach((w) => tone({ f: 260, dur: 0.08, type: 'triangle', gain: 0.18, wait: w })), done: () => [392, 494, 587, 784].forEach((f, i) => tone({ f, dur: 0.18, type: 'triangle', gain: 0.15, wait: i * 0.09 })), rain: () => noise({ f: 3200, q: 0.4, dur: 0.5, gain: 0.03 }) };
async function makeWorld() {
  if (!new URLSearchParams(location.search).has('flat')) try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld(); } } catch (e) { console.warn('3D is not available, using the flat trench.', e); }
  return (await import('./world2d.js')).createWorld();
}
export const world = await makeWorld(); // one world, moved between the demo and the game
const K = '#1f2350', TAU = Math.PI * 2;
/** Every place that can be tapped now, in screen points. */
export function spots(s) { const out = []; for (const l of s.lines) { if (!l.free || l.broke) continue; KINDS[l.kind].rings.forEach((z, r) => { if (!l.tied[r]) out.push({ i: l.i, r, ...world.screen(l.x, hang(l, z), z) }); }); if (l.bag) out.push({ i: l.i, bag: true, ...world.screen(l.x, hang(l, 0.35) - 0.8, 0.35) }); } return out; }
function scene(root) {
  root.innerHTML = '<div class="place" style="position:absolute;inset:0"></div><div class="tally" role="status"></div>'; const place = root.firstElementChild, tally = root.lastElementChild; place.append(world.el); const marks = document.createElement('div'); marks.className = 'marks'; place.append(marks); const c2 = fitCanvas(marks), c = c2.ctx; let t = 0;
  return { show(s, still, dt, held) {
    t += dt; if (world.el.parentNode !== place) place.prepend(world.el); world.set(s, still); world.frame(dt); const txt = TEXT.tally(held); if (tally.textContent !== txt) tally.textContent = txt; c.clearRect(0, 0, c2.size.w, c2.size.h); const R = Math.max(15, Math.min(c2.size.w, c2.size.h) * 0.03);
    if (s.cfg.rain && !still) { c.strokeStyle = 'rgb(31 35 80 / .25)'; c.lineWidth = 2; for (let i = 0; i < 46; i++) { const x = ((i * 137.5) % 100) / 100 * c2.size.w, y = ((i * 0.317 + t * 1.5) % 1) * c2.size.h; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 18); c.stroke(); } }
    for (const q of spots(s)) { const l = s.lines[q.i], T = left(l), hot = T < 4.5, z = R * (still ? 1 : 1 + Math.sin(t * (hot ? 13 : 5) + q.i) * (hot ? 0.16 : 0.07));
      if (q.bag) { c.fillStyle = '#fff'; c.strokeStyle = '#a92c12'; c.lineWidth = 5; c.beginPath(); c.arc(q.x, q.y, z, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.moveTo(q.x - z * 0.4, q.y - z * 0.4); c.lineTo(q.x + z * 0.4, q.y + z * 0.4); c.moveTo(q.x + z * 0.4, q.y - z * 0.4); c.lineTo(q.x - z * 0.4, q.y + z * 0.4); c.stroke(); continue; }
      c.fillStyle = hot ? 'rgb(169 44 18 / .88)' : 'rgb(255 255 255 / .55)'; c.strokeStyle = K; c.lineWidth = 7; c.beginPath(); c.arc(q.x, q.y, z, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 3.500; c.stroke(); if (hot) { c.fillStyle = '#fff'; c.font = `400 ${R * 1.7}px Farsan`; c.textAlign = 'center'; c.fillText('!', q.x, q.y + R * 0.55); }
      for (const [w, o] of [[s.tie, 1], [s.wish, 0]]) if (w && w.i === q.i && w.ring === q.r) { c.strokeStyle = K; c.lineWidth = 9; c.beginPath(); c.arc(q.x, q.y, R * 1.5, 0, TAU); if (!o) c.setLineDash([5, 7]); c.globalAlpha = 0.35; c.stroke(); c.globalAlpha = 1; c.setLineDash([]); if (o) { c.beginPath(); c.arc(q.x, q.y, R * 1.5, -1.57, -1.57 + w.p * TAU); c.stroke(); } } }
    for (const l of s.lines) if (l.broke) { const p = world.screen(l.x, -1.2, 0), z = R * 0.8; for (const [col, lw] of [['#fff', 11], ['#a92c12', 6]]) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x - z, p.y - z); c.lineTo(p.x + z, p.y + z); c.moveTo(p.x + z, p.y - z); c.lineTo(p.x - z, p.y + z); c.stroke(); } }
  } };
}
function create(root, api) {
  const S = scene(root); let o = { step: 0, seed: 1 }, index = 0, list = [], s, rest = 0, over = false, beat = 0; const load = () => { s = makeTrench({ step: o.step, seed: o.seed, index }); list.push(s); rest = 0; }; load(); const held = () => list.reduce((a, t) => a + t.lines.filter(safe).length, 0);
  const use = (q) => { if (q.bag) { if (unhook(s, q.i)) { snd.bag(); api.say(TEXT.off, 1.3); } } else if (tap(s, q.i, q.r)) snd.creak(); };
  root.addEventListener('pointerdown', (e) => { if (over || rest) return; const b = root.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, q = spots(s).map((z) => ({ ...z, d: Math.hypot(z.x - x, z.y - y) - (z.bag ? 8 : 0) })).sort((a, c) => a.d - c.d)[0]; if (q && q.d < Math.max(44, Math.min(b.width, b.height) * 0.08)) use(q); });
  const urgent = () => spots(s).filter((q) => q.bag || !(s.tie?.i === q.i && s.tie.ring === q.r)).sort((a, b) => left(s.lines[a.i]) - left(s.lines[b.i]) || !!b.bag - !!a.bag)[0];
  return {
    start(opts) { o = opts; index = 0; list = []; over = false; load(); },
    key(e) { const n = Number(e.key); if (n >= 1 && n <= s.lines.length && !over && !rest) { const q = spots(s).filter((z) => z.i === n - 1 && !(s.tie?.i === z.i && s.tie.ring === z.r)).sort((a, b) => !!b.bag - !!a.bag)[0]; if (q) use(q); } },
    tick(dt) {
      if (rest > 0) { rest -= dt; if (rest <= 0) { index += 1; load(); } } else if (!over) { beat += dt; if (beat > 1.1) { beat = 0; if (s.lines.some((l) => left(l) < 4)) snd.creak(); if (s.cfg.rain) snd.rain(); }
        for (const [k, l] of tick(s, dt)) { if (k === 'free') snd.free(); if (k === 'tied') { snd.tie(); api.settings.buzz(15); } if (k === 'broke') { snd.broke(); api.settings.buzz([120, 50, 160]); api.lose(BREAK_COST); api.say(TEXT.broke(KINDS[l.kind].name), 2.4); } if (k === 'bag') { snd.bag(); api.say(TEXT.bag, 2.2); } if (k === 'loose') { snd.creak(); api.say(TEXT.loose, 2); } if (k === 'over') { const ok = s.lines.every((q) => !q.broke); if (ok) snd.done(); api.say(ok ? TEXT.done : TEXT.part, 1.9); rest = 2.2; } } }
      S.show(s, api.settings.still, dt, held());
    },
    hint() { return urgent() || null; },
    async end() { over = true; await api.pause(900); const r = summary(list); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Trenches finished: ${r.done}. Lines held: ${r.held}. Broken: ${r.broke}.`, 'Clay needed three straps, plastic and cables two, steel one. In the game, clay breaks first.'] }; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9, s, at = 0; const plan = [[1, 0, 0], [2, 0, 1], [3, 0, 2], [4.1, 1, 0]];
  return (t) => { if (t < was) { s = makeTrench({ step: 0, seed: 1 }); s.lines = ['clay', 'steel', 'plastic', 'steel', 'clay'].map((kind, i) => ({ ...s.lines[i], kind, at: 0.1 + i * 2.6, tied: KINDS[kind].rings.map(() => false) })); s.t = 0.6; at = 0; } const dt = Math.max(0, t - was); was = t; while (at < plan.length && t > plan[at][0]) { tap(s, plan[at][1], plan[at][2]); at++; } for (const l of s.lines) if (l.free && l.tied.every((q) => !q)) l.sag = Math.min(0.5, l.sag + dt * 0.22); if (dt) tick(s, dt); S.show(s, false, dt || 0.016, s.lines.filter(safe).length); const [w, i, r] = plan[Math.min(at, plan.length - 1)], l = s.lines[i], z = KINDS[l.kind].rings[r]; if (!l.free) return { say: 'The next line comes free.' }; return { ...world.screen(l.x, hang(l, z), z), down: t > w - 0.2, say: t < 3 ? 'The soil is gone. Tie a strap at each ring.' : 'Weak pipes need more straps.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
