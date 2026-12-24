import { mountGame, fitCanvas } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, SECONDS, STEPS, TEXT, WHY, WIDTH } from './data.js';
import { makeStreet, judge, summary, inClay, curve } from './logic.js';
import { layout, paintEcho, paintGround, drawScene, my, py } from './art.js';

const snd = {
  tick: () => noise({ f: 2400, q: 6, dur: 0.03, gain: 0.25 }),
  spray: () => noise({ f: 5200, q: 0.7, dur: 0.28, gain: 0.16 }),
  rub: () => noise({ f: 900, q: 1, dur: 0.12, gain: 0.15 }),
  lift: () => { tone({ f: 70, to: 130, dur: 0.8, type: 'sawtooth', gain: 0.07 }); noise({ f: 200, to: 500, dur: 0.7, gain: 0.2 }); },
  good: () => { tone({ f: 988, dur: 0.1, type: 'square', gain: 0.05 }); tone({ f: 1318, dur: 0.18, type: 'square', gain: 0.05, wait: 0.11 }); },
  bad: () => tone({ f: 196, to: 165, dur: 0.35, type: 'square', gain: 0.05 }),
};

function scene(root) {
  const v = { street: null, seen: [0, 0], marks: [], open: 0, report: null, cart: 0.3, seed: 1 };
  const repaint = () => { if (v.street) v.ground = paintGround(v.L, v.street, v.seed); };
  const c = fitCanvas(root, (w, h) => { v.L = layout(w, h); repaint(); });
  return {
    v, c,
    load(street, seed) { Object.assign(v, { street, seed, seen: [0, 0], marks: [], open: 0, report: null, cart: 0.25 }); v.pic = paintEcho(street); repaint(); },
    move(x) {
      v.cart = Math.max(0, Math.min(WIDTH, x));
      if (v.seen[1] === 0) v.seen = [Math.max(0, v.cart - 0.2), v.cart];
      v.seen = [Math.min(v.seen[0], v.cart < 0.3 ? 0 : v.cart), Math.max(v.seen[1], v.cart > WIDTH - 0.3 ? WIDTH : v.cart)];
      if (v.seen[0] < 0.35) v.seen[0] = 0;
    },
    draw() { if (v.L && v.pic && v.ground) drawScene(c.ctx, v); },
  };
}

