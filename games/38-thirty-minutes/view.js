import { mountCase } from '../../shared/case.js';
import { fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ACTS, CASE, JOLT, LINE, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { act, begin, drill, open, timeUp, wait } from './logic.js';
import { draw, section } from './art.js';

function scene(root, on) {
  const B = panes(root, on), v = { s: begin(0), t: 0, still: false, on: false, shake: 0, near: 0, goNear: 0, needle: 0.6 }, c = fitCanvas(B.pic); let said = '';
  return { ...B, v, canvas: c.canvas, draw(dt) { v.t += dt; v.shake = Math.max(0, v.shake - dt * 1.6); v.near += (v.goNear - v.near) * Math.min(1, dt * 5); if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); const m = B.side.querySelector('.mins'); if (m) { const T = v.s.hit ? TEXT.since(Math.floor(v.s.min)) : TEXT.depth(v.s.depth); if (m.textContent !== T) m.textContent = T; } },
    show(text) { said = text ?? said; const s = v.s; B.side.innerHTML = `<div class="mins"></div><p class="ask" role="status">${said}</p>${s.hit ? open(s).map((k) => `<button data-k="${k}">${ACTS[k].name}</button>`).join('') : `<button class="main" data-k="drill">${TEXT.drill}</button>`}`; B.side.scrollTop = 0; } };
}
function create(root, api) {
  let s = begin(0), over = false, hold = false, hum = 0, hiss = 0, near = 0, busy = 0; const S = scene(root, use); S.show(TEXT.start);
  const jolt = () => { hold = false; S.v.on = false; S.v.shake = 1; tone({ f: 90, to: 52, dur: 0.4, type: 'triangle', gain: 0.3 }); api.settings.buzz([90]); api.setGoal(TEXT.after); S.show(JOLT[s.step]); };
  const move = (n) => { const was = s.hit; s = n; S.v.s = s; if (!was && s.hit) jolt(); if (s.careful !== null && !over) { over = true; setTimeout(() => api.finish(), api.settings.still ? 1500 : 2600); } };
  function use(k) { if (over || busy > 0) return; if (k === 'drill') { move(drill(s, 0.45)); return; } if (!ACTS[k]) return; const n = act(s, k); if (n === s) return; busy = 0.3; near = k === 'look' ? 2.5 : 0; tone({ f: 420, to: 380, dur: 0.05, type: 'sine', gain: 0.08 }); move(n); S.show(ACTS[k].says[s.step]); }
  const down = (e) => { if (!s.hit && !over && (e.target === S.canvas || e.target.closest?.('[data-k=drill]'))) hold = true; }; root.addEventListener('pointerdown', down); const up = () => { hold = false; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  return {
    start({ step, team }) { s = begin(step); over = false; hold = false; Object.assign(S.v, { s, near: 0, goNear: 0, needle: 0.6 }); api.setGoal(TEXT.goal); S.show(TEXT.start); if (team) api.say(TEXT.team, 4); },
    key(e) { const n = Number(e.key) - 1, k = open(s)[n]; if (k) use(k); },
    tick(dt) { S.v.still = api.settings.still; busy -= dt; near -= dt; S.v.goNear = near > 0 ? 1 : 0; S.v.on = hold && !s.hit; if (S.v.on) { move(drill(s, dt * 0.95)); hum -= dt; if (hum <= 0) { hum = 0.16; noise({ f: 150, q: 1.2, dur: 0.18, gain: 0.16 }); } } if (s.hit && !over) { move(wait(s, dt)); hiss -= dt; if (hiss <= 0) { hiss = 0.9; noise({ f: 4200, q: 0.6, dur: 1, gain: s.step === 1 ? 0.012 : 0.03 }); } } S.draw(dt); },
    hint() { return S.point(s.hit ? 'clear' : 'drill'); },
    async end() { if (!over) { api.say(TEXT.timeout, 2.4); await api.pause(2400); } over = true; return timeUp(s); },
  };
}
function demo(root) {
  const S = scene(root); let was = 9, at = 0;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { at = 0; S.v.s = begin(0); S.v.near = S.v.goNear = 0; S.show(TEXT.start); } was = t; if (t > 0.6 && !S.v.s.hit) { S.v.on = true; S.v.s = drill(S.v.s, dt * 2.4); if (S.v.s.hit) { S.v.on = false; S.v.shake = 1; S.show(JOLT[0]); } } S.draw(dt || 0.016); if (!S.v.s.hit) return { ...S.point('drill'), down: t > 0.6, say: 'Hold the button to drill.' }; return { ...S.point(t < 4 ? 'look' : 'warn'), down: false, say: t < 3.6 ? 'Then decide what to do.' : 'Each choice takes minutes. Look at the clock.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, line: (r) => LINE(r.warnedAt === null ? null : Math.max(1, Math.round(r.warnedAt))), look: (el, id) => { el.innerHTML = section(id); } });
