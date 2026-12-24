/** Result screen: what happened, why, four meters, and the same street later. */
import { streetSvg } from './street.js';
import { showLearn, hasLearned } from './learn.js';

const METERS = [['cost', 'Cost'], ['time', 'Time'], ['safety', 'Safety'], ['trust', 'Public trust']];
export const meterWord = (v) => (v >= 4 ? 'good' : v >= 2 ? 'fair' : 'bad');

export const metersHtml = (m) => `<dl class="meters">${METERS.map(([k, name]) => {
  const v = Math.max(0, Math.min(5, Math.round(m[k])));
  return `<div class="meter m-${meterWord(v)}"><dt>${name}</dt><dd><span class="bar" aria-hidden="true">${'<i class="on"></i>'.repeat(v)}${'<i></i>'.repeat(5 - v)}</span><b>${meterWord(v)}</b></dd></div>`;
}).join('')}</dl><p class="small">A fuller bar is better. These are game values, made up for play.</p>`;

/**
 * result: { headline, why, facts: [text], meters, later: [{ when, text, street }] }
 * actions: { againLabel, onAgain, backUrl, learn }. learn is described in learn.js
 */
export function showResult(root, result, { againLabel, onAgain, backUrl, learn }) {
  const again = () => showResult(root, result, { againLabel, onAgain, backUrl, learn });
  const locked = learn && !hasLearned(); // learning comes before a replay
  const facts = (result.facts || []).map((f) => `<li>${f}</li>`).join('');
  root.innerHTML = `<section class="result" aria-labelledby="res-h">
    <h1 id="res-h" tabindex="-1">${result.headline}</h1>
    <p class="why">${result.why}</p>
    ${facts ? `<ul class="facts">${facts}</ul>` : ''}
    ${result.meters ? metersHtml(result.meters) : ''}
    <div class="actions">
      ${locked ? '<button class="btn main" data-a="learn">Next: what was this about?</button>' : `<button class="btn main" data-a="again">${againLabel}</button>`}
      ${result.later ? '<button class="btn" data-a="later">See later</button>' : ''}
      ${locked ? '' : `${learn ? '<button class="btn" data-a="learn">Read the learning steps again</button>' : ''}<a class="btn" href="${backUrl.split('?')[0]}">Home</a><a class="btn quiet" href="${backUrl}">Other games</a>`}
    </div>
  </section>`;
  root.querySelector('[data-a=again]')?.addEventListener('click', onAgain);
  root.querySelector('[data-a=later]')?.addEventListener('click', () => showLater(root, result, again));
  root.querySelector('[data-a=learn]')?.addEventListener('click', () => showLearn(root, learn, { onDone: again, onAgain, againLabel, backUrl }));
  root.querySelector('h1').focus({ preventScroll: true });
}

function showLater(root, result, onBack) {
  let i = 0;
  const draw = () => {
    const l = result.later[i];
    const last = i === result.later.length - 1;
    root.innerHTML = `<section class="result later">
      <h1 tabindex="-1">${l.when}</h1>
      <div class="street-box">${streetSvg(l.street)}</div>
      <p class="why" aria-live="polite">${l.text}</p>
      <ol class="steps" aria-hidden="true">${result.later.map((x, j) => `<li class="${j === i ? 'on' : ''}">${x.when}</li>`).join('')}</ol>
      <div class="actions"><button class="btn main" data-a="next">${last ? 'Back to the result' : `Move on to ${result.later[i + 1].when.toLowerCase()}`}</button></div>
      <p class="small">A story to think with, not a forecast.</p></section>`;
    root.querySelector('[data-a=next]').onclick = () => { if (last) onBack(); else { i += 1; draw(); } };
    root.querySelector('h1').focus({ preventScroll: true });
  };
  draw();
}
