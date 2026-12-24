import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ACT, CHECK, IDEA, KNOW, LATER, SECONDS, STEPS, STOPS, TEXT, TIERS } from './data.js';
import { bestPlan, choose, decide, newGame, skipRest, summary } from './logic.js';
import { draw } from './art.js';

const snd = { save: () => { noise({ f: 3200, to: 2400, q: 2, dur: 0.05, gain: 0.16 }); tone({ f: 880, dur: 0.35, type: 'sine', gain: 0.09, wait: 0.06 }); }, skip: () => noise({ f: 330, to: 170, q: 0.7, dur: 0.4, gain: 0.2 }), search: () => [220, 196, 174].forEach((f, i) => tone({ f, dur: 0.2, type: 'triangle', gain: 0.12, wait: i * 0.14 })), drill: () => tone({ f: 92, to: 118, dur: 0.9, type: 'sawtooth', gain: 0.05 }), hit: () => { noise({ f: 800, to: 130, q: 0.6, dur: 0.5, gain: 0.3 }); }, end: () => [392, 523, 659].forEach((f, i) => tone({ f, dur: 0.5, type: 'sine', gain: 0.1, wait: i * 0.14 })) };
const tier = (t) => (t ? `${t} ${TIERS[t].name}` : 'Skipped');
function scene(root, on) {
  const B = panes(root, on), v = { g: newGame(0), stop: 0, act: 0, picked: null, go: 0, lift: 0, t: 0, still: false }, c = fitCanvas(B.pic);
  return { ...B, v, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(note = '') {
      const g = v.g, st = STOPS[v.stop]; if (!st) { B.side.innerHTML = ''; return; } const quiet = STEPS[g.step].quiet, mem = `<dl class="mem">${KNOW.map((n, i) => `<div><dt>${n}</dt><dd role="img" aria-label="${g.know[i]} of 3">${[1, 2, 3].map((q) => `<i class="${g.know[i] >= q ? 'on' : ''}"></i>`).join('')}</dd></div>`).join('')}</dl>`, top = `<div class="top"><span>${TEXT.stop(v.stop + 1)}</span><span class="pts">${TEXT.points(g.effort)}</span></div><h2>${st.plain}</h2>`;
      if (v.act) { B.side.innerHTML = `${top}<p class="note" role="status">${note}</p>${mem}`; return; }
      if (g.ask) { B.side.innerHTML = `${top}<p>${TEXT.risk}</p>${mem}<div class="tools"><button data-k="check" ${g.effort < CHECK ? 'disabled' : ''}>${TEXT.check}<small>${TEXT.checkSmall}: ${TEXT.cost(CHECK)}</small></button><button class="skip" data-k="risk">${TEXT.take}<small>${TEXT.takeSmall}</small></button></div>`; return; }
      B.side.innerHTML = `${top}<p>${note ? `<span class="note" role="status">${note}</span> ` : ''}${note && st.id === 'E6' ? '' : st.story}</p>${mem}<div class="tools">${Object.entries(st.tools).map(([t, [name, cost]]) => `<button data-k="${t}" ${cost > g.effort ? 'disabled' : ''}>${name}: ${TEXT.cost(cost)}${quiet || st.id === 'E6' || st.id === 'E8' ? '' : `<small>${TIERS[t].best}</small>`}</button>`).join('')}<button class="skip" data-k="skip">${TEXT.skip}</button></div>`;
    } };
}
function create(root, api) {
  let over = false, next = null; const S = scene(root, use), v = S.v; S.show();
  const enter = () => { v.stop = v.g.at; v.act = 0; v.picked = null; v.go = 0; const id = STOPS[v.stop]?.id; if (!id) { over = true; S.show(); api.finish(); return; } if (id === 'E7' && v.g.searched) snd.search(); if (id === 'E6' && v.g.drill) snd.drill(); S.show(id === 'E7' && v.g.searched ? TEXT.searched : id === 'E6' && v.g.drill ? TEXT.safe : ''); };
  function use(k) {
    if (over || v.act) return; const g = v.g, st = STOPS[v.stop]; if (k === 'check' || k === 'risk') { const n = decide(g, k === 'check'); if (n === g) return; v.g = n; v.go = 0; if (n.drill === 'hit') { snd.hit(); api.settings.buzz([90, 50, 90]); } else snd.drill(); S.show(TEXT[n.drill === 'checked' ? 'checked' : n.drill]); return; }
    const t = k === 'skip' ? null : k; if (g.ask || (t && !st.tools[t])) return; next = choose(g, t); if (next === g) return; v.picked = t; v.act = 0.001; v.g = { ...g, know: next.at < 8 && STOPS[next.at].fade ? [next.know[0], next.know[1], next.know[2], t && st.id !== 'E6' ? Math.max(g.know[3], TIERS[t].tells[3]) : g.know[3]] : next.know, effort: t ? g.effort - st.tools[t][1] : g.effort, path: next.path, picks: next.picks };
    if (t) { snd.save(); api.settings.buzz(20); } else snd.skip(); S.show(st.id === 'E8' ? (t ? TEXT.retired : TEXT.lost) : st.id === 'E6' && t ? TEXT.path : t ? TEXT.saved : TEXT.kept);
  }
  return {
    start({ step, team }) { over = false; next = null; Object.assign(v, { g: newGame(step), stop: 0, act: 0, picked: null, go: 0, lift: 0 }); S.show(); if (team) api.say(TEXT.team, 3); },
    key(e) { const st = STOPS[v.stop]; if (!st) return; const n = Number(e.key) - 1; if (v.g.ask) { if (n === 0) use('check'); if (n === 1) use('risk'); return; } const t = Object.keys(st.tools)[n]; if (t) use(t); if (e.key === 's' || e.key === 'S') use('skip'); },
    tick(dt) { v.still = api.settings.still; if (v.g.drill) v.go = Math.min(1, v.go + dt * 1.3); if (v.act && !over) { v.act = Math.min(1, v.act + dt / ACT); if (v.act >= 1) { v.g = next; next = null; enter(); } } S.draw(dt); },
    hint() { const st = STOPS[v.stop]; if (!st || v.act) return null; if (v.g.ask) return S.point(v.g.effort < CHECK ? 'risk' : 'check'); const b = bestPlan(v.g.step).picks[st.id]; return S.point(b && st.tools[b][1] <= v.g.effort ? b : 'skip'); },
    async end() {
      over = true; if (next) v.g = next; next = null; v.g = skipRest(v.g); v.stop = 8; v.act = 0; v.go = 1; S.side.innerHTML = `<h2>${TEXT.lift}</h2><p>${IDEA}</p>`; snd.end(); for (let i = 1; i <= 26; i++) { v.lift = i / 26; await api.pause(v.still ? 1 : 45); } await api.pause(2800);
      const r = summary(v.g); return { headline: r.headline, why: r.why, meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`<table class="plan"><caption>What was captured (your score ${r.score}, best plan ${r.best}, game values)</caption><thead><tr><th>Event</th><th>You</th><th>Best plan</th></tr></thead><tbody>${r.rows.map((q) => `<tr class="${q.you === q.best ? '' : 'diff'}"><th scope="row">${q.stop.id} ${q.stop.name}</th><td>${q.you === q.best ? '✓ ' : ''}${tier(q.you)}</td><td>${tier(q.best)}</td></tr>`).join('')}</tbody></table>`, `<b>${IDEA}</b> This way of working has a name: <b>event-based data capture</b>.`] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, at = 0;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { Object.assign(v, { g: newGame(0), stop: 0, act: 0, picked: null, go: 0 }); at = 0; S.show(); } was = t; if (at === 0 && t > 1.5) { v.g = { ...v.g, know: [3, 0, 0, 0], effort: 9 }; v.picked = 'T3'; v.act = 0.05; at = 1; S.show(TEXT.saved); } if (at === 1) { v.act = Math.min(1, 0.05 + (t - 1.5) / 1.2); if (t > 2.8) { v.g = choose(newGame(0), 'T3'); v.stop = 1; v.act = 0; at = 2; S.show(); } } S.draw(dt || 0.016); return { ...(at === 1 ? { x: -99, y: -99 } : S.point(at ? 'T5' : 'T3')), down: !at && t > 1.3, say: at < 1 ? 'The ground is open. What will you save?' : at === 1 ? 'The pipe becomes sharp in the memory of the city.' : 'Eight stops, few points. You may also skip.' }; };
}
mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
