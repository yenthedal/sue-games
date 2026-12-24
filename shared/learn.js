/**
 * The learning pages after a game: the idea, how it really works, facts with sources, and a self-check.
 * learn = { about, picture, caption, points: [[term, text]], link: [[in the game, on a real street]],
 *           facts: [{ text, name, url }], checks: [{ q, options: [[text, right, why]] }], can: [text] }
 */
const TITLES = ['What was this about?', 'How it really works', 'Facts to remember', 'Check yourself'];

export function showLearn(root, learn, { onDone, doneLabel = 'Back to the result', backUrl }) {
  let at = 0;
  const parts = [
    () => `<p class="why">${learn.about}</p><figure class="figure">${learn.picture}<figcaption>${learn.caption}</figcaption></figure>`,
    () => `<dl class="terms">${learn.points.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <h2>From the game to the street</h2><table class="link"><thead><tr><th>In the game</th><th>In real work</th></tr></thead><tbody>${learn.link.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`,
    () => `<ul class="sourced">${learn.facts.map((f) => `<li><p>${f.text}</p><a href="${f.url}" target="_blank" rel="noopener noreferrer">Source: ${f.name}</a></li>`).join('')}</ul>${learn.factNote ? `<p class="small">${learn.factNote}</p>` : ''}`,
    () => `${learn.checks.map((c, i) => `<fieldset class="check" data-c="${i}"><legend>${c.q}</legend>${c.options.map(([t], j) => `<button data-o="${j}">${t}</button>`).join('')}<p class="because" role="status"></p></fieldset>`).join('')}
      <h2>You can now</h2><ul class="can">${learn.can.map((x) => `<li>${x}</li>`).join('')}</ul>`,
  ];
  function draw() {
    const last = at === parts.length - 1;
    root.innerHTML = `<section class="result learn"><p class="where">${at + 1} of ${parts.length}</p><h1 tabindex="-1">${TITLES[at]}</h1>${parts[at]()}
      <div class="actions"><button class="btn main" data-n="1">${last ? doneLabel : `Next: ${TITLES[at + 1].toLowerCase()}`}</button>${at ? '<button class="btn quiet" data-n="-1">Back</button>' : ''}${last ? `<a class="btn quiet" href="${backUrl}">Other games</a>` : ''}</div></section>`;
    root.querySelectorAll('[data-n]').forEach((b) => { b.onclick = () => { at += Number(b.dataset.n); if (at >= parts.length) onDone(); else draw(); }; });
    root.querySelectorAll('.check').forEach((box) => { box.onclick = (e) => {
      const b = e.target.closest('[data-o]'); if (!b) return;
      const [, right, why] = learn.checks[box.dataset.c].options[b.dataset.o];
      box.querySelectorAll('[data-o]').forEach((x) => x.classList.toggle('picked', x === b));
      box.querySelector('.because').innerHTML = `<b>${right ? 'Yes.' : 'Not quite.'}</b> ${why}`;
    }; });
    root.scrollTop = 0; root.querySelector('h1').focus({ preventScroll: true });
  }
  draw();
}
