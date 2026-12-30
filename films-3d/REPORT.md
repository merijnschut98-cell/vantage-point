# Semi-realistic weld cell: stills, steps 2 and 3 (22 Dec 2026)

Film: eng.joining.weldcell ("De lasrobotcel / The welding robot cell"), the best candidate from step 1
(`docs/superpowers/plans/2026-12-22-films-realism-inventory.md`). Three stills at 1920 x 1080, English:

| still | film moment | file |
|---|---|---|
| start | scene 1, beat 1 (0.6): "A robot welding cell: a guarded space in which a robot welds." Wide shot, fence in focus | `films-3d/weldcell/stills/after/start.png` |
| middle | scene 2, beat 3 (0.55): "Two stations: the operator loads one side while the robot welds on the other." The table is half-way through its turn; positioner and fixture in focus | `films-3d/weldcell/stills/after/middle.png` |
| end | scene 3, beat 4 (0.85): the closing card "what a consultant measures" over the cell | `films-3d/weldcell/stills/after/end.png` |

The first round is kept in `stills/before/`. The film's real middle by time (79 s) falls on the cycle card, which covers
the cell; the middle still is therefore the middle of the storyline (the two-station idea), not of the clock.

## How it is built

- `films-3d/weldcell/index.html` + `main.mjs`: a three.js scene of the cell, under the shipped film page in an iframe.
  The render script (`render-stills.cjs`) writes a copy of the shipped page with read-only hooks to
  `films-out/films-3d/overlay.html` (git-ignored) and hides only its flat world. So the cards, numbers, labels, fonts
  (Inter) and colours are the shipped ones, pixel for pixel, and the robot, table and stations follow the flat stage's
  own state each frame (same tool point, same table angle, same parts and welds, same focus).
- Layout: `room.mjs` constants; the camera framings are the film's own beat keys (checked at load against the page).
- Look: `films-3d/style/style.mjs` (materials, light, haze, camera, post), see `films-3d/style/README.md`.
- three.js 0.170.0 vendored from npm with licence and sha256 (`films-3d/vendor/three-0.170.0/SOURCE.md`).

## Step 3: the three things that looked most fake, and the fixes

Checked at full size and in 400 % crops, and against two references from Fronius (a product render of a FRW compact
cell with fence, positioners and light curtain, and a photo of a real turntable positioner on a hall floor).

1. **The focus glow turned steel into blue plastic.** The original's accent glow became a full-surface emissive tint;
   on the dark painted steel even a small tint dominated, so the turntable and fixture looked like translucent blue
   plastic (middle) and the fence like neon. Fix: the focus is now a thin rim light on the silhouette edges only
   (pow 6 of the grazing angle, 0.2 % surface lift). The part is still picked out in the film's focus colour; the
   material stays steel.
2. **The floor read as sandpaper and ran flat to the frame edge.** Dense dark pits and strong grain at every distance,
   no fall-off, so the cell looked like a model on a tabletop. The reference floor is smooth, sealed and low-contrast.
   Fix: far fewer and smaller pits, softer large-scale tone drift, a sealed-floor sheen (roughness about 0.6), and the
   haze is now set per shot from the focus distance (clear just before the subject, fully the brand haze at 3x), so
   the far floor dissolves into the Vantage ground colour.
3. **Objects hovered, and shadow edges were stepped.** Nothing darkened where posts, the pedestal, the cart or the feet
   meet the floor, and the 2048 shadow map over a 520 cm square gave stair-step edges at 400 %. Fix: a 4096 map over a
   tighter 380 cm square with a wider blur (soft penumbras, as under hall lighting), plus soft contact shadows under
   everything that stands on the floor.

Still visible after the fixes (smaller): the rim line shows slight stair-stepping at 400 %; the hall around the cell is
empty (no columns, racks or other machines); the operator figure is deliberately plain.

## Time per frame

Measured on this container (4 cores, no GPU, SwiftShader WebGL2), 1920 x 1080, after warm-up:

- round 1 (2048 VSM, no contact shadows): 2.1 to 2.4 s render + 0.1 to 0.2 s screenshot
- final look: **5.3 to 6.2 s render + 0.1 to 0.2 s screenshot, about 6 s a frame**

