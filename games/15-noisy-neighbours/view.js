import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { HOLE_COST, LATER, SECONDS, STEPS, SWITCH_COST, TEXT, WHY, WIDE } from './data.js';
import { hum, judge, loudest, makeStreet, summary } from './logic.js';
import { backdrop, draw, layout } from './art.js';

const snd = { hum: (l, low, mixd) => { const f = low ? 146 : 440; tone({ f, dur: 0.16, type: 'sawtooth', gain: l * 0.045 }); if (mixd > 0.3) tone({ f: f * 1.06, dur: 0.16, type: 'sawtooth', gain: l * mixd * 0.04 }); }, sw: () => noise({ f: 1800, q: 1, dur: 0.06, gain: 0.3 }), good: () => [440, 554, 659, 880].forEach((f, i) => tone({ f, dur: 0.18, type: 'sawtooth', gain: 0.05, wait: i * 0.09 })), bad: () => [330, 311, 294].forEach((f, i) => tone({ f, dur: 0.24, type: 'sawtooth', gain: 0.05, wait: i * 0.17 })) };
function scene(root) {
  const v = { bg: null, street: null, set: { valve: false, low: false }, at: null, lift: 0, got: null, t: 0, still: false, levels: [] }, box = document.createElement('div'); box.className = 'deck';
  const sw = (cls, t) => `<button class="sw ${cls}"><span>${t[0]}</span><span>${t[1]}</span></button>`; box.innerHTML = `${sw('valve', TEXT.sender)}${sw('pitch', TEXT.pitch)}<button class="mark">${TEXT.mark}</button><button class="hole">${TEXT.hole}</button>`; root.append(box); const q = (s) => box.querySelector(s); let size = [0, 0];
  const h = () => size[1] - box.offsetHeight, fit = (w, H) => { size = [w, H]; if (w && h() > 0) v.bg = backdrop(w, h()); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 90);
  return { v, c, valveB: q('.valve'), pitchB: q('.pitch'), markB: q('.mark'), holeB: q('.hole'), g: () => layout(size[0], h()),
    load(street) { Object.assign(v, { street, set: { valve: false, low: false }, at: WIDE / 2, lift: 0, got: null, levels: [] }); this.state(); },
    state() { const busy = !!v.got; [[this.valveB, v.set.valve], [this.pitchB, v.set.low]].forEach(([b, on]) => { b.children[0].classList.toggle('on', !on); b.children[1].classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = busy; }); this.valveB.classList.toggle('jam', !!v.street?.jam); this.markB.disabled = this.holeB.disabled = busy; },
    draw(dt) { v.t += dt; if (v.bg && v.street) draw(c.ctx, v, size[0], h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, done = [], rest = 0, beat = 0, down = false, moved = false; const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed })); rest = 0; moved = false; }; load();
  const cv = S.c.canvas, go = (e) => { v.at = clamp(S.g().u(S.c.at(e).x), 0.2, WIDE - 0.2); moved = true; }; cv.onpointerdown = (e) => { if (rest) return; down = true; cv.setPointerCapture(e.pointerId); go(e); }; cv.onpointermove = (e) => { if (down && !rest) go(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
  const flip = (k) => { if (rest) return; snd.sw(); if (k === 'valve' && v.street.jam) { api.say(TEXT.jam, 1.6); return; } v.set = { ...v.set, [k]: !v.set[k] }; api.lose(SWITCH_COST); if (v.street.tied && (v.set.valve || v.set.low)) api.say(TEXT.same, 2.6); S.state(); }; S.valveB.onclick = () => flip('valve'); S.pitchB.onclick = () => flip('low');
  const close = (got) => { v.got = got; done.push({ got, tied: v.street.tied }); rest = 3; const ok = got === 'yours' || got === 'hole'; (ok ? snd.good : snd.bad)(); api.settings.buzz(ok ? 25 : 80); api.say(got === 'hole' ? TEXT.hole2 : TEXT[got], 2.5); S.state(); };
  S.markB.onclick = () => { if (!rest) close(judge(v.street, v.at)); }; S.holeB.onclick = () => { if (rest) return; api.lose(HOLE_COST); v.at = v.street.a; close('hole'); };
  return {
    start(opts) { o = opts; index = 0; done = []; load(); },
    key(e) { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !rest) { e.preventDefault(); v.at = clamp(v.at + d * 0.12, 0.2, WIDE - 0.2); moved = true; } },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { v.lift = Math.min(1, v.lift + dt * 2.2); rest -= dt; if (rest <= 0) { index += 1; load(); } } beat += dt; if (down && !rest && beat > 0.15) { beat = 0; snd.hum(hum(v.street, v.set, v.at), v.set.low, v.set.low && v.set.valve ? 0 : 0.8); } S.draw(dt); },
    hint() { if (!v.set.valve && !v.street.jam) return middle(S.valveB, root); if (!v.set.low) return middle(S.pitchB, root); const g = S.g(); return moved ? middle(S.markB, root) : { x: g.x(loudest(v.street, v.set)), y: g.base + 40 }; },
    async end() {
      if (!rest) { v.at = null; api.say('Lift the road!', 2); for (let i = 1; i <= 14; i++) { v.lift = i / 14; S.draw(0.04); await api.pause(40); } await api.pause(1600); } else { v.lift = 1; await api.pause(900); } const r = summary(done);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Marks on the green pipe: ${r.ok} of ${r.n}.`, 'A wide or lopsided hum is a warning: more than one line may be humming.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, st = { a: 1.9, b: 3.4, valve: 2.6, jam: false, tied: false }; let was = 9;
  return (t) => { if (t < was) { S.load(st); v.at = 2.7; } const dt = Math.max(0, t - was); was = t; const a = t > 1, b = t > 2; if (a !== v.set.valve || b !== v.set.low) { v.set = { valve: a, low: b }; S.state(); } if (t > 2.4) v.at = 2.7 - Math.min(1, (t - 2.4) / 0.9) * 0.8; if (t > 4) { v.lift = Math.min(1, (t - 4) * 2.4); v.got = 'yours'; } S.draw(dt || 0.016); if (t < 1.4) return { ...middle(S.valveB, root), down: a, say: 'Two hums melt into one. Change the sender.' }; if (t < 2.4) return { ...middle(S.pitchB, root), down: b, say: 'Now the two hums part.' }; if (t < 3.4) { const g = S.g(); return { x: g.x(v.at), y: g.base + 36, down: true, say: 'Drag the flag to the taller one.' }; } return { ...middle(S.markB, root), down: t < 4, say: 'Mark it. The road lifts.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
