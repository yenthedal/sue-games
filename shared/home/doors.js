/** Six doors on one street. Each drawing is 200 x 260 with the ground line at y = 246. */
const L = '#23170f';
const planks = (x, y, w, h, n) => Array.from({ length: n - 1 }, (_, i) => `M${x + (w / n) * (i + 1)} ${y}v${h}`).join('');
const marigolds = Array.from({ length: 19 }, (_, i) => {
  const a = i / 18, x = 30 + a * 140, y = 44 + Math.sin(a * Math.PI * 3) ** 2 * 15;
  return `<circle cx="${x}" cy="${y}" r="7" fill="${i % 3 ? '#f08a12' : '#f7c325'}" stroke="${L}"/><path d="M${x - 3} ${y}h6M${x} ${y - 3}v6" stroke="#b4490f"/>`;
}).join('');
const pair = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g><g transform="translate(${x + 19} ${y + 2})">${body}</g>`;

/* leaf(): the part that swings open. */
const ART = {
  1: { // painted wooden door, marigold string, hopscotch in chalk
    frame: '<path d="M26 30h148v216H26z" fill="#7c3a1d"/>',
    leaf: `<path d="M38 42h124v204H38z" fill="#1b7f93"/><path d="${planks(38, 42, 124, 204, 5)}" stroke="#0f5262" stroke-width="2"/>
      <path d="M38 88h124v14H38zM38 190h124v14H38z" fill="#125f70"/><circle cx="148" cy="150" r="6" fill="#f3c33b"/>
      <g fill="none" stroke="#f6efdc" stroke-width="3" stroke-linecap="round" opacity=".92"><path d="M64 178c-8-14 4-30 18-26s16 24 2 30-14-8-6-14"/><path d="M104 120l6 14 15 1-12 9 4 15-13-8-13 8 4-15-12-9 15-1z"/></g>`,
    front: `${marigolds}<g fill="none" stroke="#fff6df" stroke-width="2.500"><path d="M70 249l-7 9h74l-7-9zM95 249l-2 9"/></g><circle cx="176" cy="238" r="9" fill="#d8402a" stroke="${L}" stroke-width="2"/><path d="M168 235c5 4 11 4 16 0" stroke="#fff" stroke-width="2" fill="none"/>`,
  },
  2: { // timber hoarding with peep holes that show the pipes behind
    frame: '<path d="M24 34h152v212H24z" fill="#51606a"/>',
    leaf: `<path d="M32 42h136v204H32z" fill="#c9b48a"/><path d="${planks(32, 42, 136, 204, 6)}" stroke="#7b6846" stroke-width="2.500"/>
      <path d="M32 66h136v12H32zM32 212h136v12H32z" fill="#a8925f" stroke="#7b6846"/>
      <g stroke="${L}" stroke-width="4"><circle cx="78" cy="124" r="25" fill="#4d2f1c"/><circle cx="131" cy="164" r="17" fill="#4d2f1c"/></g>
      <path d="M56 131c16-5 28-5 44 0" stroke="#e0a22b" stroke-width="9" fill="none"/><path d="M69 104l5 40" stroke="#8fb3bd" stroke-width="6"/><path d="M117 170l29-9" stroke="#d2562f" stroke-width="8"/>
      <g stroke="#f4ecd2" stroke-width="3" fill="none"><path d="M50 188c14-24 30-24 44 0M56 198c12-20 20-20 32 0"/></g><circle cx="156" cy="146" r="5" fill="${L}"/>`,
    front: '',
  },
  3: { // corrugated site gate, barrier board, lamp
    frame: '<path d="M18 40h12v206H18zM170 40h12v206h-12z" fill="#e7b21c" stroke="#23170f" stroke-width="2"/>',
    leaf: `<path d="M30 52h140v194H30z" fill="#8f9b9b"/><path d="${planks(30, 52, 140, 194, 20)}" stroke="#66716f" stroke-width="3"/>
      <path d="M40 246c8-30 20-34 34-30s30 8 44 30zM142 60l16 40-10 30z" fill="#a0532b" opacity=".6"/>
      <path d="M99 52v194" stroke="${L}" stroke-width="3"/><path d="M88 146h24v16H88z" fill="#3c3a38" stroke="${L}"/>`,
    front: `<g stroke="${L}" stroke-width="2"><path d="M12 188h176v26H12z" fill="#f2c21d"/><path d="M12 214l26-26h20l-26 26zM58 214l26-26h20l-26 26zM104 214l26-26h20l-26 26zM150 214l26-26h12v8l-18 18z" fill="${L}"/><path d="M24 214v34M176 214v34" stroke-width="7"/><path d="M92 172h16v16H92z" fill="#e0431f"/><path d="M95 166h10v6H95z" fill="${L}"/></g>`,
  },
  4: { // carved front door with everyone's shoes outside
    frame: '<path d="M30 246V84c0-66 140-66 140 0v162z" fill="#f0e2c2" stroke="#23170f" stroke-width="2"/>',
    leaf: `<path d="M44 246V92c0-50 112-50 112 0v154z" fill="#7a2f22"/><path d="M100 56v190" stroke="${L}" stroke-width="3"/>
      <g fill="#93402e" stroke="#4d170f" stroke-width="2"><path d="M54 104h36v44H54zM110 104h36v44h-36zM54 160h36v62H54zM110 160h36v62h-36z"/></g>
      <g fill="none" stroke="#dba443" stroke-width="3"><circle cx="90" cy="153" r="6"/><circle cx="110" cy="153" r="6"/></g><path d="M62 82c10-14 26-17 38-17s28 3 38 17" stroke="#dba443" stroke-width="3" fill="none"/>`,
    front: `<path d="M20 240h160v14H20z" fill="#b9ab90" stroke="${L}" stroke-width="1.500"/><g stroke="${L}" stroke-width="1.700">
      ${pair(26, 214, '<path d="M2 0h11v22l6 5v6H1z" fill="#e2b21f"/><path d="M1 28h18" />')}
      ${pair(72, 236, '<path d="M0 9c0-9 13-9 15 0v3H0z" fill="#27201c"/>')}
      ${pair(110, 238, '<path d="M0 8c1-8 15-8 16 0v2H0z" fill="#3b7fa6"/><path d="M3 7l5-6 5 6" fill="none" stroke-width="2.500"/>')}
      ${pair(148, 238, '<path d="M0 8c3-9 15-9 18-1l-4 2-3-3-3 4z" fill="#c23a50"/>')}</g>`,
  },
  5: { // a plain closed door and a lamp
    frame: '<path d="M40 44h120v202H40z" fill="#3b4145"/>',
    leaf: `<path d="M50 54h100v192H50z" fill="#6d757a"/><path d="M62 68h76v72H62zM62 154h76v78H62z" fill="none" stroke="#525a5f" stroke-width="3"/><path d="M136 146v14" stroke="#23282b" stroke-width="5"/>`,
    front: '<path d="M176 92v154" stroke="#23282b" stroke-width="4"/><path d="M168 92h16l-3-18h-10z" fill="#e8dfc4" stroke="#23282b" stroke-width="2"/>',
  },
  6: { // well kept teak door, clean step, tulsi pots
    frame: '<path d="M32 32h136v214H32z" fill="#e9e3cf" stroke="#23170f" stroke-width="2"/>',
    leaf: `<path d="M44 44h112v202H44z" fill="#9a5b26"/><path d="M100 44v202" stroke="${L}" stroke-width="2.500"/>
      <g fill="none" stroke="#6b3a12" stroke-width="3"><path d="M54 56h36v52H54zM110 56h36v52h-36zM54 120h36v52H54zM110 120h36v52h-36zM54 184h36v52H54zM110 184h36v52h-36z"/></g>
      <g fill="#e2b04a" stroke="${L}"><circle cx="72" cy="82" r="7"/><circle cx="128" cy="82" r="7"/><circle cx="72" cy="210" r="7"/><circle cx="128" cy="210" r="7"/><path d="M92 134h5v26h-5zM103 134h5v26h-5z"/></g>`,
    front: `<path d="M24 240h152v14H24z" fill="#d8d0bb" stroke="${L}" stroke-width="1.500"/><g stroke="${L}" stroke-width="1.700">${[8, 166].map((x) => `<g transform="translate(${x} 204)"><path d="M0 24h28l-4 26H4z" fill="#b8512c"/><path d="M14 24C4 16-6 8 2-4c4 4 8 4 10-6 6 6 6 12 10 12 10 4 6 16-8 22z" fill="#467a3a"/></g>`).join('')}</g>`,
  },
};

export function doorSvg(n) {
  const a = ART[n];
  return `<svg viewBox="0 0 200 260" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
    <path d="M-400 246h1000v20H-400z" fill="var(--pave)"/><path d="M-400 246h1000" stroke="${L}" stroke-width="2"/>
    ${a.frame}<path d="M46 60h108v186H46z" fill="#1a110b"/><g class="leaf" stroke="${L}" stroke-width="0">${a.leaf}</g>${a.front}</svg>`;
}

/** The ground under the pavement: one long cut with pipes and cables in it. */
export const groundSvg = `<svg viewBox="0 0 1200 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
  <path d="M0 0h1200v110H0z" fill="#8d4f2a"/><path d="M0 0h1200v16H0z" fill="#3f3b38"/><path d="M0 16h1200v12H0z" fill="#a69a86"/>
  <path d="M0 78c200-14 330 10 560-2s420-8 640 4v30H0z" fill="#6f3a1f"/>
  <path d="M0 48h380l26 18h420l20-14h354" stroke="#23170f" stroke-width="15" fill="none"/><path d="M0 48h380l26 18h420l20-14h354" stroke="#2d6f86" stroke-width="10" fill="none"/>
  <path d="M0 90h700l30-20h470" stroke="#23170f" stroke-width="10" fill="none"/><path d="M0 90h700l30-20h470" stroke="#e2a828" stroke-width="6" fill="none"/>
  <path d="M0 36c300 8 500-6 800 2s300 0 400 0" stroke="#16100c" stroke-width="4" fill="none"/>
  <g fill="#c79a6a" stroke="#23170f">${[60, 215, 470, 655, 905, 1040, 1150].map((x, i) => `<path d="M${x} ${82 + (i % 3) * 8}l12-7 12 5-3 10-15 2z"/>`).join('')}</g></svg>`;
