/** General practice. Kept apart from the case, whose facts come only from docs/CASES.md. */
export const LEARN = {
  about: 'This was about the gap between two firms. Each side had a good reason to think that the other one had checked. Nobody lied. The question simply had no owner, and marks on the road made it look answered.',
  picture: `<svg viewBox="0 0 340 150" role="img" aria-label="Firm A points to firm B, firm B points to firm A, and the sheet between them is empty. Below, one name stands on the sheet"><path d="M10 14h84v44H10z" fill="#a9c4b4" stroke="#26282a" stroke-width="2.5"/><path d="M246 14h84v44h-84z" fill="#e0b491" stroke="#26282a" stroke-width="2.5"/><path d="M98 26h142M242 46H100" stroke="#26282a" stroke-width="3"/><path d="M232 20l10 6-10 6M108 40l-10 6 10 6" fill="none" stroke="#26282a" stroke-width="3"/><path d="M100 88h140v50H100z" fill="#f4f2ea" stroke="#26282a" stroke-width="2.5"/><g text-anchor="middle"><text x="52" y="41" font-weight="700">Firm A</text><text x="288" y="41" font-weight="700">Firm B</text><text x="170" y="19">“They did it”</text><text x="170" y="66">“They did it”</text><text x="170" y="108" font-weight="700">Checked by:</text><text x="170" y="129">one name, one time</text></g></svg>`,
  caption: 'Two arrows are no answer. One name is.',
  points: [
    { term: 'Request for marks', text: 'The call or form that asks the owners of the lines to mark them at one exact place, before the digging starts.',
      game: 'Firm A thought that the digging firm had asked. Firm B heard “all is arranged”.', site: 'A paper with a number, an address, a date and the name of the firm that asked.', pic: 'permit' },
    { term: 'Positive response', text: 'An answer from each owner: “marked” or “nothing of ours is here”. Marks alone are not this answer.',
      game: 'You saw marks. But nobody could tell you if these were all.', site: 'A list of owners with an answer behind each name. An empty field means: wait.', pic: 'owners' },
    { term: 'Subcontractor', text: 'A firm that works for another firm. With each new firm, one more message can get lost.',
      game: 'You sat on two sides of one street, with two different cards.', site: 'Ask on the first day: “Who asked for the marks, you or we? Show me the number.”', pic: 'handover' },
    { term: 'Right place', text: 'A request is valid only for the area that it describes.',
      game: 'In the third look the paper was for number 14. You were at number 41.', site: 'Hold the paper next to the house number and the edge of the work area. White paint shows that area in many places.', pic: 'zone' },
    { term: 'Meeting at the marks', text: 'A few minutes on site with both firms and, if possible, the person who marked.',
      game: 'As soon as you talked, you saw that nobody had checked.', site: 'People stand around the marks, walk along them, and write one name on the sheet.', pic: 'meetmarks' },
  ],
  gameWord: 'In the scene',
  facts: [
    { text: 'The US damage prevention guide says that each digging firm on a site should have its own request number for the marks.', name: 'Common Ground Alliance, separate locate requests', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/506-Separate-Locate-Requests' },
    { text: 'It also recommends a meeting on site before large jobs, with the digging company, the owners of the lines and the people who mark them.', name: 'Common Ground Alliance, pre-excavation meeting', url: 'https://bestpractices.commongroundalliance.com/5-Excavation/504-Pre-excavation-Meeting' },
  ],
  factNote: 'These facts are general. They are not findings about the case in Sun Prairie.',
  checks: [
    { q: 'You come to a street that is full of marks. Your partner firm says: “All is arranged.” What do you ask?', options: [['“Who confirmed it, and for which area?”', true, 'You ask for a name and a place, not for a feeling.'], ['Nothing. There are marks', false, 'Marks can be from another job, for another area, or not finished.']] },
    { q: 'Firm A has a request number. Firm B does the digging. Is firm B covered?', options: [['Yes. One number is enough for all', false, 'In the US guide each digging firm has its own number. Ask what the rule is in your country.'], ['Not for sure. Firm B must ask', true, 'Firm B digs, so firm B needs the answer in its own hands.']] },
  ],
  can: ['Ask for one name instead of “they”.', 'Compare a request with the place where you stand.', 'Say who asks for the marks, before the first day.'],
};
