export const LEARN = {
  about: 'You met damage that does not leak. A scratch can break the layer that protects a steel pipe, and the harm that follows is slow and out of sight.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Three stages: coating scratched, water reaches the steel, the wall thins over years">
    ${[0, 1, 2].map((i) => { const x = 8 + i * 112; return `<g transform="translate(${x} 0)"><path d="M0 34h100v36H0z" fill="#8f3420"/><path d="M0 70h100v16H0z" fill="#26242a"/><path d="M0 86h100v34H0z" fill="#9aa3a8"/><path d="M0 120h100v24H0z" fill="#e8dcae"/><path d="M36 68h28l-8 19H44z" fill="#8f3420"/>${i ? '<path d="M38 40c-3 8 6 8 3 0l-1.500-6zM56 46c-3 8 6 8 3 0l-1.500-6zM47 58c-3 8 6 8 3 0l-1.500-6z" fill="#5aa7d0"/>' : ''}${i === 2 ? '<path d="M34 86c2 20 10 29 16 34 8-6 14-14 16-34z" fill="#b5561f" stroke="#5e2a0e" stroke-width="2"/>' : ''}<path d="M0 34h100v110H0z" fill="none" stroke="#120806" stroke-width="2"/></g>`; }).join('')}
    <g text-anchor="middle"><text x="58" y="20" font-weight="700">today</text><text x="170" y="20" font-weight="700">then water</text><text x="282" y="20" font-weight="700">then rust</text></g>
    <path d="M12 158h12v10H12z" fill="#26242a"/><text x="29" y="168">coating</text><path d="M104 158h12v10h-12z" fill="#9aa3a8"/><text x="121" y="168">steel wall</text><path d="M212 158h12v10h-12z" fill="#e8dcae" stroke="#120806"/><text x="229" y="168">inside the pipe</text></svg>`,
  caption: 'A coated steel pipe, cut through. The coating is thin, but it is the first defence.',
  points: [
    ['Coating', 'The outer skin of a buried steel pipe. It keeps wet soil away from the metal.'],
    ['Corrosion', 'Rust. Bare steel in damp soil slowly loses thickness, often at one small spot.'],
    ['Gouge and dent', 'A gouge removes metal. A dent changes the shape. Both can weaken the wall even when nothing escapes.'],
    ['Why your eyes are not enough', 'You cannot judge the wall thickness or the coating by looking. The owner has people and instruments for that.'],
    ['Other pipes, other weaknesses', 'Plastic pipe does not rust, but a cut makes the wall thinner. Cables can fail when their cover lets water in. The rule is the same: tell the owner.'],
  ],
  link: [['The stop board', 'Keep the trench open so the damage can be checked'], ['The photo', 'A record of what, where and when'], ['Calling the owner', 'Only the owner can decide that it is safe to bury again'], ['The tape', 'An unrecorded repair, which hides the evidence']],
  facts: [
    { text: 'When a pipe is damaged mechanically, its coating is usually damaged too, and that can make corrosion more likely.', name: 'PHMSA fact sheet, US pipeline regulator', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fspipedefects' },
    { text: 'Dents in pipelines are usually caused by heavy equipment digging nearby.', name: 'PHMSA fact sheet, US pipeline regulator', url: 'https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fspipedefects' },
  ],
  factNote: 'This page is about damage with no sign of a leak. A smell, a hiss or bubbling is an emergency. Follow your site’s emergency plan and the pipe owner’s instructions.',
  checks: [
    { q: 'Your bucket marks a pipe. Nothing leaks. What matters most?', options: [['Covering it before it rains', false, 'Burying it removes the only easy chance to check it.'], ['Telling the owner while it can still be seen', true, 'The owner can inspect and repair it now, cheaply. Later it must be found first.'], ['Watching it for ten minutes', false, 'Corrosion takes months or years. Ten quiet minutes prove nothing.']] },
    { q: 'Why can a scratch on coated steel become a leak?', options: [['Water reaches the metal and it slowly rusts', true, 'The coating was the barrier. Without it, the wall can thin at that spot.'], ['The pipe pressure rises', false, 'A scratch does not raise the pressure. It weakens what holds it.']] },
  ],
  can: ['Explain why “no leak” does not mean “no damage”.', 'List what to pass on: what touched it, where, when, and a photo.', 'Answer “nobody saw” with a reason, not a rule.'],
};
