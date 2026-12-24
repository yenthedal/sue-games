import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { HIT_COST, KINDS, LATER, LOW, SECONDS, STEPS, TEXT, TOP, WHY } from './data.js';
import { ahead, begin, openHole, safeDepth, steer, summary, tick } from './logic.js';
import { depthAt, draw, frame, screen } from './art.js';

const snd = { drill: () => noise({ f: 210, q: 2.4, dur: 0.3, gain: 0.13 }), hole: () => noise({ f: 1500, to: 500, q: 0.9, dur: 0.4, gain: 0.2 }), seen: () => [440, 660].forEach((f, i) => tone({ f, dur: 0.16, type: 'sine', gain: 0.18, wait: i * 0.1 })), ok: () => tone({ f: 523, dur: 0.2, type: 'sine', gain: 0.18 }), luck: () => [330, 311].forEach((f, i) => tone({ f, dur: 0.18, type: 'sine', gain: 0.17, wait: i * 0.15 })), hit: () => { noise({ f: 900, to: 80, q: 0.6, dur: 0.7, gain: 0.45 }); tone({ f: 104, to: 62, dur: 0.8, type: 'triangle', gain: 0.25 }); }, ping: () => tone({ f: 1320, dur: 0.05, type: 'sine', gain: 0.1 }) };
function scene(root) {
  const v = { st: null, t: 0, still: false, lift: 0, ping: 1, seen: null }, box = document.createElement('div'); box.className = 'rig'; box.innerHTML = '<button></button><span role="status"></span>'; let size = [0, 0]; const btn = box.firstElementChild, out = box.lastElementChild, c = fitCanvas(root, (w, h) => { size = [w, h]; }); root.prepend(c.canvas); root.append(box); const h = () => size[1] - box.offsetHeight; let was = '';
  return { v, c, btn, f: () => frame(size[0], h()), pos(x, y) { return screen(frame(size[0], h()), v.st, x, y); }, load(st) { Object.assign(v, { st, lift: 0, ping: 1, seen: st.cfg.ping ? [st.x, st.y] : null }); },
    state() { const st = v.st, can = !st.hole && !st.stop && !!ahead(st), txt = st.hole ? TEXT.busy : can ? TEXT.open : TEXT.none, n = TEXT.count(st.list.filter((q) => q.got && q.got !== 'hit').length), key = txt + n; if (key === was) return; was = key; btn.disabled = !can; btn.innerHTML = `${txt}${can ? `<small>${TEXT.openNote}</small>` : ''}`; out.textContent = n; },
    draw(dt) { v.t += dt; if (v.st.cfg.ping) { v.ping += dt / v.st.cfg.ping; if (v.ping >= 1) { v.ping = 0; v.seen = [v.st.x, v.st.y]; this.onping?.(); } } if (size[0] && h() > 60) draw(c.ctx, v, size[0], h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let over = false, beat = 0, down = false; S.load(begin({ step: 0, seed: 1 })); S.state(); S.onping = () => { if (!over) snd.ping(); }; const cv = S.c.canvas; cv.style.touchAction = 'none';
  const aim = (e) => { const d = depthAt(S.f(), S.c.at(e).y); if (d < 0 || over) return; if (d > LOW + 0.5) api.say(TEXT.low, 1.4); else if (d < TOP - 0.5) api.say(TEXT.high, 1.4); steer(v.st, d); }; cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); down = true; aim(e); }; cv.onpointermove = (e) => { if (down) aim(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; }; const dig = () => { if (!over && openHole(v.st)) { snd.hole(); S.state(); } }; S.btn.onclick = dig;
  return {
    start({ step, seed }) { over = false; S.load(begin({ step, seed })); S.state(); },
    key(e) { const d = { ArrowUp: -0.4, ArrowDown: 0.4 }[e.key]; if (d) { e.preventDefault(); steer(v.st, v.st.aim + d); } if (e.key === 'h' || e.key === 'H') dig(); },
    tick(dt) {
      v.still = api.settings.still; if (!over) { beat += dt; if (beat > 0.32) { beat = 0; if (v.st.hole) snd.hole(); else if (!v.st.stop) snd.drill(); }
        for (const [k, , l] of tick(v.st, dt)) { if (k === 'open') { snd.seen(); api.say(TEXT.seen, 1.5); } if (k === 'ok') { snd.ok(); api.say(TEXT.ok, 1.1); } if (k === 'near') { snd.luck(); api.say(TEXT.near, 1.8); } if (k === 'lucky') { snd.luck(); api.say(TEXT.lucky, 2.2); } if (k === 'hit') { snd.hit(); api.settings.buzz([120, 50, 160]); api.lose(HIT_COST); api.say(TEXT.hit(KINDS[l.kind]), 2.4); } } S.state(); } S.draw(dt);
    },
    hint() { const st = v.st, c = st.list.find((q) => !q.got && q.x > st.x); if (c?.open) return S.pos(st.x + 2.6, safeDepth(c, st.y, st.cfg.head)); return ahead(st) && !st.hole ? middle(S.btn, root) : null; },
    async end() { over = true; v.seen = null; api.say('Look below!', 1.8); for (let i = 1; i <= 12; i++) { v.lift = i / 12; await api.pause(45); } await api.pause(1500); const r = summary(v.st); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Passed after looking: ${r.clean}. Passed without looking: ${r.blind}. Hits: ${r.hit}.`, 'The dashed circle was only the depth on the drawing. The real line was often somewhere else.'] }; },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, opened = false;
  return (t) => { if (t < was) { const st = begin({ step: 0, seed: 1 }); st.x = 2.6; st.trail = [[2.6, 4]]; st.list = [{ i: 0, x: 7.7, open: false, got: null, lines: [{ kind: 'gas', plan: 3, real: 4.7 }] }, { ...st.list[1], x: 13.4 }, { ...st.list[2], x: 19 }]; opened = false; S.load(st); S.state(); } const dt = Math.max(0, t - was); was = t; const st = v.st; if (t > 0.9 && !opened) { opened = true; openHole(st); st.hole = 1.1; } if (t > 2.5) steer(st, 2.9); for (let i = 0; i < 2; i++) tick(st, dt); S.state(); S.draw(dt || 0.016); if (t < 1.5) return { ...middle(S.btn, root), down: t > 0.7, say: 'Open a hole to see the real depth.' }; return { ...S.pos(st.x + 2.6, t > 2.4 ? 2.9 : 3.4), down: t > 2.5 && t < 3.4, say: t < 2.4 ? 'There it is.' : 'Tap the ground to steer the drill.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
