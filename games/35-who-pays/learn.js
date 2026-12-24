const seat = (x, y, t, col) => `<circle cx="${x}" cy="${y}" r="17" fill="${col}" stroke="#1f2a25" stroke-width="3"/><text x="${x}" y="${y + 32}" text-anchor="middle">${t}</text>`;
export const LEARN = {
  about: 'Something unknown under a street will cost money one day. The only open question is who pays. This question is easy before the damage, when nobody knows whom it will hit, and very hard after it.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Before the work four people sit around one page. After a damage without a page, each points at the next one">
    <path d="M0 0h340v190H0z" fill="#e6e8e4"/><path d="M170 8v174" stroke="#1f2a25"/><path d="M70 98h32v40H70z" fill="#fffdf2" stroke="#1f2a25" stroke-width="2"/><path d="M75 108h22M75 117h22M75 126h15" stroke="#1d5b45" stroke-width="3"/><path d="M232 96l12-10 8 14 14-6-6 14 12 8-16 2-4 14-10-12-14 4 6-12z" fill="#a03418"/>
    ${seat(40, 62, 'contractor', '#c0672a')}${seat(130, 62, 'client', '#2c5d8a')}${seat(40, 132, 'owner', '#8a2f46')}${seat(130, 132, 'insurer', '#5b6630')}<g fill="none" stroke="#1f2a25" stroke-width="4"><path d="M224 58h52l-9-7M276 58l-9 7M302 78v30l-7-8M302 108l7-8M280 134h-54l9-7M226 134l9 7M202 112V80l-7 8M202 80l7 8"/></g>${[[202, 58, '#c0672a'], [302, 58, '#2c5d8a'], [302, 134, '#5b6630'], [202, 134, '#8a2f46']].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="17" fill="${q}" stroke="#1f2a25" stroke-width="3"/>`).join('')}
    <g text-anchor="middle" font-weight="700"><text x="85" y="26">before</text><text x="255" y="26">after, no contract</text></g></svg>`,
  caption: 'The same four people. On the left they share a page, on the right they share blame.',
  points: [
    { term: 'Risk', text: 'Something that may happen and would cost money. A contract gives each risk to one person before it happens.',
      game: 'Each bill was a risk that had come true. Without a sentence for it, all four pushed the coins away.', site: 'Read the contract for the words "existing utilities". Is there a name next to them?', pic: 'riskshare' },
    { term: 'Unknown ground conditions', text: 'A sentence for things that nobody could know from the papers. Usually it asks for a quick report and a joint look.',
      game: '"Unknown lines" sent the bill to the client, if it was reported the same day.', site: 'Stop, take photos, phone, and write it down before you repair or cover anything.', pic: 'reportphoto' },
    { term: 'Risk price', text: 'If one person must carry everything, that person asks for more money from the start, or hopes and says nothing.',
      game: 'The contractor signed "pays for everything" and quietly added five coins.', site: 'Very low offers with all risks often end in long letters.', pic: 'riskprice' },
    { term: 'Damage report', text: 'A page that is filled in at the place: what, where, which marks, which plan, who was called, with photos.',
      game: 'All four told a different story. Nobody could show a photo of the mark.', site: 'Take the photo of the marks before digging. Later it is too late.', pic: 'register' },
    { term: 'Payment for waiting', text: 'A fixed price per day, agreed in advance, for a crew that cannot work because a line must be moved.',
      game: '"Waiting days" split the bill between the client and the line owner.', site: 'Write down each waiting day in the site diary, and let both sides sign.', pic: 'waitdiary' },
  ],
  facts: [
    { text: 'US road contracts with federal money must normally contain a clause for site conditions that are different from what was expected.', name: 'US Federal Highway Administration, contract rules', url: 'https://www.fhwa.dot.gov/construction/contracts/0635asup.cfm' },
    { text: 'A US review says that when a contractor meets an unexpected utility conflict, the state usually gives more time, not more money.', name: 'US Federal Highway Administration, utility review', url: 'https://www.fhwa.dot.gov/utilities/hif18039.pdf' },
  ],
  checks: [
    { q: 'The contract says: "The contractor carries all risks from lines in the ground." What will probably happen?', options: [['The contractor will be extra careful and all is well', false, 'Care does not help against a line that nobody knows. The risk is still there.'], ['Offers get higher, or damage gets reported late', true, 'A risk that one person cannot control finds another way out.']] },
    { q: 'A pipe is hit that is on no plan. The contract has a sentence for unknown lines. What do you do first?', options: [['Make it safe, report it the same day, take photos', true, 'The sentence only helps those who can show what they found and when.'], ['Repair it quickly so that no time is lost', false, 'Then the proof is gone, and nobody will believe you.']] },
  ],
  can: ['Explain why the question "who pays" belongs before the work.', 'Name three risks that need their own sentence.', 'Say why one person should not carry all risks.'],
};
