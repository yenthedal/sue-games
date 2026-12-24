import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CLIP_COST, LATER, RADAR_COST, SECONDS, SLOTS, STEPS, TEXT, WHY } from './data.js';
import { beeps, dig, makeLane, radar, summary } from './logic.js';
import { draw, layout } from './art.js';

const snd = { beep: () => tone({ f: 988, dur: 0.07, type: 'square', gain: 0.07 }), radar: () => [0, 1, 2].forEach((i) => tone({ f: 1500 - i * 260, to: 500, dur: 0.12, type: 'sine', gain: 0.1, wait: i * 0.12 })), clip: () => tone({ f: 700, to: 1100, dur: 0.12, type: 'triangle', gain: 0.15 }), dig: () => noise({ f: 700, q: 0.8, dur: 0.25, gain: 0.3 }), good: () => [587, 784, 988].forEach((f, i) => tone({ f, dur: 0.16, type: 'square', gain: 0.06, wait: i * 0.08 })), splash: () => noise({ f: 2600, to: 500, q: 0.7, dur: 0.8, gain: 0.26 }) };
function scene(root) {
  const v = { lane: null, at: 0.5, heard: {}, seen: {}, joined: false, lift: 0, dug: null, t: 0, still: false, moved: false }, box = document.createElement('div'); box.className = 'keys'; box.innerHTML = `<button class="radar" hidden>${TEXT.radar}</button><button class="clip" hidden>${TEXT.clip}</button><button class="dig">${TEXT.dig}</button>`; root.append(box);
  const c = fitCanvas(root), q = (s) => box.querySelector(s); root.prepend(c.canvas); const h = () => c.size.h - box.offsetHeight;
  return { v, c, radarB: q('.radar'), clipB: q('.clip'), digB: q('.dig'), g: () => layout(c.size.w, h()), slot: () => clamp(Math.floor(v.at), 0, SLOTS - 1),
    load(lane, hasRadar) { Object.assign(v, { lane, at: 0.5, heard: {}, seen: {}, joined: false, lift: 0, dug: null, moved: false }); this.radarB.hidden = !hasRadar; this.clipB.hidden = !lane.some((s) => s.traced); this.state(); },
    state() { this.digB.disabled = v.dug !== null || !v.moved; this.radarB.disabled = v.dug !== null || !v.moved || !!v.seen[this.slot()]; this.clipB.disabled = v.joined || v.dug !== null; },
    move(at) { const old = this.slot(), first = !v.moved; v.at = clamp(at, 0.05, SLOTS - 0.05); v.moved = true; const i = this.slot(); v.heard[i] = beeps(v.lane, i, v.joined); if (first || i !== old) this.state(); },
    draw(dt) { v.t += dt; if (v.lane && c.size.w) draw(c.ctx, v, c.size.w, h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, digs = [], rest = 0, beat = 0, down = false; const load = () => { S.load(makeLane({ step: o.step, index, seed: o.seed }), STEPS[o.step].radar); rest = 0; }; load();
  const cv = S.c.canvas, go = (e) => { const g = S.g(); S.move((S.c.at(e).x - g.x0) / g.s); }; cv.onpointerdown = (e) => { if (rest) return; down = true; cv.setPointerCapture(e.pointerId); go(e); }; cv.onpointermove = (e) => { if (down && !rest) go(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
  S.radarB.onclick = () => { if (rest) return; const i = S.slot(); v.seen[i] = radar(v.lane, i); snd.radar(); api.lose(RADAR_COST); if (v.seen[i] === 'noise') api.say(TEXT.noise, 1.8); S.state(); };
  S.clipB.onclick = () => { v.joined = true; for (const i in v.heard) if (v.lane[i].traced) delete v.heard[i]; snd.clip(); api.lose(CLIP_COST); api.say(TEXT.clipped, 2); S.state(); };
  S.digB.onclick = () => { if (rest || !v.moved) return; const i = S.slot(), d = dig(v.lane, i, !STEPS[o.step].radar || v.seen[i] === 'flat'); digs.push(d); v.dug = i; rest = 3; snd.dig(); api.settings.buzz(d.hit ? 90 : 25); (d.hit ? snd.splash : snd.good)(); api.say(d.hit ? TEXT[d.hit] : d.lucky ? TEXT.lucky : TEXT.clear, 2.4); S.state(); };
  return {
    start(opts) { o = opts; index = 0; digs = []; load(); },
    key(e) { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !rest) { e.preventDefault(); S.move(S.slot() + 0.5 + d); } },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { v.lift = Math.min(1, v.lift + dt * 2); rest -= dt; if (rest <= 0) { index += 1; load(); } } else if (v.moved) { beat += dt; if (beat > 0.28 && v.heard[S.slot()]) { beat = 0; snd.beep(); } } S.draw(dt); },
    hint() { const g = S.g(); return v.moved ? middle(S.digB, root) : { x: g.x0 + g.s * (3 + Math.sin(performance.now() / 700) * 2.4), y: g.y + g.road * 0.5 }; },
    async end() {
      if (!rest) { v.at = null; api.say('Lift the road!', 2); for (let i = 1; i <= 14; i++) { v.lift = i / 14; S.draw(0.04); await api.pause(40); } await api.pause(1800); } else { v.lift = 1; await api.pause(1000); } const r = summary(digs);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'lucky' || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Holes in clear ground: ${r.clear} of ${r.n}.`, 'Silence means "no metal heard". It does not mean "nothing here".'] };
    },
  };
}
function demo(root) {
  const S = scene(root), n = null, p = (o) => ({ pipe: n, clue: n, wet: false, traced: false, depth: 0.4, prop: n, ...o }), lane = [p({ prop: 'plant' }), p({ pipe: 'metal' }), p({ pipe: 'plastic', clue: 'tap' }), p({ prop: 'cycle' }), p({ pipe: 'metal', depth: 0.7 }), p({ pipe: 'plastic', clue: 'meter' })]; let was = 9;
  return (t) => { if (t < was) S.load(lane, false); const dt = Math.max(0, t - was); was = t; const g = S.g(), v = S.v; if (t < 3) S.move(0.5 + Math.min(1, t / 2.8) * 3); else if (t > 3.7) { v.dug = 3; v.lift = Math.min(1, (t - 3.7) * 2); } S.draw(dt || 0.016); if (t < 3) return { x: g.x0 + v.at * g.s, y: g.y + g.road * 0.6, down: true, say: t < 1.5 ? 'It beeps over metal.' : 'Silent, but look: a plastic pipe goes down here.' }; return { ...middle(S.digB, root), down: t > 3.5, say: 'No beep and no sign: dig here.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
