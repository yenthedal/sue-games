/** The moving hand that shows the first action. x and y are pixels inside its parent. */
const SHAPE = `<svg viewBox="0 0 60 78" width="60" height="78" aria-hidden="true">
<path d="M17 4c4-3 9 0 9 5l1 23c2-3 8-3 9 1 3-3 8-2 9 2 4-2 8 1 8 5l-1 15c0 8-5 13-6 21l-24 1c-1-7-7-11-11-18L3 46c-2-5 4-9 8-5l5 6-2-37c0-3 1-5 3-6z" fill="#a86a3d" stroke="#2a160b" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M18 6c2-1 5 0 5 3v4c-2 1-4 1-6 0V9c0-1 0-2 1-3z" fill="#e2b48d"/>
<path d="M27 32l1 9M36 34v8M45 36l-1 7" stroke="#2a160b" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;
export function createHand(parent) {
  const el = document.createElement('div');
  el.className = 'demo-hand';
  el.innerHTML = `<i></i>${SHAPE}`;
  parent.append(el);
  return {
    show({ x, y, down = false }) {
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.classList.toggle('down', down);
      el.classList.add('on');
    },
    hide() { el.classList.remove('on'); },
    remove() { el.remove(); },
  };
}
