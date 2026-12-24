import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { COLS, HIT_COST, LATER, SECONDS, STEPS, TEXT, TOOLS, WHY } from './data.js';
import { dig, finished, inZone, makeTrench, open, summary, top } from './logic.js';
import { draw, ICON, plan } from './art.js';

const snd = { machine: () => { noise({ f: 180, to: 90, q: 0.8, dur: 0.4, gain: 0.38 }); tone({ f: 72, dur: 0.35, type: 'sawtooth', gain: 0.07 }); }, vacuum: () => noise({ f: 900, to: 2400, q: 1.6, dur: 0.36, gain: 0.14 }), spade: () => { noise({ f: 2300, to: 700, q: 1, dur: 0.12, gain: 0.26 }); }, stone: () => tone({ f: 1250, to: 1100, dur: 0.07, type: 'triangle', gain: 0.2 }), found: () => [660, 880].forEach((f, i) => tone({ f, dur: 0.14, type: 'triangle', gain: 0.18, wait: i * 0.09 })), hit: () => { noise({ f: 1800, to: 100, q: 0.5, dur: 0.6, gain: 0.45 }); tone({ f: 130, to: 70, dur: 0.7, type: 'square', gain: 0.08 }); }, near: () => [0, 0.16].forEach((w) => tone({ f: 720, dur: 0.1, type: 'square', gain: 0.06, wait: w })), done: () => [440, 554, 659].forEach((f, i) => tone({ f, dur: 0.16, type: 'triangle', gain: 0.16, wait: i * 0.09 })) };
function scene(root) {
  const v = { t: null, tool: 'machine', aim: null, act: 0, bits: [], clock: 0, still: false, xray: 0, waiting: 0, broke: null }, box = document.createElement('div'); box.className = 'tools'; box.innerHTML = Object.entries(TOOLS).map(([k, t]) => `<button data-tool="${k}">${ICON[k]}${t.name}<small>${t.note}</small></button>`).join(''); let size = [0, 0];
  const c = fitCanvas(root, (w, h) => { size = [w, h]; }); root.prepend(c.canvas); root.append(box); const h = () => size[1] - box.offsetHeight, S = {
    v, c, box, btn: (k) => box.querySelector(`[data-tool=${k}]`), plan: () => plan(size[0], h()), pick(k) { v.tool = k; for (const b of box.children) b.setAttribute('aria-pressed', b.dataset.tool === k); }, load(t) { Object.assign(v, { t, aim: null, act: 0, xray: 0, waiting: 0, broke: null, bits: [] }); },
    fly(took) { if (v.still) return; const P = S.plan(); for (const [x, y, s] of took) for (let i = 0; i < 5; i++) v.bits.push({ x: P.x0 + (x + Math.random()) * P.kw, y: P.y0 + (y + Math.random()) * P.kh, vx: (Math.random() - 0.5) * 130, vy: -140 - Math.random() * 130, r: s === 2 ? 9 : 4 + Math.random() * 5, s: s === 2, life: 0.6 }); },
    draw(dt) { v.clock += dt; v.act = Math.max(0, v.act - dt * 3.6); for (const b of v.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 620 * dt; b.life -= dt; } v.bits = v.bits.filter((b) => b.life > 0); if (size[0] && v.t && h() > 40) draw(c.ctx, v, size[0], h()); },
  }; S.pick('machine'); return S;
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, done = [], wait = 0, rest = 0, down = false, over = false; const load = () => { S.load(makeTrench({ step: o.step, seed: o.seed, index })); wait = rest = 0; }; load(); const cv = S.c.canvas; cv.style.touchAction = 'none';
  const choose = (k) => { if (over) return; S.pick(k); if (k === 'vacuum' && !v.t.setup && !rest) { v.t.setup = true; wait = TOOLS.vacuum.setup; v.waiting = 1; api.say(TEXT.bring, 2.4); } else if (k !== 'vacuum' && v.waiting) { v.waiting = 0; wait = 0; v.t.setup = false; } };
  S.box.onclick = (e) => { const b = e.target.closest('button'); if (b) choose(b.dataset.tool); };
  const act = () => {
    if (over || rest || wait > 0 || v.aim === null) return; const T = TOOLS[v.tool]; if (v.tool === 'vacuum' && !v.t.setup) { choose('vacuum'); return; } const d = dig(v.t, v.tool, v.aim); if (d.stone && !d.took.length) { snd.stone(); api.say(TEXT.stone, 1.4); wait = 0.4; return; } if (!d.ok) return; wait = T.time; v.act = 1; S.fly(d.took); snd[v.tool]();
    if (d.hit) { v.broke = d.hit; snd.hit(); api.settings.buzz([120, 50, 160]); api.lose(HIT_COST); api.say(TEXT.hit, 2.2); done.push(v.t); rest = 2.4; down = false; return; } if (d.near) { snd.near(); api.settings.buzz(50); api.say(TEXT.near, 1.8); } else if (d.found) { snd.found(); api.say(TEXT.found, 1.2); }
    if (finished(v.t)) { done.push(v.t); snd.done(); api.say(TEXT.done, 1.5); rest = 1.5; down = false; }
  };
  const aim = (e) => { const c = S.plan().col(S.c.at(e).x); v.aim = clamp(c, 0, COLS - 1); }; cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); down = true; aim(e); act(); }; cv.onpointermove = (e) => { if (down || e.pointerType === 'mouse') aim(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
  return {
    start(opts) { o = opts; index = 0; done = []; over = false; S.pick('machine'); load(); },
    key(e) { const k = { 1: 'machine', 2: 'vacuum', 3: 'spade' }[e.key]; if (k) choose(k); if (e.key === 'ArrowLeft') v.aim = clamp((v.aim ?? 1) - 1, 0, COLS - 1); if (e.key === 'ArrowRight') v.aim = clamp((v.aim ?? -1) + 1, 0, COLS - 1); if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); act(); } },
    tick(dt) { v.still = api.settings.still; wait = Math.max(0, wait - dt); if (v.waiting) v.waiting = v.tool === 'vacuum' ? wait / TOOLS.vacuum.setup : 0; if (rest) { rest -= dt; if (rest <= 0) { index += 1; load(); } } else if (down && !wait) act(); S.draw(dt); },
    hint() { const P = S.plan(), t = v.t, need = [...Array(COLS - 1).keys()].find((x) => !inZone(t, x) && !inZone(t, x + 1) && (open(t, x) || open(t, x + 1))); if (need !== undefined) return v.tool === 'machine' ? { x: P.mid(need) + P.kw / 2, y: P.row(Math.max(0, Math.min(3, top(t, open(t, need) ? need : need + 1)))) } : middle(S.btn('machine'), root); if (v.tool === 'machine') return middle(S.btn('spade'), root); const c = [...Array(COLS).keys()].find((x) => open(t, x)); return c === undefined ? null : { x: P.mid(c), y: P.row(top(t, c)) }; },
    async end() {
      over = true; v.aim = null; if (!rest && v.t.bites) { if (v.t.risks) done.push(v.t); api.say('Look below!', 1.8); for (let i = 1; i <= 10; i++) { v.xray = i / 10; S.draw(0.04); await api.pause(40); } await api.pause(1300); } else await api.pause(900); const r = summary(done);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`${TEXT.count(r.n)}. Pipes broken: ${r.hits}. Machine too close: ${r.risks} times.`, 'A mark shows where a line is likely to be. It does not show the exact place or the depth.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, at = 0; const acts = [[0.5, 'machine', 0], [0.95, 'machine', 2], [1.35, 'machine', 0], [2.6, 'spade', 5], [3.0, 'spade', 5], [3.6, 'spade', 5]];
  return (t) => { if (t < was) { at = 0; const q = makeTrench({ step: 0, seed: 3 }); q.cells = q.cells.map(() => Array(4).fill(1)); q.lines = [{ mark: 6, half: 1, col: 5, row: 3, kind: 'gas' }]; q.cells[5][3] = 3; S.load(q); S.pick('machine'); } const dt = Math.max(0, t - was); was = t; while (at < acts.length && t > acts[at][0]) { const [, k, c] = acts[at++]; v.aim = c; const d = dig(v.t, k, c); v.act = 1; S.fly(d.took); } if (t > 1.9 && v.tool === 'machine') { S.pick('spade'); v.aim = 5; } S.draw(dt || 0.016); const P = S.plan(); if (t > 1.6 && t < 2.2) return { ...middle(S.btn('spade'), root), down: t > 1.85, say: 'Near the mark, change to a gentle tool.' }; const c = t < 1.6 ? acts[Math.min(at, 2)][2] + 0.5 : 5; return { x: P.mid(c), y: P.row(1), down: acts.some(([q]) => t > q && t < q + 0.2), say: t < 1.6 ? 'Far from the mark, the machine is fine.' : 'The pipe is somewhere in the careful zone.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
