# Progress

Read this with CLAUDE.md at the start of every session.

**Branch:** `first-six`. **Run:** `npm start`, then open http://localhost:8000. **Test:** `npm test`.

## Status
| Part | State |
|---|---|
| First page, six doors, level lists, direct links | Done |
| Shared frame (`shared/`) | Done |
| 1 Treasure Rush | Done, Draft |
| 11 Ghost Lines | Done, Draft |
| 24 Small Scratch | Done, Draft |
| 30 No Time, No Money | Done, Draft |
| 37 The Water Repair | Done, Draft |
| 50 Ten Years Later | Done, Draft |
| 2 Don't Wake the Snake | Done, Draft |
| 3 Echo Cat | Done, Draft |
| 4 Grandpa's Map | Done, Draft |
| 5 Spaghetti | Done, Draft |
| 6 Same Street Again | Done, Draft |
| 7 Deeper Than It Looks | Done, Draft |
| 8 Knock Knock | Done, Draft |
| 9 Low Battery | Done, Draft |
| 10 Ice Cream Street | Done, Draft |
| 12 Clay Day | Done, Draft |
| 13 Hum Hunter | Done, Draft |
| 14 Plastic Surprise | Done, Draft |
| 15 Noisy Neighbours | Done, Draft |
| 16 Which One First? | Done, Draft |
| 17 Peek Hole | Done, Draft |
| 18 Floating Phone | Done, Draft |
| 19 Scan Before Cover | Done, Draft |
| 20 Fading Paint | Done, Draft |
| 21 Dig or Stop? | Done, Draft |
| 22 Not on the Drawing | Done, Draft |
| 23 First Scoop | Done, Draft |
| 25 Something Smells | Done, Draft |
| 26 Night Shift | Done, Draft |
| 27 Blind Drill | Done, Draft |
| 28 Hanging Pipes | Done, Draft |
| 29 Road Opens Monday | Done, Draft |
| 31 Cheapest Survey Wins | Done, Draft |
| 32 The Last to Know | Done, Draft |
| 33 Not My Pipe | Done, Draft |
| 34 Share or Hide | Done, Draft |
| 35 Who Pays? | Done, Draft |
| 36 Overtime | Done, Draft |
| 38 Thirty Minutes | Done, Draft |
| 39 Five Years Quiet | Done, Draft |
| 40 The Car Park | Done, Draft |
| 41 The Missing Bend | Done, Draft |
| 42 What the File Says | Done, Draft |
| 43 Inside the Drain | Done, Draft |
| 44 Two Contractors | Done, Draft |
| 45 How Sure Is Enough? | Done, Draft |
| 46 Spend One | Done, Draft |
| 47 Move the Line | Done, Draft |
| 48 One Dig | Done, Draft |
| 49 City Memory | Done, Draft |
| Other 0 games | Not started, shown as "Coming soon" |

All six levels are complete: 50 of 50 games, all Draft. Next: Vignesh checks the technical content, and play tests with real people from REVIEW.md.

All built games stay **Draft** until Vignesh has checked their technical content.

## Choices made
- `GAMES.md` and `CASES.md` were at the top level. Moved to `docs/`, where CLAUDE.md expects them.
- Each game has two extra files: `art.js` (drawing) and `view.js` (screen and input), so `logic.js` stays pure.
- `package.json` holds only `"type": "module"` and two commands. There are no packages to install.
- Built games are switched on by filling `dir` in `shared/catalogue.js`. A test checks that their files exist.
- `?game=24&step=2` opens a game at its second difficulty step. `&seed=5` repeats the same round.
- A direct link to an unbuilt game opens its level and says it is coming soon.
- The clock never starts by itself. The demo repeats until the player taps, so sound is allowed and slow readers are not punished.
- The game stops itself when the browser tab is hidden.
- Three.js is pinned to 0.170.0, because the newest release has no small build file.
- All art is drawn in code and all sound is made in the browser, because `art-source/` does not exist yet.
- `?seconds=90` changes the length of a round, for facilitators.
- Taps cannot skip the first second of an ending, because players are still tapping when time runs out.
- Game 1: an "Ask Mole" button (3 seconds) was added, so the player can feel the choice between asking and digging blind.

- Game 11: three streets per round. In the expert step, tapping the blank clay patch paints a "?" instead of a mark.