Full film at 30 fps: en 158.3 s = 4,749 frames, about **8 hours**; nl 143.8 s = 4,314 frames, about **7.2 hours**
(one process; encoding adds little). Ways down if needed: split the frame range over 3 processes (the machine has 4
cores, but SwiftShader already uses several, so expect maybe 1.5x, not 3x); a 2048 shadow map (about half the time,
slightly harder edges); render the 3D once per language only where the timing differs (the scenes differ per language,
so the frames cannot simply be shared).

## What could not be kept identical

- **Timing in the stills:** there are no narration timing files in this checkout (`films-out/` is not committed), so
  the stills use the page's designed caption timing. A full render first runs `narrate.mjs` and hands the timing to
  the overlay, as `render.mjs` does now; the 3D follows automatically.
- **The scrim behind a card** is widened from the 16:10 drawing to the full 16:9 frame (same colour and opacity): in the
  flat film the page around the drawing had the same dark colour, in 3D the cell runs to the frame edge.
- **The focus glow** is a rim light on the 3D part instead of the flat glow (fix 1).
- **The floor plate** of the flat drawing (a diorama base) is now a hall floor with a painted boundary line (safety yellow since round 2); the
  walkway tape is yellow and black hazard stripes.
- **Materials and colours of parts** (not in the original, which is monochrome; round 1, replaced by real-world colours in round 2): fence posts and light-curtain caps
  ochre, robot and controller bone, power source navy, turntable screen and front curtains tinted green PVC, the
  table and pedestal dark slate, clamps with brick-red handles, copper gas nozzle, cardboard wire drum. Labels carry
  no readable words (the original had none).
- **Shapes made more machine-like** with no new meaning: the robot gets a turret housing and motors, the fixture plate
  a welding-table hole grid, the duct spiral seams. The hot weld bead glows orange instead of the flat film's pale blue.
- **Camera:** perspective lens and a slow 5 degree sway; the framings and glide timing are the original's.
- **The shipped page stays flat:** the HTML film in the app keeps its iso drawing, only the video becomes 3D.

## Round 2 (22 Dec): Merijn's decisions applied

Merijn's answers to the five questions: real-world colours; a hint of a hall; a stronger focus cue (a thicker rim
plus dimming the rest, no blur); render the full film in both languages with a 3D poster while the in-app HTML film
stays flat; keep the full-quality shadow map. New stills: `weldcell/stills/v2/` (start, middle, end).

- **Colours.** Robot industrial orange (#E8701A); controller cabinet, door, pendant and torch-cleaning head light grey
  (about RAL 7035); power source and wire feeder anthracite; pedestal, positioner and cart dark machine grey; fence
  posts, light-curtain caps, floor line and hazard tape safety yellow (about RAL 1003) with black; welding screens and
  curtains welding-screen green; clamp handles and the emergency stop signal red; the stack light's arc lamp amber
  (it was the brand petrol). Brand colours remain in the haze, the floor's fade, the cards and the focus colour.
- **Hall.** Two painted columns, a roller conveyor with cartons and the fence of a neighbouring cell, behind the cell.
  They carry no dust pattern and their colours are veiled 55 % toward the floor, and an extra background blur
  (from 1.12x the focus distance) keeps them soft, so the cell stays the subject. The camera looks down at 34 degrees,
  so the frame only sees a few metres behind the cell; props further away never appear.
- **Focus.** The rim is now a band over the grazing angle (smoothstep 0.5 to 0.86, gain 1.5) instead of a hairline,
  and while a part of the cell is named every other material loses 38 % of its light. Cue strength is averaged over the
  last 0.4 s (five samples), so the rim and the dimming fade in and out instead of switching. A card's cue (the closing
  list) dims nothing. The light-curtain beams brighten and take the focus colour when the curtain is named.
- Checked full size and in 2x and 3x crops: the orange paint keeps its dust and wear; the rim reads clearly on the
  fixture and positioner in the middle still without washing their faces; the hall is visibly soft and lower in
  contrast than the fence in front of it; the closing card is unchanged.

## Rendering the full film

