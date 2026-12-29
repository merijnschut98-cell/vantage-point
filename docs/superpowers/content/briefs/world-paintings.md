# Paintings for World knowledge (Wereldkennis)

On Merijn's list since 26 December (`gemini-image-kit.md`), with shorter prompts; this file keeps where each one goes. Two pictures here; the sixteen lesson paintings of the module Money are in `gemini-image-kit.md`, section world.money. There is no separate map painting: the subject map is drawn by the app.

Order to ask in (the order he sees them, starting with the lesson he reads first): 1. Subject - world, 2. Scene - world, 3. Scene - world.money.burden, 4. Scene - world.money.money, 5. Scene - world.money.measure.

Until they arrive the app shows the mountain painting for the header and the lessons, and a crop of its peak in `brand/subjects/world.webp` for the round picture.

 Use a Gemini chat with the Primer of `gemini-image-kit.md` pasted first (no Ken in either picture). Nothing waits for them.

First line in the chat, once:

> "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere."

## Scene: world (the header)

Where it shows: the painting behind the top of the start screen when the next step is in World knowledge, and with every module of it that has no painting of its own. The screen cuts the sides off on a phone, so the harbour stands near the middle. Format 3:2 landscape (stored 960x640, under 120 kB), `brand/scenes/world.webp`.

> "Scene - world. Landscape 3:2. The view from a high dune over a wide river mouth that opens into the sea, early morning. In the middle distance, near the centre, a harbour with a few cranes and two or three cargo ships heading out to the horizon. On the near bank fields and a small church tower; a flock of geese high over the water. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No people, no legible text, no signature, no frame."

## Subject: world (the round picture)

Where it shows: the round picture of the subject on the start screen, about 64 px on the phone, next to a row of machines, a wooden bridge, a ship's wheel and a microphone. Those four fill their circle to the edge, so this one does too: a plain paper background would look like an empty plate beside them. At 64 px only big shapes survive, so few land masses, clearly darker than the sea, and no small parts. Format 1:1 (stored 192x192, under 12 kB), `brand/subjects/world.webp`.

> "Subject - world. Square 1:1. A close view of one old globe on a desk in a quiet study. The globe is centred and fills about four fifths of the square. Only two or three large, simple land shapes in dark grey-green on a pale slate-grey sea, with a plain curved brass arm along one side. Behind it a soft, darker brown wall that fills the square to all four edges, so the round globe stands out clearly. The scene must stay readable when it is cut to a circle and shown as small as a thumbnail: strong contrast between land and sea, no thin lines, no small objects. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm brown. No people, no legible text, no place names, no signature, no frame."

## Check before uploading

- No legible text, place names or numbers, also not on the globe.
- Header: the top third is calm enough for text, in the light and the dark theme; the harbour is still in view when the left and right quarter are cut off.
- Round picture: make it 64 px wide and cut it to a circle. It must still read as a globe at a glance, with colour up to the edge.

After upload: convert as for the other scenes and subject pictures, keep the source under `docs/superpowers/specs/look-and-feel/scenes/`, replace `brand/subjects/world.webp` with the round picture (same name, already in `SHELL`), add `brand/scenes/world.webp` to `SHELL` and point `SUBJECT_SCENES.world` in `src/core/scenes.js` at it (now `FALLBACK_SCENE`). In `tests/worldsubject.test.js`, the test for the missing paintings then changes too.

## Lesson paintings: world.power (Macht en politiek), 20

Written 29 December, one per lesson, in the order of the module; not yet on Merijn's list in `gemini-image-kit.md`. Format 3:2 landscape (stored 960x640, under 120 kB). Primer for paintings without Ken. Until they arrive the lessons show the mountain painting; nothing waits for them.

1. `world.power.hague`

> "Scene - world.power.hague. Landscape 3:2. The pond beside the old parliament buildings in The Hague in early morning, a single cyclist on the path, a few windows already lit, still water. Opaque gouache on warm paper, a muted palette of ochre, slate blue and soft green. No people other than the cyclist seen from far away, no flags, no legible text, no signature, no frame."

2. `world.power.law`

> "Scene - world.power.law. Landscape 3:2. A long quiet corridor with tall wooden doors, one of them ajar with warm light falling across the floor. Opaque gouache on warm paper, a muted palette of umber, cream and grey blue. No people, no flags, no legible text, no signature, no frame."

3. `world.power.cabinet`

> "Scene - world.power.cabinet. Landscape 3:2. A long table late at night turning to first light at the window, empty chairs pushed back, stacks of paper and cold coffee cups. Opaque gouache on warm paper, a muted palette of deep blue, brown and pale gold. No people, no flags, no legible text, no signature, no frame."

4. `world.power.polder`

> "Scene - world.power.polder. Landscape 3:2. A flat green polder with a straight ditch and a small wooden footbridge where three paths meet, a windmill far away under a wide sky. Opaque gouache on warm paper, a muted palette of green, grey and soft blue. No people, no flags, no legible text, no signature, no frame."

