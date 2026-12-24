export const LEARN = {
  about: 'A pipe in the ground lies in a bed. The soil carries it along its whole length. Take the soil away, and the pipe becomes a bridge that nobody designed.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two trenches. In the first a pipe sags without soil below it. In the second it hangs straight from a beam by two straps">
    <path d="M0 0h340v190H0z" fill="#cfe9e4"/><g fill="#d2683a"><path d="M0 60h30v130H0zM140 60h60v130h-60zM310 60h30v130h-30z"/><path d="M0 168h340v22H0z"/></g><path d="M0 92Q30 90 85 134T170 92" fill="none" stroke="#1f2350" stroke-width="21"/><path d="M0 92Q30 90 85 134T170 92" fill="none" stroke="#e9a06a" stroke-width="15"/><path d="M170 92h170" stroke="#1f2350" stroke-width="21"/><path d="M170 92h170" stroke="#e9a06a" stroke-width="15"/><path d="M186 46h138v12H186z" fill="#1f2350"/><path d="M232 52v50M278 52v50" stroke="#1f2350" stroke-width="10"/><path d="M232 52v50M278 52v50" stroke="#fff" stroke-width="5"/>
    <g font-weight="700" text-anchor="middle"><text x="85" y="34">soil gone, no support</text><text x="255" y="34">beam and straps</text><text x="85" y="184">it sags</text><text x="255" y="146">it stays straight</text></g></svg>`,
  caption: 'Nobody touched the first pipe. It was only left alone.',
  points: [
    { term: 'Exposed line', text: 'A pipe or cable that has lost the soil around it. It must be protected as long as the trench is open.',
      game: 'Each line came free behind the digger, and from that moment its time was running.', site: 'Have beams, straps and a plan ready before the line is dug free, not after.', pic: 'freepipe' },
    { term: 'Span', text: 'The length that hangs free between two supports. The longer it is, the more it bends.',
      game: 'Each strap cut the free length, and the sagging became slower or stopped.', site: 'The owner of the line says how far apart the supports must be. Ask, and note the answer.', pic: 'span' },
    { term: 'Brittle and flexible', text: 'Clay and old cast iron crack with little bending. Steel is stiff. Plastic and cables bend, but joints can pull apart.',
      game: 'Clay needed three straps and had the least time. Steel needed only one.', site: 'Look for the joints. A joint in the middle of the trench needs a support close to it.', pic: 'joint' },
    { term: 'Never use a line as a step or a hook', text: 'A line is made to carry water, gas or power. It is not made to carry people or tools.',
      game: 'A tool bag made even a well tied pipe sag. You tapped it away.', site: 'Use a ladder to climb out, and hang nothing on a line, not even for a minute.', pic: 'nohook' },
    { term: 'Before the straps come off', text: 'New soil must be packed firmly below and beside the line. Only then can the supports go.',
      game: '"See later" showed a road that sank above the old trench.', site: 'Fill in thin layers, and pack by hand near the line. The bed must carry it again.', pic: 'packing' },
  ],
  facts: [
    { text: 'The US damage prevention guide says that diggers support or brace exposed lines so that they cannot move, for example with a timber and hangers across the trench.', name: 'Common Ground Alliance, exposed facility protection', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/522-Exposed-Facility-Protection' },
    { text: 'US workplace safety rules say that lines in an open excavation must be protected, supported or removed as necessary to protect the workers.', name: 'OSHA, standard 1926.651', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.651' },
  ],
  checks: [
    { q: 'You dig a clay pipe free at five in the afternoon. It looks fine. The straps come tomorrow. What do you do?', options: [['Leave it. It has been there for fifty years', false, 'For fifty years the soil held it. Tonight nothing does.'], ['Put a simple support under it now', true, 'Even a packed heap of soil or a timber block under it helps until the straps arrive.']] },
    { q: 'The new line is laid and the trench must be filled. When do the straps come off?', options: [['After the soil below the old pipe is packed firmly', true, 'Then the bed carries the pipe again.'], ['First, because they are in the way', false, 'The falling soil would push down on a pipe with nothing below it.']] },
  ],
  can: ['Explain why a pipe can break although nobody hit it.', 'Say which pipes need support first.', 'Describe what must happen before the supports are taken away.'],
};
