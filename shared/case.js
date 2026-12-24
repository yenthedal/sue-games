/**
 * The case games of Level 5. The scene is different in each game. What follows the decision is always this:
 * silence, what happened, your decision next to theirs, what could have helped, one question. No score.
 *
 * mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look, line?, team? })
 *   create().end() gives { careful: true | false, step, ... }
 *   look(el, id, api) draws the opened ground in el. id is null, or the moment that was changed.
 *   line(result) an extra sentence for the comparison, or ''.
 */
import { mountGame } from './shell.js';
import { showLearn, hasLearned } from './learn.js';

export const compare = (careful, CASE) => (careful ? CASE.different : CASE.similar);

export function mountCase(def) {
  const { TEXT, CASE, REWIND, NOW, LEARN } = def; let shell = null;
  const links = `Sources: ${CASE.sources.map((x) => `<a href="${x.url}" target="_blank" rel="noopener noreferrer">${x.name}</a>`).join(' ')}`;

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
        <div class="fact" style="--i:${CASE.facts.length}"><p class="small">${CASE.note}</p><p class="small">${links}</p></div>${go}`, compared);
      root.onclick = () => root.firstElementChild?.classList.add('all');
    }
    function compared() {
      const own = def.line?.(s) || '';
      page('Your decision', `<h1 tabindex="-1">${compare(s.careful, CASE)}</h1>${own ? `<p>${own}</p>` : ''}<p class="small">${CASE.basis}</p><p class="why">${CASE.why}</p>${go}`, rewind);
    }
    function rewind() {
      page(REWIND.title, `<h1 tabindex="-1">${REWIND.title}</h1><p>${REWIND.lead}</p><div class="section"></div><p class="effect" aria-live="polite"></p>
        <ol class="points">${REWIND.points.map((p, i) => `<li><button data-p="${i}" aria-pressed="false"><b>${p.when}</b><span>${p.change}</span></button></li>`).join('')}</ol>
        <p class="small">${REWIND.note} ${CASE.note.split('.')[0]}.</p><div class="actions"><button class="btn main" data-next disabled>Continue</button></div>`, now);
      const pic = root.querySelector('.section'); def.look(pic, null, shell);
      root.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => {
        const p = REWIND.points[b.dataset.p];
        root.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        def.look(pic, p.id, shell);
        root.querySelector('.effect').textContent = p.effect;
        root.querySelector('[data-next]').disabled = false;
        pic.scrollIntoView({ block: 'nearest' });
      }; });
    }
    const replay = () => { root.onclick = null; shell.setGoal(TEXT.goal); actions.onAgain(); };
    const againLabel = s.step < 2 ? 'Look again, with a harder moment' : 'Look again';
    function now() {
      page(NOW.title, `<h1 tabindex="-1">${NOW.question}</h1><p>${NOW.stay}</p><div class="actions">${hasLearned() ? `<button class="btn main" data-next>${againLabel}</button><button class="btn" data-learn>Read the learning steps again</button><a class="btn" href="${actions.backUrl.split('?')[0]}">Home</a><a class="btn quiet" href="${actions.backUrl}">Other cases</a>` : '<button class="btn main" data-learn>Next: what to learn from this</button>'}</div>
        <p class="small">${CASE.note.split('.')[0]}. ${links}</p>`, replay);
      root.querySelector('[data-learn]').onclick = () => { root.onclick = null; shell.setGoal('What to learn from this'); showLearn(root, LEARN, { onDone: now, doneLabel: 'Back to the question', onAgain: replay, againLabel, backUrl: actions.backUrl }); };
    }
  }
  mountGame({ level: 5, title: TEXT.title, goal: TEXT.goal, seconds: def.SECONDS, team: true, soloOff: def.soloOff, steps: def.STEPS, create: (root, api) => { shell = api; return def.create(root, api); }, demo: def.demo, result: afterwards });
}
