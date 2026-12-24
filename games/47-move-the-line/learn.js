export const LEARN = {
  about: 'A line in a drawing weighs nothing. A pipe in the ground has an owner, customers, a closed street and a repair crew. So the best moment to solve a clash is while the new work is still a drawing.',
  picture: `<svg viewBox="0 0 340 168" role="img" aria-label="On the left a new line in a drawing goes around an old pipe. On the right an old pipe in the street is cut and led around the new line, with a barrier"><path d="M0 0h340v168H0z" fill="#e9ece8"/><path d="M12 34h148v96H12z" fill="#fff" stroke="#2f3a3d" stroke-width="2"/><path d="M180 34h148v96H180z" fill="#dcd6c8" stroke="#2f3a3d" stroke-width="2"/><circle cx="86" cy="82" r="13" fill="#3f7ea6" stroke="#2f3a3d" stroke-width="2.5"/><path d="M12 82h34c16 0 16-32 40-32s24 32 40 32h34" fill="none" stroke="#d9492c" stroke-width="7"/><path d="M180 82h148" stroke="#d9492c" stroke-width="7"/><path d="M254 34v18c0 12-36 12-36 24v14c0 12 36 12 36 22v18" fill="none" stroke="#3f7ea6" stroke-width="11"/><path d="M286 50h34v11h-34z" fill="#e0a526" stroke="#2f3a3d" stroke-width="2"/><path d="M291 61v13M315 61v13" stroke="#2f3a3d" stroke-width="3"/><g text-anchor="middle" font-weight="700"><text x="86" y="22">in the drawing</text><text x="254" y="22">in the street</text></g><g text-anchor="middle"><text x="86" y="152">an eraser</text><text x="254" y="152">an owner, a closure, weeks</text></g></svg>`,
  caption: 'The red line is new, the blue pipe is old. Both pictures solve one clash.',
  points: [
    { term: 'Utility conflict', text: 'A place where a new structure and an old line need one space, or come too close to each other.',
      game: 'A dark ring showed you each clash.', site: 'A cloud drawn around a crossing in the plan, with a number in it.', pic: 'clash' },
    { term: 'Conflict list', text: 'A table with each clash, its owner, the possible solutions, the decision and a date.',
      game: 'The number of clashes stood above your buttons and had to reach zero.', site: 'Ask in the design meeting: “How many clashes are open, and who has them?”', pic: 'table' },
    { term: 'Relocation', text: 'Moving an old line out of the way. Sometimes it is the right answer, but it is slow, and the owner must agree and often do the work.',
      game: 'It cost five coins and closed the street for a week.', site: 'A second trench beside the new work, and a letter from the owner with a date.', pic: 'around' },
    { term: 'Fall', text: 'Drains without pumps need a slope. So they are the least free of all lines, and others often move for them.',
      game: 'From the second round on, your line could not climb.', site: 'Numbers with a small triangle at each manhole. They give the height of the pipe.', pic: 'levelsline' },
    { term: 'Test hole during design', text: 'A small hole at a possible clash gives the true depth, while the drawing can still change.',
      game: 'The blurred pipe took two levels until you measured it.', site: 'Small round patches in the road, months before the big work starts.', pic: 'trial' },
  ],
  facts: [
    { text: 'US research for highway agencies produced a “utility conflict matrix”, a table to find, follow and solve conflicts during design.', name: 'US Federal Highway Administration, product R15B', url: 'https://www.fhwa.dot.gov/goshrp2/Solutions/RiskManagement/R15B/Identifying_and_Managing_Utility_Conflicts' },
    { text: 'The research report names changing the line or the height of the new road as one way to solve a conflict, beside moving the utility.', name: 'National Academies, Identification of Utility Conflicts and Solutions', url: 'https://www.nap.edu/catalog/22819/identification-of-utility-conflicts-and-solutions' },
  ],
  checks: [
    { q: 'The drawing shows a new drain through an old water main. Building starts in eight months. Who should act?', options: [['The designer, now', true, 'Eight months early, a small shift costs an hour of work.'], ['The crew, when it finds the main', false, 'Then a machine, a road closure and many people wait for an answer.']] },
    { q: 'Old pipe: “about 1 to 2 metres deep”. Your new line passes at 1.5 metres. What helps most?', options: [['Draw it exactly in the middle and hope', false, 'The drawing looks exact. The knowledge is not.'], ['Measure the old pipe in a small hole, then draw', true, 'You then know if there is a clash at all.']] },
  ],
  can: ['Look for clashes before anybody digs.', 'Explain why moving an old line is the last choice, but sometimes the right one.', 'Ask who has an open clash, and until when.'],
};
