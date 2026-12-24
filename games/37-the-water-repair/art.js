/** Charcoal on grey paper, one muted blue. 800 x 520, main things in the middle 380. */
import { rng } from '../../shared/random.js';
const C = '#2a2a29';
let n = 0;

function hatch(x0, x1, y0, y1, count, seed) {
  const r = rng(seed); let d = '';
  for (let i = 0; i < count; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), l = 10 + r() * 34; d += `M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * 0.5).toFixed(0)} ${l.toFixed(0)}`; }
  return d;
}
const house = (x, w, h, k) => `<path d="M${x} 210v-${h}h${w}v${h}M${x - 4} ${210 - h}h${w + 8}M${x + 10} ${226 - h}h${w * 0.3}v24h-${w * 0.3}zM${x + w * 0.56} ${226 - h}h${w * 0.3}v24h-${w * 0.3}zM${x + w * 0.34} 210v-38h20v38"/><path d="${hatch(x + 4, x + w - 2, 212 - h, 176, k, x)}" stroke-width="1.300" opacity=".55"/>`;

/** opts.reveal: draw the pipes. opts.change: 'before' | 'call' | 'hand' */
export function scene({ reveal = false, change = null } = {}) {
  const id = `c${n++}`;
  return `<svg class="scene${reveal ? ' reveal' : ''}" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${reveal ? 'The street cut open. A gas pipe lies just above the water pipe.' : 'A street with water running from a crack. The ground below is not drawn.'}">
  <defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3" result="g"/><feDisplacementMap in="SourceGraphic" in2="g" scale="3.500" result="d"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 3.700" result="holes"/><feComposite in="d" in2="holes" operator="in"/></filter></defs>
  <path d="M0 0h800v520H0z" fill="#d6d3cc"/>
  <path d="M0 236h800v284H0z" fill="${reveal ? '#b5afa4' : '#c4c0b7'}"/>
  <g filter="url(#${id})" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round">
    ${reveal ? `<path d="${hatch(20, 800, 262, 490, 190, 8)}" stroke-width="1.500" opacity=".5"/>
      <g class="pipes"><path d="M0 402h800" stroke="#4d6f86" stroke-width="40" stroke-linecap="butt"/><path d="M0 381h800M0 423h800"/><path d="M0 336h800" stroke="#e6e2d8" stroke-width="24" stroke-linecap="butt"/><path d="M0 323h800M0 349h800M250 323v26M560 323v26"/><path d="M404 380l8 14-10 8 9 18" stroke="#e6e2d8" stroke-width="4"/></g>
      ${change === 'hand' ? '<path d="M352 238c4 40 10 74 20 82h52c10-10 14-44 18-82z" fill="#d6d3cc"/><path d="M352 238c4 40 10 74 20 82h52c10-10 14-44 18-82"/>' : ''}`
    : `<path d="${hatch(10, 800, 262, 500, 70, 5)}" stroke-width="1.300" opacity=".22"/>`}
    <g class="lid">
      ${house(-20, 96, 118, 26)}${house(92, 84, 148, 40)}${house(196, 104, 104, 22)}${house(318, 88, 136, 44)}${house(620, 92, 120, 26)}${house(726, 90, 150, 30)}
      <path d="M0 212h800v26H0z" fill="#8d8a84" stroke="none"/><path d="M0 212h800M0 238h800" stroke-width="4"/>
      <path d="M384 214l14 8-8 6 16 10" stroke="#d6d3cc" stroke-width="4"/>
      ${change === 'call' || change === 'before' ? '' : '<path d="M398 212c-30-6-96-2-150 6 40 8 120 8 172 4s60-8-22-10z" fill="#7f9fb3" stroke="#4d6f86" stroke-width="2"/><path d="M398 210c-3-14-10-20-18-22M402 210c2-18 9-24 18-25" stroke="#4d6f86"/>'}
      ${change === 'call' ? `<g stroke-width="4">${[250, 330, 410, 490].map((x) => `<path d="M${x} 212v-34h26l-6 8 6 8h-26" fill="#e6e2d8"/>`).join('')}</g>` : ''}
      ${change === 'before' ? '<g><path d="M300 92h200v92H300z" fill="#e6e2d8" stroke-width="4"/><path d="M314 126h172M314 146h172" /><path d="M314 146h172" stroke="#4d6f86" stroke-width="7"/><path d="M340 110v52M430 110v52" stroke-width="1.500"/><path d="M400 184v28" stroke-width="5"/></g>' : ''}
      <g class="digger" ${change === 'before' ? 'opacity="0"' : ''}><path d="M508 210v-14h88v14zM520 196v-46h40l14 22v24zM532 160h20v18h-20zM560 156l-34-62-60 30-8 40M458 164l-18 4-2 24 26-4z" fill="#a19d95"/><path d="M516 203h72" stroke-width="7" stroke-dasharray="3 9"/></g>
    </g>
  </g>
  ${reveal ? '<g font-family="Eczar" font-size="25" font-weight="600" fill="#2a2a29"><text x="306" y="344">gas pipe</text><text x="306" y="411" fill="#f1eee6">water pipe</text></g>' : ''}
  </svg>`;
}

const I = {
  phone: 'M20 6h20v48H20zM26 48h8M46 16l8-4M46 26h9M14 16l-8-4M14 26H5',
  crew: 'M8 38c0-30 44-30 44 0M3 38h54v7H3zM26 15h8v23h-8',
  plan: 'M8 12l14 5 16-5 14 5v36l-14-5-16 5-14-5zM22 17v36M38 12v36M12 32c12-4 26 4 36 0',
};
export const icon = (k) => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${I[k]}" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
