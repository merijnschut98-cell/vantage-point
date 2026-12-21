# Gemini image kit

One primer per Gemini chat, then one short request per picture. The primer fixes the style and the character so every picture stays one family. Badges get their own primer later.

## Where you are (update after every batch)

**Next time, start here:** open a new Gemini chat, paste the Primer below (with `wolf-sit.png` attached), wait for "Ready", paste the scene line from "Lesson paintings", then send **Scene – eng.gridbasics.transition**. After that, continue with the next module's table, which Claude adds here before your next session.

| Batch | Status |
|---|---|
| Ken poses: cheer, think, howl, peek, rest | done 21 Dec, in `brand/ken/` |
| Scenes eng.gridbasics: 15 of 16 | done 21 Dec, in `brand/scenes/` (sources in `docs/superpowers/specs/look-and-feel/scenes/`) |
| Scene eng.gridbasics.transition | **next** (Gemini limit reached 21 Dec) |
| Scenes for the other 46 modules (768 lessons) | prompts still to write, module by module |
| Badges | later, with their own primer |

## Primer (paste first, with `look-and-feel/wolf-sit.png` attached)

> You are the illustrator for Vantage Point Academy, a calm learning app. For the rest of this chat, every image you make follows these rules, unless I explicitly say otherwise.
>
> Style: opaque gouache on warm paper, painted by a skilled landscape and wildlife painter, in the manner of a natural history field guide. Realistic proportions, realistic light and atmospheric depth. Visible but restrained brushwork, soft edges in the distance and firmer edges up close. A muted palette of grey-green, slate and warm grey. Plain, flat, warm off-white background (close to #F4F1EA), with no shadow patch, no ground line and no vignette, so the picture can be cut out cleanly. No outlines, no cartoon or vector look, no digital gloss. Do not include people, text, a signature, a frame or a border.
>
> Character: Ken, the grey wolf in the attached reference image. Keep him the same animal in every picture: the same build, fur colours and markings, face, eye colour and size relative to the frame. Realistic anatomy: four legs, one tail, correct joints, no extra or missing limbs. He is calm and intelligent, never cartoonish, never aggressive, no bared teeth.
>
> Format: square 1:1 unless I say otherwise. Ken whole and centred, with about 10 percent empty margin on every side.
>
> I will now ask for pictures one at a time, each named "Ken – <pose>". Make exactly one image per request. If a request would break these rules, follow the rules and tell me what you changed. Reply "Ready" and wait for the first request.

## Requests (one per message, after "Ready")

1. **Ken – cheer** (right answer): "Ken standing, ears up, tail raised mid-wag, front paws just lifting as if about to hop, mouth relaxed and slightly open, looking at the viewer. Three-quarter side view."
2. **Ken – think** (wrong answer): "Ken sitting, head tilted clearly to one side, ears forward, calm curious look at the viewer."
3. **Ken – howl** (module done): "Ken sitting upright, head raised high, muzzle pointing at the sky, mid-howl, mouth softly open, eyes half closed."
4. **Ken – peek** (bottom edge of a card): "Only Ken's head, neck and both front paws, as if he rests his chin and paws on a ledge at the bottom edge of the picture and looks up at the viewer. Crop flat at the bottom edge; nothing below it."
5. **Ken – rest** (nothing to review today): "Ken lying down, curled loosely, head resting on his front paws, eyes open and relaxed. Wide 3:2 landscape this time."

## Check each picture before uploading

- Same wolf as the reference: colours, face, build.
- Anatomy: four legs, one tail, joints bend the right way.
- Background plain off-white, no shadow, no ground, no frame or text.
- Margins: nothing cropped, except "peek", which is cut flat at the bottom.

When they are uploaded: convert and cut out as in Task 1 of the look-and-feel plan, store under `brand/ken/`, add to `SHELL`, and keep the source in `look-and-feel/`.

Done 21 Dec: cheer, think, howl, peek and rest are in `brand/ken/` (sources in `docs/superpowers/specs/look-and-feel/wolf-*.png`).

## Lesson paintings (home stack card and the read card picture)

Same chat, after the primer. Start the first scene request with this line, once:

> "From now on until I say otherwise: no Ken. Landscape 3:2. A scene, not a portrait: the subject sits in the lower two thirds, the top third is calm sky or wall so text can sit near it. Same style rules as before; no legible text or numbers anywhere."

Then one request per lesson, named "Scene – <lesson id>". Pilot module eng.gridbasics:

| Lesson | Request |
|---|---|
| basics (done) | An electric kettle on a kitchen counter, steam rising, its cable running to a wall socket, soft window light. |
| load (done) | A small Dutch town at dusk with many windows lit at the same time, a brick substation in the foreground. |
| voltage (done) | A long rural low-voltage line on wooden poles along a straight polder road, getting smaller towards the horizon. |
| profile (done) | An open meter cupboard in a hallway with a modern electricity meter and neat cables, soft daylight. |
| levels (done) | Three sizes of pylon standing one behind the other across flat land: a tall lattice pylon, a mid-size one, a small pole. |
| path (done) | A fenced substation with two transformers, a cable trench running from its gate to a row of terraced houses. |
| balance (done) | A large generator in a quiet turbine hall, high windows, light falling on the machine. |
| backbone (done) | Big 380 kV pylons crossing flat Dutch farmland, offshore wind turbines faint on the sea horizon. |
| roles (done) | A utility van parked beside an open green transformer kiosk in a residential street, tools laid out, no people. |
| law (done) | A wooden desk with thick bound books, a folder and a fountain pen, no legible text, soft lamp light. |
| contract (done) | A private transformer station at the gate of a large factory, cables entering the site. |
| regulation (done) | A tidy desk with ledgers, a stack of coins and a small model of a pylon, morning light. |
| congestion (done) | A motorway jammed with traffic at dusk, running beside a line of pylons. |
| scarcity (done) | New empty industrial halls on a field, not yet connected, a large cable drum waiting beside them. |
| options (done) | A factory roof covered with solar panels and a battery container standing next to the building. |
| **transition (next)** | Wind turbines, a solar field and a line of pylons together in one landscape in early morning light. |

Check: no people, no legible text, the top third calm, the same paper and palette as the Ken pictures.
