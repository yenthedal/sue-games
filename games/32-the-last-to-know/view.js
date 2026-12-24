import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CHAIN, HIT_COST, LATER, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { begin, call, dig, knows, summary, talk, tick } from './logic.js';
import { draw, face, spotAt, spotFrom } from './art.js';

const snd = { dig: () => noise({ f: 340, to: 170, q: 0.8, dur: 0.35, gain: 0.28 }), ring: () => [0, 0.18].forEach((w) => tone({ f: 620, dur: 0.1, type: 'square', gain: 0.05, wait: w })), answer: () => [300, 360, 280, 340].forEach((f, i) => tone({ f, dur: 0.07, type: 'triangle', gain: 0.16, wait: i * 0.08 })), hit: () => { noise({ f: 1700, to: 200, q: 0.5, dur: 0.5, gain: 0.4 }); tone({ f: 480, to: 90, dur: 0.7, type: 'sawtooth', gain: 0.09 }); }, done: () => [392, 523, 659].forEach((f, i) => tone({ f, dur: 0.1, type: 'square', gain: 0.045, wait: i * 0.09 })), crowd: () => [0, 1, 2, 3, 4].forEach((i) => tone({ f: 210 + ((i * 71) % 130), dur: 0.09, type: 'triangle', gain: 0.12, wait: i * 0.11 })) };
function scene(root, on, tapSpot) {
  const B = panes(root, on), v = { g: null, t: 0, still: false, lift: 0, arm: null, faces: {} }, c = fitCanvas(B.pic); for (const { id } of CHAIN) { const im = new Image(); im.src = `data:image/svg+xml,${encodeURIComponent(face(id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" '))}`; v.faces[id] = im; }
  c.canvas.onpointerdown = (e) => { const p = c.at(e), i = spotFrom(c.size.w, c.size.h, p.x, p.y); if (i) tapSpot?.(i); }; let was = '';
  return { ...B, v, load(g) { v.g = g; v.lift = 0; v.arm = null; was = ''; this.show(); }, spot(i) { const s = spotAt(c.size.w, c.size.h, i), a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left + s.x, y: a.top - b.top + s.y }; },
    draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show() {
      const g = v.g, j = g.job, w = g.wait, who = CHAIN[j.asked], next = CHAIN[j.asked + 1], key = [j.i, j.asked, w?.kind, g.talk, g.done].join(); if (key === was) return; was = key; const free = !w, talking = w?.kind === 'call', p = talking ? CHAIN[w.at] : g.talk ? CHAIN[3] : who, text = talking ? TEXT.calling(p.name) : w?.kind === 'talk' ? TEXT.talking : w?.kind === 'stop' ? TEXT.hit : g.talk ? TEXT.marked : j.says[j.asked];
      const chain = !next || g.talk ? `<button data-k="call" disabled>${TEXT.all}</button>` : `<button data-k="call" ${free ? '' : 'disabled'}>${TEXT.call(next.name)}</button>`;
      B.side.innerHTML = `<div class="talk ${talking ? 'dial' : ''}">${face(p.id)}<div class="bub" role="status"><b>${p.name}</b>${text}</div></div><div class="acts">${chain}<button class="rule" data-k="talk" ${free && !g.talk ? '' : 'disabled'}>${free && g.talks && !g.talk ? TEXT.again : TEXT.rule}<small>${TEXT.ruleNote}</small></button></div><div>${TEXT.count(g.done)}</div>`;
    } };
}
function create(root, api) {
  let g = begin({ step: 0, seed: 1 }), over = false, beat = 0; const S = scene(root, use, (i) => { if (!over && dig(g, i)) snd.dig(); }); S.load(g);
  function use(k) { if (over) return; if (k === 'call' && call(g)) snd.ring(); if (k === 'talk' && talk(g)) snd.crowd(); S.show(); }
  return {
    start({ step, seed, team }) { g = begin({ step, seed }); over = false; S.load(g); if (team) api.say(TEXT.team, 3.5); },
    key(e) { const n = Number(e.key); if (over) return; if (n >= 1 && n <= 5) { if (dig(g, n)) snd.dig(); } if (e.key === 'p' || e.key === 'P') use('call'); if (e.key === 'm' || e.key === 'M') use('talk'); },
    tick(dt) {
      S.v.still = api.settings.still; if (!over) { if (g.wait?.kind === 'talk') { beat += dt; if (beat > 0.8) { beat = 0; snd.crowd(); } }
        for (const e of tick(g, dt)) { if (e === 'answer') snd.answer(); if (e === 'dug') api.settings.buzz(12); if (e === 'done') { snd.done(); api.say(TEXT.done, 1); } if (e === 'hit') { snd.hit(); api.settings.buzz([110, 50, 150]); api.lose(HIT_COST); } if (e === 'old') { snd.ring(); api.say(TEXT.old, 2.4); } if (e === 'talk') snd.done(); } S.show(); } S.draw(dt);
    },
    hint() { if (g.wait) return null; if (!knows(g)) return S.point(g.talks || g.job.asked ? 'call' : 'talk'); const i = [1, 2, 3, 4, 5].find((q) => !g.job.spots[q - 1] && !g.job.lines.includes(q)); return i ? S.spot(i) : null; },
    async end() { over = true; for (let i = 1; i <= 10; i++) { S.v.lift = i / 10; await api.pause(45); } await api.pause(900); const r = summary(g); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.why === 'hit' ? LATER.bad : LATER.good, facts: [`Phone calls: ${g.calls}. Morning talks: ${g.talks}. Holes dug without knowing: ${g.blind}.`, 'In every place the surveyor knew the exact spot from the start.'] }; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9, g, at = 0; const plan = [[0.9, 'call'], [2.3, 'dig'], [3.6, 'talk']];
  return (t) => { if (t < was) { g = begin({ step: 0, seed: 2 }); g.job.lines = [2]; g.job.says[1] = TEXT.office(1); at = 0; S.load(g); } const dt = Math.max(0, t - was); was = t; if (at < 3 && t > plan[at][0]) { const k = plan[at][1]; if (k === 'call') { call(g); g.wait.left = 0.7; } if (k === 'dig') dig(g, 4); if (k === 'talk') { talk(g); g.wait.left = 0.8; g.wait.of = 0.8; } at++; } tick(g, dt); S.show(); S.draw(dt || 0.016); if (t < 1.6) return { ...S.point('call'), down: t > 0.7, say: 'Somebody knows where the pipe is. Ask.' }; if (t < 3) return { ...S.spot(4), down: t > 2.1, say: 'Tap a number to dig there.' }; return { ...(t < 4.4 ? S.point('talk') : {}), down: t > 3.4, say: 'Or bring everybody to the machine, once.' }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
