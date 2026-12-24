import { mountGame, fitCanvas } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { ASK_COST, HIDDEN, LATER, SECONDS, STEPS, TEXT } from './data.js';
import { makePatch, dig, aim, cleared, summary } from './logic.js';
import { layout, paintBase, drawScene } from './art.js';

const NAMES = Object.fromEntries(Object.entries(HIDDEN).map(([k, v]) => [k, v.name]));
const snd = {
  dug: () => noise({ f: 420, to: 180, dur: 0.09, gain: 0.35 }),
  stone: () => tone({ f: 900, to: 500, dur: 0.06, type: 'triangle', gain: 0.2 }),
  treasure: () => [660, 880, 1320].forEach((f, i) => tone({ f, dur: 0.16, type: 'triangle', gain: 0.14, wait: i * 0.07 })),
  water: () => { noise({ f: 600, to: 2600, q: 0.6, dur: 1.4, gain: 0.35 }); tone({ f: 160, to: 520, dur: 0.4, gain: 0.15 }); },
  power: () => { tone({ f: 120, to: 50, dur: 0.6, type: 'sawtooth', gain: 0.16 }); noise({ f: 3000, dur: 0.2, gain: 0.2 }); },
  phone: () => [700, 520, 360].forEach((f, i) => tone({ f, dur: 0.14, type: 'square', gain: 0.06, wait: i * 0.13 })),
  mole: () => [330, 440, 392].forEach((f, i) => tone({ f, to: f * 1.15, dur: 0.12, gain: 0.16, wait: i * 0.1 })),
  lift: () => tone({ f: 90, to: 240, dur: 1.1, type: 'triangle', gain: 0.2 }),
};

function scene(root, still) {
  const v = { patch: null, t: 0, know: 0, lift: 0, dark: 0, spurts: [], crumbs: [], mole: 0.3, names: NAMES, cursor: null, still };
  let seed = 1, make = () => {};
  const c = fitCanvas(root, (w, h) => {
    const before = v.L; v.L = layout(w, h);
    if (!before || before.cols !== v.L.cols || before.rows !== v.L.rows) make();
    v.base = paintBase(v.L, seed);
  });
  return {
    v, c,
    onShape(fn) { make = fn; fn(); },
    street(s) { seed = s % 1000; v.base = paintBase(v.L, seed); },
    draw(dt) {
      v.t += dt; v.dark = Math.max(0, v.dark - dt * 0.55);
      v.spurts.forEach((s) => { s.age += dt; }); v.spurts = v.spurts.filter((s) => s.age < 2.2);
      v.crumbs.forEach((s) => { s.age += dt; }); v.crumbs = v.crumbs.filter((s) => s.age < 0.6);
      if (v.patch && v.base) drawScene(c.ctx, v);
    },
    centre: (col, row) => ({ x: v.L.ox + (col + 0.5) * v.L.cell, y: v.L.sky + (row + 0.5) * v.L.cell }),
    crumble(col, row) {
      if (still()) return; const p = this.centre(col, row);
      for (let i = 0; i < 6; i++) v.crumbs.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 160, vy: -60 - Math.random() * 120, s: 2 + Math.random() * 4, age: 0 });
    },
  };
}