`films-out/` is git-ignored, so frames, MP4s and the poster stay outside git.

- Narration first (done once in this worktree): `node films/_kit/narrate.mjs eng.joining.weldcell --lang en,nl --local`
  writes `films-out/eng.joining.weldcell/<lang>.wav`, `.timing.json`, `.vtt`. EN is 158.27 s (4,749 frames), NL
  144.27 s (4,329 frames). The manifest says 158.3 and 143.8 s: the NL voice runs 0.5 s longer than the shipped film.
- Frames: `render-frames.cjs --lang <en|nl> --start A --end B` renders frames A to B (inclusive) as PNG at t = f/30 on
  the narration's clock, skips frames that exist, and writes each via a temporary name, so a stopped chunk resumes.
  Smoke test: frames 0 to 30 in English at 5.6 to 5.8 s per frame (3 min for 31 frames); the rerun skipped all 31;
  frames are 1920 x 1080 and steady (mean change between neighbours 1.6 of 255, mostly grain). At this speed a chunk
  of 1,000 frames takes about 95 minutes, inside a 2-hour cap; EN needs 5 chunks, NL 5.
- Assembly: `assemble.sh <lang>` refuses while a frame is missing, then encodes 1920 x 1080, 30 fps, H.264 yuv420p,
  CRF 20 preset slow, GOP 120, the narration WAV as 64 kb/s mono AAC, faststart, cut to frames/30, and runs the listen
  guard on the MP4. The flat film uses CRF 34 with the animation tune; the 3D picture's grain, haze and soft shadows
  band at that setting, so the MP4 will be bigger (estimate 25 to 45 MB per language; to be measured). A trial encode
  of the 31 smoke frames worked (h264 1920 x 1080 30/1, AAC).
- Poster: `render-frames.cjs --poster` renders scene 1 at 80 % of its length on the NL timing (as the flat poster),
  with both titles in the caption band; the 3D picture is lens-shifted up by half the band. It writes
  `films-out/films-3d/eng.joining.weldcell/poster.jpg` and `poster-640.jpg`; copying it to
  `src/content/courses/films/eng.joining.weldcell.jpg` is for the integrator, with the MP4 upload.

## Open questions for Merijn (round 1, answered 22 Dec: see Round 2)

1. Colours of real parts: is the mapping above right (ochre as the safety yellow, bone robot, navy power source,
   green screens), or should parts take their real-world colours (yellow or orange robot, grey cabinets), with the
   brand only in the background, haze and cards?
2. Surroundings: keep the cell on an empty hall floor fading into the brand haze, or add a hint of a hall (columns,
   a neighbouring line) far out of focus?
3. Focus: is the thin rim enough to show which part the narration names, or do you want it stronger?
4. The app's HTML film keeps the flat drawing while the video becomes 3D. Acceptable, or should the poster at least
   become a 3D still?
5. About 8 hours per language on this machine: acceptable for one film, or should the full render wait for faster
   hardware (or a 2048 shadow map at about half the time)?

# Semi-realistic "Getting to know a robot": whole film as a scene, stills (23 Dec 2026)

Film: eng.lines.robotbasics ("Een robot leren kennen / Getting to know a robot"), EN 137.2 s, NL 129.6 s. Not yet
rendered in full: the stills wait for Merijn.

Output (git-ignored), in `films-out/films-3d/eng.lines.robotbasics/stills/`: `en-start.png` (scene 1, beat 1),
`en-middle.png` and `nl-middle.png` (scene 2, the program P10 to P40), `en-end.png` (scene 3, automatic mode),
`en-sheet.png` (12 moments).

## How it is built

- `films-3d/robotbasics/`: `main.mjs` (the cell, the moment's state, camera, the flat words), `harness.cjs` (overlay
  with read-only hooks, server, browser), `render-stills.cjs`, `render-sheet.cjs`, `render-frames.cjs` (chunked,
  resumable), `assemble.sh`, `probe.cjs` (scans every frame for jumps without rendering).
- New, additive, in `films-3d/style/`: `kit.mjs` (building helpers and focus cue) and `robot6.mjs` (six-axis arm with
  one rotation per joint, inverse and forward kinematics). No existing file changed, so the weld cell is untouched.
