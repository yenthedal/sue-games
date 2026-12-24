import { PHONE, RESULTS, STEPS } from './data.js';

export const newState = (step = 0) => ({
  step, looked: false, photo: false, board: false, taped: false, supervisor: false, owner: false,
  number: !STEPS[step].needNumber, soil: 0, call: null, done: null,
});

/** One action. Returns { state, event }. Nothing works while the phone is ringing, except the spade. */
export function act(s, action) {
  const same = { state: s, event: null };
  if (s.done) return same;
  if (s.call && action !== 'cover') return same;
  switch (action) {
    case 'look': return { state: { ...s, looked: true }, event: 'look' };
    case 'photo': return s.soil > 0.55 ? { state: s, event: 'photoBuried' } : { state: { ...s, photo: true }, event: 'photoOk' };
    case 'board': return s.board ? same : { state: finish({ ...s, board: true }), event: 'board' };
    case 'tape': return s.taped ? same : { state: { ...s, taped: true }, event: 'tape' };
    case 'number': return s.number ? same : { state: { ...s, number: true }, event: 'number' };
    case 'brush': return s.soil > 0.05 ? { state: { ...s, soil: Math.max(0, s.soil - 0.4) }, event: 'brushed' } : same;
    case 'cover': { const soil = Math.min(1, s.soil + 0.34); return { state: finish({ ...s, soil, call: soil >= 1 ? null : s.call, buried: soil >= 1 }), event: 'cover' }; }
    case 'supervisor': return s.supervisor ? same : { state: { ...s, call: { who: 'supervisor', left: PHONE.supervisor.seconds } }, event: 'ring' };
    case 'owner':
      if (s.owner) return same;
      return s.number ? { state: { ...s, call: { who: 'owner', left: PHONE.owner.seconds } }, event: 'ring' } : { state: s, event: 'noNumber' };
    default: return same;
  }
}

/** The round ends early when the matter is settled: told and kept open, or buried by hand. */
function finish(s) {
  if (s.buried) return { ...s, done: 'buried' };
  if (s.owner && s.board) return { ...s, done: 'settled' };
  return s;
}

export function pass(s, dt) {
  if (s.done) return { state: s, event: null };
  let next = s, event = null;
  if (s.call) {
    const left = s.call.left - dt;
    if (left <= 0) { next = finish({ ...s, call: null, [s.call.who]: true }); event = s.call.who; } else next = { ...s, call: { ...s.call, left } };
  }
  const rate = STEPS[s.step].trickle;
  if (rate && !next.board) next = { ...next, soil: Math.min(0.95, next.soil + rate * dt) };
  return { state: next, event };
}

/** What the street is left with. `s.done` is null when the clock ran out. */
export function outcome(s) {
  const closed = s.done === 'buried' || !s.board;
  if (s.owner) return closed ? 'reportedClosed' : 'reported';
  if (s.supervisor) return 'supervisor';
  if (!closed) return 'open';
  if (s.taped) return 'taped';
  return s.done === 'buried' ? 'covered' : 'filled';
}

const METERS = {
  reported: { cost: 4, time: 3, safety: 5, trust: 5 },
  reportedClosed: { cost: 2, time: 2, safety: 4, trust: 4 },
  supervisor: { cost: 3, time: 4, safety: 2, trust: 2 },
  open: { cost: 2, time: 2, safety: 2, trust: 2 },
  taped: { cost: 1, time: 5, safety: 1, trust: 0 },
  covered: { cost: 1, time: 5, safety: 1, trust: 0 },
  filled: { cost: 1, time: 5, safety: 1, trust: 1 },
};
export function summary(s) {
  const o = outcome(s), told = [s.supervisor && 'site supervisor', s.owner && 'pipe owner'].filter(Boolean);
  const facts = [`Told: ${told.length ? told.join(' and ') : 'nobody'}.`, `Trench: ${s.done === 'buried' || !s.board ? 'filled' : 'kept open for a check'}. Photo: ${s.photo ? 'yes' : 'no'}.`];
  return { outcome: o, ...RESULTS[o], meters: METERS[o], facts, later: o === 'reported' ? 'good' : ['reportedClosed', 'supervisor', 'open'].includes(o) ? 'half' : 'bad' };
}
