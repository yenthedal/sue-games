/** A small street drawing for "See later". Colours come from CSS variables, so each game's street looks its own. */
export function streetSvg({ patches = 0, cracks = 0, wet = false, dark = false, barrier = false, trees = 2, shut = 0, sag = false } = {}) {
  const shops = [10, 92, 174, 256].map((x, i) => {
    const closed = i < shut;
    return `<g transform="translate(${x} ${22 + (i % 2) * 8})">
      <rect width="74" height="${88 - (i % 2) * 8}" fill="var(--st-wall${i % 2 ? 2 : 1})" stroke="var(--st-line)" stroke-width="1.5"/>
      <path d="M-3 30h80l-5 13H2z" fill="var(--st-awning)" stroke="var(--st-line)" stroke-width="1.5"/>
      <rect x="9" y="47" width="56" height="${41 - (i % 2) * 8}" fill="${closed ? 'var(--st-shut)' : dark ? 'var(--st-line)' : 'var(--st-lit)'}" stroke="var(--st-line)"/>
      ${closed ? '<path d="M9 54h56M9 61h56M9 68h56M9 75h56" stroke="var(--st-line)"/>' : '<path d="M14 68h46" stroke="var(--st-line)" stroke-width="3"/>'}
      <rect x="14" y="8" width="16" height="14" fill="${dark ? 'var(--st-line)' : 'var(--st-lit)'}" stroke="var(--st-line)"/><rect x="44" y="8" width="16" height="14" fill="${dark ? 'var(--st-line)' : 'var(--st-lit)'}" stroke="var(--st-line)"/>
    </g>`;
  }).join('');
  const tree = [87, 250, 168].slice(0, trees).map((x) => `<path d="M${x} 118V84" stroke="var(--st-trunk)" stroke-width="5"/><path d="M${x} 88c-17 2-20-13-10-18-2-13 17-16 21-4 13 1 11 21-11 22z" fill="var(--st-leaf)" stroke="var(--st-line)"/>`).join('');
  const patch = Array.from({ length: patches }, (_, i) => { const x = 22 + ((i * 67) % 270); return `<path d="M${x} 126l${26 + (i % 3) * 7}-1 3 15-${30 + (i % 3) * 7} 2z" fill="var(--st-patch)" stroke="var(--st-line)" stroke-dasharray="3 2"/>`; }).join('');
  const crack = Array.from({ length: cracks }, (_, i) => `<path d="M${40 + i * 71} 122l8 7-5 6 10 9" fill="none" stroke="var(--st-line)" stroke-width="1.6"/>`).join('');
  return `<svg class="street" viewBox="0 0 340 176" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect width="340" height="176" fill="var(--st-sky)"/>${shops}${tree}
    <path d="M0 116h340v34H0z" fill="var(--st-road)"/><path d="M0 116h340" stroke="var(--st-line)" stroke-width="2"/>
    <path d="M0 150h340v26H0z" fill="var(--st-soil)"/>
    <path d="M0 163h${sag ? '130l20 7 20-7h170' : '340'}" stroke="var(--st-pipe)" stroke-width="7" fill="none"/>
    ${patch}${crack}
    ${wet ? '<path d="M120 134c22-10 74-8 88 1 9 8-20 13-46 12s-54-4-42-13z" fill="var(--st-wet)" stroke="var(--st-line)"/><path d="M160 158c-2-12 2-18 5-26" stroke="var(--st-wet)" stroke-width="4" fill="none"/>' : ''}
    ${barrier ? '<g stroke="var(--st-line)" stroke-width="1.5"><path d="M212 108v30M262 108v30" stroke-width="4"/><path d="M206 110h62v11h-62z" fill="var(--st-lit)"/><path d="M212 121l9-11M230 121l9-11M248 121l9-11" stroke-width="5"/></g>' : ''}
  </svg>`;
}