- Game 24: people are shown only as boots and voices, so there are no faceless figures. It gives no leak or emergency steps, because those need published guidance.

- Game 30: team only, 240 seconds for real discussion, and the clock stops while a reply is read. Roles are shown by the object they bring, not by faces.
- **Time (from Vignesh, during this build):** games may run longer than one minute where they need it, up to 10 to 15 minutes in total. Used for games 30 and 37. The lists show each built game's honest length.
- Game 37: no meters, score, "See later" or sound effects after the decision, as the case rules ask. Its three steps change the pressure, not the difficulty of tapping.

- Game 50: the ageing takes about 20 seconds after the choices and can be tapped through. It is its own "See later", so that button is left out. `?flat` shows the 2D version.

- Phones held sideways get their own layout, with picture and text side by side.

- **Learning (asked by Vignesh after the first review):** each game now has four learning steps in `learn.js`, shown by `shared/learn.js`. In game 37 it comes after the last question and stays apart from the case facts.
- **Guidance (same request):** the moving hand stops at the first tap and does not return on replays. Game 30 shows its instructions on the first card only. "?" always brings the demo back. CLAUDE.md is updated to match.
- **Learning is required (asked by Vignesh):** the result leads only to the learning steps (and "See later"). Ideas and facts open one at a time; replay unlocks after both questions are submitted. Once per page load, so replays are not blocked but a new visitor starts fresh. No reading timers, because waiting is not reading. The Back arrow still leaves.
- **Game and site in every explanation (asked by Vignesh):** each term now says where the player met it in the game and how it looks on a real site, with a sketch. This replaces the comparison table. "Submit answers" shows the right answers with reasons, then Play again, Home and Other games. This replaces the rule that both answers had to be right.
- Game 2: a ring around the finger warns before the snake wakes, so losing time never feels like a trick. The garden turns sideways on wide screens.
- Game 3: answers are drawn as well as heard, with round bars for cats and flat bars for pots. Returning rings show strength, not direction.
- Game 4: 75 seconds, because looking and comparing takes longer than tapping. Age is shown by moss, cracks and sparkles, never by colour alone.
- Game 5: the player follows by eye and taps the pot. A tug costs time and shakes the whole strand, like a signal on a real cable.
- Game 6: team only, 90 seconds, so that a group can talk through three or four years. Patches stay on the same road from year to year.
- Game 7: depth is counted in bricks, so no real depth is suggested. After each try a dashed line shows where the ground used to be.
- Game 8: the clue is beside each door, so asking all is not needed, but asking every owner of a line is. No faces: an open door and a plant answer.
- Game 9: the score compares the choice with the best possible one, so luck does not decide it. The battery has four or five bars, by step.
- Game 10: three buttons and one tile at a time, so the choice stays simple in 3D. Add ?flat to see the version without 3D.
- Game 12: a rolling field and a visible beam, so it differs from the still picture of game 11. Clay and the flag come in at step 2.
- Game 13: 75 seconds. The hum is heard, shown on a needle and left behind as chalk strokes, so it works without sound. Lifting the ground is a button, so the player chooses when to compare.
- Game 14: 75 seconds. Every lane can be solved with the tools of its step. A clear hole that was not checked is called lucky, not good.
- Game 15: 80 seconds. The hum is shown at once as bars, so the player reads it and changes the settings, and does not sweep as in game 13. When pipes are joined, only the hole works.
- Game 16: Team only, 210 seconds for three streets, so the group can talk. The price of each tool is shown live, so the group sees it fall as places are ruled out. Coins can only be opened by touch or mouse.
- Game 17: 80 seconds, solo or team. Known depths are solid, guessed ones are striped. Harm is shown with one or three triangles, so it does not depend on colour.
- Game 18: 75 seconds. The error of the lamp is the error of the pipe, so the player finds the rule by dragging. Distances are called steps and are not given in metres.
- Game 19: 80 seconds. The white map line joins only the scanned points, so a missed bend can be seen. Tap or drag both work. Add ?flat to see the version without 3D.
- Game 20: 80 seconds. A lost mark cannot be sprayed back, only asked for again. A test plays all three steps with a careful player and passes every line.
- Game 21: 90 seconds, solo or team (team mode gives more time). No decision means that the digging goes on. The boss presses but also says thank you, so nobody is a villain. A hit has no sparks or flames.
- Game 22: Up to 300 seconds, team only. One pipe in each game can really be proved dead, so always protecting is safe but not the whole answer. The two decision buttons stay in view on a phone.
- Game 23: 85 seconds. The machine near a line is counted as a risk even when no pipe breaks. Spade and vacuum are each the faster choice in some trenches; a test checks this.
- Game 25: Up to 240 seconds, team only. Call and block may change places, because two people can do them at once. No flames or injured people are shown. Whether to switch off a running engine is left out, because sources differ.
- Game 26: Up to 300 seconds, team only, two handovers with changed roles. The clocks for looking (25 s) and talking (20 s) are inside the game. Calling the day shift is always possible and safe.
- Game 27: 85 seconds. The bore scrolls from left to right. Passing a line that nobody looked at counts as luck, even without a hit. A test shows that a hole at every crossing always leaves a safe way.
- Game 28: 85 seconds, 3D with a flat version (?flat). Clay needs three straps and breaks first. A tool bag on a pipe replaces a person standing on it, to keep people out of danger on screen.
- Game 29: Runs by days, not seconds: the clock stops while a result is read. The full road always needs one day more than there is, so only a changed promise gives the best result.
- Game 31: The group writes the request first, so the lesson is the list and not the price. With a complete list the cheapest offer is a good one, and the game says so.
- Game 32: 90 seconds. Tests compare three ways to play: the morning talk finishes most places with no hit, phoning is safe but slow, digging blind breaks lines.
- Game 33: 90 seconds. In tests a player with the signed list repairs about 22 problems and floods almost none. Without it, 6 to 10 streets flood. The border of each pipe is random, so nobody can learn it by heart.
- Game 34: Secret votes on a quilt map. Tests show that hiding is cheaper for one owner alone, that the street pays for it, and that only the common rules change this.
- Game 35: Five bills, two kinds come back. Tests show that a signed sentence saves coins later, and that one sentence that puts everything on the contractor never gives a good result.
- Game 36: Coins on four jars, five days as a shadow play. Tests show that a mix works in all steps, that the old rule gives hits, and that paying for no accidents only hides them.
- Game 38: First person in a drill cab. Each act costs minutes, and the comparison looks only at how soon the gas company was told. The quiet pages after a case are now shared (`shared/case.js`), and `shared/case.test.js` checks the rules of CASES.md for every case game.
- Game 39: The odd mark always lies under the old building work, so the player can find the reason to dig. The denial from the contractor's side is shown on screen.
- Game 40: The scene gives no sign when the player drives on: "Nothing happens." The pipeline is never drawn before the decision. The case page says that accounts differ and blames nobody.
- Game 41: The old drawing is dragged onto the field and falls into place. In the scene the digger always stops before the line, so nothing is hit on screen.
- Game 42: Five invented papers on a desk. First two papers disagree, then there is only a hint, then only a gap. Papers use `data-paper`, because `data-p` belongs to the start buttons of the shell.
- Game 43: 3D walk with a torch, and a flat drawing for devices without 3D (`?flat`). The comparison says that it rests on the prosecutors' statement, not on a final finding.
- Game 44: Two cards on two sides of one device, the upper one turned around on phones. Answers stay hidden until both sides have answered, and the decision needs both sides. Team only.
- Game 45: Five jobs, four levels of looking. One level too low always goes wrong here, so the result is clear; NOTES.md says that real guesses often go well. A test checks that no single level fits all jobs.
- Game 46: Each look costs one coin, each hit five. Tests with 400 games for each step show that looking at signs beats looking nowhere and looking everywhere. The US average of 4.62 stands only in the learning steps, as an average.
- Game 47: 3D card model with a flat version (`?flat`). A test drags through each street and proves that a way without moving any old pipe exists. The grid is not a clearance, and NOTES.md says so.
- Game 48: First a common month with favours, then one trench in which each owner says yes. "Touching" is a game rule and not a clearance. Tests show that each trench has a layout that suits all. Team only.
- Game 49: Eight stops in the life of one pipe, with Vignesh's events and tiers. Tests play every plan that can be paid for: exactly one is best, and it records at E5 and E7. The numbers are game values, not from the research.

## Problems noted
No problem failed three times. Open points are in REVIEW.md.
- Shell: the clock can no longer run backwards on the first frame. That froze the demo of game 19 now and then.
- Games 16 and 22 show their honest length in the list (about 4 and 5 minutes).
