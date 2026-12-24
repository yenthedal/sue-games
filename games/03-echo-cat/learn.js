export const LEARN = {
  about: 'You found something hidden without digging the whole street. Survey crews work the same way: send a signal, read what returns, and open the ground only to check.',
  picture: `<svg viewBox="0 0 340 200" role="img" aria-label="A signal goes down from the road, bounces off a pipe and returns. Close by, the answer is strong. Further away, it is weak">
    <path d="M0 58h340v142H0z" fill="#6d4a3a"/><path d="M0 44h340v14H0z" fill="#4a6369"/><circle cx="236" cy="140" r="17" fill="#ffce54" stroke="#221a14" stroke-width="4"/>
    <path d="M80 60l138 72M96 58l128 66" stroke="#f6ecd2" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M230 60v58M242 60v58" stroke="#fff" stroke-width="5"/>
    <g fill="none" stroke="#221a14" stroke-width="4"><path d="M70 34q16-11 32 0"/><path d="M220 34q16-11 32 0M215 26q21-14 42 0M210 18q26-17 52 0M205 10q31-20 62 0"/></g>
    <g text-anchor="middle" font-weight="700"><text x="86" y="18">weak answer</text><text x="306" y="36">strong</text><text x="236" y="180" style="fill:#fff">hidden thing</text></g></svg>`,
  caption: 'The nearer you stand, the shorter the path and the stronger the answer.',
  points: [
    { term: 'Finding without digging', text: 'Geophysics means measuring the ground from the surface. Different tools use sound, radio waves or magnetic fields.',
      game: 'Every knock told you something and left the road whole. Every wrong lid cost 5 seconds.', site: 'You see a crew walking lines with an instrument, on a road that stays open.', pic: 'detect' },
    { term: 'Send and listen', text: 'Many tools send out a signal and wait for the answer. The answer changes with distance, depth and soil.',
      game: 'Rings went down from your knock, and rings came back from the cat.', site: 'One box puts a signal into the ground or the pipe. A second box, or the same one, receives it.', pic: 'wand' },
    { term: 'Compare several readings', text: 'One reading says little. Several readings along a line show where the answer peaks.',
      game: 'Three bars, then four, then five: the bars you left on the road pointed to the cat.', site: 'Readings are taken at regular steps, often along a chalk grid, and written down with their position.', pic: 'grid' },
    { term: 'False answers', text: 'Stones, old foundations and dead pipes also answer. A signal says “something is here”, not “this is your pipe”.',
      game: 'In the twist, old pots answered with a clonk. The shape of the bars was different.', site: 'The crew notes unknown signals on the plan as “unknown” and does not guess a name.', pic: 'unknown' },
    { term: 'Check by opening', text: 'At the places that matter most, a small hole proves what the signal suggested.',
      game: 'Lifting the lid was the proof. You needed one lid, not ten.', site: 'A small, careful pit at the strongest reading shows the real pipe, its size and its depth.', pic: 'pit' },
  ],
  facts: [
    { text: 'Quality level B, the third of four steps in utility surveys, uses instruments on the surface to find lines and their position from side to side.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/programadmin/htmldoc4.cfm' },
    { text: 'Sound is really used for this. In one method, sound is put into the water or air inside a pipe, and sensors on the ground listen for it.', name: 'National Academies Press', url: 'https://www.nap.edu/read/22265/chapter/12' },
    { text: 'The same review of tools recommends combining different methods, because no single one works everywhere.', name: 'National Academies Press', url: 'https://www.nap.edu/read/22265/chapter/9' },
  ],
  checks: [
    { q: 'You have one reading, and it is quite strong. What next?', options: [['Dig there', false, 'It may be stronger one step further on. One reading has nothing to be compared with.'], ['Take readings on both sides of it', true, 'Now you can see where the answer peaks.'], ['Go home, there is something here', false, 'Something, yes, but not yet where or what.']] },
    { q: 'The instrument gives a clear signal in a place where no drawing shows a line. What do you write?', options: [['Nothing, the drawing is official', false, 'Then the next crew digs with no warning.'], ['“Unknown signal”, with its position', true, 'It is honest, and somebody can check it with a small hole.']] },
  ],
  can: ['Explain how something can be found without digging.', 'Say why several readings beat one.', 'Treat a signal as a question and a test hole as the answer.'],
};
