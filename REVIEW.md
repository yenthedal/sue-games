# Review: 16 of 50 games

Branch `first-six`. Run `npm start`, open http://localhost:8000. Built: **1 to 12** (all of Level 1) and **24, 30, 37, 50**. All are **Draft**.

## What works
- First page, level lists, "Coming soon" rows, links such as `?level=1`, `?game=9&step=2`, `?seconds=90`.
- Every game goes from demo to play, result, required learning steps and replay, with three difficulty steps.
- 98 tests pass. Scripts played the ten new games in Chromium at phone, laptop and projector size. Sideways phone, "?" and "reduce motion" were checked on their play screens. No page errors, no buttons under 44 px.
- Games 10 and 50 are 3D and have a flat version (`?flat`).

## What is weak
- No real person has played yet. The "understood in 10 seconds" rule is **not tested**.
- Not tried on a real phone, in Safari or Firefox, or with a screen reader. Sound was never heard, only run.
- **6** has only been played by a script, never by a group. Pace and patience of the crews are guesses.
- **7** is counting. Some players may find it more like a sum than a game. **9** has small icons with no names beside them.
- **8:** the wrong promise fools nobody who looks at all the doors. **10:** peeking at every tile always works, it only costs time.
- **11** is the hardest to grasp. **24** ends fast if you know the answer. **30** has much to read. **37** has less surprise on replay.
- All art is drawn in code. Your own photos and sketches in `art-source/` would make it warmer.

## TO CHECK
- **All games:** every `learn.js` page, above all the "On a real site" lines and sketches (general practice, written without a source). Facts came from search extracts, so open each link once. Most are from the US. NOTES.md of each game has the details.
- **1:** the one-line description of SUE. Is Mole knowing everything fair? **2:** is there an Indian owner's rule for the careful zone, and is vacuum digging used on sites you know? **3:** is "knock and listen" a fair picture of several tools?
- **4:** old plans also have scale errors. Add that? **5:** is "treat every line as live until its owner proves it is dead" your wording?
- **6:** the joint trench sketch gives no distances. Is a note needed? **8, 50:** line colours follow no marking standard. Say so on screen?
- **9:** "records and a walk may be enough in some parts". Agree? **10:** real networks can be fed from two sides, and "go under" needs proven depth. Is the text strong enough?
- **11:** does the radar picture look right (clay, stones, soil layer)? Mention that real surveys use a grid?
- **12:** a wave sees a thing or not, while real detection fades. Fair? Are 250 and 700 MHz a fair example of two antennas? Is "turns the radar's energy into heat" right?
- **24:** coating text fits steel only. The order of stop, keep open, tell owner. Whom to call, and what about a leak?
- **30:** are the excuses true to India, the rule changes possible, and "paid by the metre" and "lowest price wins" fair?
- **37:** open both source links. Is the invented scene, the comparison and each "could have helped" moment fair? The gas pipe above the water pipe is our drawing, not a fact.
- **50:** do the four choices match good practice? Is there an Indian source for clearance?

## Test first
1. **Game 6 with four people** around one phone or a projector. Do they talk to each other, and are 90 seconds enough?
2. **Games 4, 9 and 12 with someone new.** Say nothing. Do they play correctly within 10 seconds?
3. **Game 37 yourself,** every word against the sources, before anyone else sees it.
4. **Game 10 on the oldest phone you have.** Does it run smoothly?
5. After any game, ask the player to explain the idea. If they cannot, the learning steps need work.