- The clock is the narration's (`node films/_kit/narrate.mjs eng.lines.robotbasics --lang en,nl --local`).
- Frame scan of the whole EN film: no jump inside a scene (largest step per frame: joint 0.19 rad, tool 6.8 cm; the
  nest's quick run is the only thing over 6 cm), a part changes hands only at the belt or the nest.

## Checked against a real arm

Joint order and kind as on common six-axis arms (J1 base, J2 shoulder, J3 elbow, J4 forearm roll, J5 wrist bend, J6
flange; e.g. control.com/technical-articles/what-are-six-axis-robots). Upper arm beside the shoulder and elbow
housings, forearm in the centre plane, fork wrist, motors behind the elbow, air hoses to the gripper. The pendant has
a screen, keys, joystick, a red emergency stop on a yellow collar and the enabling switch on the back; its place on the
back comes from the film's narration, not from a source checked here.

## The three things that looked most fake, and the fixes

1. The machine and cabinet were covered in large paint blotches (the 60 cm paint texture on big flat panels): now a
   plain coated sheet metal with panel seams.
2. The guard mesh was a heavy black grid that read as a wireframe drawn over the picture: thinner-looking, part
   transparent wire; the light-curtain beams only faintly, in the wide shots.
3. Parts and gripper were near-black lumps that merged: light machined blanks, a bright gripper body, dark fingers.

Also fixed: the flat film's thin labels and path were unreadable on the lit floor (small dark cards and under-strokes);
the near corner of the fence stood in front of the nest in the two close-ups (it steps aside during the glide); the
setter was a ball-and-stick mannequin (now one smooth silhouette).

## Differences from the flat film

- Axis tour: exactly one joint moves per axis (the flat drawing moved the whole tool for axes 2 to 4).
- Where the flat film cuts from one arm pose to another between beats, the arm drives there (put the part back, take it
  again, the part leaves on the nest before the crash). The belt part stays on the belt where the flat one vanished.
- The loading table's nest slides into the machine with each part (the flat part just disappeared). Parts stay square
  to the belt and nest; the next one rides up to the stop.
- The bent tool bends at the flange; the tool centre point is off by the flat film's amount.
- The setter is 1.55 times the flat figure's height (the flat one is child-sized next to the fence) and stands a little
  further left, turned side-on so the pendant shows; its cable runs under the fence to the controller.
- The near corner (light-curtain column, fence post, one mesh panel) is hidden in the two close-ups.
- Stack light: green for automatic, amber for hand mode (the flat film uses one colour).

## Time per frame

About 6 to 7.5 s for a single still; 7.9 s sustained over 25 frames with other renders running (4 cores, SwiftShader).
EN 4,115 frames is about 9 hours, NL about 8.5 hours. A PNG frame is about 3.1 MB, so one language needs about 13 GB
of frames: more than is safely free while another render runs. Clear the other frames first, or encode in pieces.

## After the review (30 Dec 2026)

- **In step with the words.** `harness.cjs` reads the word times of the narration (`spokenMarks`): axes 1 to 3 of the axis
  tour, the rows of the tools card, and the joints that light up at "each joint has a servo motor".
- **The 1.5 m move (beat 3.3)** lasts six real seconds, centred on the sentence that says it. The path is exactly 1.5 m
  long at the setter's scale (he is 1.80 m with his helmet, so one unit is 1.5 cm) and leads away from him, over the
  loading table and down onto the nest. Tool, counter and drawn path share one clock; before and after it the robot stands
  still. The camera steps back for the move. The straight distance from start to end is shorter, about 0.75 m: a straight
  1.5 m away from him does not fit in this cell.
- **Dutch.** Panel "ingeknepen", narration "in de automatische stand" and "controleert de positie op het oog". NL is now
  130.5 s, 3,915 frames. The committed Dutch subtitles have the new text with the times of the flat video that is live;
  when the 3D video goes live, take `films-out/eng.lines.robotbasics/nl.vtt` with it.
- The build of the flat page needs `ANATOMY_SKILL` (see the realism inventory).
