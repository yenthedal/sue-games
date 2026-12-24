import { mountGame } from '../../shared/shell.js';
import { showLearn, hasLearned } from '../../shared/learn.js';
import { LEARN } from './learn.js';
import { tone } from '../../shared/sound.js';
import { ASKS, CASE, LOOK, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, choose, timeUp, compare } from './logic.js';
import { scene, icon } from './art.js';

const drip = () => tone({ f: 900, to: 520, dur: 0.09, gain: 0.05 });
let shell = null;

function desk(root) {
  root.innerHTML = `<div class="view">${scene()}</div><div class="desk"><p class="ask" aria-live="polite"></p>
    <div class="looks">${LOOK.map((l) => `<button data-l="${l.id}">${icon(l.id)}<span>${l.name}</span></button>`).join('')}</div><div class="choices"></div></div>`;
  const $ = (s) => root.querySelector(s);
  return { $, ask(k) { const a = ASKS[k]; $('.ask').textContent = a.text; $('.choices').innerHTML = a.options.map((o, i) => `<button class="btn" data-i="${i}">${o.text}</button>`).join(''); } };
}

function create(root, api) {
  shell = api;
  const D = desk(root); let s = begin(0), wait = 1;
  D.ask(s.ask);
  D.$('.looks').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; D.$('.ask').textContent = LOOK.find((l) => l.id === b.dataset.l).text; b.classList.add('seen'); };
  D.$('.choices').onclick = (e) => {
    const b = e.target.closest('button'); if (!b || s.told !== null) return;
    const before = s.ask; s = choose(s, Number(b.dataset.i));
    if (s.told !== null) api.finish(); else if (s.ask !== before) D.ask(s.ask);
  };
  return {
    start({ step, team }) { s = begin(step); D.ask(s.ask); root.querySelectorAll('.seen').forEach((x) => x.classList.remove('seen')); if (team) api.say(TEXT.team, 5); },
    tick(dt) { wait -= dt; if (wait <= 0 && s.told === null) { drip(); wait = 1.1 + Math.random() * 1.2; } },
    hint() { const el = root.querySelector('.looks button:not(.seen)') || D.$('.choices button'), b = el.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.6 }; },
    async end() { const late = s.told === null; s = timeUp(s); if (late) { api.say(TEXT.timeout, 3); await api.pause(2600); } return s; },
  };
}

/** After the decision: silence, the facts, the comparison, the rewind, one question. No score. */
function afterwards(root, s, actions) {
  const page = (goal, html, next) => {
    shell.setGoal(goal); root.innerHTML = `<section class="after">${html}</section>`; root.scrollTop = 0;
    root.querySelector('h1')?.focus({ preventScroll: true });
    root.querySelector('[data-next]')?.addEventListener('click', next);
  };
  const go = '<div class="actions"><button class="btn main" data-next>Continue</button></div>';
  shell.setGoal(''); root.innerHTML = '';
  setTimeout(happened, shell.settings.still ? 600 : 1800);

  function happened() {
    page('What happened', `<h1 tabindex="-1">${CASE.place}</h1><p class="date">${CASE.date}</p>${CASE.facts.map((f, i) => `<p class="fact" style="--i:${i}">${f}</p>`).join('')}
      <div class="fact" style="--i:3"><p class="small">${CASE.note}</p><p class="small">Sources: ${CASE.sources.map((x) => `<a href="${x.url}" target="_blank" rel="noopener noreferrer">${x.name}</a>`).join(' ')}</p></div>${go}`, compared);
    root.onclick = () => root.firstElementChild?.classList.add('all');
  }
  function compared() {
    page('Your decision', `<h1 tabindex="-1">${compare(s)}</h1><p class="small">${CASE.basis}</p><p class="why">${CASE.why}</p>${go}`, rewind);
  }
  function rewind() {
    page(REWIND.title, `<h1 tabindex="-1">${REWIND.title}</h1><p>${REWIND.lead}</p><div class="section">${scene({ reveal: true })}</div><p class="effect" aria-live="polite"></p>
      <ol class="points">${REWIND.points.map((p, i) => `<li><button data-p="${i}" aria-pressed="false"><b>${p.when}</b><span>${p.change}</span></button></li>`).join('')}</ol>
      <p class="small">${REWIND.note} ${CASE.note.split('.')[0]}.</p><div class="actions"><button class="btn main" data-next disabled>Continue</button></div>`, now);
    root.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => {
      const p = REWIND.points[b.dataset.p];
      root.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      root.querySelector('.section').innerHTML = scene({ reveal: true, change: p.id });
      root.querySelector('.effect').textContent = p.effect;
      root.querySelector('[data-next]').disabled = false;
      root.querySelector('.section').scrollIntoView({ block: 'nearest' });
    }; });
  }
  const replay = () => { root.onclick = null; shell.setGoal(TEXT.goal); actions.onAgain(); };
  const againLabel = s.step < 2 ? 'Look again, with a harder moment' : 'Look again';
  function now() {
    page(NOW.title, `<h1 tabindex="-1">${NOW.question}</h1><p>${NOW.stay}</p><div class="actions">${hasLearned() ? `<button class="btn main" data-next>${againLabel}</button><button class="btn" data-learn>Read the learning steps again</button><a class="btn" href="${actions.backUrl.split('?')[0]}">Home</a><a class="btn quiet" href="${actions.backUrl}">Other cases</a>` : '<button class="btn main" data-learn>Next: what to learn from this</button>'}</div>
      <p class="small">${CASE.note.split('.')[0]}. Sources: ${CASE.sources.map((x) => `<a href="${x.url}" target="_blank" rel="noopener noreferrer">${x.name}</a>`).join(' ')}</p>`, replay);
    root.querySelector('[data-learn]').onclick = () => { root.onclick = null; shell.setGoal('What to learn from this'); showLearn(root, LEARN, { onDone: now, doneLabel: 'Back to the question', onAgain: replay, againLabel, backUrl: actions.backUrl }); };
  }
}

function demo(root) {
  const D = desk(root); D.ask('first'); root.classList.add('is-demo');
  const mid = (s) => { const b = D.$(s).getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.6 }; };
  return (t) => {
    D.$('.ask').textContent = t > 1 && t < 3 ? LOOK[0].text : TEXT.scene;
    return t < 3 ? { ...mid('[data-l=phone]'), down: t > 1, say: 'Tap to hear each side.' } : { ...mid(`[data-i="${t < 4 ? 0 : 1}"]`), down: false, say: 'Then choose what to do first.' };
  };
}

mountGame({ level: 5, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, create, demo, result: afterwards });
