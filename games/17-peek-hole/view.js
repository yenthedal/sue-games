import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { HOLES, LATER, PLACES, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { build, clashes, makeStreet, summary, touches, worth } from './logic.js';
import { backdrop, draw, layout, spades } from './art.js';

const snd = { dig: () => noise({ f: 900, to: 2400, q: 1.4, dur: 0.55, gain: 0.2 }), ding: () => [1568, 2093].forEach((f, i) => tone({ f, dur: 0.35, type: 'sine', gain: 0.1, wait: i * 0.09 })), thud: () => tone({ f: 196, dur: 0.18, type: 'triangle', gain: 0.18 }), run: () => tone({ f: 180, to: 520, dur: 1.5, type: 'triangle', gain: 0.09 }), clang: () => [233, 247].forEach((f) => tone({ f, to: f * 0.9, dur: 0.6, type: 'square', gain: 0.05 })) };
function scene(root) {
  const v = { bg: null, street: null, holes: [], dig: {}, run: null, hits: [], t: 0, still: false }, box = document.createElement('div'); box.className = 'foot'; box.innerHTML = `<span>${TEXT.holes}</span><i></i><button>${TEXT.build}</button>`; root.append(box);
  const btn = box.querySelector('button'), i = box.querySelector('i'); let size = [0, 0]; const h = () => size[1] - box.offsetHeight, fit = (w, H) => { size = [w, H]; if (w && h() > 0) v.bg = backdrop(w, h()); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 90);
  return { v, c, btn, g: () => layout(size[0], h()), load(street) { Object.assign(v, { street, holes: [], dig: {}, run: null, hits: [] }); this.state(); }, state() { i.innerHTML = spades(HOLES - v.holes.length, HOLES); btn.disabled = !v.holes.length || v.run !== null; },
    open(n) { v.holes.push(n); v.dig[n] = 0.01; this.state(); }, draw(dt) { v.t += dt; for (const n in v.dig) v.dig[n] = Math.min(1, v.dig[n] + (v.still ? 1 : dt * 2.2)); if (v.bg && v.street) draw(c.ctx, v, size[0], h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, built = [], rest = 0, rang = 0; const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed })); rest = 0; rang = 0; }; load();
  const open = (i) => { if (rest || i < 0 || i >= PLACES || v.holes.includes(i) || v.holes.length >= HOLES) return; S.open(i); snd.dig(); api.settings.buzz(20); const q = v.street.items[i], bad = clashes(v.street, i); setTimeout(() => (bad ? snd.ding() : snd.thud()), 420); api.say(q.role === 'known' ? TEXT.known : !touches(v.street, i) ? TEXT.far : bad ? TEXT.bend : TEXT.free, 2.2); };
  S.c.canvas.onpointerdown = (e) => open(S.g().slot(S.c.at(e).x));
  S.btn.onclick = () => { if (rest || !v.holes.length) return; const b = build(v.street, v.holes); built.push(b); v.hits = b.hits; v.run = 0; rest = 3.6; snd.run(); S.state(); };
  return {
    start(opts) { o = opts; index = 0; built = []; load(); }, key(e) { const n = Number(e.key); if (n >= 1 && n <= PLACES) open(n - 1); },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { const old = v.run; v.run = Math.min(1, v.run + (v.still ? 1 : dt / 1.6)); const n = v.hits.filter((i) => (i + 0.5) / PLACES < v.run).length; if (n > rang) { rang = n; snd.clang(); api.settings.buzz(80); } if (v.run >= 1 && old < 1) api.say(v.hits.length ? TEXT.hit(v.hits.length) : TEXT.ok, 1.9); rest -= dt; if (rest <= 0) { index += 1; load(); } } S.draw(dt); },
    hint() { const i = worth(v.street).find((q) => !v.holes.includes(q)); if (v.holes.length >= HOLES || i === undefined) return middle(S.btn, root); const g = S.g(); return { x: g.x(i), y: g.y + 4 }; },
    async end() {
      if (!rest) { api.say('Lift the road!', 2); v.run = 0; await api.pause(1800); } else await api.pause(1200); const r = summary(built);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good && !r.hits ? LATER.good : r.why === 'none' ? LATER.good : r.hits ? LATER.bad : LATER.good, facts: [`Lines hit during the building: ${r.hits}.`, 'A hole is worth most where the plan is uncertain and the new pipe comes close.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, q = (role, kind, mid, half, real, harm = 3) => ({ role, kind, harm, lo: mid - half, hi: mid + half, real }), pipe = [0.42, 0.45, 0.48, 0.51, 0.54, 0.57, 0.6], st = { pipe, items: [q('clear', 'data', 0.75, 0.11, 0.78, 1), q('over', 'gas', 0.46, 0.12, 0.44), q('clear', 'water', 0.8, 0.11, 0.8, 1), q('over', 'power', 0.52, 0.12, 0.6), q('clear', 'data', 0.24, 0.1, 0.2, 1), q('over', 'water', 0.56, 0.12, 0.57), q('clear', 'gas', 0.27, 0.1, 0.3)] }, at = [[0.8, 1], [1.7, 3], [2.6, 5]]; let was = 9;
  return (t) => { if (t < was) S.load(st); const dt = Math.max(0, t - was); was = t; for (const [z, i] of at) if (t > z && !v.holes.includes(i)) S.open(i); if (t > 3.5) { if (v.run === null) { v.run = 0; S.state(); } v.run = Math.min(1, (t - 3.5) / 1.1); } S.draw(dt || 0.016); const g = S.g(), n = at.find(([z]) => t < z + 0.25); if (n) return { x: g.x(n[1]), y: g.y + 6, down: t > n[0] - 0.12, say: t < 1.3 ? 'Striped boxes show where a line may be.' : 'Tap where a box touches the yellow pipe.' }; return { ...middle(S.btn, root), down: t > 3.3 && t < 3.8, say: 'Then lift the road and build.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
