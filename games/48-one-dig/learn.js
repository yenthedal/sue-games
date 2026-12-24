export const LEARN = {
  about: 'Five owners who each dig alone open the street five times. One shared trench opens it once. The pipes are the easy part. The hard part is one date, one plan and one table with all owners around it, long before the first spade.',
  picture: `<svg viewBox="0 0 340 176" role="img" aria-label="On the left a street with five separate trenches. On the right one trench with five lines in it"><path d="M0 0h340v176H0z" fill="#e39a6c"/><path d="M10 40h148v120H10zM182 40h148v120H182z" fill="#b9603a" stroke="#3a1a0f" stroke-width="2"/><g fill="#5a2b1a"><path d="M16 40h20v70H16zM45 40h20v88H45zM74 40h20v60H74zM103 40h20v80h-20zM131 40h20v106h-20zM218 40h76v112h-76z"/></g><g stroke="#ffeeda" stroke-width="2"><circle cx="26" cy="99" r="7" fill="#4d7a4a"/><circle cx="55" cy="117" r="7" fill="#2f6e84"/><circle cx="84" cy="89" r="7" fill="#94271b"/><circle cx="113" cy="109" r="7" fill="#d3982c"/><circle cx="141" cy="132" r="10" fill="#5b3a2c"/><circle cx="233" cy="56" r="7" fill="#4d7a4a"/><circle cx="279" cy="82" r="7" fill="#94271b"/><circle cx="233" cy="96" r="7" fill="#2f6e84"/><circle cx="279" cy="112" r="7" fill="#d3982c"/><circle cx="242" cy="136" r="11" fill="#5b3a2c"/></g><g text-anchor="middle" font-weight="700"><text x="84" y="25">five times</text><text x="256" y="25">once</text></g></svg>`,
  caption: 'Not to scale. The true distances are in the rules of your city and of each owner.',
  points: [
    { term: 'Joint trench', text: 'One trench for several owners, with an agreed place for each line and one crew that closes it.',
      game: 'You laid all lines in one trench, square by square.', site: 'One drawing of the cut, with all lines and all distances, signed by each owner.', pic: 'agreement' },
    { term: 'Separation', text: 'The free space between two lines. It protects water from sewage, cables from heat, and people who repair one line next to another.',
      game: 'Some owners said no when two lines touched.', site: 'Sand between the lines, tape in different colours, and numbers in the drawing. Do not guess these numbers.', pic: 'depthband' },
    { term: 'Drain first', text: 'A drain without pumps needs a slope, so its depth is given. The others find their places around it.',
      game: 'The drain lay at the very bottom.', site: 'The biggest pipe goes in first, at the deepest place. Then the trench is filled up step by step.', pic: 'levelsline' },
    { term: 'Empty duct', text: 'A tube with nothing in it. A later cable can be pulled through, without a new trench.',
      game: 'The empty tube wanted nothing above it.', site: 'Coloured tubes with caps at the end of a trench. Their place must be recorded, or nobody will find them.', pic: 'span' },
    { term: 'Shared calendar', text: 'A plan of all digging for the next months or years, open to all owners.',
      game: 'You looked for the month that suited most owners, and asked one to wait.', site: 'Before new asphalt, the city asks each owner: “Do you need to go in here in the next years?”', pic: 'barchart' },
  ],
  facts: [
    { text: 'In a letter from 2012, the US audit office GAO expected that a “dig once” rule would lower the number of times that large roads are dug up. States also warned that such a rule must leave room for local needs.', name: 'US Government Accountability Office, GAO-12-687R', url: 'https://www.gao.gov/products/gao-12-687r' },
    { text: 'The US highway agency says that it has no “dig once” rule for federally aided roads, but that it supports ways of building that need less digging.', name: 'US Federal Highway Administration', url: 'https://www.fhwa.dot.gov/policy/otps/successprac.cfm' },
  ],
  checks: [
    { q: 'The city will put new asphalt on a street next spring. What is a good question today?', options: [['“Who needs to go into this street in the next years?”', true, 'Now there is still time to dig together, before the asphalt.'], ['“Which colour will the asphalt have?”', false, 'The first patch will decide the colour.']] },
    { q: 'Two owners want one trench. The gas company asks for more distance to the power cable. What do you do?', options: [['Put them side by side. It is only one trench', false, 'A shared trench needs more care with distances, not less.'], ['Look up both owners’ rules and draw the distance', true, 'If the space is not there, one of them needs another place.']] },
  ],
  can: ['Explain what a joint trench needs before the first dig.', 'Ask for the rules on distance instead of guessing them.', 'Say why an empty tube can save a street.'],
};
