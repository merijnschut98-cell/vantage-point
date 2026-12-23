# Paintings for World knowledge (Wereldkennis)

Not sent to Merijn yet. Two pictures. Use a Gemini chat with the Primer of `gemini-image-kit.md` pasted first (no Ken in either picture). Nothing waits for them: the subject is not on screen yet.

First line in the chat, once:

> "From now on until I say otherwise: no Ken. Same style rules as before; no legible text or numbers anywhere."

## Scene: world (the header)

Where it shows: the painting at the top of the start screen when the next step is in World knowledge and its lesson or module has none of its own. Format 3:2 landscape (stored 960x640), `brand/scenes/world.webp`.

> "Scene - world. Landscape 3:2. A high dune top at early morning, looking out over a wide river mouth that meets the sea: a few small ships heading out, a harbour with cranes far off on one side, a church tower and fields on the other, a flock of geese crossing the sky towards the horizon. The subject sits in the lower two thirds, the top third is calm sky so text can sit near it. Style: opaque gouache on warm paper, painted by a skilled landscape and wildlife painter, in the manner of a natural history field guide. Realistic proportions, realistic light and atmospheric depth. Visible but restrained brushwork, soft edges in the distance and firmer edges up close. A muted palette of grey-green, slate and warm grey. Plain, flat, warm off-white sky (close to #F4F1EA). No outlines, no cartoon or vector look, no digital gloss. Do not include people, text, a signature, a frame or a border."

## Subject: world (the round picture)

Where it shows: the round picture of the subject on the start screen, 64 px on the phone. Format 1:1 (stored 192x192, under 12 kB), `brand/subjects/world.webp`.

> "Subject - world. Square 1:1. An old brass-mounted globe on a wooden stand, turned so that oceans and coastlines show as soft shapes, filling most of the square, centred, readable when cut to a circle and shown very small. Style: opaque gouache on warm paper, painted by a skilled landscape and wildlife painter, in the manner of a natural history field guide. Realistic proportions and light. Visible but restrained brushwork. A muted palette of grey-green, slate and warm grey. Plain, flat, warm off-white background (close to #F4F1EA). No outlines, no cartoon or vector look, no digital gloss. Do not include people, text, a signature, a frame or a border."

## Check before uploading

- No legible text, place names or numbers, also not on the globe.
- Header: the top third is calm enough for text, on light and dark.
- Round picture: still reads as a globe when small and cut to a circle.

After upload: convert as for the other scenes and subject pictures, keep the source under `docs/superpowers/specs/look-and-feel/scenes/`, add both to `SHELL`, and add the `world` entry to the subject picture and scene tables in `src/core/scenes.js`.
