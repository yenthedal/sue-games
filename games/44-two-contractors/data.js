/** Case facts come only from docs/CASES.md, case 44. The scene before them is invented. */
export const SECONDS = 110;
export const STEPS = [
  { name: 'First look', note: 'two firms, one street' },
  { name: 'Second look', note: 'the person who marked has left' },
  { name: 'Third look', note: 'there is a request, but look at the address' },
];
export const PATHS = [['first'], ['first', 'left'], ['first', 'address']];
export const TEXT = {
  title: 'Two Contractors', goal: 'Sit on two sides. Read only your own card. Then decide together.', a: 'Firm A: you have the contract', b: 'Firm B: you do the digging', secret: 'Are the marks complete? Do not talk yet.', wait: 'Answered. Wait for the other side.', other: 'You do not agree. Now talk.', both: 'Both sides must choose. Tap the answer that you support.', sign: 'Checked by:', nobody: 'nobody yet', someone: 'name and time', later: 'open. We wait', timeout: 'No common answer. The machine starts at the planned time.',
};
export const YES = 'Yes. They have checked it', UNSURE = 'I do not know';
export const CARDS = [
  { a: 'You gave the digging to firm B. Normally the firm that digs also asks for the marks.', b: 'Firm A told you: “All is arranged.” When you came, there were marks on the road.' },
  { a: 'Firm B is on the street already. They have done this work a hundred times.', b: 'Somebody was marking when you came. That person has left. Firm A surely talked to them.' },
  { a: 'Your office wrote: “Request sent.” Firm B surely has the answer to it.', b: 'You saw marks and a paper with a request number. Firm A surely read the paper.' },
];
/** After both answers: what is really known. */
export const REVEAL = { none: 'Neither of you knows it.', one: 'One side said yes, but only because of the other side.', both: 'Both said yes, and each meant that the other one had checked.' };
export const ASKS = {
  first: { text: 'Nobody has asked: are these all marks? The machine is ready. What now?', options: [{ text: 'One of us phones now and signs', next: true }, { text: 'Start. There are marks', next: false }] },
  left: { text: 'You phone. The person who marked is on the way to another town. “I think I was done. Can I call you tomorrow?”', options: [{ text: 'Wait until somebody confirms it', next: true }, { text: '“I think” is enough. Start', next: false }] },
  address: { text: 'You read the paper together. The request is for number 14. You dig at number 41.', options: [{ text: 'Stop. Send a new request for 41', next: true }, { text: 'It is one street. Start', next: false }] },
};
export const CASE = {
  place: 'Sun Prairie, USA', date: '10 July 2018',
  facts: [
    'A crew that installed communication lines hit a gas main.',
    'A firefighter died, 11 other people were injured, and a city block was levelled.',
    'Police said that miscommunication and an improperly marked gas main were to blame.',
    'The state regulator also said that the subcontractor had not requested marking. No criminal charges were filed.',
  ],
  similar: 'A similar choice was made in Sun Prairie, 2018.', different: 'In Sun Prairie, 2018, it went another way.',
  basis: 'We compare only one thing: several parties, and an open question about the marks between them. We do not know what they said to each other.',
  why: 'When each side thinks that the other one has checked, nobody has checked. It needs one name.',
  note: 'Simplified for learning. The scene and both cards were invented.',
  sources: [
    { name: 'Fox News', url: 'https://www.foxnews.com/us/wisconsin-police-say-no-charges-in-explosion-that-killed-1' },
    { name: 'WisPolitics', url: 'https://www.wispolitics.com/?p=71786' },
  ],
};
export const REWIND = {
  title: 'What could have helped', lead: 'Go back to one moment and change it.', note: 'This is our interpretation, not a proven alternative. The drawing is not the real street.',
  points: [
    { id: 'contract', when: 'When the work is given to another firm', change: 'Write one line: who asks for the marks', effect: 'Both firms could have seen in writing whose task it was.' },
    { id: 'meet', when: 'On the morning before digging', change: 'Meet at the marks: both firms and the person who marked', effect: 'The question “are these all?” could have been asked in front of the person who knows.' },
    { id: 'sign', when: 'One minute before the machine starts', change: 'Ask for the name on the sheet. No name, no start', effect: 'An empty line could have stopped the work for a few minutes.' },
  ],
};
export const NOW = { title: 'Then and now', question: 'On your site today: what is the name of the person who confirmed that the marks are complete?', stay: 'Take a moment. In a group, let everybody write down a name first. Then compare the names.' };
