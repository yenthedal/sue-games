/**
 * The learning pages after a game: the idea, how it really works, facts with sources, and a self-check.
 * learn = { about, picture, caption, points: [{ term, text, game, site, pic }] (pic: a sketch in site-art.js), gameWord?,
 *           facts: [{ text, name, url }], checks: [{ q, options: [[text, right, why]] }], can: [text] }
 * The first time, ideas open one by one and both questions must be submitted. Until then the
 * result offers no replay. A page reload (a new visitor) starts this again; replays on the same page do not.
 */
const TITLES = ['What was this about?', 'How it really works', 'Facts to remember', 'Check yourself'];

import { sitePic } from './site-art.js';

let learned = false;
export const hasLearned = () => learned;

export function showLearn(root, learn, { onDone, doneLabel = 'Back to the result', onAgain, againLabel = 'Play again', backUrl }) {
  let at = 0;
  const free = learned;
  const picks = []; // chosen option for each question
  let sent = false; // answers submitted
  const opened = [1, free ? Infinity : 1, free ? Infinity : 1, 1]; // how many ideas are open on each step
  const items = [
    () => [],
    () => learn.points.map((p) => `<h2>${p.term}</h2><p>${p.text}</p><div class="seen"><p><b>${learn.gameWord || 'In the game'}</b>${p.game}</p><div>${sitePic(p.pic)}<p><b>On a real site</b>${p.site}</p></div></div>`),
    () => learn.facts.map((f) => `<div class="sourced"><p>${f.text}</p><a href="${f.url}" target="_blank" rel="noopener noreferrer">Source: ${f.name}</a></div>`),
    () => [],
  ].map((f) => f());
  const extra = [
    () => `<p class="why">${learn.about}</p><figure class="figure">${learn.picture}<figcaption>${learn.caption}</figcaption></figure>`,
    () => '',
    () => (learn.factNote ? `<p class="small">${learn.factNote}</p>` : ''),
    () => `<p class="ask-both">Choose one answer for each question, then submit to see the right answers.</p>${learn.checks.map((c, i) => `<fieldset class="check" data-c="${i}"><legend>${c.q}</legend>${c.options.map(([t], j) => `<button data-o="${j}" aria-pressed="false">${t}</button>`).join('')}<p class="because" role="status"></p></fieldset>`).join('')}
      <div class="done" hidden><h2>You can now</h2><ul class="can">${learn.can.map((x) => `<li>${x}</li>`).join('')}</ul></div>`,
  ];

  function draw(fresh = false) {
    const last = at === TITLES.length - 1;
    const all = items[at], shown = Math.min(opened[at], all.length), more = shown < all.length;
    const label = more ? `Next ${at === 1 ? 'idea' : 'fact'} (${shown + 1} of ${all.length})` : last ? 'Submit answers' : `Next: ${TITLES[at + 1].toLowerCase()}`;
    root.innerHTML = `<section class="result learn"><p class="where">${at + 1} of ${TITLES.length}</p><h1 tabindex="-1">${TITLES[at]}</h1>${all.slice(0, shown).map((h) => `<div class="idea" tabindex="-1">${h}</div>`).join('')}${more ? '' : extra[at]()}
      <div class="actions"><button class="btn main" data-n="1">${label}</button>${at ? '<button class="btn quiet" data-n="-1">Back</button>' : ''}</div></section>`;
    root.querySelector('[data-n="1"]').onclick = () => {
      if (more) { opened[at] += 1; draw(true); return; }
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
    const boxes = [...root.querySelectorAll('.check')];
    const mark = (box, c) => box.querySelectorAll('[data-o]').forEach((x) => {
      const on = Number(x.dataset.o) === picks[c];
      x.classList.toggle('picked', on); x.setAttribute('aria-pressed', on);
    });
    boxes.forEach((box, c) => {
      box.onclick = (e) => { const b = e.target.closest('[data-o]'); if (!b || sent) return; picks[c] = Number(b.dataset.o); box.querySelector('.because').textContent = ''; mark(box, c); };
      mark(box, c);
    });
    const actions = root.querySelector('.actions');
    if (free && !sent) actions.insertAdjacentHTML('beforeend', `<button class="btn quiet" data-done>${doneLabel}</button>`);
    const wire = () => actions.querySelector('[data-done]')?.addEventListener('click', onDone);
    const reveal = () => {
      root.querySelector('.ask-both').textContent = 'The right answers are marked.';
      boxes.forEach((box, c) => {
        const o = learn.checks[c].options, good = o.findIndex((x) => x[1]), ok = picks[c] === good;
        box.querySelectorAll('[data-o]').forEach((x, j) => {
          x.disabled = true;
          if (j === good) { x.classList.add('good'); x.insertAdjacentHTML('beforeend', '<b class="tag">✓ Right answer</b>'); } else if (j === picks[c]) x.insertAdjacentHTML('beforeend', '<b class="tag">✗ Your answer</b>');
        });
        box.querySelector('.because').innerHTML = ok ? `<b>Yes.</b> ${o[good][2]}` : `<b>Not quite.</b> ${o[picks[c]][2]}<br><b>Why the other is right:</b> ${o[good][2]}`;
      });
      root.querySelector('.done').hidden = false;
      actions.innerHTML = `<button class="btn main" data-again>${againLabel}</button><a class="btn" data-home href="${backUrl.split('?')[0]}">Home</a><a class="btn quiet" href="${backUrl}">Other games</a><button class="btn quiet" data-done>${doneLabel}</button>`;
      actions.querySelector('[data-again]').onclick = onAgain;
      wire();
    };
    wire();
    if (sent) { reveal(); return; }
    root.querySelector('[data-n="1"]').onclick = () => {
      const empty = boxes.filter((_, c) => picks[c] === undefined);
      if (empty.length) {
        empty.forEach((box) => { box.querySelector('.because').innerHTML = '<b>Choose an answer here first.</b>'; });
        empty[0].scrollIntoView({ block: 'center' });
        return;
      }
      sent = true; learned = true; reveal();
      root.scrollTop = 0; root.querySelector('h1').focus({ preventScroll: true });
    };
  }
  draw();
}
