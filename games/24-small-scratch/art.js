/** Dusk, red laterite, wet clay. Seen from inside the trench. 800 x 600, with everything that matters in the middle 380 x 390. */
import { rng } from '../../shared/random.js';

function soilMarks() {
  const r = rng(11); let out = '';
  for (let i = 0; i < 90; i++) {
    const x = r() * 800, y = 190 + r() * 330, w = 10 + r() * 34;
    out += `<path d="M${x} ${y}q${w / 2} ${r() * 8 - 4} ${w} ${r() * 6}" stroke="${r() < 0.5 ? '#5e1f12' : '#b1492b'}" stroke-width="${1.5 + r() * 3}" fill="none"/>`;
    if (i % 5 === 0) out += `<path d="M${x} ${y}l9-7 12 3 3 9-11 6-12-3z" fill="${r() < 0.5 ? '#c98a62' : '#6b3a2a'}" stroke="#2a100a" stroke-width="1.500"/>`;
  }
  for (let i = 0; i < 7; i++) out += `<path d="M${170 + i * 70} 196q${10 - r() * 22} 30 ${r() * 22 - 8} ${46 + r() * 26}t${r() * 18 - 9} 30" stroke="#d9a77a" stroke-width="${2 + r() * 2}" fill="none"/>`; // roots
  return out;
}

export function sceneSvg(id) {
  return `<svg class="pov" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <filter id="mud${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .06" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .03  0 0 0 0 .02  0 0 0 1.500 -.55"/><feComposite in2="SourceGraphic" operator="in"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge></filter>
    <linearGradient id="dusk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46405a"/><stop offset=".62" stop-color="#d9713a"/><stop offset="1" stop-color="#f6b65a"/></linearGradient>
    <linearGradient id="pipe${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1a1c"/><stop offset=".22" stop-color="#6b6a70"/><stop offset=".4" stop-color="#2e2d31"/><stop offset="1" stop-color="#0c0b0c"/></linearGradient>
  </defs>
  <g class="cam">
    <path d="M0 0h800v200H0z" fill="url(#dusk${id})"/>
    <path d="M0 176v-60h60V92h70v30h44V84h58v40h40v52zM560 176v-46h50v-34h64v26h50v-38h76v92z" fill="#2c2233"/>
    <path d="M94 116h12v12H94zM196 98h12v12h-12zM628 110h12v12h-12zM748 98h12v12h-12z" fill="#ffd76b"/>
    <g class="truck"><path d="M330 92h150v78H330z" fill="#d4931b" stroke="#1a0f0c" stroke-width="4"/><path d="M340 102h130v44H340z" fill="#a8301c" stroke="#1a0f0c" stroke-width="3"/><path d="M352 124l18-12 18 12-18 12zM422 124l18-12 18 12-18 12z" fill="#f4e3c8"/><circle cx="405" cy="124" r="13" fill="#1c6e6a" stroke="#f4e3c8" stroke-width="3"/><path d="M326 92c30-26 50-12 70-24 26-10 60 0 88 24z" fill="#6e2a19" stroke="#1a0f0c" stroke-width="3"/><path d="M344 154h18v9h-18zM448 154h18v9h-18z" fill="#ff5338"/><path d="M346 170h30v16h-30zM434 170h30v16h-30z" fill="#120b09"/></g>
    <g class="post"><path d="M560 98h13v88h-13z" fill="#e9dcc0" stroke="#1a0f0c" stroke-width="3"/><path d="M546 92h42v30h-42z" fill="#f2b90f" stroke="#1a0f0c" stroke-width="3"/><path d="M552 101h30M552 108h22M552 115h26" stroke="#1a0f0c" stroke-width="3"/></g>
    <path d="M0 178c140-12 250 6 400-2s280-8 400 4v60H0z" fill="#3a2a26" stroke="#1a0f0c" stroke-width="3"/><path d="M0 196c140-10 250 8 400 0s280-6 400 4v14H0z" fill="#8d7f72"/>
    <g class="boots"><path d="M236 116h26l3 50 22 12v10h-52z" fill="#5b3c22" stroke="#1a0f0c" stroke-width="3"/><path d="M270 118h25l4 50 22 12v10h-51z" fill="#6b4729" stroke="#1a0f0c" stroke-width="3"/><path d="M238 128h24M273 130h24M234 184h54M270 187h52" stroke="#1a0f0c" stroke-width="4"/><path d="M233 60h32v60h-30zM268 60h31v62h-30z" fill="#3b4a5c" stroke="#1a0f0c" stroke-width="3"/></g>
    <g filter="url(#mud${id})"><path d="M0 206c140-10 250 8 400 0s280-6 400 4v400H0z" fill="#8f3420"/><path d="M0 372c220-12 580 14 800-6v240H0z" fill="#6f2616"/></g>
    ${soilMarks()}
    <path d="M0 200l150 60v350H0zM800 200L650 262v350h150z" fill="#3d150d" opacity=".78"/>
    <g class="pipe"><path d="M150 296h500v84H150z" fill="url(#pipe${id})"/><path d="M150 296h500M150 380h500" stroke="#0a0606" stroke-width="4"/><path d="M196 296c16 26 16 58 0 84M590 296c16 26 16 58 0 84" stroke="#0a0606" stroke-width="5" fill="none"/><path d="M140 292c30 14 50-8 76 4M590 384c24-10 44 8 70-4" stroke="#8f3420" stroke-width="16" stroke-linecap="round"/></g>
    <g class="scratch"><path d="M352 352c24-16 60-14 98-34" stroke="#080505" stroke-width="13" stroke-linecap="round"/><path d="M354 350c24-16 58-14 94-32" stroke="#d2cfc8" stroke-width="5" stroke-linecap="round"/><path d="M362 353c20-10 44-9 62-15" stroke="#f1efe9" stroke-width="2"/><path d="M344 358l-9 6M452 312l10-6M399 328l3-11" stroke="#d2cfc8" stroke-width="3"/></g>
    <g class="tape" opacity="0"><path d="M348 292h108l4 92H344z" fill="#b9b4a6" stroke="#1a0f0c" stroke-width="3"/><path d="M372 292l-3 92M400 292v92M430 292l3 92" stroke="#827d72" stroke-width="3"/></g>
    <g class="fill"><path d="M150 420c60-120 130-60 190-126 40-26 90-16 126 4 60 50 120 20 190 122v200H150z" fill="#7d2b19" stroke="#2a100a" stroke-width="4"/><path d="M260 392l16-12 20 8-4 16-24 2zM380 340l18-12 22 10-8 18-26 0zM496 388l14-12 22 6-2 16-26 4z" fill="#a34f31" stroke="#2a100a" stroke-width="2"/></g>
    <g class="board"><path d="M300 150v64M500 150v64" stroke="#1a0f0c" stroke-width="13"/><path d="M280 128h240v52H280z" fill="#f2b90f" stroke="#1a0f0c" stroke-width="5"/><path d="M280 180l40-52h34l-40 52zM446 180l40-52h34l-40 52z" fill="#1a0f0c"/><path d="M356 134h88v40h-88z" fill="#c42b18" stroke="#1a0f0c" stroke-width="3"/><text x="400" y="164" text-anchor="middle" font-family="Khand" font-weight="700" font-size="31" fill="#fff3dc">STOP</text></g>
  </g>
  <g class="hands"><path d="M392 640l22-160" stroke="#1a0f0c" stroke-width="26" stroke-linecap="round"/><path d="M392 640l22-160" stroke="#9a6632" stroke-width="18" stroke-linecap="round"/><path d="M384 468l70 10 2-58c0-24-22-44-34-52-14 6-38 22-40 44z" fill="#8b9296" stroke="#1a0f0c" stroke-width="5" stroke-linejoin="round"/><path d="M392 436l56 8" stroke="#c9ced0" stroke-width="4"/><path d="M394 404c4-12 14-20 24-26 10 8 26 22 28 34-16 6-36 0-52-8z" fill="#8f3420"/>
    <path d="M250 640c10-50 50-90 112-96 24-6 60 0 58 16s-22 16-34 16c24 2 30 10 26 20s-20 10-32 10l-30 44z" fill="#d2632a" stroke="#1a0f0c" stroke-width="5" stroke-linejoin="round"/><path d="M366 558l24 2M362 578l28 0" stroke="#1a0f0c" stroke-width="4"/>
    <path d="M560 640c-14-60-54-112-112-122-28-4-52 2-50 16s22 14 32 14c-22 4-28 14-22 24s22 8 32 6l34 62z" fill="#d2632a" stroke="#1a0f0c" stroke-width="5" stroke-linejoin="round"/><path d="M430 532l-22 4M440 556l-26 4" stroke="#1a0f0c" stroke-width="4"/></g>
  </svg>`;
}

