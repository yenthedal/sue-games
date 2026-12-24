import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { IDLE_COST, LATER, SCENES, SECONDS, SHOW, STEPS, TEAM_TIME, TEXT, THANKS, WHY } from './data.js';
import { decide, makeShift, summary } from './logic.js';
import { backdrop, draw, phone } from './art.js';

const snd = { ring: () => [0, 0.09, 0.18].forEach((w) => tone({ f: w === 0.09 ? 1180 : 940, dur: 0.07, type: 'square', gain: 0.045, wait: w })), dig: () => noise({ f: 320, to: 140, q: 0.7, dur: 0.6, gain: 0.35 }), stop: () => tone({ f: 415, dur: 0.3, type: 'square', gain: 0.05 }), hit: () => { noise({ f: 2200, to: 90, q: 0.6, dur: 0.7, gain: 0.42 }); tone({ f: 82, to: 55, dur: 1, type: 'sine', gain: 0.4 }); }, tick: () => tone({ f: 1400, dur: 0.03, type: 'sine', gain: 0.12 }) };
function scene(root) {
  const v = { bg: null, scene: null, down: 0, phase: 'look', res: null, pt: 0, t: 0, still: false }, box = document.createElement('div'); box.className = 'dash'; box.innerHTML = `<div class="call off" aria-live="polite">${phone}<span></span></div><div class="two"><button class="dig">${TEXT.dig}</button><button class="stop">${TEXT.stop}</button></div>`; root.append(box); const call = box.querySelector('.call'), q = (s) => box.querySelector(s); let size = [0, 0];
  const h = () => size[1] - box.offsetHeight, fit = (w, H) => { size = [w, H]; if (w && h() > 0) v.bg = backdrop(w, h()); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 90);
  return { v, digB: q('.dig'), stopB: q('.stop'), say(text, ring) { call.classList.toggle('off', !text); call.classList.toggle('ring', !!ring && !v.still); if (text) call.lastElementChild.textContent = TEXT.boss + text; }, busy(b) { q('.dig').disabled = q('.stop').disabled = b; }, load(s) { Object.assign(v, { scene: s, down: 0, phase: 'look', res: null, pt: 0 }); this.busy(false); }, draw(dt) { v.t += dt; v.pt += dt; if (v.bg) draw(c.ctx, v, size[0], h()); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, shift = [], index = 0, log = [], rang = false, beat = 0;
  const load = () => { const s = shift[index % shift.length]; S.load(s); S.say(null); rang = false; api.say(TEXT.see + s.see.charAt(0).toLowerCase() + s.see.slice(1), 9); };
  const choose = (choice) => { if (v.phase !== 'look' || !v.scene) return; const d = decide(v.scene, choice); log.push(d); Object.assign(v, { phase: 'show', res: d, pt: 0 }); S.busy(true); if (d.hit) { snd.hit(); api.settings.buzz([120, 60, 160]); } else if (choice === 'stop') snd.stop(); else snd.dig(); if (d.idle) api.lose(IDLE_COST); api.say(!choice && d.hit ? TEXT.slow : d.text, 9); S.say(d.right && choice === 'stop' ? THANKS[index % THANKS.length] : null); };
  S.digB.onclick = () => choose('dig'); S.stopB.onclick = () => choose('stop');
  return {
    start(opts) { o = opts; index = 0; log = []; shift = makeShift({ step: o.step, seed: o.seed }); load(); },
    key(e) { if (e.key === 'ArrowLeft') choose('dig'); if (e.key === 'ArrowRight') choose('stop'); },
    tick(dt) {
      v.still = api.settings.still; if (v.phase === 'look' && v.scene) { v.down += dt / (STEPS[o.step].time * (api.team ? TEAM_TIME : 1)); beat += dt; if (!rang && v.down > 0.16) { rang = true; if (v.scene.call) { S.say(v.scene.call.text, true); snd.ring(); api.settings.buzz(30); } } if (v.down > 0.6 && beat > 0.4) { beat = 0; snd.tick(); } if (v.down >= 1) choose(null); }
      else if (v.phase === 'show' && v.pt > SHOW && api.left > 0) { index += 1; load(); } S.draw(dt);
    },
    hint() { return middle(v.scene?.right === 'dig' ? S.digB : S.stopB, root); },
    async end() {
      S.busy(true); S.say(null); if (v.phase === 'show') await api.pause(Math.max(300, (SHOW - v.pt) * 1000)); const r = summary(log);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Right decisions: ${r.right} of ${r.n}. Lines hit: ${r.hits}. Stops without need: ${r.idle}.`, 'A reason to hurry is not proof that the ground is safe.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, A = SCENES.find((s) => s.id === 'tape'), B = SCENES.find((s) => s.id === 'clear'); let was = 9, part = 0;
  return (t) => { if (t < was) { part = 0; S.load(A); S.say(null); } const dt = Math.max(0, t - was); was = t; if (t < 2.9) { v.down = Math.min(0.7, t * 0.3); if (t > 0.6 && part === 0) { part = 1; S.say('Two lorries are waiting. Keep going.', true); } if (t > 2 && part === 1) { part = 2; Object.assign(v, { phase: 'show', res: decide(A, 'stop'), pt: 0 }); } } else { if (part === 2) { part = 3; S.load(B); S.say(null); } v.down = (t - 2.9) * 0.3; if (t > 4 && part === 3) { part = 4; Object.assign(v, { phase: 'show', res: decide(B, 'dig'), pt: 0 }); } } S.draw(dt || 0.016); return t < 2.9 ? { ...middle(S.stopB, root), down: t > 1.8, say: 'Tape in the soil is a warning. Stop.' } : { ...middle(S.digB, root), down: t > 3.8, say: 'Checked and clear. Dig.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
