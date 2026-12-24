import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CALL, KNOCK, LATER, LINES, MISS_COST, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { makeLane, missed, summary } from './logic.js';
import { doorAt, doorSpot, draw, layout } from './art.js';

const snd = {
  knock: () => [0, 0.16, 0.32].forEach((w) => { noise({ f: 340, to: 180, dur: 0.07, gain: 0.45, wait: w }); tone({ f: 130, to: 90, dur: 0.07, type: 'triangle', gain: 0.2, wait: w }); }), yes: () => [392, 494].forEach((f, i) => tone({ f, dur: 0.14, type: 'triangle', gain: 0.13, wait: i * 0.1 })), no: () => tone({ f: 330, dur: 0.12, type: 'triangle', gain: 0.1 }),
  ring: () => [0, 0.15, 0.7, 0.85].forEach((w) => tone({ f: 760, dur: 0.12, type: 'triangle', gain: 0.12, wait: w })), dig: () => { for (let i = 0; i < 5; i++) noise({ f: 420, to: 200, dur: 0.12, gain: 0.3, wait: i * 0.12 }); }, bad: () => tone({ f: 200, to: 70, dur: 0.6, type: 'sawtooth', gain: 0.1, wait: 0.7 }), good: () => [523, 659, 784].forEach((f, i) => tone({ f, dur: 0.2, type: 'triangle', gain: 0.12, wait: 0.7 + i * 0.1 })),
};
function scene(root) {
  const v = { L: null, lane: null, cam: 0, asked: {}, talk: null, lift: 0, bad: [], still: false }, bubble = document.createElement('div'); bubble.className = 'bubble'; bubble.setAttribute('role', 'status'); const dots = document.createElement('div'); dots.className = 'lane'; const btn = document.createElement('button'); btn.className = 'dig'; btn.textContent = TEXT.dig; root.append(bubble, dots, btn);
  const c = fitCanvas(root, (w, h) => { v.L = layout(w, h); }); root.prepend(c.canvas); document.fonts?.load('20px Ranga'); let last = '';
  return { v, c, btn, bubble, load(lane) { Object.assign(v, { lane, cam: lane.first, asked: {}, talk: null, lift: 0, bad: [] }); bubble.textContent = ''; },
    draw() { if (!v.L || !v.lane) return; draw(c.ctx, v); const k = v.lane.doors.map((d) => `${v.asked[d.i] || ''}${Math.round(v.cam) === d.i ? 1 : 0}`).join(); if (k !== last) { last = k; dots.innerHTML = v.lane.doors.map((d) => `<i data-s="${v.asked[d.i] || ''}" data-c="${Math.round(v.cam) === d.i ? 1 : 0}">${{ yes: '✓', no: '–' }[v.asked[d.i]] || ''}</i>`).join(''); } } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, lanes = [], goTo = null, busy = 0, sure = false, hold = null, digT = 0, noted = {};
  const load = () => { S.load(makeLane({ step: o.step, index, seed: o.seed })); goTo = null; busy = 0; sure = false; digT = 0; noted = {}; S.btn.disabled = false; }; load();
  const N = () => v.lane.doors.length;
  function answer(d) {
    if (v.asked[d.i]) { S.bubble.textContent = TEXT.asked; return; }
    if (d.away && !noted[d.i]) { noted[d.i] = true; S.bubble.textContent = TEXT.note; snd.no(); return; }
    v.asked[d.i] = d.line ? 'yes' : 'no'; if (d.sure) sure = true; S.bubble.textContent = !d.line ? TEXT.no[(d.i + v.lane.no) % 3] : d.away ? TEXT.call(LINES[d.line].name) : d.sure ? TEXT.sure(LINES[d.line].name) : LINES[d.line].yes; snd[d.line ? 'yes' : 'no']();
  }
  const knock = (i) => { if (busy > 0 || digT || i < 0 || i >= N()) return; goTo = i; const d = v.lane.doors[i], call = d.away && noted[i] && !v.asked[i]; S.bubble.textContent = ''; busy = v.asked[i] ? 0.4 : call ? CALL : KNOCK; if (!v.asked[i]) { if (call) snd.ring(); else snd.knock(); api.settings.buzz([20, 60, 20]); } v.talk = { i, t: 0, d, open: false, call }; };
  const cv = S.c.canvas;
  cv.onpointerdown = (e) => { hold = { x: S.c.at(e).x, cam: v.cam, moved: false }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = (e) => { if (!hold || digT || busy > 0) return; const dx = S.c.at(e).x - hold.x; if (Math.abs(dx) > 9) hold.moved = true; if (hold.moved) { goTo = null; v.cam = clamp(hold.cam - dx / v.L.gap, -0.2, N() - 0.8); } };
  cv.onpointerup = (e) => { if (hold && !hold.moved) knock(doorAt(v.L, v.cam, S.c.at(e).x)); else if (hold) goTo = Math.round(v.cam); hold = null; }; cv.onpointercancel = () => { hold = null; };
  const finish = () => { const bad = missed(v.lane, Object.keys(v.asked).filter((k) => v.asked[k]).map(Number)); v.bad = bad.map((d) => d.i); v.talk = null; lanes.push({ missed: bad.length, sure }); return bad; };
  S.btn.onclick = () => { if (digT || busy > 0) return; digT = 0.01; S.btn.disabled = true; snd.dig(); const bad = finish(); if (bad.length) { snd.bad(); goTo = bad[0].i; setTimeout(() => api.lose(MISS_COST * bad.length), 700); } else snd.good(); S.bubble.textContent = bad.length ? TEXT.miss(bad.map((d) => LINES[d.line].name).join(' and the ')) : TEXT.clean; api.settings.buzz(bad.length ? [40, 40, 90] : 20); };
  return {
    start(opts) { o = opts; index = 0; lanes = []; load(); },
    key(e) { const c = Math.round(goTo ?? v.cam); if (e.key === 'ArrowLeft') goTo = Math.max(0, c - 1); if (e.key === 'ArrowRight') goTo = Math.min(N() - 1, c + 1); if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') knock(c); },
    tick(dt) {
      v.still = api.settings.still; if (goTo !== null) { v.cam += (goTo - v.cam) * (v.still ? 1 : Math.min(1, dt * 9)); if (Math.abs(goTo - v.cam) < 0.004) v.cam = goTo; }
      if (v.talk) { v.talk.t += v.talk.open ? dt : 0; if (busy > 0) { busy -= dt; if (busy <= 0) { answer(v.talk.d); v.talk.open = !(v.talk.d.away && v.asked[v.talk.d.i] !== 'no') || false; if (v.talk.d.away) v.talk = null; } } }
      if (digT) { digT += dt; v.lift = clamp(digT * 2); if (digT > (v.bad.length ? 3.4 : 2.3)) { index += 1; load(); } } S.draw();
    },
    hint() { return doorSpot(v.L, v.cam, v.lane.first); },
    async end() {
      if (!digT) { v.talk = null; S.bubble.textContent = 'Lift the lane!'; v.bad = []; goTo = null; for (let i = 1; i <= 10; i++) { v.lift = i / 10; S.draw(); await api.pause(40); } if (v.L.w < v.L.gap * 2.4) for (let i = 0; i <= 40; i++) { v.cam += ((N() - 1) * (i / 40) - v.cam) * 0.5; S.draw(); await api.pause(45); } else await api.pause(1800); } else await api.pause(900); const r = summary(lanes);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || !lanes.length ? LATER.good : LATER.bad, facts: [`Lanes dug: ${lanes.length}. Lines nobody asked about: ${lanes.reduce((a, l) => a + l.missed, 0)}, at ${MISS_COST} seconds each.`, 'Under one street there are lines from many owners. Each one knows only its own.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, lane = { first: 0, no: 0, doors: [{ i: 0, line: 'water', motif: 'boat', colour: 0 }, { i: 1, line: null, decor: 'pots', motif: 'lamp', colour: 2 }, { i: 2, line: 'power', motif: 'lotus', colour: 3 }] }; S.btn.tabIndex = -1; let was = 9;
  return (t) => {
    if (t < was) S.load(lane); was = t; v.cam = t < 1.7 ? 0 : Math.min(2, (t - 1.7) * 2.4); if (t > 0.9 && t < 1.7) v.talk = { i: 0, t: t - 0.9 }; else if (t > 3) v.talk = { i: 2, t: t - 3 }; else v.talk = null; if (t > 1.1) v.asked[0] = 'yes'; if (t > 3.2) v.asked[2] = 'yes'; S.draw();
    const p = t < 3.7 ? doorSpot(v.L, v.cam, t < 1.9 ? 0 : 2) : middle(S.btn, root); return { ...p, down: (t > 0.6 && t < 1.2) || (t > 2.8 && t < 3.3) || t > 4.3, say: t < 1.9 ? 'A pipe goes into the ground here. Knock.' : t < 3.7 ? 'Walk on. Another line, another owner.' : 'Everyone asked? Then dig.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
