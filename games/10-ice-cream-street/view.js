import { mountGame } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, ROWS, SECONDS, SHOPS, STEPS, TAKES, TEXT, WHY } from './data.js';
import { act, begin, makeJob, summary, under } from './logic.js';

const bell = (f, wait = 0, gain = 0.1) => { tone({ f, dur: 0.5, type: 'sine', gain, wait }); tone({ f: f * 2.76, dur: 0.2, type: 'sine', gain: gain * 0.3, wait }); };
const snd = { peek: () => noise({ f: 700, to: 1400, dur: 0.2, gain: 0.16 }), dig: () => noise({ f: 420, to: 180, dur: 0.2, gain: 0.35 }), under: () => tone({ f: 140, to: 90, dur: 1.4, type: 'triangle', gain: 0.16 }), cut: () => { noise({ f: 3000, to: 300, dur: 0.5, gain: 0.3 }); [440, 392, 330, 262].forEach((f, i) => bell(f, 0.3 + i * 0.16)); }, done: () => [784, 988, 1175, 1568].forEach((f, i) => bell(f, i * 0.1)) };
async function makeWorld() {
  if (!new URLSearchParams(location.search).has('flat')) try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld(); } } catch (e) { console.warn('3D is not available, using the flat street.', e); }
  return (await import('./world2d.js')).createWorld();
}
const world = await makeWorld(); // one world, moved between the demo and the game
function scene(root) {
  root.innerHTML = `<div class="place"></div><div class="open" role="status"></div><div class="acts">${TEXT.acts.map(([k, a, b]) => `<button class="${k === 'dig' ? 'digb' : k}" data-a="${k}">${a}<small>${b}</small></button>`).join('')}</div>`;
  const place = root.querySelector('.place'), open = root.querySelector('.open'), acts = root.querySelector('.acts'); place.append(world.el);
  return { acts, btn: (k) => acts.querySelector(`[data-a=${k}]`), show(s, still, dt) { if (world.el.parentNode !== place) place.append(world.el); world.set(s, still); world.frame(dt); const t = `${SHOPS - s.dark.length} of ${SHOPS} open`; if (open.textContent !== t) open.textContent = t; }, busy(b) { for (const q of acts.children) q.disabled = b; } };
}
function create(root, api) {
  const S = scene(root); let o = { step: 0, seed: 1 }, index = 0, jobs = [], s = null, busy = 0, rest = 0;
  const load = () => { s = begin(makeJob({ step: o.step, index, seed: o.seed })); busy = 0; rest = 0; S.busy(false); }; load();
  function go(a) {
    if (busy > 0 || rest > 0 || (a === 'peek' && s.tiles[s.pos] === 'peek')) return; const r = act(s, a); s = r.state; busy = TAKES[a]; snd[a](); api.settings.buzz(12);
    if (r.what === 'see') api.say(TEXT.see(r.line?.kind), 1.5);
    if (r.what === 'cut') { if (r.gone.length) { busy = TAKES.broken; snd.cut(); api.settings.buzz([60, 40, 120]); api.say(TEXT.cut(r.gone.length, r.line.kind), 2.1); } else api.say(TEXT.oldCut, 1.6); }
    if (s.pos >= ROWS) { jobs.push({ dark: s.dark.length, peeks: s.peeks }); rest = busy + 2.6; }
    S.busy(true);
  }
  S.acts.onclick = (e) => { const b = e.target.closest('button'); if (b) go(b.dataset.a); };
  return {
    start(opts) { o = opts; index = 0; jobs = []; load(); },
    key(e) { const a = { p: 'peek', d: 'dig', u: 'under', 1: 'peek', 2: 'dig', 3: 'under' }[e.key.toLowerCase()]; if (a) go(a); },
    tick(dt) {
      if (busy > 0) { busy -= dt; if (busy <= 0 && rest <= 0) S.busy(false); }
      if (rest > 0) { const was = rest; rest -= dt; if (was > 2.5 && rest <= 2.5) { s = { ...s, lift: 1 }; if (s.dark.length) api.say(TEXT.melted(s.dark.length), 2.2); else { snd.done(); api.say(TEXT.done[index % 3], 2.2); } } if (rest <= 0) { index += 1; load(); } }
      S.show(s, api.settings.still, dt);
    },
    hint() { return middle(S.btn(under(s.job, s.pos) ? 'peek' : 'dig'), root); },
    async end() {
      if (!s.lift) { s = { ...s, lift: 1 }; api.say('Lift the road!', 2.4); } const t0 = performance.now(); let last = t0; while (performance.now() - t0 < 2300) { await api.pause(16); const n = performance.now(); S.show(s, api.settings.still, Math.min(0.05, (n - last) / 1000)); last = n; } if (s.pos < ROWS && s.dark.length) jobs.push({ dark: s.dark.length, peeks: s.peeks, open: true }); const r = summary(jobs);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || !jobs.length ? LATER.good : LATER.bad, facts: [`New pipes: ${jobs.filter((j) => !j.open).length}. Shops that had to close: ${r.dark}.`, 'The line under the road is shared. A mistake at one shop travels along it to all the others.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), job = { target: 1, lines: [{ kind: 'power', from: 'left', rows: [2, 2, 2, 3, 3] }], covers: [{ col: 0, row: 2, kind: 'power' }, { col: 2, row: 2, kind: 'power' }] }; for (const b of S.acts.children) b.tabIndex = -1; let s = begin(job), was = 9, n = 0; const plan = [[0.8, 'dig'], [1.4, 'dig'], [2.3, 'peek'], [3.5, 'under'], [4.4, 'dig']];
  return (t) => { if (t < was) { s = begin({ ...job }); n = 0; was = t; } const dt = t - was; was = t; if (n < plan.length && t > plan[n][0]) s = act(s, plan[n++][1]).state; S.show(s, false, dt || 0.016); const p = plan[Math.min(n, plan.length - 1)]; return { ...middle(S.btn(p[1]), root), down: Math.abs(t - p[0]) < 0.2 || (n > 0 && t - plan[n - 1][0] < 0.18), say: t < 1.6 ? 'Dig towards the flag, tile by tile.' : t < 3 ? 'The covers hint: a cable may be here. Peek.' : 'It feeds all the shops. Go under it.' }; };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
