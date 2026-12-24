import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { rng } from '../../shared/random.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, SECONDS, STEPS, TEXT, THINGS, WHY } from './data.js';
import { float, judge, makeView, summary } from './logic.js';
import { draw, layout } from './art.js';

const snd = { jump: () => tone({ f: 620, to: 310, dur: 0.18, type: 'square', gain: 0.05 }), spray: () => noise({ f: 5200, q: 0.5, dur: 0.35, gain: 0.18 }), hit: () => [659, 831, 988].forEach((f, i) => tone({ f, dur: 0.4, type: 'sine', gain: 0.12, wait: 0.2 + i * 0.1 })), off: () => tone({ f: 260, to: 185, dur: 0.5, type: 'sine', gain: 0.2, wait: 0.2 }) };
function scene(root) {
  const v = { view: null, shown: 0, lift: 0, mark: null, got: null, t: 0, still: false }, c = fitCanvas(root), btn = document.createElement('button'); btn.className = 'spray'; btn.textContent = TEXT.spray; root.append(btn);
  return { v, c, btn, g: () => layout(c.size.w, c.size.h), load(view) { Object.assign(v, { view, shown: view.offset, lift: 0, mark: null, got: null }); btn.disabled = false; }, draw(dt) { v.t += dt; if (v.view && c.size.w) draw(c.ctx, v, c.size.w, c.size.h); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, marks = [], rest = 0, shift = 0, grab = null, dragged = false, r = rng(1); const load = () => { S.load(makeView({ step: o.step, index, seed: o.seed })); rest = 0; shift = 0; grab = null; dragged = false; }; load();
  const cv = S.c.canvas; cv.style.cursor = 'grab'; cv.onpointerdown = (e) => { if (rest) return; cv.setPointerCapture(e.pointerId); grab = { x: e.clientX, shift }; }; cv.onpointermove = (e) => { if (!grab || rest) return; const d = (e.clientX - grab.x) / (S.g().step * S.g().s(0.95)); if (Math.abs(d) > 0.1) dragged = true; shift = clamp(grab.shift + d, -6, 6); }; cv.onpointerup = cv.onpointercancel = () => { grab = null; };
  S.btn.onclick = () => { if (rest) return; const j = judge(v.view, v.shown, dragged); marks.push(j); v.mark = v.view.pipe + v.shown; v.got = j.got; rest = 3; S.btn.disabled = true; snd.spray(); (j.got === 'hit' ? snd.hit : snd.off)(); api.settings.buzz(25); api.say(TEXT[j.got], 2.4); };
  return {
    start(opts) { o = opts; index = 0; marks = []; r = rng(o.seed + 7); load(); },
    key(e) { const d = { ArrowLeft: -0.12, ArrowRight: 0.12 }[e.key]; if (d && !rest) { e.preventDefault(); shift += d; dragged = true; } },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { v.lift = Math.min(1, v.lift + dt * 2.2); rest -= dt; if (rest <= 0) { index += 1; load(); } } else { const f = float(v.view, dt, r); v.view = f.view; v.shown = v.view.offset + shift; if (f.jumped) { snd.jump(); api.say(TEXT.jump, 1); } } S.draw(dt); },
    hint() { if (Math.abs(v.shown) < 0.3) return middle(S.btn, root); const g = S.g(), t = v.view.things.find((q, i) => i !== v.view.odd), d = THINGS[t.kind], f = (performance.now() / 1600) % 1; return { x: g.x(t.plan + v.shown * (1 - f), d), y: g.y(d) - 8 }; },
    async end() {
      if (!rest) { api.say('Lift the road!', 2); for (let i = 1; i <= 12; i++) { v.lift = i / 12; S.draw(0.04); await api.pause(40); } await api.pause(1600); } else { v.lift = 1; await api.pause(900); } const s = summary(marks);
      return { headline: s.headline, why: WHY[s.why], meters: s.meters, later: s.good || s.why === 'none' ? LATER.good : LATER.bad, facts: [`Marks above the pipe: ${s.hits} of ${s.n}.`, 'A sharp picture is not the same as a right position.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, view = { pipe: 4.4, odd: -1, offset: 2, things: [{ kind: 'lamp', plan: 7.6, at: 7.6 }, { kind: 'tree', plan: 1.8, at: 1.8 }, { kind: 'lid', plan: 6, at: 6 }] }; let was = 9;
  return (t) => { if (t < was) S.load(view); const dt = Math.max(0, t - was); was = t; const f = Math.max(0, Math.min(1, (t - 1) / 1.7)); v.shown = 2 * (1 - f * f * (3 - 2 * f)); if (t > 3.5) { v.mark = 4.4; v.lift = Math.min(1, (t - 3.6) * 2); } v.lift = Math.max(0, v.lift); S.draw(dt || 0.016); const g = S.g(); if (t < 2.9) return { x: g.x(7.6 + v.shown, 0.95), y: g.y(0.95) - 6, down: t > 0.8, say: t < 1.2 ? 'The blue drawing has floated away.' : 'Drag it until the lamp fits the real lamp.' }; return { ...middle(S.btn, root), down: t > 3.3 && t < 3.8, say: 'Now spray, before it floats again.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
