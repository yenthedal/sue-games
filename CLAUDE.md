# SUE Games: project rules

50 one-minute games about what lies under the street: finding it, missing it, damaging it and living with the result. For students, engineers, site teams and visitors at events.

**Why it is needed:** people rarely skip a utility survey because they lack a definition. They skip it because of time, cost, habit or pressure. These games let them feel that choice and its result.
**How it works:** the player picks a level, sees only that level's games, plays for about a minute, and can replay at once.

Read this file and PROGRESS.md at the start of every session. In GAMES.md, read only the current game's row and its level notes. Read CASES.md only for games 37 to 44.

## First page
- Six large doors, one for each level. Nothing else competes for attention.
- After a door is chosen, show only that level's games. A clear Back button returns to the doors.
- No level is locked. A facilitator can share a direct link such as `?level=4` or `?game=24`.
- Each game shows: name, solo or team, and time.

## Shape of a game
| Part | Time |
|---|---|
| Animated demo of the main action, can be skipped | 5 seconds |
| Play | 60 seconds (cases and role games: up to 120) |
| Result: what happened and why | 10 to 15 seconds |
| Learning steps (`learn.js`) | 2 to 4 minutes, required before the first replay |
| Play again, slightly harder | the player's choice |

A game may run longer where it needs to, up to 10 to 15 minutes in total.

- One game teaches **one idea**.
- Three difficulty steps on replay: normal, a twist, then expert.
- Team games: 2 to 6 players around one device or one projector, passing it or voting by show of hands.

## Easy to understand (required)
- The goal stays visible in one short line, such as "Reach the pipe without breaking anything".
- The first action is shown by a moving hand or a gentle pulse. It appears only until the player's first tap. After that the game does not guide; the player asks with "?".
- A "?" button replays the demo and pauses the timer.
- Every result explains the reason in one sentence. Never show only a score.
- After the result, "What was this about?" opens four short learning steps: the idea with a diagram, how it really works (each term with its meaning, where the player met it in the game, and what it looks like on a real site with a small sketch from `shared/site-art.js`), facts with a source link, and a self-check with reasons. Ideas and facts open one at a time, and the player submits both answers before "Play again", "Home" and "Other games" appear. Submitting marks the right answers and explains why. The Back arrow always works.
- Test: a first-time player should be playing correctly within 10 seconds.

## Tone for each level
- **Levels 1 and 2:** playful. Level 1 uses no technical words until the result screen.
- **Level 3:** tense and realistic.
- **Level 4:** human and funny. Every role has a fair reason for what it does. No villains.
- **Level 5:** respectful. People died or were injured. No confetti, jokes, explosion spectacle or stars. See CASES.md.
- **Level 6:** calm and satisfying.

## Consequences
Where it fits, the result shows four meters: **cost, time, safety, public trust**. Then offer "See later", which moves the same street forward by 1 day, 1 year and 10 years.
Game numbers are invented for play. Label them "game values" in NOTES.md, and never present them as real data.

## Views
Each row in GAMES.md names a view. Use the one that makes the idea clearest:
- **Top:** routes, marking, planning
- **Side cut:** depth, soil, layers
- **Split:** the street above and the hidden ground below, revealed at the end
- **3D:** crossings and clearance (Three.js saved in the repo, simple shapes)
- **First person:** pressure and hazard decisions
Offer a "lift the road" moment whenever hidden pipes are revealed. It should be the signature moment of this collection.

## Look
- Neighbouring games must differ in view, material, colours, lettering and sound. Each game has its own style.css.
- Avoid the generic AI look: no purple or neon gradients, glass panels, grids of rounded white cards, emoji as art, default fonts, or faceless cartoon people.
- Start from real things: soil, clay, tar, tin sheets, spray paint, survey paper, trench walls. Use Indian streets naturally.
- Prefer our own photos, sketches and scans from `art-source/`, then CC0 art. List every source in CREDITS.md.
- Animation, sound, mute button, "reduce motion" support and light phone vibration are expected. Tapping skips any animation.
- Before building the full first game of each level, make one still picture as a style test.

## Technical rules
- Plain HTML, CSS and JavaScript modules. No build step, login, tracking, paid tools or CDN.
- Works on GitHub Pages and offline through a local server. Use relative links only.
- Works at 360 px phone width, on a laptop and on a projector, with touch and mouse. Tap targets at least 44 px. Never use colour alone.
- `logic.js` holds the rules as pure functions, tested with `node --test`. `data.js` holds numbers and text.
- 3D games need a 2D fallback for phones that cannot run them.

```
index.html           the six doors
shared/              timer, sound, demo hand, results, accessibility
games/NN-name/       index.html, style.css, data.js, logic.js, logic.test.js, learn.js, art.js, view.js, NOTES.md
docs/                GAMES.md, CASES.md, screenshots/
```

## Accuracy
- Do not invent facts, standards, clearances, statistics or cases. If one is needed and is not in these files, write "TO CHECK" in NOTES.md and leave it out of the game.
- Clearances, marking colours and emergency steps differ by country and utility owner. Name the source, or keep it general.
- Every game stays "Draft" until Vignesh has checked its technical content.

## NOTES.md for every game
How it works, why it is needed, the one idea, how to run it with a group, two discussion questions, sources, and TO CHECK items.

## Done means
- [ ] Tests pass
- [ ] A new player understands it in 10 seconds
- [ ] Played at phone, laptop and projector size
- [ ] The result explains why
- [ ] Looks different from its neighbours
- [ ] NOTES.md written and PROGRESS.md updated

## Working style
Commit and push after each small working part. Edit only what changes. Do not print whole files. Build only the games asked for.
