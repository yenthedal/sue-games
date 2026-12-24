/**
 * The learning pages after a game: the idea, how it really works, facts with sources, and a self-check.
 * learn = { about, picture, caption, points: [[term, text]], link: [[in the game, on a real street]],
 *           facts: [{ text, name, url }], checks: [{ q, options: [[text, right, why]] }], can: [text] }
 * The first time, ideas open one by one and both questions must be answered correctly. Until then the
 * result offers no replay. A page reload (a new visitor) starts this again; replays on the same page do not.
 */
const TITLES = ['What was this about?', 'How it really works', 'Facts to remember', 'Check yourself'];

let learned = false;
export const hasLearned = () => learned;

export function showLearn(root, learn, { onDone, doneLabel = 'Back to the result', backUrl }) {
  let at = 0;
  const free = learned;
  const solved = new Set();
  const opened = [1, free ? Infinity : 1, free ? Infinity : 1, 1]; // how many ideas are open on each step
  const items = [
    () => [],
    () => [...learn.points.map(([t, d]) => `<dl class="terms"><dt>${t}</dt><dd>${d}</dd></dl>`),
      `<h2>From the game to the street</h2><table class="link"><thead><tr><th>In the game</th><th>In real work</th></tr></thead><tbody>${learn.link.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`],
    () => learn.facts.map((f) => `<div class="sourced"><p>${f.text}</p><a href="${f.url}" target="_blank" rel="noopener noreferrer">Source: ${f.name}</a></div>`),
    () => [],
  ].map((f) => f());
  const extra = [
    () => `<p class="why">${learn.about}</p><figure class="figure">${learn.picture}<figcaption>${learn.caption}</figcaption></figure>`,
    () => '',
    () => (learn.factNote ? `<p class="small">${learn.factNote}</p>` : ''),
    () => `${free ? '' : '<p>Answer both to finish. You can try again as often as you like.</p>'}${learn.checks.map((c, i) => `<fieldset class="check" data-c="${i}"><legend>${c.q}</legend>${c.options.map(([t], j) => `<button data-o="${j}" aria-pressed="false">${t}</button>`).join('')}<p class="because" role="status"></p></fieldset>`).join('')}
      <div class="done" hidden><h2>You can now</h2><ul class="can">${learn.can.map((x) => `<li>${x}</li>`).join('')}</ul></div>`,
  ];
  const finished = () => free || solved.size === learn.checks.length;

  function draw(fresh = false) {
    const last = at === TITLES.length - 1;
    const all = items[at], shown = Math.min(opened[at], all.length), more = shown < all.length;
    const label = more ? `Next ${at === 1 ? 'idea' : 'fact'} (${shown + 1} of ${all.length})` : last ? doneLabel : `Next: ${TITLES[at + 1].toLowerCase()}`;
    root.innerHTML = `<section class="result learn"><p class="where">${at + 1} of ${TITLES.length}</p><h1 tabindex="-1">${TITLES[at]}</h1>${all.slice(0, shown).map((h) => `<div class="idea" tabindex="-1">${h}</div>`).join('')}${more ? '' : extra[at]()}
      <div class="actions"><button class="btn main" data-n="1">${label}</button>${at ? '<button class="btn quiet" data-n="-1">Back</button>' : ''}${last ? `<a class="btn quiet" data-out href="${backUrl}">Other games</a>` : ''}</div></section>`;
    root.querySelector('[data-n="1"]').onclick = () => {
      if (more) { opened[at] += 1; draw(true); return; }
      if (last) { onDone(); return; }
      at += 1; draw();
    };
    root.querySelector('[data-n="-1"]')?.addEventListener('click', () => { at -= 1; draw(); });
    if (last) checks();
    if (fresh) {
      const idea = [...root.querySelectorAll('.idea')].pop();
      idea.focus({ preventScroll: true });
      root.querySelector('.actions').scrollIntoView({ block: 'end' });
      const over = root.getBoundingClientRect().top - idea.getBoundingClientRect().top;
      if (over > 0) root.scrollTop -= over + 12; // a tall idea starts at its first line
      idea.classList.add('new'); // after measuring, because the animation moves it
    } else { root.scrollTop = 0; root.querySelector('h1').focus({ preventScroll: true }); }
  }

  function checks() {
    const update = () => {
      if (finished()) learned = true;
      root.querySelector('[data-n="1"]').disabled = !finished();
      root.querySelector('[data-out]').hidden = !finished();
      root.querySelector('.done').hidden = !finished();
    };
    const pick = (box, j) => {
      const c = Number(box.dataset.c), [, right, why] = learn.checks[c].options[j];
      if (right) solved.add(c);
      box.querySelectorAll('[data-o]').forEach((x) => { const on = Number(x.dataset.o) === j; x.classList.toggle('picked', on); x.setAttribute('aria-pressed', on); });
      box.querySelector('.because').innerHTML = `<b>${right ? 'Yes.' : 'Not quite.'}</b> ${why}${right || solved.has(c) ? '' : ' Try another answer.'}`;
    };
    root.querySelectorAll('.check').forEach((box) => {
      box.onclick = (e) => { const b = e.target.closest('[data-o]'); if (b) { pick(box, Number(b.dataset.o)); update(); } };
      const c = Number(box.dataset.c);
      if (solved.has(c)) pick(box, learn.checks[c].options.findIndex((o) => o[1]));
    });
    update();
  }
  draw();
}
