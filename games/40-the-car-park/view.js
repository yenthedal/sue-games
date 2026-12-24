import { mountCase } from '../../shared/case.js';
import { fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ASKS, CASE, LOOK, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, choose, drive, timeUp } from './logic.js';
import { draw, section } from './art.js';

function scene(root, on) {
  const B = panes(root, on), v = { s: begin(0), t: 0, on: false, still: false, gone: false }, c = fitCanvas(B.pic); const seen = new Set();
  return { ...B, v, seen, canvas: c.canvas, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(text) { const s = v.s; if (!s.here) { B.side.innerHTML = `<p class="ask">${TEXT.start}</p><button class="main" data-k="drive">${TEXT.drive}</button>`; return; } if (s.careful !== null) { B.side.innerHTML = `<p class="ask" role="status">${s.careful ? TEXT.stop : ''}</p>`; return; } const a = ASKS[s.ask]; B.side.innerHTML = `<p class="ask" role="status">${text || a.text}</p><div class="looks">${LOOK.map((l) => `<button data-k="${l.id}" class="${seen.has(l.id) ? 'seen' : ''}">${l.name}</button>`).join('')}</div>${a.options.map((q, i) => `<button data-k="o${i}">${q.text}</button>`).join('')}`; B.side.scrollTop = 0; } };
}
function create(root, api) {
  let over = false, hold = false, hum = 0; const S = scene(root, use); S.show();
  const arrive = () => { hold = false; tone({ f: 140, to: 90, dur: 0.3, type: 'triangle', gain: 0.2 }); api.setGoal(TEXT.judge); S.show(); };
  const move = (dx) => { const was = S.v.s; S.v.s = drive(was, dx); if (!was.here && S.v.s.here) arrive(); };
  function use(k) { if (over) return; if (k === 'drive') { move(0.05); return; } const l = LOOK.find((q) => q.id === k); if (l) { S.seen.add(k); noise({ f: 1200, q: 0.8, dur: 0.1, gain: 0.08 }); S.show(l.text); return; } if (/^o\d$/.test(k)) { S.v.s = choose(S.v.s, Number(k[1])); noise({ f: 500, q: 1, dur: 0.12, gain: 0.12 }); if (S.v.s.careful !== null) { over = true; S.v.gone = !S.v.s.careful; api.finish(); } S.show(); } }
  root.addEventListener('pointerdown', (e) => { if (!over && !S.v.s.here && (e.target === S.canvas || e.target.closest?.('[data-k=drive]'))) hold = true; }); const up = () => { hold = false; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  return {
    start({ step, team }) { over = false; hold = false; S.seen.clear(); Object.assign(S.v, { s: begin(step), gone: false, on: false }); api.setGoal(TEXT.goal); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { const n = Number(e.key) - 1; if (S.v.s.here && (n === 0 || n === 1)) use(`o${n}`); if (e.key === 'ArrowRight') move(0.04); },
    tick(dt) { S.v.still = api.settings.still; const going = !S.v.s.here && hold, on = going || (over && S.v.s.careful === false && S.v.s.at < 1); S.v.on = on; if (going) move(dt * 0.17); else if (on) S.v.s = drive(S.v.s, dt * 0.17); if (on) { hum -= dt; if (hum <= 0) { hum = 0.2; noise({ f: 110, q: 1, dur: 0.24, gain: 0.17 }); } } S.draw(dt); },
    hint() { return S.point(S.v.s.here ? 'soil' : 'drive'); },
    async end() { over = true; if (S.v.s.careful === null) { api.say(TEXT.timeout, 2.4); S.v.s = { ...timeUp(S.v.s), here: true }; S.show(); } const s = S.v.s; S.v.gone = !s.careful; if (!s.careful) { await api.pause(2700); S.side.innerHTML = `<p class="ask">${TEXT.on}</p>`; } await api.pause(1600); return s; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { S.v.s = begin(0); S.show(); } was = t; const h = S.v.s.here; S.v.on = t > 0.6 && !h; if (S.v.on) { S.v.s = drive(S.v.s, dt * 0.32); if (S.v.s.here) S.show(); } S.draw(dt || 0.016); if (!h) return { ...S.point('drive'), down: t > 0.6, say: 'Hold the button to drive.' }; return { ...S.point(t < 4 ? 'soil' : 'o0'), down: false, say: 'Something is in the way. Ask around, then decide.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look: (el, id) => { el.innerHTML = section(id); } });
