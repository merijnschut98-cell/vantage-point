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
