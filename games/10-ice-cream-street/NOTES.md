# 10. Ice Cream Street (Draft)

**How it works:** One shop needs a new pipe. Bring it across the road, five tiles, towards the flag. For each tile choose "Peek" (look first), "Dig" (fast) or "Go under" (slow, but safe). A shared line crosses the way. Its covers beside the way hint where. If you cut it, every shop further along the line closes and its ice cream melts. After each pipe the road lifts and shows the whole line.

**Why it is needed:** "We only cut one cable" sounds small. Here the player sees how far one cut travels.

**The one idea:** One cut affects many people.

**Steps:** one cable with two covers; a cable from the left and a pipe from the right with one cover each; the same plus an old empty pipe.

**With a group:** Solo game. On a projector, five people each own one shop and say aloud what they lose when it goes dark.

**Discuss**
1. Who should pay for the melted ice cream?
2. Which line near you feeds the most people, and does anybody digging there know it?

**Game values (invented):** times for each action, five shops, five tiles, all four meters.

**3D and flat:** Three.js from `shared/vendor`. Devices without 3D get a flat drawing. Add `?flat` to the address to see it.

**Sources:** None for the game itself. The learning steps list theirs on screen and in `learn.js`.

**TO CHECK**
- All of `learn.js`. The facts come from search extracts of the linked pages, which were not opened in full.
- In the game, all shops hang on one line from one side. Real networks can often be fed from two sides. Is a note needed?
- "Go under" is simplified. Step 2 says that depth must be proven first. Is that strong enough?

**Keyboard:** P or 1 peeks, D or 2 digs, U or 3 goes under.
