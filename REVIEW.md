# Review of the first six

Branch `first-six`. Run `npm start`, open http://localhost:8000. All six games are **Draft**.

## What works
- First page: six doors, level lists, "Coming soon" rows, links such as `?level=4`, `?game=24&step=2`, `?seconds=90`.
- Games 1, 11, 24, 30, 37 and 50 play from demo to result to replay, with three steps each.
- Each game ends with four learning steps: the idea, how it works in the game and on site, facts with sources, check yourself. They are required before the first replay.
- 46 tests pass. Scripts played each game in Chromium at phone and laptop size; projector and sideways phone were checked on the opening screens. No page errors, and nothing loaded from outside.
- Game 50 falls back to a flat drawing when 3D is not available. Sound, still mode and "?" work in every game.

## What is weak
- No real person has played yet. The "understood in 10 seconds" rule is **not tested**.
- Not tried on a real phone, in Safari or Firefox, or with a screen reader. Sound was never heard, only run.
- Game 1: 5 to 7 seconds lost per hit may feel harsh to children.
- Game 11: the hardest to grasp without help. Depth is stretched on phones.
- Game 24: a player who knows the answer finishes in 15 seconds.
- Game 30: a lot of reading for people who are new to English. The best answers may be easy to spot by their tone.
- Game 37: replay has less surprise, because the case is known after the first round.
- Art is drawn in code. Your own photos and sketches in `art-source/` would make it warmer.

## TO CHECK
- **All games:** every `learn.js` page, above all the "On a real site" lines and sketches (general practice, written without a source). Facts came from search extracts of the linked sources (FHWA, EPA, PHMSA, National Academies, CGA, PIB, Nagaland, ASCE, Free Press Journal). Open each link once. Most figures are from the US.
- **1:** the one-line description of SUE. Is Mole knowing everything fair for Level 1?
- **11:** does the radar picture look right? Clay hiding everything, stones as short curves, the layer as a flat line. Should the result mention that real surveys use a grid?
- **24:** "coating keeps water off the metal" fits coated steel only. The right order of stop, keep open, tell owner. Who should call? Should it say what to do with a leak (needs published guidance, as for game 25)?
- **30:** are the eight excuses true to India? Are the rule changes possible? Is "paid by the metre" and "lowest price wins" fair to show?
- **37:** open both source links (not reachable from the build machine). Is the invented scene fair beside the real case? Is the comparison fair, since "not informed" is the gas company's own statement? Are the three "could have helped" moments sound? The gas pipe above the water pipe is our drawing, not a fact.
- **50:** do the four choices match good practice? No clearance is given: name an Indian source? Pipe colours follow no marking standard. Which shortcut should hurt most?

## Test first
1. **Game 11 with someone who has never seen GPR.** Say nothing. Do they tap the peak within 10 seconds?
2. **Game 30 with four people.** Do they argue and laugh, and is 240 seconds right?
3. **Game 37 yourself.** Check every word against the sources before anyone else sees it.
4. Game 50 on the oldest phone you have.
5. After any game, ask the player to explain the idea back to you. If they cannot, the learning steps need work. Watch whether the required steps hold them or make them leave.
