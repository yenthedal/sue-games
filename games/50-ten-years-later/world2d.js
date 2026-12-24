/** The same street, flat, for devices that cannot run 3D. */
import { streetSvg } from '../../shared/street.js';
export function createWorld() {
  const el = document.createElement('div'); el.className = 'world flat'; let last = '', next = '';
  return {
    el, flat: true,
    set(s, picks, view) {
      const lane = picks.space === undefined ? '' : picks.space ? 'M0 84h340' : 'M0 40c40 0 40-24 80-22s40 50 90 48 60-52 130-26';
      const knots = Array.from({ length: Math.min(5, s.tangle) }, (_, i) => `<path d="M${i * 62} ${14 + i * 5}c40 80 60-30 110 ${50 - i * 6}" stroke="${['#3a302a', '#7d5a8a'][i % 2]}" stroke-width="4"/>`).join('');
      const ground = `<svg class="cut" viewBox="0 0 340 104" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><path d="M0 0h340v104H0z" fill="#a9744a"/>${view.open > 0.5 || view.lift > 0.9 ? `<g fill="none"><path d="M0 22h340" stroke="#3f7f94" stroke-width="9"/><path d="M0 56h340" stroke="#e0a63a" stroke-width="11"/><path d="${lane}" stroke="#cf5a3c" stroke-width="10"/>${picks.look || view.lift > 0.9 ? '<path d="M0 72c90-8 160 8 340 0" stroke="#d8d2c2" stroke-width="6"/>' : ''}${knots}</g>${picks.record ? [50, 160, 270].map((x) => `<path d="M${x} 76h24v16h-24z" fill="#fff7e6" stroke="#3a302a"/>`).join('') : ''}` : '<path d="M20 30l12-6 9 7M120 70l12-6 9 7M240 40l12-6 9 7" stroke="#7e5436" stroke-width="3" fill="none"/>'}</svg>`;
      next = `<div style="transform:translateY(${view.lift > 0.9 ? -10 : 0}px)">${streetSvg({ ...s, barrier: s.closed, trees: s.trees > 1.3 ? 3 : s.trees > 0.7 ? 2 : 1 })}</div>${ground}`;
    },
    frame() { if (next !== last) { el.innerHTML = next; last = next; } },
  };
}
