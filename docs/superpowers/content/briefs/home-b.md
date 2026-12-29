# Home screen, design B ("Today first")

Chosen by Merijn on 23 Dec from five designs (https://claude.ai/artifact/LfcSjgPbPZy7m7U2gmekKy): "Let's go with B, but the lesson to follow next should also hold the subject."

The start screen (`renderStart` in `src/ui/home.js`), from top to bottom:
1. The painting of the next lesson, from edge to edge, about the top half (sceneFor: lesson, module, then the mountain). The name, today's goal ring and the streak lie over its calm top, readable on every painting, light and dark.
2. One card over the lower edge of the painting: the SUBJECT with its icon as the largest word; then the lesson title; then "Module <name>, nog <n> minuten"; then one button "Verder" ("Begin" for a lesson not started) that opens that lesson itself, not the subject's home.
3. The subjects as round pictures with one word each, at least 64 px, tap opens the subject's home. Four now, a fifth (World knowledge) must fit or slide sideways. No reason lines, no next-lesson lines. Pictures: Spreken Ken howling until its own painting is there; Engineering eng.flow.takt; Projecten eng.flow.bottleneck (barge at the lock); Prestaties eng.quality.capability (target). One table, easy to swap.

Gone from the start screen: everything about recalling questions (the begin button never points to a recall round; recall stays on the subject and module screens), "Mijn echte week" (also from the course homes; the feature and its stored data stay, with one quiet entry in Settings), "Of kies een vak", the level line.
Kept: the one-time notices (streak broken, medals, Ken's name medal, a level-up not seen), the offline line, the tour for a visitor. A new visitor gets Ken's introduction once, small, not every day. The next lesson may be a speaking drill: then the subject Spreken with the drill's name and Ken.

360 to 430 px wide: no scrolling at 412x890 with normal text; at larger text it may scroll. Wide screens keep a sensible layout. Tap targets 44 px. No layout jump while the lesson title loads. The painting of the next lesson loads first; the round ones small (new small webp files, under 12 kB each, in SHELL). Works offline and under the content security policy.
