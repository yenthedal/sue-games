import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { GATES, LATER, MOVE_COST, SECONDS, SHORT, STEPS, TEXT, WHY } from './data.js';
import { gateOf, gateV, hum, makeGround, power, right, summary } from './logic.js';
import { dial, draw, paint } from './art.js';

const snd = { hum: (l) => tone({ f: 130 + l * 420, dur: 0.13, type: 'sawtooth', gain: 0.012 + l * 0.075 }), spray: () => noise({ f: 4200, q: 0.6, dur: 0.22, gain: 0.16 }), good: () => [523, 659, 880].forEach((f, i) => tone({ f, dur: 0.22, type: 'triangle', gain: 0.13, wait: i * 0.1 })), bad: () => tone({ f: 190, to: 120, dur: 0.45, type: 'triangle', gain: 0.2 }), move: () => [392, 523].forEach((f, i) => tone({ f, dur: 0.12, type: 'triangle', gain: 0.12, wait: i * 0.1 })) };
function scene(root) {
  const v = { bg: null, ground: null, wand: null, level: 0, marks: {}, seen: {}, tx: 0, lift: 0, ok: [], t: 0, active: 0, still: false }, box = document.createElement('div'); box.className = 'radio'; box.innerHTML = `${dial()}<div class="keys"><button class="lift" disabled>${TEXT.lift(GATES)}</button><button class="move" hidden>${TEXT.move}</button></div>`; root.append(box);
  const nd = box.querySelector('.nd'), num = box.querySelector('.num'); let size = [0, 0], shown = 0, last = ''; const fit = (w, h) => { size = [w, h]; if (w) v.bg = paint(w, h - box.offsetHeight); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 80);
  return { v, c, lift: box.querySelector('.lift'), moveB: box.querySelector('.move'), load(ground) { Object.assign(v, { ground, wand: null, level: 0, marks: {}, seen: {}, tx: 0, lift: 0, ok: [], active: 0 }); this.moveB.hidden = !ground.fade; this.count(); },
    count() { const n = GATES - Object.keys(v.marks).length; this.lift.textContent = TEXT.lift(n); this.lift.disabled = n > 0; },
    read() { if (!v.wand) { v.level = 0; return; } v.level = hum(v.ground, v.wand.u, v.wand.g, v.tx, Math.random() * 2 - 1); const s = (v.seen[v.wand.g] ||= {}), key = (Math.round(v.wand.u / 0.14) * 0.14).toFixed(2); s[key] = Math.max(s[key] || 0, v.level); },
    draw(dt) { v.t += dt; if (v.bg && v.ground) draw(c.ctx, v, c.size.w, c.size.h - box.offsetHeight); shown += (v.level - shown) * Math.min(1, dt * 14); const a = Math.round(-75 + shown * 150), k = a + '|'; if (k !== last) { last = k; nd.setAttribute('transform', `rotate(${a} 95 92)`); num.textContent = Math.round(shown * 99); } } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, grounds = [], down = false, rest = 0, beat = 0; const load = () => { S.load(makeGround({ step: o.step, index, seed: o.seed })); rest = 0; }; load();
  const cv = S.c.canvas, to = (e) => { const p = v.bg.m.from(S.c.at(e)); return { u: clamp(p.u, 0.1, SHORT - 0.1), g: gateOf(p.v) }; };
  const mark = () => { if (!v.wand) return; v.marks[v.wand.g] = v.wand.u; snd.spray(); api.settings.buzz(20); const g = [...Array(GATES).keys()].find((i) => v.marks[i] === undefined); if (g !== undefined) v.active = g; S.count(); };
  cv.onpointerdown = (e) => { if (rest) return; down = true; cv.setPointerCapture(e.pointerId); v.wand = to(e); v.active = v.wand.g; delete v.marks[v.wand.g]; S.count(); }; cv.onpointermove = (e) => { if (!down || rest) return; const q = to(e); v.wand = { u: q.u, g: v.active }; }; cv.onpointerup = () => { if (!down) return; down = false; mark(); v.wand = null; }; cv.onpointercancel = () => { down = false; v.wand = null; };
  const check = () => { v.ok = right(v.ground, v.marks); const ok = v.ok.filter(Boolean).length; grounds.push({ ok, weak: v.ok.filter((q, g) => !q && power(v.ground, g, v.tx) < 0.55).length }); return ok; };
  S.lift.onclick = () => { if (rest) return; const ok = check(); rest = 3; v.wand = null; S.lift.disabled = true; (ok === GATES ? snd.good : snd.bad)(); api.say(ok === GATES ? TEXT.good : TEXT.some(ok), 2.4); };
  S.moveB.onclick = () => { if (rest || v.tx === v.active) return; v.tx = v.active; v.seen = {}; snd.move(); api.lose(MOVE_COST); api.say(TEXT.moved, 1.6); };
  return {
    start(opts) { o = opts; index = 0; grounds = []; down = false; load(); },
    key(e) { if (rest) return; const w = v.bg.m.wide, d = { ArrowLeft: w ? 'p' : -1, ArrowRight: w ? 'n' : 1, ArrowUp: w ? -1 : 'p', ArrowDown: w ? 1 : 'n' }[e.key]; if (d === undefined) { if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') { mark(); v.wand = null; } return; } e.preventDefault(); if (typeof d === 'string') { v.active = clamp(v.active + (d === 'n' ? 1 : -1), 0, GATES - 1); v.wand = { u: v.wand?.u ?? SHORT / 2, g: v.active }; } else v.wand = { u: clamp((v.wand?.u ?? SHORT / 2) + d * 0.14, 0.1, SHORT - 0.1), g: v.active }; },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { v.lift = Math.min(1, v.lift + dt * 2.5); rest -= dt; if (rest <= 0) { index += 1; load(); } } S.read(); beat += dt; if (v.wand && beat > 0.11) { beat = 0; snd.hum(v.level); } S.draw(dt); },
    hint() { const g = v.active, f = Math.sin(performance.now() / 420); return v.bg.m.to({ u: v.ground.line[g] + f * 1.1, v: gateV(g) }); },
    async end() {
      if (!rest) { v.wand = null; v.level = 0; v.ok = right(v.ground, v.marks); if (Object.keys(v.marks).length >= 3) check(); api.say('Lift the ground!', 2.2); for (let i = 1; i <= 12; i++) { v.lift = i / 12; S.draw(0.04); await api.pause(40); } await api.pause(1800); } else await api.pause(900); const r = summary(grounds);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || !grounds.length ? LATER.good : LATER.bad, facts: [`Marks on the line: ${r.ok} of ${r.all}.`, 'The line is under the loudest spot. A little to each side it is still loud, so sweep past it and come back.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, base = { line: [2.6, 3.6, 3, 2.2, 3], other: null, fade: 0 }; let was = 9;
  return (t) => { if (t < was) S.load(base); const dt = Math.max(0, t - was); was = t; const g = t < 2.6 ? 0 : 1, f = t < 2.6 ? t / 2.4 : (t - 2.6) / 2, u = base.line[g] + (f < 0.62 ? -1.7 + f * 4.4 : 1.03 - Math.min(1, (f - 0.62) / 0.28) * 1.03), up = f > 0.95; v.active = g; if (up) { v.marks[g] = base.line[g]; v.wand = null; } else v.wand = { u, g }; S.read(); S.count(); S.draw(dt || 0.016); const p = v.bg.m.to({ u: up ? base.line[g] : u, v: gateV(g) }); return { x: p.x, y: p.y + 4, down: !up, say: up ? 'Let go at the loudest spot.' : 'Sweep across. Go past the peak, then back.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
