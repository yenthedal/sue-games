/** Sounds are made in the browser, so there are no audio files to load. */
import { settings } from './settings.js';
let ctx = null;
const live = () => {
  if (settings.muted) return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ||= new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};
function envelope(c, gain, dur, at) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  g.connect(c.destination);
  return g;
}
export function tone({ f = 440, to = f, dur = 0.15, type = 'sine', gain = 0.12, wait = 0 }) {
  const c = live(); if (!c) return;
  const at = c.currentTime + wait;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + dur);
  o.connect(envelope(c, gain, dur, at));
  o.start(at); o.stop(at + dur + 0.05);
}
export function noise({ f = 800, to = f, q = 1, dur = 0.12, type = 'bandpass', gain = 0.2, wait = 0 }) {
  const c = live(); if (!c) return;
  const at = c.currentTime + wait;
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = buf;
  const filt = c.createBiquadFilter();
  filt.type = type; filt.Q.value = q;
  filt.frequency.setValueAtTime(f, at);
  filt.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + dur);
  s.connect(filt); filt.connect(envelope(c, gain, dur, at));
  s.start(at);
}