function create(root, api) {
  const still = () => api.settings.still;
  const S = scene(root, still), v = S.v;
  Object.defineProperty(v, 'still', { get: still });
  const ask = document.createElement('button');
  ask.className = 'ask'; ask.textContent = TEXT.ask; root.append(ask);
  let o = { step: 0, seed: 1, team: false }, tally, busy = false, moles = 0, known = 0, dragging = null;

  function newPatch(first) {
    if (!first) tally.patches += 1;
    v.patch = makePatch({ cols: v.L.cols, rows: v.L.rows, step: o.step, seed: o.seed + tally.patches * 101 });
    v.know = 0; v.lift = 0; known = 0; moles = 0; v.spurts = []; busy = false; ask.disabled = false; dragging = null;
    S.street(o.seed + tally.patches);
  }
  tally = { treasure: 0, patches: 1, asked: 0, hits: { water: 0, power: 0, phone: 0 } };
  S.onShape(() => newPatch(true));

  ask.onclick = () => {
    if (busy || moles) return;
    moles = 1; known = STEPS[o.step].fade || Infinity; tally.asked += 1; ask.disabled = true;
    api.lose(ASK_COST); snd.mole(); api.say('Mole says: go around these!');
  };

  function strike(col, row) {
    const d = dig(v.patch, col, row);
    if (!d.event) return null;
    v.patch = d.patch; S.crumble(col, row);
    if (d.event === 'dug' || d.event === 'stone') { snd[d.event](); api.settings.buzz(8); }
    if (d.event === 'treasure') {
      tally.treasure += 1; snd.treasure(); api.settings.buzz(25);
      api.say(TEXT.found[tally.treasure % TEXT.found.length], 1);
      if (cleared(v.patch)) {
        busy = true; dragging = null; api.say(api.team ? TEXT.pass : TEXT.next, 1.4);
        setTimeout(() => { if (busy === true) newPatch(); }, 750);
      }
    }
    if (d.event === 'hit') {
      tally.hits[d.kind] += 1; snd[d.kind](); api.settings.buzz([60, 40, 90]); api.lose(d.lose);
      api.say(HIDDEN[d.kind].shout, 2.2); dragging = null;
      v.spurts.push({ kind: d.kind, c: col, r: row, age: 0 }); if (d.kind === 'power') v.dark = 1.4;
    }
    return d.event;
  }
  const cellAt = (e) => { const p = S.c.at(e); return [Math.floor((p.x - v.L.ox) / v.L.cell), Math.floor((p.y - v.L.sky) / v.L.cell)]; };
  S.c.canvas.onpointerdown = (e) => {
    if (busy) return; v.cursor = null;
    const [c, r] = cellAt(e), at = aim(v.patch, c, Math.max(0, r)); dragging = [c, r]; S.c.canvas.setPointerCapture(e.pointerId);
    if (at) { const ev = strike(...at); if (ev === 'hit') dragging = null; }
  };
  S.c.canvas.onpointermove = (e) => {
    if (!dragging || busy) return;
    const [c, r] = cellAt(e);
    if (c === dragging[0] && r === dragging[1]) return;
    dragging = [c, r]; if (r >= 0) strike(c, r);
  };
  S.c.canvas.onpointerup = S.c.canvas.onpointercancel = () => { dragging = null; };

  return {
    start(opts) { o = opts; tally = { treasure: 0, patches: 1, asked: 0, hits: { water: 0, power: 0, phone: 0 } }; newPatch(true); ask.hidden = false; v.cursor = null; },
    key(e) {
      const mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (mv) { v.cursor ||= [Math.floor(v.L.cols / 2), 0]; v.cursor = [Math.max(0, Math.min(v.L.cols - 1, v.cursor[0] + mv[0])), Math.max(0, Math.min(v.L.rows - 1, v.cursor[1] + mv[1]))]; e.preventDefault(); }
      if (e.key === ' ' && v.cursor && !busy && document.activeElement?.tagName !== 'BUTTON') { const at = aim(v.patch, ...v.cursor); if (at) strike(...at); e.preventDefault(); }
      if (e.key === 'm') ask.click();
    },
    tick(dt) {
      if (busy !== 'end') {
        known = Math.max(0, known - dt); const want = known > 0 ? 0.92 : 0;
        v.know += (want - v.know) * Math.min(1, dt * 7);
        v.lift += ((moles && known > 0 && moles < 1.8 ? 0.35 : 0) - v.lift) * Math.min(1, dt * 7);
        if (moles) moles += dt;
        v.mole += ((moles && moles < 3 ? 1.6 : 0.3 + (still() ? 0 : Math.sin(v.t * 2) * 0.15)) - v.mole) * Math.min(1, dt * 8);
      }
      S.draw(dt);
    },
    hint() { const t = v.patch.treasures.find((x) => !x.found); return t && S.centre(t.c, 0); },
    async end() {
      busy = 'end'; ask.hidden = true; v.cursor = null; v.dark = 0;
      api.say('Time! Lift the road.', 3); snd.lift();
      const t0 = performance.now(); let on = true;
      const lift = () => { const k = still() ? 1 : Math.min(1, (performance.now() - t0) / 900); v.know = k; v.lift = 1 - (1 - k) ** 3; if (on) requestAnimationFrame(lift); };
      lift(); await api.pause(3200); on = false;
      const r = summary(tally);
      const broke = Object.entries(tally.hits).filter(([, n]) => n).map(([k, n]) => `${HIDDEN[k].name}: ${n} broken`);
      return {
        headline: r.headline, why: r.why, meters: r.meters, later: r.messy ? LATER.messy : LATER.clean,
        facts: [`Treasure found: ${tally.treasure}`, `Seconds spent asking: ${r.askedSeconds}. Seconds lost to mess: ${r.lost}`, ...(broke.length ? [broke.join(', ')] : []), TEXT.sue],
      };
    },
  };
}

function demo(root, api) {
  const S = scene(root, () => api.settings.still), v = S.v;
  const fresh = () => {
    const { cols, rows } = v.L, c = Math.floor(cols / 2) - 1;
    return { cols, rows, stones: {}, open: {}, treasures: [{ c, r: 4, kind: 'pot', found: false }, { c: 0, r: rows - 1, kind: 'coin', found: false }, { c: cols - 1, r: 3, kind: 'ring', found: false }], hidden: [{ kind: 'water', cells: [[c, 2], [c + 1, 2]], hit: false }] };
  };
  S.onShape(() => { v.patch = fresh(); });
  let done = 0, was = 0;
  return (t) => {
    if (t < was) { v.patch = fresh(); done = 0; v.spurts = []; }
    const c = Math.floor(v.L.cols / 2) - 1;
    // drag down, hit something, then go round it
    const path = [[0.6, c, 0], [1.1, c, 1], [1.6, c, 2], [2.9, c - 1, 1], [3.2, c - 1, 2], [3.5, c - 1, 3], [3.8, c - 1, 4], [4.2, c, 4]];
    while (done < path.length && t >= path[done][0]) {
      const [, x, y] = path[done]; const d = dig(v.patch, x, y); v.patch = d.patch; S.crumble(x, y);
      if (d.event === 'hit') v.spurts.push({ kind: 'water', c: x, r: y, age: 0 }); done += 1;
    }
    v.know = t > 2.3 ? 0.9 : 0;
    S.draw(Math.max(0, Math.min(0.1, t - was))); was = t;
    const [, x, y] = path[Math.max(0, done - 1)];
    return { ...S.centre(x, y), down: t > 0.6 && !(t > 2.1 && t < 2.9), say: t < 1.6 ? 'Drag down through the soil to the treasure.' : t < 2.9 ? 'Oops. Something else is down there!' : 'Go around it, or ask Mole first.' };
  };
}

mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
