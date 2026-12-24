import { mountCase } from '../../shared/case.js';
import { fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ASKS, CASE, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, choose, DUG, END, shift, timeUp } from './logic.js';
import { draw, section } from './art.js';

function scene(root, on) {
  const B = panes(root, on), v = { s: begin(0), dug: DUG, t: 0, still: false }, c = fitCanvas(B.pic);
  return { ...B, v, c, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    paper() { const a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left + c.size.w * (0.45 + v.s.paper.x), y: a.top - b.top + c.size.h * (0.35 + v.s.paper.y) }; },
    show(note = '') { const s = v.s, a = ASKS[s.ask]; if (s.careful !== null) { B.side.innerHTML = ''; return; } B.side.innerHTML = `<p class="ask" role="status">${a.text}</p>${note ? `<p><b>${note}</b></p>` : ''}<button data-k="paper">${s.laid ? (s.show ? TEXT.off : TEXT.on) : TEXT.lay}</button>${a.options.map((q, i) => `<button class="main" data-k="o${i}">${q.text}</button>`).join('')}`; B.side.scrollTop = 0; } };
}
function create(root, api) {
  let over = false, grab = null, slide = false; const S = scene(root, use); S.show();
  const put = (x, y) => { const was = S.v.s; S.v.s = shift(was, x, y); if (!was.laid && S.v.s.laid) { grab = null; slide = false; noise({ f: 1500, to: 900, q: 0.6, dur: 0.18, gain: 0.14 }); api.settings.buzz(25); S.show(S.v.s.step === 2 ? TEXT.torn : TEXT.laid); } };
  function use(k) {
    if (over) return; const s = S.v.s; if (k === 'paper') { if (!s.laid) { slide = true; return; } S.v.s = { ...s, show: !s.show }; noise({ f: 1100, q: 0.6, dur: 0.12, gain: 0.1 }); S.show(); return; }
    if (/^o\d$/.test(k)) { S.v.s = choose(s, Number(k[1])); tone({ f: 330, dur: 0.08, type: 'sine', gain: 0.08 }); if (S.v.s.careful !== null) { over = true; api.finish(); } S.show(); }
  }
  const cv = S.c.canvas; cv.onpointerdown = (e) => { if (over || S.v.s.laid) return; const p = S.c.at(e), q = S.v.s.paper; grab = { x: p.x / S.c.size.w - q.x, y: p.y / S.c.size.h - q.y }; slide = false; cv.setPointerCapture?.(e.pointerId); }; cv.onpointermove = (e) => { if (!grab) return; const p = S.c.at(e); put(p.x / S.c.size.w - grab.x, p.y / S.c.size.h - grab.y); }; cv.onpointerup = cv.onpointercancel = () => { grab = null; };
  return {
    start({ step, team }) { over = false; grab = null; slide = false; Object.assign(S.v, { s: begin(step), dug: DUG }); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { const n = Number(e.key) - 1; if (n === 0 || n === 1) use(`o${n}`); if (e.key === 'd' || e.key === 'D') use('paper'); },
    tick(dt) { S.v.still = api.settings.still; if (slide) { const q = S.v.s.paper, k = S.v.still ? 0 : Math.max(0, 1 - dt * 5); put(q.x * k, q.y * k); } if (over && S.v.s.careful === false && S.v.dug < END) S.v.dug += dt * 0.045; S.draw(dt); },
    hint() { return S.v.s.laid ? S.point('o0') : S.paper(); },
    async end() { over = true; if (S.v.s.careful === null) { api.say(TEXT.timeout, 2.4); S.v.s = timeUp(S.v.s); S.show(); } await api.pause(S.v.s.careful ? 1100 : 2600); return S.v.s; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { S.v.s = begin(0); S.show(); } was = t; if (t > 0.8 && !S.v.s.laid) { const k = Math.max(0, 1 - (t - 0.8) / 1.5); S.v.s = shift(S.v.s, 0.24 * k, 0.3 * k); if (S.v.s.laid) S.show(TEXT.laid); } S.draw(dt || 0.016); if (!S.v.s.laid) return { ...S.paper(), down: t > 0.8, say: 'Drag the old drawing onto the field.' }; return { ...S.point('o0'), down: false, say: 'Do flags and drawing agree? Then decide.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look: (el, id) => { el.innerHTML = section(id); } });