export const TOOL_ART = {
  phone: '<path d="M19 5h26v54H19z" fill="#23303a" stroke="#0a0606" stroke-width="3"/><path d="M23 12h18v36H23z" fill="#9fd0c4"/><path d="M29 53h6" stroke="#f4e3c8" stroke-width="3"/><path d="M27 22h10M27 28h7" stroke="#23303a" stroke-width="2.500"/>',
  board: '<path d="M14 26v34M50 26v34" stroke="#0a0606" stroke-width="5"/><path d="M6 12h52v22H6z" fill="#f2b90f" stroke="#0a0606" stroke-width="3"/><path d="M8 34l16-22h11L19 34zM34 34l16-22h8v3L44 34z" fill="#0a0606"/>',
  tape: '<circle cx="30" cy="32" r="23" fill="#b9b4a6" stroke="#0a0606" stroke-width="3"/><circle cx="30" cy="32" r="10" fill="#5a2415" stroke="#0a0606" stroke-width="3"/><path d="M50 43l11 12-14 3-7-6" fill="#d8d3c4" stroke="#0a0606" stroke-width="3"/>',
  spade: '<path d="M44 4L27 36" stroke="#0a0606" stroke-width="8"/><path d="M44 4L27 36" stroke="#9a6632" stroke-width="4.500"/><path d="M36 2l15 7" stroke="#0a0606" stroke-width="6" stroke-linecap="round"/><path d="M20 30l18 9-6 15c-4 7-14 8-20 7 -2-6-2-13 2-18z" fill="#7d8488" stroke="#0a0606" stroke-width="3"/>',
};
