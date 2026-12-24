import { mountGame } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { DEPTHS, HOLE, LATER, MOVE, ROUNDS, SECONDS, SIDES, STEPS, TEXT } from './data.js';
import { approve, clashes, hole, move, moveOld, newGame, next, solvable, summary } from './logic.js';

async function pickWorld() {
  if (!new URLSearchParams(location.search).has('flat')) try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld; } } catch { /* fall through to the flat drawing */ }
  return (await import('./world2d.js')).createWorld;
}
const createWorld = await pickWorld();
const snd = { slide: () => noise({ f: 1500, to: 1100, q: 1, dur: 0.06, gain: 0.09 }), fit: () => [659, 880].forEach((f, i) => tone({ f, dur: 0.2, type: 'sine', gain: 0.12, wait: i * 0.09 })), old: () => { noise({ f: 300, to: 160, q: 0.7, dur: 0.6, gain: 0.25 }); }, ok: () => [523, 659, 784].forEach((f, i) => tone({ f, dur: 0.24, type: 'sine', gain: 0.12, wait: i * 0.08 })) };
function scene(root, on) {
  const B = panes(root, on), v = { g: newGame(0, 1), still: false, wait: false }, world = createWorld(); B.pic.append(world.el);
  return { ...B, v, world, draw(dt) { world.frame(dt || 0.016, v.g.s, clashes(v.g.s), v.still); }, at(i, q = v.g.s.line[i]) { const a = world.el.getBoundingClientRect(), b = root.getBoundingClientRect(), p = world.screen(i, q.side, q.depth); return { x: a.left - b.left + p.x, y: a.top - b.top + p.y }; },
    show(note = '') {
      const g = v.g, s = g.s, c = clashes(s), top = `<div class="row"><span>${TEXT.street(g.n + 1)}</span><span class="${c.length ? 'bad' : 'ok'}" role="status">${TEXT.clash(c.length)}</span><span>${TEXT.coins(g.coins)}</span></div>`; if (v.wait) { B.side.innerHTML = `${top}<p><b>${note}</b></p>`; return; }
      const q = s.line[s.sel], here = c.find((x) => x.part === s.sel) || c[0], unsure = s.pipes.some((p) => p.unsure), dir = (k, off) => `<button data-k="${k}" ${off ? 'disabled' : ''}>${TEXT[k]}</button>`;
      B.side.innerHTML = `${top}<p>${note || (unsure ? TEXT.unsure : s.fall ? TEXT.fall : TEXT.free)}</p><div class="pad">${dir('up', !q.depth)}${dir('down', q.depth === DEPTHS - 1)}${dir('back', !q.side)}${dir('front', q.side === SIDES - 1)}</div><div class="old">${unsure ? `<button data-k="hole" ${g.coins < HOLE ? 'disabled' : ''}>${TEXT.hole}</button>` : ''}${here ? `<button data-k="old${here.pipe}" ${g.coins < MOVE ? 'disabled' : ''}>${TEXT.old}</button>` : ''}</div>${c.length ? '' : `<button class="go" data-k="go">${TEXT.go}</button>`}`;
    } };
}
function create(root, api) {
  let over = false, grab = null; const S = scene(root, use), v = S.v; S.show();
  const put = (i, side, depth) => { const a = v.g.s, b = move(a, i, side, depth), was = clashes(a).length, now = clashes(b).length; if (JSON.stringify(b.line) === JSON.stringify(a.line) && a.sel === i) return; v.g = { ...v.g, s: b }; snd.slide(); if (was && !now) { snd.fit(); api.settings.buzz(25); } S.show(now ? '' : TEXT.good); };
  function use(k) {
    if (over || v.wait) return; const s = v.g.s, q = s.line[s.sel], d = { up: [0, -1], down: [0, 1], back: [-1, 0], front: [1, 0] }[k]; if (d) { put(s.sel, q.side + d[0], q.depth + d[1]); S.btn(k)?.focus?.({ preventScroll: true }); return; }
    if (k === 'hole') { v.g = hole(v.g); snd.old(); S.show(TEXT.sure); } if (/^old/.test(k)) { v.g = moveOld(v.g, Number(k.slice(3))); snd.old(); api.settings.buzz(60); S.show(TEXT.moved); }
    if (k === 'go') { const g = approve(v.g); if (g === v.g) return; v.g = g; v.wait = true; snd.ok(); S.show(TEXT.done); if (g.done === ROUNDS) { over = true; setTimeout(() => api.finish(), 900); return; } setTimeout(() => { if (over) return; v.g = next(v.g); v.wait = false; S.world.reveal(); S.show(); }, 1000); }
  }
  const el = S.pic, pos = (e) => { const b = el.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  el.addEventListener('pointerdown', (e) => { if (over || v.wait) return; const p = pos(e); let best = 0, m = 1e9; v.g.s.line.forEach((q, i) => { const a = S.world.screen(i, q.side, q.depth), d = Math.abs(a.x - p.x) + Math.abs(a.y - p.y) * 0.35; if (d < m) { m = d; best = i; } }); const q = v.g.s.line[best], a = S.world.screen(best, q.side, q.depth); grab = { i: best, dx: a.x - p.x, dy: a.y - p.y }; el.setPointerCapture?.(e.pointerId); if (v.g.s.sel !== best) { v.g = { ...v.g, s: { ...v.g.s, sel: best } }; S.show(); } });
  el.addEventListener('pointermove', (e) => { if (!grab || over || v.wait) return; const p = pos(e), x = p.x + grab.dx, y = p.y + grab.dy, now = v.g.s.line[grab.i]; let to = null, m = 1e9; for (let side = 0; side < SIDES; side++) for (let depth = 0; depth < DEPTHS; depth++) { const a = S.world.screen(grab.i, side, depth), d = Math.hypot(a.x - x, a.y - y) - (side === now.side && depth === now.depth ? 5 : 0); if (d < m) { m = d; to = [side, depth]; } } if (to[0] !== now.side || to[1] !== now.depth) put(grab.i, ...to); }); const drop = () => { grab = null; }; el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
  return {
    start({ step, seed, team }) { over = false; grab = null; v.wait = false; v.g = newGame(step, seed); S.world.reveal(); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'back', ArrowRight: 'front' }[e.key]; if (k) { use(k); return; } const n = Number(e.key) - 1; if (n >= 0 && n < 4 && !over && !v.wait) { v.g = { ...v.g, s: { ...v.g.s, sel: n } }; S.show(); } if (e.key === 'a' || e.key === 'A') use('go'); },
    tick(dt) { v.still = api.settings.still; S.draw(dt); },
    hint() { return clashes(v.g.s).length ? S.at(v.g.s.sel) : S.point('go'); },
    async end() { over = true; await api.pause(600); const g = v.g, r = summary(g); return { headline: r.headline, why: r.why, meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Plans approved: ${g.done} of ${ROUNDS}. Old pipes moved: ${g.moved}.`, ...(g.holes ? [`Test holes: ${g.holes}. Each one cost a coin and gave you more room on paper.`] : []), ...(g.done < ROUNDS && solvable(g.s.pipes, g.s.fall) ? ['The open street also had a way through, without moving any pipe.'] : [])] }; },
  };
}
/** The shortest list of moves that frees the line, for the demo. */
function way(s) { const key = (a) => a.line.map((l) => `${l.side}${l.depth}`).join(), seen = new Set([key(s)]), q = [[s, []]]; while (q.length) { const [a, w] = q.shift(); if (!clashes(a).length) return w; for (let i = 0; i < 4; i++) for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const b = move(a, i, a.line[i].side + x, a.line[i].depth + y); if (!seen.has(key(b))) { seen.add(key(b)); q.push([b, [...w, b]]); } } } return []; }
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, at = 0, w = [];
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { v.g = newGame(0, 3); w = way(v.g.s); at = 0; v.g.s.sel = w[0]?.sel ?? 0; S.world.reveal(); S.show(); } was = t; const gap = 2 / Math.max(1, w.length); while (at < w.length && t > 1.5 + at * gap) { v.g = { ...v.g, s: w[at++] }; S.show(); } S.draw(dt); if (at < w.length) return { ...S.at(w[at].sel), down: t > 1.2, say: 'Drag the red line away from the old pipes.' }; return { ...S.point('go'), down: t > 4.4, say: 'No clash left? Approve the plan.' }; };
}
mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
