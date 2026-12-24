# Review: 26 of 50 games

Branch `first-six`. Run `npm start`, open http://localhost:8000. Built: **1 to 22** (all of Levels 1 and 2) and **24, 30, 37, 50**. New: 13 to 22. All are **Draft**.

## What works
- Every game goes from demo to play, result, required learning steps and replay, with three difficulty steps.
- 148 tests pass. Scripts played 13 to 22 in Chromium at phone, laptop and projector size, and opened them on a sideways phone with "reduce motion" and "?". No buttons under 44 px. One demo froze now and then (19). This is fixed for all games.
- Games 10, 19 and 50 are 3D and have a flat version (`?flat`).

## What is weak
- No real person has played yet. The "understood in 10 seconds" rule is **not tested**. No real phone, Safari, Firefox or screen reader. Sound was never heard.
- **15** is the hardest of the new ones: two switches and a graph. **16** and **22** need a group that talks; only a script has played them.
- **20:** many marks at once may be hectic on a phone. **21:** after a few rounds the pictures are known. **19** was slow on a projector-size screen without a graphics card.
- **7** is close to a sum. **11** is hard to grasp. **24** ends fast if you know the answer. **30** has much to read.
- All art is drawn in code. Your own photos in `art-source/` would make it warmer.

## TO CHECK
- **All games:** every `learn.js` page, above all the "On a real site" lines and sketches (general practice, written without a source). Facts came from search extracts, so open each link once. Most are from the US. NOTES.md of each game has the details.
- **1:** the one-line description of SUE. Is Mole knowing everything fair? **2:** is there an Indian owner's rule for the careful zone, and is vacuum digging used on sites you know? **3:** is "knock and listen" a fair picture of several tools?
- **4:** old plans also have scale errors. Add that? **5:** is "treat every line as live until its owner proves it is dead" your wording? **6:** the joint trench sketch gives no distances. Is a note needed? **8, 50:** line colours follow no marking standard. Say so on screen?
- **9:** "records and a walk may be enough in some parts". Agree? **10:** real networks can be fed from two sides, and "go under" needs proven depth. Is the text strong enough?
- **11:** does the radar picture look right (clay, stones, soil layer)? Mention that real surveys use a grid?
- **12:** a wave sees a thing or not, while real detection fades. Fair? Are 250 and 700 MHz a fair example of two antennas? Is "turns the radar's energy into heat" right?
- **13:** is "EML" your short form? The peak is always exact here. **14:** are newer pipes mostly plastic where you teach? Signs and radar are too reliable in the game. **15:** "a lower frequency often jumps across less".
- **16:** the match to quality levels D to A (ASCE 38). No tool ever rules out the true place. **17:** test hole "the size of a bucket or a tray"; a gravity drain cannot always bend. **18:** "a few centimetres" for survey receivers; the error only goes sideways.
- **19:** "only a few hours" between laying and filling. **20:** who may renew marks where you work? Some places say only the locator. **21:** are all ten scenes clear, and which Indian rule gives the right to stop?
- **22:** no source found for "live until proven dead". Is "both ends shown and signed" enough proof, or must a cable be spiked? "A cable without load may give no hum"?
- **24:** coating text fits steel only. The order of stop, keep open, tell owner. Whom to call, and what about a leak?
- **30:** are the excuses true to India, the rule changes possible, and "paid by the metre" and "lowest price wins" fair?
- **37:** open both source links. Is the invented scene, the comparison and each "could have helped" moment fair? The gas pipe above the water pipe is our drawing, not a fact.
- **50:** do the four choices match good practice? Is there an Indian source for clearance?

## Test first
1. **Game 22 with four people** and one phone or projector. Do they argue about hints and proof?
2. **Games 13, 15 and 20 with someone new.** Say nothing. Do they play correctly within 10 seconds?
3. **Games 21 and 22 yourself,** every scene and answer. A wrong one teaches a dangerous habit. Then 37, against its sources.
4. **Game 19 on the oldest phone you have.** Does it run smoothly?
5. After any game, ask the player to explain the idea. If they cannot, the learning steps need work.
