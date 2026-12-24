import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { LATER, MONTHS, OWNERS, SECONDS, STEPS, TEXT } from './data.js';
import { ask, full, happy, lay, missing, newGame, open, over as covers, setMonth, solve, summary } from './logic.js';
import { draw, geo, months } from './art.js';

const snd = { tap: () => tone({ f: 420, to: 300, dur: 0.07, type: 'sine', gain: 0.16 }), lay: () => { noise({ f: 260, to: 170, q: 0.9, dur: 0.12, gain: 0.25 }); tone({ f: 180, dur: 0.09, type: 'sine', gain: 0.18 }); }, yes: () => [587, 740].forEach((f, i) => tone({ f, dur: 0.2, type: 'sine', gain: 0.12, wait: i * 0.1 })), soil: () => noise({ f: 500, to: 240, q: 0.6, dur: 1, gain: 0.22 }) };
function scene(root, on) {
  const B = panes(root, on), v = { g: newGame(0, 1), close: 0, t: 0, still: false, times: 0 }, c = fitCanvas(B.pic), off = () => { const a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top }; };
  return { ...B, v, c, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); }, cell(q, r) { const o = off(), G = geo(c.size.w, c.size.h, v.g.wide); return { x: o.x + G.x + G.u * (q + 0.5), y: o.y + G.top + G.u * (r + 0.5) }; },
    show(note = '') {
      const g = v.g; if (g.phase === 'date') {
        const miss = missing(g), names = miss.map((id) => OWNERS[id].name); if (g.month === null) { B.side.innerHTML = `<p>${TEXT.team}</p><p><b>${TEXT.date}</b></p><div class="g">${MONTHS.map((m, i) => `<button data-k="m${i}">${m}</button>`).join('')}</div>`; return; }
        B.side.innerHTML = `<p role="status"><b>${MONTHS[g.month]}:</b> ${names.length ? TEXT.cannot(names) : TEXT.all} ${TEXT.favours(g.favours)}.</p><div class="g one">${miss.slice(0, 3).map((id) => `<button data-k="ask-${id}" ${g.favours ? '' : 'disabled'}>${TEXT.ask(OWNERS[id].name)}</button>`).join('')}</div><div class="g one"><button class="go" data-k="open">${TEXT.start}</button><button data-k="back">${TEXT.other}</button></div>`; return;
      }
      const ids = Object.keys(g.place); B.side.innerHTML = `<p class="wish" role="status">${note || (g.sel ? `<b>${OWNERS[g.sel].name}:</b> “${OWNERS[g.sel].wish}”` : TEXT.pick)}</p><div class="g">${ids.map((id) => { const ok = happy(id, g.place); return `<button data-k="s-${id}" class="${g.place[id] && !ok ? 'no' : ''}" aria-pressed="${g.sel === id}" aria-label="${OWNERS[id].name}: ${ok ? TEXT.yes : TEXT.no}"><i>${!g.place[id] ? '·' : ok ? '✓' : '✗'}</i>${OWNERS[id].name}</button>`; }).join('')}</div>${full(g) ? `<button class="go" data-k="close">${TEXT.close}</button>` : `<p>${TEXT.touch}</p>`}`;
    } };
}
function create(root, api) {
  let over = false; const S = scene(root, use), v = S.v; S.show(); const set = (g, note) => { if (g !== v.g) { v.g = g; S.show(note); return true; } return false; };
  function put(c, r) { const was = v.g, g = lay(was, c, r); if (g === was) return; v.g = g; snd.lay(); api.settings.buzz(15); const ids = Object.keys(g.place); if (full(g) && ids.every((id) => happy(id, g.place))) snd.yes(); S.show(); }
  function use(k) {
    if (over) return; if (/^m\d$/.test(k) && set(setMonth(v.g, Number(k[1])))) snd.tap(); if (k === 'back') { v.g = { ...v.g, month: null, asked: [] }; S.show(); } if (k.startsWith('ask-') && set(ask(v.g, k.slice(4)))) snd.yes();
    if (k === 'open' && set(open(v.g))) snd.soil(); if (k.startsWith('s-')) { v.g = { ...v.g, sel: k.slice(2) }; snd.tap(); S.show(); } if (k === 'close' && full(v.g)) { over = true; api.finish(); }
  }
  const cv = S.c.canvas; cv.style.cursor = 'pointer'; let held = false; const spot = (e) => { const p = S.c.at(e), G = geo(S.c.size.w, S.c.size.h, v.g.wide); return { c: Math.floor((p.x - G.x) / G.u), r: Math.floor((p.y - G.top) / G.u) }; };
  cv.addEventListener('pointerdown', (e) => { if (over) return; if (v.g.phase === 'date') { const M = months(S.c.size.w, S.c.size.h, v.g.ids.length), i = Math.floor((S.c.at(e).x - M.lx) / M.cw); if (i >= 0) use(`m${i}`); return; }
    const q = spot(e); if (q.c < 0 || q.c >= v.g.wide || q.r < 0 || q.r > 4) return; const there = Object.keys(v.g.place).find((id) => v.g.place[id] && covers(id, v.g.place[id], 'phone', q)); if (there && there !== v.g.sel) { v.g = { ...v.g, sel: there }; held = true; snd.tap(); S.show(); } else if (there) held = true; else put(q.c, q.r); });
  addEventListener('pointerup', (e) => { if (!held || over) return; held = false; const q = spot(e); if (q.c >= 0 && q.c < v.g.wide && q.r >= 0 && q.r < 5 && !covers(v.g.sel, v.g.place[v.g.sel] || { c: -9, r: -9 }, 'phone', q)) put(q.c, q.r); });
  return {
    start({ step, seed }) { over = false; Object.assign(v, { g: newGame(step, seed), close: 0, times: 0 }); S.show(); },
    key(e) { const n = Number(e.key) - 1, g = v.g; if (g.phase === 'date') { if (n >= 0 && n < 6) use(`m${n}`); if (e.key === 'o' || e.key === 'O') use('open'); return; } const ids = Object.keys(g.place); if (ids[n]) use(`s-${ids[n]}`); const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d && g.sel && !over) { const id = g.sel, p = g.place[id]; put(p ? p.c + d[0] : 0, p ? p.r + d[1] : 0); v.g = { ...v.g, sel: id }; S.show(); } },
    tick(dt) { v.still = api.settings.still; S.draw(dt); },
    hint() { const g = v.g; if (g.phase === 'date') return S.point(g.month === null ? `m${g.best}` : missing(g).length && g.favours ? `ask-${missing(g)[0]}` : 'open'); return full(g) ? S.point('close') : S.cell(Math.floor(g.wide / 2), 2); },
    async end() {
      over = true; const r = summary(v.g); if (v.g.phase === 'date') v.g = { ...v.g, phase: 'lay', place: {} }; v.times = r.times; S.side.innerHTML = `<p><b>${TEXT.end}</b></p><p>${r.late.map((id) => TEXT.late(OWNERS[id].name)).join('<br>')}</p>`; snd.soil(); for (let i = 1; i <= 24; i++) { v.close = i / 24; await api.pause(v.still ? 1 : 40); } await api.pause(1900);
      return { headline: r.headline, why: r.why, meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`The street is opened ${r.times === 1 ? 'once' : `${r.times} times`}. If each owner dug alone, it would be ${v.g.ids.length} times.`, ...(r.late.length ? [`Not in the shared trench, or not content there: ${r.late.map((id) => OWNERS[id].name.toLowerCase()).join(', ')}.`] : [])] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, at = 0, plan = [];
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { let g = newGame(0, 4); at = 0; const L = solve(g.ids, g.wide); plan = [[1, () => setMonth(v.g, g.best), () => S.point(`m${g.best}`)], [1.9, () => ask(v.g, missing(v.g)[0]), () => S.point(`ask-${missing(v.g)[0]}`)], [2.4, () => open(v.g), () => S.point('open')], ...g.ids.map((id, i) => [2.9 + i * 0.38, () => lay({ ...v.g, sel: id }, L[id].c, L[id].r), () => S.cell(L[id].c, L[id].r)])]; v.g = g; S.show(); } was = t; while (at < plan.length && t > plan[at][0]) { v.g = plan[at++][1](); S.show(); } S.draw(dt || 0.016); const p = plan[at]; return { ...(p ? p[2]() : S.point('close')), down: p ? t > p[0] - 0.2 : false, say: at < 3 ? 'Find a month for all owners.' : 'Lay each line where its owner says yes.' }; };
}
mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
