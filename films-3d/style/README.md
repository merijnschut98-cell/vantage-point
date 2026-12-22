# Vantage 3D film style (render-only)

`style.mjs` holds the whole semi-realistic look, so every film that moves to 3D gets the same one. Nothing here ships:
the app plays the rendered MP4, and the shipped film page stays flat.

What it gives a film's scene file:

| export | what |
|---|---|
| `V(p)` | a film-room point `[x, y, z]` (cm, z up) to three.js; keeps the iso films' handedness, so the cell is laid out as in the flat film |
| `PALETTE` | brand ground and haze, the focus colour, and the brand colours used for painted parts (ochre for safety yellow, bone for machine housings, navy, green, brick); real materials stay neutral |
| `MAT.*` | painted steel, brushed metal, bare steel, a welding-table top, concrete, rubber, plastic, glass, PVC curtain, paper label, cardboard, wire mesh, the figure (people are plain silhouettes) |
| `wear()` | added to every material: dust on up-facing faces, grime near the floor, a small per-object colour shift, and the focus rim |
| `addLights()`, `LIGHT` | one key light (soft VSM shadows), a weak studio environment for reflections, the arc's point light |
| `contactShadow()` | a soft dark footprint under anything that stands on the floor (cheap ambient occlusion) |
| `addHaze()`, `setHaze()` | linear haze toward the brand ground, set per frame from the focus distance |
| `CAMERA`, `placeCamera()`, `glide()` | 26 degree lens, the flat film's own azimuth and elevation, glides over a quarter beat with a log-linear zoom (constant factor per second), a slow 5 degree sway |
| `makePost()`, `POST` | depth of field on the focus distance, ACES tone mapping, vignette, fine grain |

All textures are procedural (seeded), so there are no image files and every render is identical.

How a film uses it (see `films-3d/weldcell/`):

1. The render script copies the shipped film page with read-only hooks (the stage state, the beat) and hides its flat
   world; the page is loaded in an iframe on top of the WebGL canvas. Cards, numbers and labels stay exactly as shipped.
2. The scene file builds the room from the film's `room.mjs` constants with `MAT` and the helpers, and per frame draws
   the state the flat stage would draw.
3. three.js 0.170.0 is vendored in `films-3d/vendor/` (MIT, sha256 sums in `SOURCE.md`).

Cost on this container (no GPU, SwiftShader): about 6 s per 1920 x 1080 frame. The heavy parts are the 4096 VSM shadow
map and the 28-tap depth of field; `LIGHT.key.shadowMap` 2048 and `POST.maxBlur` 5 roughly halve it, with visibly
blockier shadow edges.
