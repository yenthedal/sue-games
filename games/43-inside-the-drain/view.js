import { mountCase } from '../../shared/case.js';
import { panes, clamp } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ASKS, CASE, NOW, REWIND, SECONDS, SEEN, STEPS, TEXT } from './data.js';
import { begin, choose, look, there, timeUp, walk } from './logic.js';
import { section } from './art.js';

async function pickWorld() {
  if (!new URLSearchParams(location.search).has('flat')) try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld; } } catch { /* fall through to the flat drawing */ }
  return (await import('./world2d.js')).createWorld;
}
const createWorld = await pickWorld();

function scene(root, on) {
  const B = panes(root, on), v = { s: begin(0), aim: { x: 0, y: 0 }, near: 0, t: 0, still: false }, world = createWorld(); B.pic.append(world.el);
  return { ...B, v, draw(dt) { v.t += dt; v.near += ((v.s.looked ? 1 : 0) - v.near) * Math.min(1, dt * 3); world.frame(dt || 0.016, v); },
    show(text) { const s = v.s; if (s.careful !== null) { B.side.innerHTML = ''; return; } if (!there(s)) { B.side.innerHTML = `<p class="ask">${TEXT.start}</p><button class="main" data-k="walk">${TEXT.walk}</button><p class="small">${TEXT.aim}</p>`; return; } const a = ASKS[s.ask]; B.side.innerHTML = `<p class="ask" role="status">${text || a.text}</p>${s.looked ? '' : `<button data-k="look">${TEXT.shine}</button>`}${a.options.map((q, i) => `<button data-k="o${i}">${q.text}</button>`).join('')}`; B.side.scrollTop = 0; } };
}
function create(root, api) {
  let over = false, hold = false, foot = 0, drip = 1; const S = scene(root, use); S.show();
  const go = (d) => { const was = S.v.s; S.v.s = walk(was, d); if (!there(was) && there(S.v.s)) { hold = false; api.setGoal(TEXT.judge); S.show(); } };
  function use(k) { if (over) return; if (k === 'walk') go(0.05); if (k === 'look') { S.v.s = look(S.v.s); S.v.aim = { x: -0.25, y: -0.08 }; S.show(SEEN[S.v.s.step]); } if (/^o\d$/.test(k)) { S.v.s = choose(S.v.s, Number(k[1])); noise({ f: 700, q: 1, dur: 0.1, gain: 0.1 }); if (S.v.s.careful !== null) { over = true; api.finish(); } S.show(); } }
  const aim = (e) => { const b = S.pic.getBoundingClientRect(); S.v.aim = { x: clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1), y: clamp(1 - ((e.clientY - b.top) / b.height) * 2, -1, 1) }; };
  S.pic.style.touchAction = 'none'; S.pic.addEventListener('pointermove', aim); S.pic.addEventListener('pointerdown', aim); root.addEventListener('pointerdown', (e) => { if (!over && e.target.closest?.('[data-k=walk]')) hold = true; }); const up = () => { hold = false; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  return {
    start({ step, team }) { over = false; hold = false; Object.assign(S.v, { s: begin(step), aim: { x: 0, y: 0 }, near: 0 }); api.setGoal(TEXT.goal); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { if (e.key === 'ArrowUp') go(0.03); const n = Number(e.key) - 1; if (there(S.v.s) && (n === 0 || n === 1)) use(`o${n}`); if ((e.key === 'l' || e.key === 'L') && there(S.v.s)) use('look'); },
    tick(dt) { S.v.still = api.settings.still; if (hold && !there(S.v.s)) { go(dt * 0.17); foot -= dt; if (foot <= 0) { foot = 0.46; noise({ f: 380, to: 210, q: 1.2, dur: 0.12, gain: 0.16 }); } } if (!over) { drip -= dt; if (drip <= 0) { drip = 1.6 + Math.random() * 1.8; tone({ f: 1250, to: 760, dur: 0.07, type: 'sine', gain: 0.05 }); } } S.draw(dt); },
    hint() { return S.point(there(S.v.s) ? (S.v.s.looked ? 'o0' : 'look') : 'walk'); },
    async end() { if (S.v.s.careful === null) { api.say(TEXT.timeout, 2.4); await api.pause(2400); } over = true; S.v.s = timeUp(S.v.s); S.show(); await api.pause(700); return S.v.s; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { S.v.s = begin(0); S.v.near = 0; S.show(); } was = t; if (t > 0.6 && !there(S.v.s)) { S.v.s = walk(S.v.s, dt * 0.4); if (there(S.v.s)) S.show(); } S.v.aim = { x: Math.sin(t * 1.6) * 0.3, y: 0 }; S.draw(dt); if (!there(S.v.s)) return { ...S.point('walk'), down: t > 0.6, say: 'Hold the button to walk.' }; return { ...S.point(t < 4.2 ? 'look' : 'o0'), down: false, say: 'Something is in the way. Look, then decide.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look: (el, id) => { el.innerHTML = section(id); } });