5. `world.power.union`

> "Scene - world.power.union. Landscape 3:2. A small former border post on a quiet country road, its barrier gone, grass growing through cracks in the tarmac, one lorry passing far off between green fields, soft morning light. The top third is calm, pale sky. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No people, no flags, no legible text, no signature, no frame."

6. `world.power.brussels`

> "Scene - world.power.brussels. Landscape 3:2. A wet city square between tall glass office buildings at dusk, a row of bare flagpoles with no flags, one tram crossing, warm light from a few windows. The top third is calm sky. Opaque gouache on warm paper, a muted palette of slate, blue-grey and warm amber. No people, no flags, no recognisable landmark, no legible text, no signature, no frame."

7. `world.power.rules`

> "Scene - world.power.rules. Landscape 3:2. A factory hall seen from a raised walkway, one new machine in the foreground with a small blank metal plate on its side, morning light falling through roof windows onto a clean concrete floor. The top third is calm. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm brown. No people, no legible text or marks, no signature, no frame."

8. `world.power.enlarge`

> "Scene - world.power.enlarge. Landscape 3:2. A large round wooden table seen from above at an angle, many identical chairs around it, one chair pulled back, papers without writing, a quiet room in afternoon light. Opaque gouache on warm paper, a muted palette of warm brown, slate and grey-green. No people, no flags, no legible text, no signature, no frame."

9. `world.power.regimes`

> "Scene - world.power.regimes. Landscape 3:2. Three old stone buildings around one quiet cobbled square, each with its own door, joined by a single worn path, soft morning light. The top third is calm, pale sky. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No people, no flags, no legible text, no signature, no frame."

10. `world.power.voting`

> "Scene - world.power.voting. Landscape 3:2. A village hall set up as a polling station in the early morning, a bicycle against the wall, a red pencil on a string in a wooden booth, a closed ballot box. The top third is calm wall and window light. Opaque gouache on warm paper, a muted palette of warm brown, slate and grey-green. No people, no posters, no flags, no legible text, no signature, no frame."

11. `world.power.backslide`

> "Scene - world.power.backslide. Landscape 3:2. A wide stone courthouse stair in winter light with one lamp still burning beside the door, thin snow on the steps. The top third is calm, pale sky. Opaque gouache on warm paper, a muted palette of slate, blue-grey and warm amber. No people, no flags, no recognisable landmark, no legible text, no signature, no frame."

12. `world.power.polls`

> "Scene - world.power.polls. Landscape 3:2. A kitchen table with a folded newspaper, a pencil and two coffee cups, a paper napkin with two overlapping soft bands drawn on it, morning light from the left. The top third is calm. Opaque gouache on warm paper, a muted palette of warm brown, cream and slate. No people, no legible text or numbers, no signature, no frame."

13. `world.power.un`

> "Scene - world.power.un. Landscape 3:2. The tower of an old brick court palace above bare winter trees and a wet street, a tram far off. Top third calm sky. Opaque gouache on warm paper, muted palette. No people, no flags, no legible text, no signature, no frame."

14. `world.power.council`

> "Scene - world.power.council. Landscape 3:2. A horseshoe-shaped table in an empty hall, small lamps lit, seen from the back row. Top third calm wall. Opaque gouache on warm paper, muted palette. No people, no flags, no legible text, no signature, no frame."

15. `world.power.war`

> "Scene - world.power.war. Landscape 3:2. Two watchtowers on either side of a misty river, one small lamp in each. Top third calm sky. Opaque gouache on warm paper, muted palette. No people, no flags, no weapons, no legible text, no signature, no frame."

16. `world.power.lenses`

> "Scene - world.power.lenses. Landscape 3:2. Three pairs of old spectacles on a folded newspaper by a window, each catching the light differently; the print is only soft strokes. Top third calm. Opaque gouache on warm paper, muted palette. No people, no flags, no legible text, no signature, no frame."

17. `world.power.wartypes`

> "Scene - world.power.wartypes. Landscape 3:2. A closed wooden gate across a country lane at dusk, two empty paths meeting at it, mist over fields beyond. Opaque gouache on warm paper, muted grey-green, slate and warm grey. No people, no weapons, no flags, no legible text, no frame."

18. `world.power.closed`

> "Scene - world.power.closed. Landscape 3:2. An old stone bridge repaired with visibly newer stones in the middle, a calm river, early morning. Opaque gouache, muted palette. No people, no flags, no legible text, no frame."

19. `world.power.today`

> "Scene - world.power.today. Landscape 3:2. A wheat field under a wide sky with one small quadcopter drone far off above a line of poplars. Opaque gouache, muted palette. No people, no vehicles, no smoke, no legible text, no frame."

20. `world.power.warnews`

> "Scene - world.power.warnews. Landscape 3:2. A kitchen table at night with a phone lying face down, a folded newspaper and a cold cup of tea, a dark window behind. Opaque gouache, muted warm palette. No people, no legible text, no screen content, no frame."
