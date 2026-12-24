import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, NAMES, SECONDS, SHORT, STEPS, TEXT, WHY } from './data.js';
import { at, begin, gone, old, summary, tick } from './logic.js';
import { draw, map, road, rowAt, spot } from './art.js';

const snd = { spray: () => noise({ f: 4800, q: 0.4, dur: 0.12, gain: 0.09 }), rain: () => noise({ f: 1500, q: 0.3, dur: 0.6, gain: 0.05 }), truck: () => noise({ f: 130, to: 70, q: 0.8, dur: 1.9, gain: 0.4 }), dig: () => noise({ f: 95, q: 1.4, dur: 0.24, gain: 0.16 }), ok: () => tone({ f: 494, dur: 0.12, type: 'triangle', gain: 0.16 }), bad: () => { noise({ f: 900, to: 120, dur: 0.5, gain: 0.4 }); tone({ f: 98, dur: 0.9, type: 'sawtooth', gain: 0.09 }); }, call: () => [0, 0.14].forEach((w) => tone({ f: 853, dur: 0.09, type: 'sine', gain: 0.13, wait: w })), stop: () => tone({ f: 340, dur: 0.35, type: 'square', gain: 0.05 }) };
function scene(root) {
  const v = { bg: null, st: null, hold: null, at: null, t: 0, still: false, lift: 0 }, box = document.createElement('div'); box.className = 'foot'; box.innerHTML = `<button aria-pressed="false">${TEXT.stop}</button><span></span>`; root.append(box); const btn = box.firstElementChild, out = box.lastElementChild; let size = [0, 0];
  const h = () => size[1] - box.offsetHeight, fit = (w, H) => { size = [w, H]; if (w && h() > 0) v.bg = road(w, h()); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 90);
  return { v, c, btn, load(st) { Object.assign(v, { st, hold: null, at: null, lift: 0 }); }, m: () => map(size[0], h()), state() { const on = v.st.stopped; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? TEXT.go : TEXT.stop; const t = TEXT.wait(Math.round(v.st.waited)); if (out.textContent !== t) out.textContent = t; }, draw(dt) { v.t += dt; if (v.bg && v.st) draw(c.ctx, v, size[0], h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let over = 0, b1 = 0, b2 = 0; S.load(begin({ step: 0, seed: 1 })); S.state(); const cv = S.c.canvas; cv.style.touchAction = 'none';
  const grab = (e) => { v.at = S.c.at(e); v.hold = rowAt(S.m(), v.at, v.st.marks); }; cv.onpointerdown = (e) => { if (over) return; cv.setPointerCapture(e.pointerId); grab(e); }; cv.onpointermove = (e) => { if (v.at && !over) grab(e); }; cv.onpointerup = cv.onpointercancel = () => { v.hold = null; v.at = null; };
  S.btn.onclick = () => { if (over) return; v.st.stopped = !v.st.stopped; snd.stop(); S.state(); };
  return {
    start({ step, seed }) { over = 0; S.load(begin({ step, seed })); S.state(); },
    key(e) { const n = Number(e.key); if (n >= 1 && n <= 7 && !over) { v.at = null; v.hold = n - 1; clearTimeout(this.k); this.k = setTimeout(() => { v.hold = null; }, 450); } },
    tick(dt) {
      v.still = api.settings.still; if (!over) { b1 += dt; b2 += dt; if (v.hold !== null && !v.st.marks[v.hold].done && b1 > 0.1) { b1 = 0; snd.spray(); } if (b2 > 0.55) { b2 = 0; if (v.st.rain.on) snd.rain(); if (!v.st.stopped) snd.dig(); }
        for (const [k, i] of tick(v.st, dt, v.hold)) { const n = i !== undefined && k !== 'rain' ? NAMES[v.st.marks[i].kind] : ''; if (k === 'truck') snd.truck(); if (k === 'gone' || k === 'old') { snd.call(); api.say(TEXT[k], 2.6); } if (k === 'back') { snd.ok(); api.say(TEXT.back, 1.2); } if (k === 'ok') snd.ok(); if (k === 'hit' || k === 'stale') { snd.bad(); api.settings.buzz([90, 50, 90]); api.say(TEXT[k](n), 2.8); } }
        S.state(); if (v.st.dig >= 1) { over = 1; v.hold = null; setTimeout(() => api.finish(), 900); } } S.draw(dt);
    },
    hint() { const m = S.m(), open = v.st.marks.map((q, i) => ({ q, i })).filter((z) => !z.q.done && !z.q.call).sort((a, b) => (gone(b.q) || old(v.st, b.q)) - (gone(a.q) || old(v.st, a.q)) || a.q.s - b.q.s)[0]; return open ? spot(m, SHORT * 0.62, at(open.i)) : null; },
    async end() {
      over = 1; v.hold = null; v.st.stopped = false; if (v.st.dig < 1) { api.say('Lift the road!', 2); const a = v.st.dig; for (let i = 1; i <= 16; i++) { v.lift = a + ((1.05 - a) * i) / 16; await api.pause(40); } await api.pause(1500); } else await api.pause(700); const r = summary(v.st);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Passed: ${r.ok}. Hit: ${r.hit}. Dug by old marks: ${r.stale}. Digger waited: ${r.wait} s.`, 'Renew a mark only while you can still read it. A mark that is gone needs a new check.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9;
  return (t) => { if (t < was) { const st = begin({ step: 0, seed: 5 }); st.marks.forEach((m, i) => { m.s = [0.9, 0.4, 0.85, 0.3, 0.7, 0.9, 0.8][i]; }); Object.assign(st.rain, { at: 0.53, on: 1, next: 99 }); S.load(st); S.state(); } const dt = Math.max(0, t - was); was = t; const st = v.st, m = S.m(), i = t < 2.5 ? 3 : 1, down = (t > 0.8 && t < 2.2) || (t > 2.8 && t < 4); v.hold = down ? i : null; v.at = down ? spot(m, 3.8, at(i)) : null; if (t > 4.3 && !st.stopped) { st.stopped = true; S.state(); } if (dt) tick(st, dt, v.hold); S.draw(dt || 0.016); if (t > 4.1) return { ...middle(S.btn, root), down: t > 4.3, say: 'Need time? Stop the digger.' }; return { ...spot(m, 3.8, at(i)), down, say: t < 2.4 ? 'Hold a weak mark to spray it.' : 'Keep each mark readable until the digger is past.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
