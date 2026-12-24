# 49. City Memory (Draft)

**How it works:** You follow one pipe through eight stops in its life. At each stop you may record something with one of the tools on offer, or skip. Effort points are limited. What the city knows is shown by the pipe itself: blurred or sharp. Before the drill passes, a weak position means: pay to check, or take the risk. At the end the road lifts, and you compare the remembered pipe with the real one. The result shows your record at each stop beside the best plan. About 1 minute, then the learning steps.

**Why it is needed:** The ground is opened again and again, and each time the knowledge is buried with the soil.

**The one idea:** Every time the ground opens, the city can remember or forget.

**The framework: event-based data capture (from Vignesh)**

| Event | Exact name | Name during play | Tools at this event |
|---|---|---|---|
| E1 | Records review | Old drawings | T1 |
| E2 | Reconnaissance | Site walk | T2, T3 |
| E3 | Non-intrusive investigation | Scan the ground | T4 |
| E4 | Intrusive verification | Small test pit | T5 |
| E5 | Open-cut installation | Open trench | T2, T3, T5 |
| E6 | Trenchless installation | Drill under the road | T4 (save the drilled path) |
| E7 | Maintenance and repair | Emergency repair | T2, T3, T5 |
| E8 | Decommissioning | Pipe retired | T1 (mark as abandoned, keep its position). **TO CHECK** |

Events are not a fixed sequence. They can repeat, be skipped or happen in any order. This story uses E5, E7, E1, E2, E3, E4, E6, E8.

| Tier | Name | Examples | Position | Material | Function | Condition |
|---|---|---|---|---|---|---|
| T1 | Records / digital | drawings, GIS, staff memory | 1 | 2 | 2 | 0 |
| T2 | Optical / visual | photos, 360 images, open manholes | 1 | 2 | 1 | 2 |
| T3 | Geospatial survey | GNSS, total station, LiDAR | 3 | 0 | 0 | 0 |
| T4 | Geophysical / NDT | GPR, electromagnetic locating | 2 | 1 | 1 | 1 |
| T5 | Intrusive / direct | test pit, hand measurement of an exposed pipe | 3 | 3 | 3 | 3 |

This is not a ladder. Each tier is good at different things. 0 = little, 3 = strong. These are simplified game values.

**Steps:** ten effort points; seven; five, and the tools no longer say what they are good at.

**With a group:** Read each stop aloud. Before anybody taps, all say what they would save. Then show hands.

**Discuss**
1. When was the ground last open in your street, and what was saved on that day?
2. Who in your organisation could ask for a record after each repair?

**Game values (invented for play, not from the research)**
- Costs. E5: photos 1, survey 1, by hand 3. E7: photos 1, survey 1, by hand 2. E1: 1. E2: 2. E3: 3. E4: 5. E6: 1. E8: 1. Check before the drill: 3.
- If the position is weaker than 2 at E7, searching costs 3 points. If it is weaker than 3 before the drill, the player must decide. The risk then ends with a scrape (2 points off) or, below 2, with a hit (5 points off).
- Knowledge from several tools: the strongest value counts. Health loses one step at E7, E1 and E8, because years have passed. This is a plain game rule.
- Score: all knowledge counts double, a saved drill path counts 2, effort that is left counts 1 for each point, damage is taken off.
- Tests play every plan that can be paid for. In each step exactly one plan is best: survey at E5, measure by hand at E7, save the path at E6, mark as retired at E8. Skipping everything and recording everything lose.

**Sources:** the events, tiers and table are from Vignesh. ASCE page on standard 75-22; University of Arkansas criteria for as-builts. Both pages were read as search extracts only.

**TO CHECK**
- **E8 Decommissioning:** the tool T1 and the text "mark as abandoned, keep its position". On screen it says "retired".
- E2 with T3: the pipe is covered during a site walk, so a survey can only measure lids and other signs. The table still gives 3 for position. Keep it?
- E7: a repair opens only a short part of the pipe, but the record counts for the whole pipe. Is this simplification fair?
- E6: the saved path belongs to the new cable, not to the old pipe. The game counts it apart from the table.
- "Without a note at E8, the city knows nothing about the function": is this too strong?
- Citation: the framework is published in conference proceedings (told by the project owner). Add the title, authors, proceedings, year and link here and in `learn.js`, and compare the names of the events and tiers with the paper. No formulas, percentages or decay values from the research are used.
- All of `learn.js`, above all the "On a real site" lines.

**Keyboard:** 1 to 3 choose a tool, S skips. Before the drill, 1 checks and 2 takes the risk.
