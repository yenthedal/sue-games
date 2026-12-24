export const LEARN = {
  about: 'The crew was never bad or careless. It read your jars and did what they said. If you want another behaviour, do not only make a speech. Look at what is paid, praised and counted.',
  picture: `<svg viewBox="0 0 340 190" role="img" aria-label="Two jars of coins. A jar only for metres leads to a broken pipe. Three jars for metres, looking and telling lead to a pipe that is found in time">
    <path d="M0 0h340v190H0z" fill="#fbdc9a"/><path d="M170 10v170" stroke="#2a0f0a"/><g fill="#fff3c4" stroke="#2a0f0a" stroke-width="3"><path d="M55 34h60v52H55z"/><path d="M186 34h40v52h-40z"/><path d="M234 34h40v52h-40z"/><path d="M282 34h40v52h-40z"/></g><g fill="#e8a21f" stroke="#2a0f0a" stroke-width="1.5">${[[68, 78], [84, 78], [100, 78], [68, 63], [84, 63], [100, 63], [198, 78], [213, 78], [246, 78], [261, 78], [294, 78], [309, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
    <path d="M85 94v20l-8-8M85 114l8-8M254 94v20l-8-8M254 114l8-8" fill="none" stroke="#2a0f0a" stroke-width="4"/><path d="M10 130h150v50H10zM180 130h150v50H180z" fill="#a55a28"/><circle cx="85" cy="156" r="15" fill="#3f7f8f" stroke="#2a0f0a" stroke-width="3"/><path d="M68 140l34 32M102 140l-34 32" stroke="#9a1c10" stroke-width="6"/><circle cx="254" cy="156" r="15" fill="#3f7f8f" stroke="#2a0f0a" stroke-width="3"/><path d="M243 156l8 8 14-17" fill="none" stroke="#fff3c4" stroke-width="5"/>
    <g text-anchor="middle" font-weight="700"><text x="85" y="26">metres</text><text x="206" y="26">metres</text><text x="254" y="26">looking</text><text x="303" y="26">telling</text></g></svg>`,
  caption: 'The same crew and the same coins. Only the jars are different.',
  points: [
    { term: 'Incentive', text: 'Anything that makes one behaviour pay more than another: money, praise, a day off, or no trouble with the boss.',
      game: 'All coins on "Metres" made the crew run past the lines.', site: 'Ask the crew: "What gives you trouble here, being late or not checking?" The answer is the real rule.', pic: 'jars' },
    { term: 'Leading and lagging signs', text: 'Lagging signs count what already went wrong, such as hits. Leading signs count what prevents it, such as checks done.',
      game: '"No accidents" looks at the past. "Looking" pays for what you do before.', site: 'A board that shows checks and trial holes of this week, not only "days without accident".', pic: 'signboard' },
    { term: 'Near miss', text: 'Something went wrong, but nobody was hurt and nothing broke. It is a free warning, if somebody tells it.',
      game: 'With coins on "Telling" the crew told you about hits, and nothing came up the next day.', site: 'A short card or message: where, what, what helped. The answer should be "thank you", not "whose fault was it?"', pic: 'nearcard' },
    { term: 'Under-reporting', text: 'Damage or injuries happen, but do not appear in any list. The list looks better than the site.',
      game: 'With coins on "No accidents" the hits were covered with soil. The road sank one day later.', site: 'Zero reports for months on a busy site is a reason to ask, not only to celebrate.', pic: 'covered' },
    { term: 'Side effects of a target', text: 'People learn to reach the number, not the goal behind it. Too much of any single reward becomes strange.',
      game: 'Four coins on "Looking" brought you a very suspicious stone. Four on "Telling" brought the report about cold tea.', site: 'Use two or three measures that hold each other in balance, and change them when they are played.', pic: 'stonefind' },
  ],
  facts: [
    { text: 'The US safety agency says that rewards for reporting near misses or hazards are always allowed.', name: 'OSHA, memo on safety incentives, 2018', url: 'https://www.osha.gov/laws-regs/standardinterpretations/2018-10-11' },
    { text: 'The same memo allows prizes for a time without injuries only if the employer makes sure that people still feel free to report.', name: 'OSHA, memo on safety incentives, 2018', url: 'https://www.osha.gov/laws-regs/standardinterpretations/2018-10-11' },
  ],
  checks: [
    { q: 'A site gives everybody a dinner if there is no damage for a month. What can go wrong?', options: [['A small hit is not told, because nobody wants to lose the dinner for all', true, 'The prize hangs on the report, so the report disappears first.'], ['Nothing. More care is always good', false, 'The prize does not pay for care. It pays for a clean list.']] },
    { q: 'Your crew often digs without checking first. What do you try first?', options: [['Tell them again, louder, that safety comes first', false, 'If only metres are paid, the words lose against the money each day.'], ['Give time and pay for the check, and look at how the target is set', true, 'Then checking is part of the job, and not a gift from the crew.']] },
  ],
  can: ['Say what is really rewarded on a site.', 'Explain why "no accidents" can be a bad target.', 'Name one leading sign that you would count.'],
};
