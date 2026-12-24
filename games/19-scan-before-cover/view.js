import { mountGame } from '../../shared/shell.js';
import { clamp } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { HALF, HOLD, LATER, REACH, SECONDS, STEPS, TEXT, WHY, WIDTH } from './data.js';
import { close, covered, makeTrench, soil, summary } from './logic.js';

const wood = (f, wait = 0) => { tone({ f, to: f * 0.96, dur: 0.12, type: 'sine', gain: 0.3, wait }); noise({ f: f * 3, q: 4, dur: 0.04, gain: 0.2, wait }); };
const snd = { got: (n) => { wood(520 + n * 60); wood(780 + n * 60, 0.07); }, soil: () => noise({ f: 240, to: 160, q: 0.7, dur: 0.3, gain: 0.1 }), all: () => [523, 659, 784, 1047].forEach((f, i) => wood(f, i * 0.1)), some: () => [392, 330].forEach((f, i) => wood(f, i * 0.18)) };
async function makeWorld() {
  if (!new URLSearchParams(location.search).has('flat')) try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld(); } } catch (e) { console.warn('3D is not available, using the flat trench.', e); }
  return (await import('./world2d.js')).createWorld();
}
export const world = await makeWorld(); // one world, moved between the demo and the game
function scene(root) {
  root.innerHTML = '<div class="place" style="position:absolute;inset:0"></div><div class="count" role="status"></div>'; const place = root.firstElementChild, count = root.lastElementChild; place.append(world.el);
  return { show(s, still, dt) { if (world.el.parentNode !== place) place.append(world.el); world.set(s, still); world.frame(dt); const t = TEXT.count(s.got.length, s.trench.spots.length); if (count.textContent !== t) count.textContent = t; } };
}
const fresh = (trench) => ({ trench, soil: soil(trench, 0), got: [], cur: null, prog: 0, xray: 0 });
/** Scan what lies under the frame. Returns the spot when it is done. */
function scan(s, dt) { if (!s.cur) return null; const near = s.trench.spots.filter((q) => !s.got.includes(q.i) && q.x > s.soil[0] && q.x < s.soil[1] && Math.hypot(q.x - s.cur.x, q.z - s.cur.z) < REACH).sort((a, b) => Math.hypot(a.x - s.cur.x, a.z - s.cur.z) - Math.hypot(b.x - s.cur.x, b.z - s.cur.z))[0]; if (!near) { s.prog = 0; return null; } s.prog += dt / HOLD; if (s.prog < 1) return null; s.prog = 0; s.got.push(near.i); return near; }
function create(root, api) {
  const S = scene(root); let o = { step: 0, seed: 1 }, index = 0, done = [], s = null, t = 0, rest = 0, beat = 0; const load = () => { s = fresh(makeTrench({ step: o.step, index, seed: o.seed })); t = 0; rest = 0; }; load();
  const move = (e) => { if (rest) return; const p = world.pick(e.clientX, e.clientY); s.cur = { x: clamp(p.x, -HALF, HALF), z: clamp(p.z, -WIDTH, WIDTH) }; }; root.addEventListener('pointerdown', move); root.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) move(e); });
  const shut = () => { const d = close(s.trench, s.got); done.push(d); rest = 3.6; const m = d.of - d.got; (m ? snd.some : snd.all)(); api.say(m ? TEXT.some(m) : TEXT.all, 3.2); };
  return {
    start(opts) { o = opts; index = 0; done = []; load(); },
    key(e) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || rest) return; e.preventDefault(); const tall = root.clientWidth / root.clientHeight < 0.95, [a, b] = tall ? [-d[1], d[0]] : d; s.cur ||= { x: 0, z: 0 }; s.cur = { x: clamp(s.cur.x + a * 0.5, -HALF, HALF), z: clamp(s.cur.z + b * 0.4, -WIDTH, WIDTH) }; },
    tick(dt) {
      if (rest > 0) { s.soil = [HALF, HALF]; s.xray = Math.min(1, s.xray + dt * 1.6); rest -= dt; if (rest <= 0) { index += 1; load(); } }
      else { t += dt; beat += dt; s.soil = soil(s.trench, t); if (beat > 0.7 && t > 1.5) { beat = 0; snd.soil(); } const q = scan(s, dt); if (q) { snd.got(s.got.length); api.settings.buzz(15); } if (s.got.length === s.trench.spots.length || s.trench.spots.every((z) => s.got.includes(z.i) || covered(s.trench, t, z.x))) shut(); }
      S.show(s, api.settings.still, dt);
    },
    hint() { const q = s.trench.spots.find((z) => !s.got.includes(z.i) && !covered(s.trench, t, z.x)); return q ? world.screen(q.x, q.z) : null; },
    async end() {
      if (!rest) { if (s.got.length || t > 6) done.push(close(s.trench, s.got)); api.say('Look through the soil!', 2); s.soil = [HALF, HALF]; s.cur = null; for (let i = 1; i <= 14; i++) { s.xray = i / 14; await api.pause(45); } await api.pause(1700); } else await api.pause(1100); const r = summary(done), off = done.reduce((a, d) => a + d.off, 0) / (done.length || 1);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Trenches closed: ${r.n}.`, off < 0.03 ? 'The map line lies right above the pipe.' : 'The white map line runs beside the pipe wherever a bend was missed.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), trench = { path: [{ x: -5, z: 0.9 }, { x: -2.4, z: -0.8 }, { x: 0.4, z: 0.7 }, { x: 2.7, z: -0.7 }, { x: 5, z: 0.6 }], cross: [], fill: 11, both: false }; trench.spots = trench.path.map((p, i) => ({ ...p, kind: i === 2 ? 'valve' : 'bend', on: i, i })); let s, was = 9;
  return (t) => { if (t < was) s = fresh(trench); const dt = Math.max(0, t - was); was = t; const f = Math.min(1, t / 3.9) * 4, i = Math.min(3, Math.floor(f)), u = Math.min(1, Math.max(0, (f - i - 0.55) / 0.45)), a = trench.path[i], b = trench.path[i + 1]; s.cur = { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u }; s.soil = soil(trench, 1.5 + t * 2.1); if (t > 0.1) scan(s, dt * 1.4); if (t > 4.2) { s.soil = [HALF, HALF]; s.xray = Math.min(1, (t - 4.2) * 3); } S.show(s, false, dt || 0.016); if (t > 4.2) return { say: 'Then the map knows where the pipe turns.' }; const p = world.screen(s.cur.x, s.cur.z); return { ...p, down: u === 0, say: t < 2 ? 'Tap each ring to scan it.' : 'Stay ahead of the soil.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
