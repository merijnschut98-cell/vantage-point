# Vantage 3D film style (render-only)

`style.mjs` holds the whole semi-realistic look, so every film that moves to 3D gets the same one. Nothing here ships:
the app plays the rendered MP4, and the shipped film page stays flat.

What it gives a film's scene file:

| export | what |
|---|---|
| `V(p)` | a film-room point `[x, y, z]` (cm, z up) to three.js; keeps the iso films' handedness, so the cell is laid out as in the flat film |
| `PALETTE` | real-world colours for machines (Merijn, 22 Dec): orange robot, light-grey cabinets, anthracite power source, safety yellow on guarding and floor lines, green welding screens, signal red; the brand only in the haze, the ground and the cards (plus the film's focus colour) |
| `MAT.*` | painted steel, brushed metal, bare steel, a welding-table top, concrete, rubber, plastic, glass, PVC curtain, paper label, cardboard, wire mesh, the figure (people are plain silhouettes) |
| `wear()` | added to every material: dust on up-facing faces, grime near the floor, a small per-object colour shift, the focus rim (`uFocus`), the focus dimming (`uDim`) and the far-prop veil (`uVeil`) |
| `FOCUS` | the named part: a band rim (smoothstep over the grazing angle) in the focus colour; every other material loses 38 % of its light while a world part is named (dimmed, never blurred); a 0.4 s cross-fade |
| `HALL`, `addHall()` | a hint of a hall: painted columns, a conveyor with cartons, another cell's fence; dust-free, colours veiled toward the floor, so they stay low-contrast |
| `addLights()`, `LIGHT` | one key light (soft VSM shadows), a weak studio environment for reflections, the arc's point light |
| `contactShadow()` | a soft dark footprint under anything that stands on the floor (cheap ambient occlusion) |
| `addHaze()`, `setHaze()` | linear haze toward the brand ground, set per frame from the focus distance |
| `CAMERA`, `placeCamera()`, `glide()` | 26 degree lens, the flat film's own azimuth and elevation, glides over a quarter beat with a log-linear zoom (constant factor per second), a slow 5 degree sway |
| `makePost()`, `POST` | depth of field on the focus distance plus an extra background blur from 1.12x the focus distance (the hall goes soft, the cell's back fence stays sharp), ACES tone mapping, vignette, fine grain |

All textures are procedural (seeded), so there are no image files and every render is identical.

How a film uses it (see `films-3d/weldcell/`):

1. The render script copies the shipped film page with read-only hooks (the stage state, the beat) and hides its flat
   world; the page is loaded in an iframe on top of the WebGL canvas. Cards, numbers and labels stay exactly as shipped.
2. The scene file builds the room from the film's `room.mjs` constants with `MAT` and the helpers, and per frame draws
   the state the flat stage would draw.
3. three.js 0.170.0 is vendored in `films-3d/vendor/` (MIT, sha256 sums in `SOURCE.md`).

Rules a film's scene follows (so every 3D film looks alike):

- Machines in their real-world colours; brand colours only in the haze, ground, cards and the focus colour.
- Focus: set `uFocus` on the named part's materials and `uDim = FOCUS.dim * any * (1 - own)` on all others, where
  `any` is the strongest world cue and each cue's strength is averaged over the last `FOCUS.fade` seconds (see
  `setFocus` and `__frame` in `weldcell/main.mjs`). Card cues (lists, numbers) dim nothing.
- Hall: place `addHall()` props behind and beside the subject, inside the band the camera actually sees (at 34 degrees
  down that is only a few metres behind the subject), never between the camera and the subject.
- The full-quality shadow map stays (Merijn, 22 Dec): 4096 VSM.

Cost on this container (no GPU, SwiftShader): about 5.7 s per 1920 x 1080 frame. The heavy parts are the 4096 VSM shadow
map and the 28-tap depth of field.

Rendering a whole film: `weldcell/render-frames.cjs` (chunked, resumable PNG frames on the narration's clock, and the
3D poster) and `weldcell/assemble.sh` (H.264 MP4 with the narration, then the listen guard); see `REPORT.md`.
