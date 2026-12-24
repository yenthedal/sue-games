import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CASES, HOURS, LATER, ORDER, PIPES, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { ask, decide, fresh, makeDay, summary } from './logic.js';
import { draw } from './art.js';

const snd = { page: () => noise({ f: 3400, to: 1800, q: 0.5, dur: 0.16, gain: 0.14 }), pencil: () => [0, 0.09].forEach((w) => noise({ f: 2600, q: 2, dur: 0.06, gain: 0.18, wait: w })), good: () => [330, 440].forEach((f, i) => tone({ f, dur: 0.35, type: 'triangle', gain: 0.15, wait: i * 0.16 })), hit: () => { noise({ f: 700, to: 90, q: 0.6, dur: 0.6, gain: 0.35 }); tone({ f: 110, to: 82, dur: 1, type: 'triangle', gain: 0.22 }); }, luck: () => [370, 349].forEach((f, i) => tone({ f, dur: 0.3, type: 'triangle', gain: 0.13, wait: i * 0.2 })) };
function scene(root, on) {
  root.innerHTML = '<div class="sheet"><div class="pic"></div><div class="note"></div></div>'; const v = { id: 'rust', open: 0, live: true, t: 0, still: false, show: false }, c = fitCanvas(root.querySelector('.pic')), note = root.querySelector('.note'); note.onclick = (e) => { const b = e.target.closest('button'); if (b) on?.(b.dataset.a, b.dataset.k); };
  return { v, note, btn: (k) => note.querySelector(`[data-k=${k}]`), draw(dt) { v.t += dt; v.open = v.show ? Math.min(1, v.open + dt * 2.4) : 0; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(s, i, last) {
      const p = PIPES[s.id]; Object.assign(v, { id: s.id, live: p.live, show: !!s.got }); const clue = (k, n) => `<div class="clue${n ? ' new' : ''}"><b>${TEXT.names[k]}</b>${p[k]}</div>`, head = `<span class="who">${TEXT.pipe(i)}</span><h2>${p.name}</h2>`;
      if (s.got) note.innerHTML = `${head}<div class="clue new" role="status"><b>${TEXT[s.got]}</b>${p.inside}</div><p>${s.vote ? `Your first feeling was "${s.vote}".` : ''} ${TEXT.used(s.hours)}</p><button class="dark" data-a="next" data-k="next">${last ? TEXT.end : TEXT.next}</button>`;
      else if (!s.vote) note.innerHTML = `${head}<p>${p.see}</p><p><b>${TEXT.vote}</b></p><div class="row"><button data-a="vote" data-k="live">${TEXT.live}</button><button data-a="vote" data-k="dead">${TEXT.dead}</button></div>`;
      else { const now = s.open.at(-1), rest = ORDER.filter((k) => !s.open.includes(k)); note.innerHTML = `${head}${now ? `<span class="who">${TEXT.reader}</span>` : `<p>${p.see}</p>`}${[...s.open].reverse().map((k) => clue(k, k === now)).join('')}${rest.length ? `<p><b>${TEXT.find}</b></p><div class="row">${rest.map((k) => `<button data-a="ask" data-k="${k}">${TEXT.names[k]}<small>${TEXT.hour(HOURS[k])}</small></button>`).join('')}</div>` : ''}<div class="row act"><button class="dark" data-a="act" data-k="protect">${TEXT.protect}<small>${TEXT.protect2}</small></button><button class="red" data-a="act" data-k="cut">${TEXT.cut}<small>${TEXT.cut2}</small></button></div>`; }
      note.scrollTop = 0;
    } };
}
function create(root, api) {
  let day = [], i = 0, s = null, done = [], over = false; const S = scene(root, act), show = () => S.show(s, i, i === CASES - 1);
  function act(a, k) {
    if (over) return; if (a === 'vote') { s = { ...s, vote: k }; snd.pencil(); } if (a === 'ask') { s = ask(s, k); snd.page(); }
    if (a === 'act') { s = decide(s, k); done.push(s); api.hold(true); (s.got === 'hit' ? snd.hit : s.got === 'lucky' ? snd.luck : snd.good)(); api.settings.buzz(s.got === 'hit' ? [90, 50, 140] : 25); }
    if (a === 'next') { api.hold(false); i += 1; if (i >= CASES) { over = true; api.finish(); return; } s = fresh(day[i]); snd.page(); } show();
  }
  s = fresh('rust'); show();
  return {
    start({ step, seed }) { day = makeDay({ step, seed }); i = 0; done = []; over = false; s = fresh(day[0]); show(); },
    tick(dt) { S.v.still = api.settings.still; S.draw(dt); },
    hint() { return middle(S.btn(s.got ? 'next' : !s.vote ? 'live' : ORDER.find((k) => !s.open.includes(k)) || 'protect'), root); },
    async end() {
      over = true; if (!s.got && s.vote) { S.v.show = true; await api.pause(1600); } const r = summary(done);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`First feelings that were right: ${r.votes} of ${r.n}. Hours used: ${r.hours}.`, 'Proof means: the owner has shown both ends and signed for it.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), stages = [[1.2, 'live', 'First, everyone votes: live or dead?'], [2.6, 'look', 'Then find out more, together.'], [4.1, 'protect', 'Decide: protect it, or cut it out.']]; let was = 9, at = -1, s;
  return (t) => { if (t < was) { at = -1; s = fresh('rust'); S.show(s, 0); } const dt = Math.max(0, t - was); was = t; const n = stages.filter(([q]) => t > q).length - 1; while (at < n) { at += 1; const k = stages[at][1]; s = k === 'live' ? { ...s, vote: 'dead' } : k === 'protect' ? decide(s, 'protect') : ask(s, k); S.show(s, 0); } S.draw(dt || 0.016); const q = stages.find(([z]) => t < z); if (!q) return { say: 'The ground shows if you were right.' }; const b = S.btn(q[1]); b?.scrollIntoView?.({ block: 'nearest' }); return { ...(b ? middle(b, root) : {}), down: t > q[0] - 0.2, say: q[2] }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
