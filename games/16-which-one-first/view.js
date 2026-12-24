import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle, plural } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, LONG, SECONDS, SHORT, STEPS, STREETS, TEXT, TOOLS, WHY } from './data.js';
import { allPlaces, bestCost, certain, key, makeStreet, price, summary, use } from './logic.js';
import { board, draw, icon, place } from './art.js';

const snd = { click: (i = 0) => noise({ f: 2600 + i * 60, q: 3, dur: 0.05, gain: 0.4, wait: i * 0.035 }), pocket: () => [0, 3, 5, 9, 11].forEach((i) => snd.click(i)), good: () => { snd.click(); [523, 698, 880].forEach((f, i) => tone({ f, dur: 0.2, type: 'sine', gain: 0.16, wait: 0.1 + i * 0.1 })); }, miss: () => tone({ f: 150, to: 90, dur: 0.35, type: 'sine', gain: 0.35 }) };
function scene(root) {
  const v = { bg: null, street: null, left: new Set(), used: [], show: {}, scanned: false, picking: false, holes: [], lift: 0, t: 0, still: false }, box = document.createElement('div'); box.className = 'tray'; box.innerHTML = `<p><span class="st"></span><span class="sp"></span></p><div class="cards">${TOOLS.map((t) => `<button data-t="${t}">${icon(t)}<span>${TEXT.names[t]}</span><small></small></button>`).join('')}</div>`; root.append(box);
  const btn = Object.fromEntries(TOOLS.map((t) => [t, box.querySelector(`[data-t=${t}]`)])); let size = [0, 0]; const h = () => size[1] - box.offsetHeight, fit = (w, H) => { size = [w, H]; if (w && h() > 0) v.bg = board(w, h()); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 90);
  return { v, c, btn, load(street) { const left = allPlaces(); Object.assign(v, { street, left, used: [], show: Object.fromEntries([...left].map((k) => [k, 1])), scanned: false, picking: false, holes: [], lift: 0 }); },
    state(i, spent, busy) { box.querySelector('.st').textContent = TEXT.street(i); box.querySelector('.sp').textContent = TEXT.spent(spent); for (const t of TOOLS) { btn[t].disabled = busy || v.used.includes(t); btn[t].classList.toggle('on', t === 'hole' && v.picking); btn[t].querySelector('small').textContent = v.used.includes(t) ? '✓' : plural(price(t, v.left), 'coin'); } },
    draw(dt) { v.t += dt; for (const k in v.show) v.show[k] += ((v.left.has(Number(k)) ? 1 : 0) - v.show[k]) * (v.still ? 1 : Math.min(1, dt * 7)); if (v.bg && v.street) draw(c.ctx, v, size[0], h()); }, find(p) { let b = null, d = 1e9; for (let q = 0; q < LONG; q++) for (let u = 0; u < SHORT; u++) { const z = place(v.bg.m, u, q), e = Math.hypot(z.x - p.x, z.y - p.y); if (e < d) { d = e; b = key(u, q); } } return d < v.bg.m.k * 0.75 ? b : null; } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, done = [], now = null, rest = 0;
  const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed })); now = { spent: 0, best: bestCost(v.street), misses: 0, guess: false, order: [], found: false }; rest = 0; S.state(index, 0, false); api.say(TEXT.ask, 3); }; load(); api.say('');
  for (const t of TOOLS) S.btn[t].onclick = () => { if (rest || v.used.includes(t)) return; if (t === 'hole') { v.picking = !v.picking; snd.click(); if (v.picking) api.say(TEXT.pick, 4); S.state(index, now.spent, false); return; }
    now.spent += price(t, v.left); now.order.push(t); v.used.push(t); v.left = use(v.street, t, v.left); v.picking = false; if (t === 'scan') v.scanned = true; snd.pocket(); api.say(t === 'scan' && v.street.wet.some(Boolean) ? TEXT.wet : TEXT[t], 3.4); S.state(index, now.spent, false); };
  S.c.canvas.onpointerdown = (e) => { if (!v.picking || rest) return; const k = S.find(S.c.at(e)); if (k === null || !v.left.has(k)) return; const ok = v.street.row[Math.floor(k / SHORT)] === k % SHORT; now.spent += price('hole', v.left); if (!certain(v.street, v.left, k, v.scanned)) now.guess = true; v.holes.push({ k, ok }); api.settings.buzz(ok ? 30 : 70);
    if (ok) { now.found = true; now.order.push('hole'); v.picking = false; done.push(now); rest = 4.2; snd.good(); api.say(TEXT.hit(now.spent, now.best), 4); } else { now.misses += 1; v.left.delete(k); snd.miss(); api.say(TEXT.miss, 2.4); } S.state(index, now.spent, !!rest); };
  return {
    start(opts) { o = opts; index = 0; done = []; load(); },
    tick(dt) { v.still = api.settings.still; if (rest > 0) { v.lift = Math.min(1, v.lift + dt * 1.6); rest -= dt; if (rest <= 0) { index += 1; if (index >= STREETS) { rest = 99; api.finish(); } else load(); } } S.draw(dt); },
    hint() { if (v.picking) { const k = [...v.left][0]; return place(v.bg.m, k % SHORT, Math.floor(k / SHORT)); } const t = TOOLS.find((q) => !v.used.includes(q)); return middle(S.btn[t], root); },
    async end() {
      if (!now.found) { if (now.spent) done.push(now); api.say('Lift the board!', 2); for (let i = 1; i <= 12; i++) { v.lift = i / 12; S.draw(0.04); await api.pause(40); } await api.pause(1600); } const r = summary(done);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [r.n ? `For these streets the best order costs ${r.best} coins.` : 'Try this order once: old plans, walk, scan, hole.', `Your last order: ${(done.at(-1)?.order || []).map((t) => TEXT.names[t].toLowerCase()).join(', ') || 'none'}.`] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, st = { row: [2, 2, 3, 3, 3, 2, 2, 3], plans: [2, 2, 3, 3, 3, 2, 2, 3], signs: [0, 1, 1, 2, 2, 1, 0, 2], wet: Array(8).fill(false) }, at = [[0.8, 'records'], [1.8, 'walk'], [2.8, 'scan']]; let was = 9, spent = 0;
  return (t) => { if (t < was) { S.load(st); spent = 0; } const dt = Math.max(0, t - was); was = t; for (const [q, n] of at) if (t > q && !v.used.includes(n)) { spent += price(n, v.left); v.used.push(n); v.left = use(st, n, v.left); if (n === 'scan') v.scanned = true; } if (t > 3.6) v.picking = true; if (t > 4.3 && !v.holes.length) { v.holes.push({ k: key(3, 3), ok: true }); v.picking = false; spent += 8; } S.state(0, spent, false); S.draw(dt || 0.016); const n = at.find(([q]) => t < q + 0.15); if (n) return { ...middle(S.btn[n[1]], root), down: t > n[0] - 0.15, say: 'Vote, then tap a tool. Coins leave the board.' }; if (t < 3.7) return { ...middle(S.btn.hole, root), down: t > 3.5, say: 'Take the hole last.' }; const p = v.bg ? place(v.bg.m, 3, 3) : { x: 0, y: 0 }; return { ...p, down: t > 4.2, say: 'Open one red coin. That is the pipe.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
