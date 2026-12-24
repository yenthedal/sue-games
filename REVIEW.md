# Review: 31 of 50 games

Branch `first-six`. Run `npm start`, open http://localhost:8000. Built: **1 to 28** (all of Levels 1, 2 and 3) and **30, 37, 50**. New: 23, 25, 26, 27, 28. All are **Draft**.

## What works
- Every game goes from demo to play, result, required learning steps and replay, with three difficulty steps.
- 179 tests pass. Scripts played the new games in Chromium at phone, laptop and projector size, and opened them on a sideways phone with "reduce motion" and "?". No buttons under 44 px. All 31 demos run without errors.
- Games 10, 19, 28 and 50 are 3D and have a flat version (`?flat`).

## What is weak
- No real person has played yet. The "understood in 10 seconds" rule is **not tested**. No real phone, Safari, Firefox or screen reader. Sound was never heard.
- **25** and **26** need a group that talks, like 16 and 22; only a script has played them. **28** has small rings on a phone, and it may run slowly on old phones, like **19**. **27** gets easy once you open a hole every time. **15** is hard: two switches and a graph.
- **20:** many marks at once may be hectic on a phone. **21:** after a few rounds the pictures are known. **19** was slow on a projector-size screen without a graphics card. **7** is close to a sum. **11** is hard to grasp. **24** ends fast if you know the answer. **30** has much to read.
- All art is drawn in code. Your own photos in `art-source/` would make it warmer.

## TO CHECK
- **All games:** every `learn.js` page, above all the "On a real site" lines and sketches (general practice, written without a source). Facts came from search extracts, so open each link once. Most are from the US. NOTES.md of each game has the details.
- **1:** the one-line description of SUE. Is Mole knowing everything fair? **2:** is there an Indian owner's rule for the careful zone, and is vacuum digging used on sites you know? **3:** is "knock and listen" a fair picture of several tools?
- **4:** old plans also have scale errors. Add that? **5:** is "treat every line as live until its owner proves it is dead" your wording? **6:** the joint trench sketch gives no distances. Is a note needed? **8, 50:** line colours follow no marking standard. Say so on screen?
- **9:** "records and a walk may be enough in some parts". Agree? **10:** real networks can be fed from two sides, and "go under" needs proven depth. Is the text strong enough? **11:** does the radar picture look right (clay, stones, soil layer)? Mention that real surveys use a grid?
- **12:** a wave sees a thing or not, while real detection fades. Fair? Are 250 and 700 MHz a fair example of two antennas? Is "turns the radar's energy into heat" right?
- **13:** is "EML" your short form? The peak is always exact here. **14:** are newer pipes mostly plastic where you teach? Signs and radar are too reliable in the game. **15:** "a lower frequency often jumps across less".
- **16:** the match to quality levels D to A (ASCE 38). No tool ever rules out the true place. **17:** test hole "the size of a bucket or a tray"; a gravity drain cannot always bend. **18:** "a few centimetres" for survey receivers; the error only goes sideways.
- **19:** "only a few hours" between laying and filling. **20:** who may renew marks where you work? Some places say only the locator. **21:** are all ten scenes clear, and which Indian rule gives the right to stop?
- **22:** no source found for "live until proven dead". Is "both ends shown and signed" enough proof, or must a cable be spiked? "A cable without load may give no hum"? **24:** coating text fits steel only. The order of stop, keep open, tell owner. Whom to call, and what about a leak?
- **23:** zone width is left out on purpose. Which one do you use? Is "blunt edge, insulated handle, slide in from the side" your advice?
- **25: check before anyone trains with it.** The order of steps is general US advice. Compare it with your gas company and Indian rules. Emergency numbers, safe distance and "switch off a running engine or not" are left open.
- **26:** names Piper Alpha, where people died. Is that right here? Is the list of states (live, open, shut, not checked, broken) complete?
- **27:** clearance and test hole size are left out, as sources differ. "A drill passes through a clay sewer with hardly any sign"? **28:** straps per material are only for play. Is "soil heap or timber block under it for the night" good advice?
- **30:** are the excuses true to India, the rule changes possible, and "paid by the metre" and "lowest price wins" fair?
- **37:** open both source links. Is the invented scene, the comparison and each "could have helped" moment fair? The gas pipe above the water pipe is our drawing, not a fact. **50:** do the four choices match good practice? Is there an Indian source for clearance?

## Test first
1. **Game 25 yourself,** every card, against your own emergency rules. Then 21 and 22. A wrong answer there teaches a dangerous habit.
2. **Game 26 with four people.** Does the night shift really turn away, and do they ask questions?
3. **Games 23, 27 and 28 with someone new.** Say nothing. Do they play correctly within 10 seconds?
4. **Games 19 and 28 on the oldest phone you have.** Do they run smoothly?
5. After any game, ask the player to explain the idea. If they cannot, the learning steps need work.