function create(root, api) {
  const S = scene(root), v = S.v;
  const btn = document.createElement('button'); btn.className = 'lift'; root.append(btn);
  let o = { step: 0, seed: 1 }, index = 0, reports = [], busy = false, press = null, wheel = 0, skipReveal = null;
  const allSeen = () => v.seen[0] <= 0.05 && v.seen[1] >= WIDTH - 0.05;
  const label = () => { btn.disabled = !allSeen() || busy; btn.textContent = allSeen() ? `${TEXT.lift} (${v.marks.length} ${v.marks.length === 1 ? 'mark' : 'marks'})` : TEXT.pushFirst; btn.hidden = busy; };
  const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed }), (o.seed % 997) + index); busy = false; label(); };
  load();

  function push(x) {
    const before = v.cart; S.move(x); wheel += Math.abs(v.cart - before);
    if (wheel > 0.22) { wheel = 0; snd.tick(); api.settings.buzz(4); }
    label();
  }
  function mark(x, y) {
    const near = v.marks.findIndex((m) => Math.abs(v.L.px(m.x) - v.L.px(x)) < 22 && Math.abs(py(v.L, m.y) - py(v.L, y)) < 26);
    if (near >= 0) { v.marks = v.marks.filter((_, i) => i !== near); snd.rub(); label(); return; }
    if (x < v.seen[0] || x > v.seen[1]) { api.say(TEXT.notScanned, 1.6); return; }
    v.marks = [...v.marks, { x, y, unsure: inClay(v.street, x) }]; snd.spray(); api.settings.buzz(18); label();
  }
  function reveal(ms) {
    busy = true; label(); v.report = judge(v.street, v.marks); reports.push(v.report); snd.lift();
    const wrong = v.report.missed.length + v.report.marks.filter((m) => !['found', 'unsure'].includes(m.kind)).length + v.report.clayMissed;
    setTimeout(() => (wrong ? snd.bad : snd.good)(), 700);
    const t0 = performance.now();
    return new Promise((done) => {
      skipReveal = () => { if (performance.now() - t0 > 900) { skipReveal = null; done(); } };
      const f = () => { if (!skipReveal) return; const t = performance.now() - t0; v.open = api.settings.still ? 1 : 1 - (1 - Math.min(1, t / 650)) ** 3; if (t > ms) { skipReveal = null; done(); } else requestAnimationFrame(f); };
      f();
    });
  }
  btn.onclick = async () => {
    if (busy) return;
    api.hold(true); await reveal(3800); api.hold(false);
    index += 1;
    if (index >= 3) { index = 2; api.finish(); } else { load(); api.say(`Street ${index + 1} of 3`, 1.5); }
  };
  const cv = S.c.canvas;
  cv.onpointerdown = (e) => {
    if (busy) { skipReveal?.(); return; }
    const p = S.c.at(e); press = { ...p, moved: false, top: p.y < v.L.top + v.L.road }; cv.setPointerCapture(e.pointerId);
    if (press.top) push(v.L.mx(p.x));
  };
  cv.onpointermove = (e) => {
    if (!press || busy) return; const p = S.c.at(e);
    if (!press.moved && Math.abs(p.x - press.x) > 12) press.moved = true;
    if (press.top || press.moved) push(v.L.mx(p.x));
  };
  cv.onpointerup = (e) => { if (press && !press.top && !press.moved && !busy) { const p = S.c.at(e); mark(v.L.mx(p.x), my(v.L, p.y)); } press = null; };
  cv.onpointercancel = () => { press = null; };
  addEventListener('pointerdown', (e) => { if (busy && e.target !== cv && e.target !== btn) skipReveal?.(); });

  return {
    start(opts) { o = opts; index = 0; reports = []; load(); },
    key(e) {
      if (busy) { if (e.key === ' ' || e.key === 'Enter') skipReveal?.(); return; }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { push(v.cart + (e.key === 'ArrowRight' ? 0.08 : -0.08)); e.preventDefault(); }
      if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') { const near = [...v.street.pipes].sort((a, b) => curve(a, v.cart) - curve(b, v.cart))[0]; mark(v.cart, Math.min(1.9, curve(near, v.cart))); e.preventDefault(); }
    },
    tick() { S.draw(); },
    hint() {
      if (busy) return null;
      if (!allSeen()) return { x: v.L.px(Math.min(WIDTH - 0.6, v.cart + ((performance.now() / 700) % 1) * 1.2)), y: v.L.top - 12 };
      const p = v.street.pipes.find((q) => !q.lost && !v.marks.some((m) => Math.abs(m.x - q.x) < 0.3));
      if (p && !v.marks.length) return { x: v.L.px(p.x), y: py(v.L, p.d) };
      const b = btn.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 };
    },
    async end() {
      if (!busy && (v.seen[1] > 0)) { api.say('Time! Lift the road.', 2); await Promise.race([reveal(3200), api.pause(3300)]); }
      busy = true; label();
      const r = summary(reports);
      const facts = [`Pipes painted: ${r.found} of ${r.pipes}. Wrong marks: ${r.arm + r.noise}.`];
      if (r.clayFlagged || r.clayMissed) facts.push(`Clay patches you questioned: ${r.clayFlagged} of ${r.clayFlagged + r.clayMissed}.`);
      facts.push('The cart is a ground penetrating radar, or GPR. The curves are called hyperbolas.');
      return { headline: r.headline, why: WHY[r.why], facts, meters: r.meters, later: r.good ? LATER.good : LATER.poor };
    },
  };
}

function demo(root) {
  const S = scene(root), v = S.v;
  const street = { pipes: [{ x: 3.3, d: 0.75, size: 0.14 }], stones: [], layer: null, clay: null };
  S.load(street, 4);
  let was = 9;
  return (t) => {
    if (t < was) S.load(street, 4);
    was = t;
    const c = Math.min(WIDTH, 0.25 + Math.max(0, t - 0.3) * 2.9);
    if (t < 2.4) S.move(c);
    if (t > 3.1 && !v.marks.length) v.marks = [{ x: 3.3, y: 0.75 }];
    v.open = t > 3.9 ? Math.min(1, (t - 3.9) * 2) : 0; v.report = t > 3.9 ? judge(street, v.marks) : null;
    S.draw();
    if (t < 2.4) return { x: v.L.px(Math.min(WIDTH - 0.3, c)), y: v.L.top - 14, down: t > 0.3, say: 'Push the cart across the street.' };
    if (t < 3.9) return { x: v.L.px(3.3), y: py(v.L, 0.75), down: t > 3.1, say: 'Tap the very top of the curve.' };
    return { say: 'Lift the road. The pipe is right under the peak.' };
  };
}

mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
