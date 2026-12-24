import { mountCase } from '../../shared/case.js';
import { fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { CASE, MARKS, NOW, REPORT, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, decide, left, move, ready, scanned, seen, send, timeUp } from './logic.js';
import { draw, section, span } from './art.js';

function scene(root, on) {
  const B = panes(root, on), v = { s: begin(0, 1), works: false, pick: 0, t: 0, still: false }, c = fitCanvas(B.pic);
  return { ...B, v, c, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    at(q) { const a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(), { x0, x1 } = span(c.size.w); return { x: a.left - b.left + x0 + (x1 - x0) * q, y: a.top - b.top + c.size.h * 0.5 }; },
    show(msg = '') {
      const s = v.s; if (!scanned(s)) { B.side.innerHTML = `<p class="ask" role="status">${TEXT.start}</p><p><b>${TEXT.drag}</b></p><button class="main" data-k="pull">${TEXT.pull}</button>`; return; }
      const m = s.marks[v.pick]; B.side.innerHTML = `<p class="ask" role="status"><b>${TEXT.mark(v.pick + 1)}.</b> ${MARKS[m.kind].text} ${m.kind === 'dent' ? REPORT[s.step] : ''}</p><div class="pair"><button data-k="dig" aria-pressed="${m.dig === true}" ${!m.dig && left(s) <= 0 ? 'disabled' : ''}>${TEXT.dig}</button><button data-k="note" aria-pressed="${m.dig === false}">${TEXT.note}</button></div><p class="small">${msg || (left(s) ? TEXT.left(left(s)) : TEXT.none)}</p><button data-k="works">${v.works ? TEXT.worksOn : TEXT.works}</button><button class="${ready(s) ? 'main' : ''}" data-k="send" ${ready(s) ? '' : 'disabled'}>${TEXT.done}</button>`; B.side.scrollTop = 0;
    } };
}
function create(root, api) {
  let o = { step: 0, seed: 1 }, over = false, drag = false, tick = 0; const S = scene(root, use), set = (s) => { S.v.s = s; };
  const go = (x) => { const was = S.v.s, n = move(was, x); if (n.at === was.at) return; set(n); tick += n.at - was.at; if (tick > 0.02) { tick = 0; noise({ f: 1900, q: 3, dur: 0.03, gain: 0.05 }); } if (seen(n).length > seen(was).length) { tone({ f: 620, dur: 0.12, type: 'sine', gain: 0.1 }); api.settings.buzz(20); } if (scanned(n)) { drag = false; api.setGoal(TEXT.judge); S.v.pick = 0; S.show(); } };
  function use(k) { if (over) return; const s = S.v.s; if (k === 'pull') { go(s.at + 0.125); return; } if (k === 'works') { S.v.works = !S.v.works; noise({ f: 900, q: 0.7, dur: 0.14, gain: 0.08 }); } if (k === 'dig' || k === 'note') { set(decide(s, S.v.pick, k === 'dig')); noise({ f: 2400, q: 2, dur: 0.12, gain: 0.08 }); const next = S.v.s.marks.findIndex((m) => m.dig === null); if (next >= 0) { S.show(); setTimeout(() => { if (!over && S.v.s.marks[next].dig === null) { S.v.pick = next; S.show(); } }, 650); return; } } if (k === 'send') { set(send(s)); if (S.v.s.careful !== null) { over = true; api.finish(); return; } } S.show(); }
  S.c.canvas.onpointerdown = (e) => { const p = S.c.at(e), s = S.v.s, { x0, x1 } = span(S.c.size.w), q = (p.x - x0) / (x1 - x0); if (over) return; if (!scanned(s)) { drag = Math.abs(q - s.at) < 0.16; if (drag) S.c.canvas.setPointerCapture?.(e.pointerId); return; } let b = 0; s.marks.forEach((m, i) => { if (Math.abs(m.x - q) < Math.abs(s.marks[b].x - q)) b = i; }); S.v.pick = b; S.show(); };
  S.c.canvas.onpointermove = (e) => { if (!drag || over) return; const { x0, x1 } = span(S.c.size.w); go(Math.min(S.v.s.at + 0.05, (S.c.at(e).x - x0) / (x1 - x0))); }; S.c.canvas.onpointerup = S.c.canvas.onpointercancel = () => { drag = false; }; S.show();
  return {
    start({ step, seed, team }) { o = { step, seed }; over = false; Object.assign(S.v, { s: begin(step, seed), works: false, pick: 0 }); api.setGoal(TEXT.goal); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { if (e.key === 'ArrowRight') go(S.v.s.at + 0.04); const n = Number(e.key) - 1; if (scanned(S.v.s) && S.v.s.marks[n]) { S.v.pick = n; S.show(); } },
    tick(dt) { S.v.still = api.settings.still; S.draw(dt); },
    hint() { return scanned(S.v.s) ? S.point(ready(S.v.s) ? 'send' : 'works') : S.at(S.v.s.at); },
    async end() { if (!over) { api.say(TEXT.timeout, 2.4); await api.pause(2400); } over = true; return { ...timeUp(S.v.s), step: o.step }; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9, mode = '';
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { S.v.s = begin(0, 3); S.v.works = false; S.v.pick = S.v.s.marks.findIndex((m) => m.kind === 'dent'); mode = ''; S.show(); } was = t; if (t > 0.5 && t < 2.7) S.v.s = move(S.v.s, (t - 0.5) / 2); if (scanned(S.v.s) && !mode) { mode = 'a'; S.show(); } if (t > 3.6 && mode === 'a') { mode = 'b'; S.v.works = true; S.show(); } S.draw(dt || 0.016); if (t < 2.6) return { ...S.at(S.v.s.at), down: t > 0.5, say: 'Drag the tool through the pipe.' }; return t < 3.7 ? { ...S.point('works'), down: t > 3.4, say: 'Look at each mark.' } : { ...S.point('dig'), down: false, say: 'Dig and check, or note it and move on?' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look: (el, id) => { el.innerHTML = section(id); } });
