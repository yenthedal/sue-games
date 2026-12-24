export const LEARN = {
  about: 'You sent a hum into your pipe, and the pipe next door began to hum as well. This happens on real streets, and it can pull a mark away from the right line.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two buried pipes side by side. Together they give one wide curve with its top between them, not over your pipe">
    <path d="M0 0h340v190H0z" fill="#f8ecd2"/><path d="M0 104h340v86H0z" fill="#0d3a2c"/><path d="M24 98C90 94 112 40 152 34S224 94 316 98" fill="none" stroke="#d61f5c" stroke-width="5"/>
    <circle cx="124" cy="146" r="17" fill="#4fc08d" stroke="#f8ecd2" stroke-width="4"/><circle cx="196" cy="146" r="17" fill="#d61f5c" stroke="#f8ecd2" stroke-width="4"/><path d="M158 34v92" stroke="#f6b52e" stroke-width="4" stroke-dasharray="6 5"/><path d="M152 134h-10m0 0l5-4m-5 4l5 4" stroke="#f6b52e" stroke-width="3" fill="none"/>
    <g font-weight="700"><text x="170" y="26">false top</text><text x="124" y="182" text-anchor="middle" style="fill:#f8ecd2">yours</text><text x="206" y="182" text-anchor="middle" style="fill:#f8ecd2">neighbour</text></g></svg>`,
  caption: 'Two hums add up. The top of the sum lies between the pipes, where there is nothing.',
  points: [
    { term: 'Signal coupling', text: 'The signal of one line passes to another line nearby. Both now give a signal at the surface.',
      game: 'You sent the hum only to the green pipe, but the pink one played along.', site: 'It is common where many metal lines run close together, for example along a footpath.', pic: 'couple' },
    { term: 'False position', text: 'When two signals add up, the peak can move sideways. The mark then lies beside the line, or over the wrong one.',
      game: 'The first wide hill of bars had its top between the pipes. A mark there found nothing.', site: 'Warning signs: a wide or lopsided peak, or a depth reading that makes no sense.', pic: 'lean' },
    { term: 'Direct connection', text: 'The sender is joined to the line itself, for example at a valve. More of the signal goes where you want it.',
      game: 'Moving the drum from the road to the valve made the neighbour quieter.', site: 'The operator asks the owner first, then clips a cable to a valve or uses a clamp around the line.', pic: 'joinvalve' },
    { term: 'Frequency', text: 'The pitch of the signal. A lower one often jumps across less. It does not cure every case.',
      game: 'Low pitch made each hum narrow. When the pipes were joined, it changed nothing.', site: 'The operator tries more than one frequency and compares the marks.', pic: 'freq' },
    { term: 'Verify', text: 'Find out by another way. When signals cannot be parted, only opening the ground shows which line is which.',
      game: 'The small hole cost 7 seconds and was always right.', site: 'A small hole made by hand or with a vacuum truck, before the big digging begins.', pic: 'trial' },
  ],
  facts: [
    { text: 'A 2023 engineering paper on crowded corridors reports that a locator may fail to pick out the right metal line when the lines lie close together. In two cases, changing the frequency or the power did not help.', name: 'ASCE Pipelines, lessons on signal coupling', url: 'https://ascelibrary.com/doi/10.1061/9780784485033.049' },
    { text: 'A laboratory study found that coupling depends on the frequency used and on the distance between the lines.', name: 'Hong Kong Polytechnic University, study of coupling', url: 'https://ira.lib.polyu.edu.hk/bitstream/10397/100713/1/Siu_Lab_Study_Coupling.pdf' },
  ],
  checks: [
    { q: 'Your peak is wide and leans to one side. What should you think?', options: [['A second line may be humming too', true, 'Change the connection or the frequency, and see if the shape changes.'], ['The pipe must be very large', false, 'A signal does not show the size of a pipe.']] },
    { q: 'You tried every setting and still see one wide peak. What now?', options: [['Mark the middle. It is close enough', false, 'The middle may be the one place where there is no pipe.'], ['Open a small hole and look', true, 'Slow, but it ends the doubt.'], ['Mark both sides and say nothing', false, 'The next person needs to know that you were not sure.']] },
  ],
  can: ['Explain how one line can make another hum.', 'Read the warning signs of a false position.', 'Choose between a new setting and a small hole.'],
};
