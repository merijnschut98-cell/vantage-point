# Review: 3D version of "Getting to know a robot" (eng.lines.robotbasics)

23 Dec 2026. Reviewed: branch film-robotbasics, commit 9e259f2d1. Not the builder.

**Verdict: do not render this commit. Ready to render once the diff below is applied** (it was applied to a copy, scanned
and looked at in both languages). Findings 1 to 4 would each have been a reason to render again.

Images: `/tmp/claude-0/s/442179695426/scratchpad/robot-review/img/` (temporary folder; `before-` is the commit, `after-`
is with the diff). Times are on the narration's clock, EN unless noted.

## Findings

### High: wrong or unsafe picture

1. **The robot runs in automatic with the setter still beside it.** EN 124.0 to 124.6 s, NL 116.5 to 117.1 s. The narration
   says "With the cell empty", the lamp is green, the arm swings toward the belt at full speed, and the man stands
   there until he vanishes in one frame. The report calls it a fade; the code only switches him off.
   Image `before-124.55-setter-in-automatic.jpg`. Fix (in the diff): he fades out in the 0.9 s pause before the beat,
   while the arm stands still; automatic starts in an empty cell. Images `after-123.6.jpg`, `after-124.3.jpg`.
2. **The elbow goes into the machine during "axis 2".** EN 33.1 to 33.6 s, NL 32.1 to 32.5 s: up to 3.6 cm inside the
   housing. Image `before-033.3-elbow-in-machine.jpg`. Fix (in the diff): axes 1 and 2 swing to the open side and back.
   A geometry scan of every fourth frame then finds no contact in either language. Image `after-033.3.jpg`.
3. **"Exactly one joint moves" was not true for axis 2.** The forearm stayed level while the upper arm tilted, so on a
   serial arm axis 3 moved too. Fix (in the diff): the forearm now tilts along with the upper arm.

### Medium: the learner misses the point

4. **The gripper shows one finger** while the narration says "two or three fingers that close round the part" (EN 41 to
   47 s, NL 40 to 45 s). The fingers close in the viewing direction. Image `before-044-gripper.jpg`. Fix (in the diff):
   the gripper is turned a quarter on the flange, so both fingers and the tool centre point between them are visible.
   The belt stop becomes a low bar with two lugs, so the finger passes between them. Image `after-full-045.80.jpg`.
5. **Scene 1, beat 3 names the loading table, the camera shows the belt** (EN 13.7 s, NL 14.1 s). The table slides to the
   edge and the machine is cut off. Image `before-014.9-camera.jpg`. Fix (in the diff): keep the camera of beat 2.
   Image `after-014.9.jpg`.
6. **The lines of the cards are a third thinner than in the flat MP4.** The flat film is made at 1280 wide, the overlay ran
   at 1920, and the lines are set in screen pixels. The pendant drawing almost disappears on a phone. Image
   `before-086-card-lines.jpg`. Fix (in the diff): the overlay runs at 1280 and is scaled up. Image `after-086.jpg`.
7. **The dotted path is not the path.** The arm swings in an arc, the line from P20 to P30 is straight, so the dot leaves its
   line (EN 66 to 70 s). The flat film has the same fault. Fix (in the diff): the line follows the real arc; P10 to P40
   stay where they were. Image `after-full-073.00.jpg`.

### Low: detail

8. **The nest shoots out of the machine** at up to 2.5 m/s, at the moment the robot grips the next part. Fix (in the
   diff): it comes out while the robot waits above the table with the amber lamp on, which also explains the wait.
   Largest step 8.4 cm per frame before, 2.6 cm after.
9. **The next part appears on the belt from one frame to the next** (for example EN 9.6 to 9.7 s; images
   `before-009.6-no-next-part.jpg`, `before-009.7-next-part.jpg`). Fix (in the diff): a short fade-in. The belt starts
   inside the fence, so parts still have no visible origin; the flat film has that too.
10. **Dark chips in the orange and yellow paint read as rust.** Fix (in the diff): an option in `style.mjs` that leaves the
    chips out and keeps the scratches. The default is unchanged, so the weld cell does not change.
11. `films-3d/REPORT.md` needs updating after the diff: the axis tour, the nest, the setter's exit, the camera of beat 3.

## Answers per point

**1. Same content.** Words, numbers and labels: identical. A script compared every visible text of the flat page and the 3D
overlay every 0.5 s: 275 moments EN, 260 NL, no difference, none off screen; the same again with the diff. Both run on the same
timing file. Named parts are in view at their moment, except findings 4 and 5. In the first seconds of scene 3 the
gripper is behind the card, about as in the flat film; the pendant, which is what is named, is visible.

**2. Over time.** 115 moments EN and 111 NL looked at next to the flat film (every 2 s, plus each scene change and beat).
Every frame scanned for jumps in both languages: none in the arm (largest step 0.20 rad and 7.4 cm). Joint ranges:
J1 17 to 162, J2 -35 to 11 from vertical, J3 -118 to -63, J4 +/-57, J5 69 to 132, J6 17 to 222 degrees. All plausible;
J5 at 132 is near the limit of many arms, only briefly in the axis 5 tour. No cable through metal seen. Text on a 360 px
phone: letters are 10.1 px, the same as the flat film; readable (`after-phone-360.png`).

**3. True to life.**
- Enabling switch on the back: correct. [Omron T20](https://www.manualslib.com/manual/1956794/Omron-T20.html?page=17) has it
  on the back, [Epson TP1](https://www.manualslib.com/manual/49024/Epson-Tp1.html?page=33) on the left rear,
  [Universal Robots](https://www.universal-robots.com/manuals/EN/HTML/SW5_24/Content/prod-usr-man/complianceUR20/3petp_UR30/3petp-UR30-description.htm)
  on the underside. The card draws it at the edge, as the flat film does; acceptable.
- Three positions, motion only in the middle: confirmed by the [ABB IRB 140 manual](https://www.manualslib.com/manual/1384464/Abb-Irb-140.html?page=32).
- 250 mm/s in manual mode: confirmed by ABB ([IRB 6400R](https://www.manualslib.com/manual/2344470/Abb-Irb-6400r.html?page=135)).
  The arm stays under it in scene 3: at most 150 mm/s EN and 164 mm/s NL.
- A person inside belongs with manual mode and the pendant in hand; in automatic, entry must stop the robot
  ([SICK white paper](https://sick.com/media/docs/6/96/996/Whitepaper_Safe_Robotics_en_IM0072996.PDF)). Hence finding 1.
- These facts come from search extracts of the manuals; the ISO 10218 text itself was not read.

**4. The look at full size** (3.9, 13.2, 45.8, 73.0 and 99.5 s, rendered with the diff), what looks fake, worst first:
1. The gripper as a block with one finger: fixed (4).
2. Chips that read as rust: fixed (10).
3. The scratches read as cracks on the robot's cover plates at 45.8 s. Optional: halve them in the same paint option.
4. The setter: a ragged seam at the hips at 99.5 s. Optional: lower the edge of the torso by 2 cm.
5. Plain machine and hall: leave it. It keeps the eye on the robot, and more detail is not worth a delay.

The builder's changes: taller setter, good (the flat one is child-sized). Hidden fence corner in the close-ups, good: it fades
during the glide and nothing named is lost. Arm that drives where the flat film cuts, good. Nest that slides into the
machine, good idea, wrong moment (8).

**5. Camera for beat 3 of scene 1:** the one of beat 2 (ROBOTV). Belt left and machine right are both whole in the picture,
matching "on the left" and "on the right", and there is one camera move fewer. Only the 3D film changes; the flat film
keeps its framing.

## Before the long render

- Disk: 22 GB free now, one language needs about 13 GB of frames. Encode and clear one language before the next.
- After applying: `probe.cjs` for en and nl, then one still per scene.

## Not checked

- The diff was not looked at frame by frame at full size: 5 full-size stills EN, 15 at 960 px EN, 50 small frames NL.
- The collision scan covers the arm, gripper, hoses and held part against boxes round the machine, table, belt, stop, camera,
  bowl feeder and back fence; not the setter's cable, and not the arm against itself.
- Sound, the MP4 encoding and the poster (not made yet).

## Diff

Applies to 9e259f2d1 with `git apply` (checked).

```diff
diff --git a/films-3d/robotbasics/main.mjs b/films-3d/robotbasics/main.mjs
index d185530..0c40e89 100644
--- a/films-3d/robotbasics/main.mjs
+++ b/films-3d/robotbasics/main.mjs
@@ -46,10 +46,17 @@ KEYNAMES.forEach((row, si) => row.forEach((n, k) => { // guard: these names must
   if (Math.hypot(x + ((320 - s[0]) * w) / 640 - key[0], y + ((200 - s[1]) * w) / 640 - key[1]) > 0.6 || w !== key[2]) throw new Error(`camera key ${si}/${k} (${n}) drifted from the film`);
 }));
 
+// Scene 1, beat 3 names the machine's loading table: the flat film looks at the belt there; here the camera stays on the
+// cell of beat 2, with the belt left and the whole table right.
+KEYNAMES[0][2] = 'ROBOTV';
+
 // ---------------------------------------------------------------- renderer, scene, light, haze
 const canvas = document.getElementById('c');
 canvas.width = OUTW; canvas.height = OUTH; canvas.style.width = `${OUTW}px`; canvas.style.height = `${OUTH}px`;
-ov.style.transformOrigin = '0 0'; ov.style.transform = `scale(${OUTW / W})`;
+// The flat MP4 is made at 1280 x 720 and its lines are in screen pixels: the overlay keeps that size and is scaled up, so
+// the lines of the cards keep their share of the picture.
+const OVW = 1280; ov.style.width = `${OVW}px`; ov.style.height = `${(OVW * 9) / 16}px`;
+ov.style.transformOrigin = '0 0'; ov.style.transform = `scale(${OUTW / OVW})`;
 const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
 renderer.setPixelRatio(1); renderer.setSize(OUTW, OUTH, false);
 const scene = new THREE.Scene();
@@ -63,10 +70,10 @@ const kit = createKit(scene);
 const { mesh, box, cyl, local, rod } = kit;
 
 const M = { // real-world colours, as the weld cell
-  concrete: MAT.concrete(), yellow: MAT.paint(PALETTE.safety), floorPaint: MAT.paint(PALETTE.safety, { dust: 0.3, clearcoat: 0 }), floorDark: MAT.paint(PALETTE.hazardDark, { dust: 0.3, clearcoat: 0 }),
+  concrete: MAT.concrete(), yellow: MAT.paint(PALETTE.safety, { chips: false }), floorPaint: MAT.paint(PALETTE.safety, { dust: 0.3, clearcoat: 0 }), floorDark: MAT.paint(PALETTE.hazardDark, { dust: 0.3, clearcoat: 0 }),
   mesh: MAT.mesh('#23292B'), frame: MAT.paint('#2A3033'),
   alu: MAT.brushed(PALETTE.alu), darkAlu: MAT.brushed('#5E6468'), stainless: MAT.brushed('#B9BEC1', { dust: 0.05 }), steel: MAT.steel(), rawSteel: MAT.steel('#8A9096'), blank: MAT.plastic('#AAB0B4', { roughness: 0.34, dust: 0 }),
-  robot: MAT.paint(PALETTE.robot), joint: MAT.paint('#2E3438'), cabinet: MAT.plastic(PALETTE.cabinet, { roughness: 0.42, dust: 0.1 }), machine: MAT.plastic('#AEB2AF', { roughness: 0.4, dust: 0.12 }), slate: MAT.paint(PALETTE.machine), black: MAT.paint('#1E2224', { clearcoat: 0.1 }),
+  robot: MAT.paint(PALETTE.robot, { chips: false }), joint: MAT.paint('#2E3438'), cabinet: MAT.plastic(PALETTE.cabinet, { roughness: 0.42, dust: 0.1 }), machine: MAT.plastic('#AEB2AF', { roughness: 0.4, dust: 0.12 }), slate: MAT.paint(PALETTE.machine), black: MAT.paint('#1E2224', { clearcoat: 0.1 }),
   rubber: MAT.rubber(), wood: MAT.cardboard(), tote: MAT.plastic('#3B5668', { roughness: 0.55 }), red: MAT.plastic(PALETTE.red, { roughness: 0.35 }),
   glass: MAT.glass('#0B1A1F', { opacity: 0.85 }), screen: MAT.glass('#27505C', { opacity: 0.9 }), lamp: MAT.plastic('#B9C3C6', { roughness: 0.3 }),
   coat: MAT.figure(), finger: MAT.plastic('#41484D', { roughness: 0.32, dust: 0 }),
@@ -157,7 +164,9 @@ box({ x: BELT.x + 0.4, y: BELT.y + 1.4, w: BELT.w - 0.8, d: BELT.d - 2.8 }, BELT
 const slats = Array.from({ length: 18 }, () => box({ x: 0, y: BELT.y + 1.6, w: 0.5, d: BELT.d - 3.2 }, BELT_Z - 0.1, BELT_Z + 0.12, M.black, { r: 0.05, cast: false, cue: 'belt' }));
 for (const x of [BELT.x - 1.6, BELT.x + BELT.w + 1.6]) rod([x, BELT.y + 1, BELT_Z - 3], [x, BELT.y + BELT.d - 1, BELT_Z - 3], 2.8, M.steel, { seg: 24, cue: 'belt' });
 box({ x: PICK[0] + PART.w / 2 + 1, y: BELT.y - 4.8, w: 2.4, d: 2.4 }, 0 + BELT_Z - 6, BELT_Z + 3, M.darkAlu, { r: 0.3 });
-box({ x: PICK[0] + PART.w / 2 + 1, y: BELT.y - 4.8, w: 2.4, d: 12.8 }, BELT_Z + 3, BELT_Z + 7, M.yellow, { r: 0.4, cue: 'belt' });
+// a low bar with two lugs: the gripper's finger comes down between the lugs, over the bar
+box({ x: PICK[0] + PART.w / 2 + 1, y: BELT.y - 4.8, w: 2.4, d: BELT.d + 5 }, BELT_Z + 0.4, BELT_Z + 3.4, M.yellow, { r: 0.4, cue: 'belt' });
+for (const y of [PICK[1] - 7.2, PICK[1] + 4.6]) box({ x: PICK[0] + PART.w / 2 + 1, y, w: 2.4, d: 2.6 }, BELT_Z + 0.4, BELT_Z + 7.4, M.yellow, { r: 0.4, cue: 'belt' });
 for (const y of [BELT.y - 2.2, BELT.y + BELT.d]) {
   box({ x: BELT.x + 2, y, w: BELT.w - 4, d: 2.2 }, BELT_Z - 2, BELT_Z + 3, M.alu, { r: 0.4, cue: 'belt', cm: TEX_CM.brushed });
 }
@@ -328,7 +337,7 @@ const arm = buildArm(kit, { body: M.robot, joint: M.joint, black: M.black, steel
 // gripper: local origin at the wrist centre, y along the tool, z the closing axis. `bend` pivots at the flange.
 const tool = new THREE.Group(); scene.add(tool);
 const bend = new THREE.Group(); bend.position.y = 6.2; tool.add(bend);
-const G = new THREE.Group(); G.position.y = -6.2; bend.add(G);
+const G = new THREE.Group(); G.position.y = -6.2; G.rotation.y = Math.PI / 2; bend.add(G); // turned on the flange: the camera sees both fingers
 const EOAT = ['gripper'];
 {
   const a = mesh(roundCylGeo(3.6, 1.6, 0.3, 32), M.slate, { parent: G, cue: EOAT }); a.position.y = 7;
@@ -377,7 +386,8 @@ function cycleParts(ct) {
   while (i < n - 1 && tt > R.CYCLE[i][2]) { tt -= R.CYCLE[i][2]; i++; }
   const f = tt / R.CYCLE[i][2];
   // the nest takes the placed part into the machine while the arm goes back, and returns empty
-  const nestY = i === 5 ? PLACE[1] + (NEST_IN - PLACE[1]) * spanE(f, 0.15, 0.9) : i === 6 ? NEST_IN : i === 7 ? NEST_IN + (PLACE[1] - NEST_IN) * spanE(f, 0, 1) : PLACE[1];
+  // while the arm waits above the table (in the first cycle it is there already)
+  const nestY = i === 5 ? PLACE[1] + (NEST_IN - PLACE[1]) * spanE(f, 0.15, 0.9) : i >= 6 || (i === 0 && ct > R.CYCLE_T) ? NEST_IN : i === 1 && ct > R.CYCLE_T ? NEST_IN + (PLACE[1] - NEST_IN) * spanE(f, 0, 0.8) : PLACE[1];
   const onNest = (i === 3 && f >= 0.5) || i === 4 || i === 5 || i === 6;
   // after the pick the belt brings the next part up to the stop (while the arm carries this one away)
   const fed = i === 8 ? 0 : i === 0 ? spanE(f, 0.1, 1) : 1;
@@ -395,7 +405,10 @@ function raw(t) {
     const j = Math.min(5, Math.floor(p * 6)); const q = Math.sin((p * 6 - j) * Math.PI * 2);
     out.q = model.ik(R.HOME);
     const k = ['q1', 'a2', 'a3', 'q4', 'a5', 'q6'][j];
-    out.q[k] += [0.45, 0.17, 0.22, 1.0, 0.55, 1.5][j] * q;
+    // axes 1 and 2 go to the open side only and back: the other way the elbow would go into the machine
+    const once = (1 - Math.cos((p * 6 - j) * Math.PI * 2)) / 2;
+    out.q[k] += j < 2 ? [-0.7, -0.26][j] * once : [0, 0, 0.22, 1.0, 0.55, 1.5][j] * q;
+    if (j === 1) out.q.a3 -= 0.26 * once; // a3 is the forearm's angle to the floor: with only axis 2 turning it tilts along
     out.lit = j;
   }
   if (sid === 1 && (kb >= 2 || s.listKind)) out.beltPart = false;
@@ -440,16 +453,17 @@ function stateAt(t) {
   if (b.si === 2 && b.bi === 3) { // automatic: drive to the belt, take a part, then run the cycle from there
     const from = raw(b.start - 0.002);
     const x = steps(dt, from, [[1.1, PICKQ.up(), 1, false], [1.5, PICKQ.dn()], [1.8, null, 0, true], [2.2, PICKQ.up()]]);
-    if (x) { const now = raw(t); return { ...now, ...x, beltPart: dt < 1.7, beltX: PICK[0], feed: 1, nestPart: false, nestY: PLACE[1], setter: 1 - spanE(dt, 0, 0.6) }; }
+    if (x) { const now = raw(t); return { ...now, ...x, beltPart: dt < 1.7, beltX: PICK[0], feed: 1, nestPart: false, nestY: PLACE[1], setter: 0 }; }
     const ct = (dt - 2.2) * 1.4; const c = cycleParts(ct); const st = R.cycleAt(ct); const now = raw(t);
     return { ...now, q: model.ik(st.tcp), open: st.open, holding: st.holding, beltPart: c.belt, beltX: c.beltX, feed: c.feed, nestY: c.nestY, nestPart: c.onNest, setter: 0, wait: st.what === 'wait' };
   }
-  if (b.si === 2) { cur.beltPart = true; }
+  if (b.si === 2) { cur.beltPart = true; if (b.bi === 2) cur.setter = 1 - spanE(t, b.start + b.dur, ATL.scenes[2].beats[3].start - 0.05); } // gone before automatic starts
   return cur;
 }
 
 // How far the near corner is out of the way (0..1): in the two close-ups on the nest it would stand in front of the
 // named thing; the flat film draws it as thin lines, here it turns faint over the camera's glide.
+function seeThrough(m, a) { const mat = m.material; if (mat.transparent !== a < 1) { mat.transparent = a < 1; mat.needsUpdate = true; } mat.opacity = a; m.castShadow = a > 0.5; }
 const CLOSE = new Set(['PATHV', 'CRASHV']);
 function ghost(t) {
   const b = beatAt(t); const names = KEYNAMES[b.si];
@@ -486,8 +500,8 @@ const px = (r, p) => (r / V(p).distanceTo(camera.position)) * (H / 2 / Math.tan(
 const f2 = (v) => v.toFixed(2);
 // The flat film's thin marks were drawn on its dark ground; on the lit floor and grey mesh each line gets a dark
 // under-stroke and each word a small card (the same card colours), so they stay readable on a phone.
-const under = (tag, w) => `<${tag} style="fill:none;stroke:var(--anatomy-shade-0);stroke-width:${w};opacity:.75" vector-effect="non-scaling-stroke"/>`;
-const circle = (cls, p, r) => { const [x, y] = toStage(p); const at = `cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}"`; return (cls === 'rb-tcp' ? '' : under(`circle ${at}`, 7)) + `<circle class="${cls}" ${at}${cls === 'rb-ghost' ? ' style="stroke-width:2.4"' : ''}${cls === 'rb-s' ? ' style="stroke-width:3.5"' : ''}/>`; };
+const under = (tag, w) => `<${tag} style="fill:none;stroke:var(--anatomy-shade-0);stroke-width:${(w * OVW) / W};opacity:.75" vector-effect="non-scaling-stroke"/>`;
+const circle = (cls, p, r) => { const [x, y] = toStage(p); const at = `cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}"`; return (cls === 'rb-tcp' ? '' : under(`circle ${at}`, 7)) + `<circle class="${cls}" ${at}${cls === 'rb-ghost' ? ' style="stroke-width:1.6"' : ''}${cls === 'rb-s' ? ' style="stroke-width:2.4"' : ''}/>`; };
 const line = (cls, d, style = '') => under(`path d="${d}"`, 7) + `<path class="${cls}" d="${d}" style="${style}"/>`;
 const text = (p, s, anchor = 'middle', size = 20) => {
   const [x, y] = toStage(p); const w = s.length * size * 0.6 + 12; const x0 = anchor === 'start' ? x - 6 : x - w / 2;
@@ -498,13 +512,14 @@ function words(x, joints, tcp) {
   let h = '';
   if (sid === 1 && kb === 0) {
     const j = x.lit; const jp = joints[j];
-    if (j === 0) { const pts = Array.from({ length: 37 }, (_, i) => toStage([PED[0] + 13 * Math.cos((i / 36) * Math.PI * 2), PED[1] + 13 * Math.sin((i / 36) * Math.PI * 2), 47])); h += line('rb-s', `M${pts.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}Z`, 'stroke-width:3.5'); } else h += circle('rb-s', jp, px([0, 15, 12, 9, 8, 8][j], jp));
+    if (j === 0) { const pts = Array.from({ length: 37 }, (_, i) => toStage([PED[0] + 13 * Math.cos((i / 36) * Math.PI * 2), PED[1] + 13 * Math.sin((i / 36) * Math.PI * 2), 47])); h += line('rb-s', `M${pts.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}Z`, 'stroke-width:2.4'); } else h += circle('rb-s', jp, px([0, 15, 12, 9, 8, 8][j], jp));
     h += text(add(jp, [0, 0, j === 0 ? 14 : 18]), `${LANG === 'en' ? 'axis' : 'as'} ${j + 1}`);
   }
   if (sid === 1 && kb >= 2) {
     const pts = [R.PICK_UP, add(R.lerpCyl(R.PICK_UP, R.PLACE_UP, 0.5), [0, 0, 10]), R.PLACE_UP, R.PLACE_DN];
-    const sc = pts.map(toStage);
-    h += line('rb-dash', `M${sc.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}`, 'stroke:var(--fp-accent);stroke-width:2.2') + pts.map((q) => circle('rb-ghost', q, px(2.2, q))).join('');
+    const way = pts.slice(1).flatMap((q, i) => Array.from({ length: 16 }, (_, k) => R.lerpCyl(pts[i], q, (k + (i ? 1 : 0)) / (i ? 16 : 15)))); // the arc the tool really drives
+    const sc = way.map(toStage);
+    h += line('rb-dash', `M${sc.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}`, 'stroke:var(--fp-accent);stroke-width:1.5') + pts.map((q) => circle('rb-ghost', q, px(2.2, q))).join('');
     if (kb === 2) h += pts.map((q, n) => (n === 3 ? text(add(q, [12, 8, -2]), 'P40', 'start') : text(add(q, [0, 0, 7]), `P${(n + 1) * 10}`))).join('');
     if (kb === 3 && x.bend > 0) h += circle('rb-ghost', R.PLACE_DN, px(2.8, R.PLACE_DN));
   }
@@ -551,11 +566,13 @@ window.__frame = (t) => {
   const feeding = x.beltX < PICK[0] - 0.01;
   parts.next.visible = true; parts.next.position.copy(V([feeding ? -93 + 28 * Math.max(0, x.feed - 0.75) : -86, PICK[1], BELT_Z + PART.h / 2]));
   parts.next.visible = !feeding || x.feed > 0.75; parts.queue.visible = false;
+  parts.next.traverse((m) => { if (m.isMesh) seeThrough(m, feeding ? clamp((x.feed - 0.75) / 0.2, 0, 1) : 1); }); // no part from nothing in one frame
   nest.position.set(PLACE[0], 0, x.nestY);
   parts.table.visible = x.nestPart; parts.table.position.copy(V([PLACE[0], x.nestY, TABLE_Z + 1.2 + PART.h / 2]));
   // belt ribs ride along when the belt feeds
   slats.forEach((s, i) => { s.position.x = BELT.x + 3 + i * 4 - 1 + (x.beltX - PICK[0]) % 4; });
-  setter.visible = x.setter > 0.02; cable.visible = setter.visible; setterShadow.visible = setter.visible;
+  setter.visible = x.setter > 0.02; cable.visible = setter.visible; setterShadow.visible = x.setter > 0.5;
+  setter.traverse((m) => { if (m.isMesh) seeThrough(m, x.setter); }); seeThrough(cable, x.setter);
   hookPendant.visible = !setter.visible;
   const s = x.s;
   lampSet(stack.hand, s.handLamp && x.setter > 0.5, PALETTE.amber);
diff --git a/films-3d/style/style.mjs b/films-3d/style/style.mjs
index c092916..ce82995 100644
--- a/films-3d/style/style.mjs
+++ b/films-3d/style/style.mjs
@@ -159,8 +159,8 @@ export function concreteSet(size = 1024) {
 }
 
 // painted steel: orange-peel, mottling, scratches (lighter, rougher), small chips that show grey primer
-export function paintSet(size = 512) {
-  return once('paint', () => {
+export function paintSet(size = 512, chips = true) {
+  return once(chips ? 'paint' : 'paint-whole', () => {
     const peel = fbm(21, 2, 64); const mott = fbm(22, 3, 4); const chipN = fbm(23, 4, 8);
     const h = new Float32Array(size * size); const al = new Float32Array(size * size); const ro = new Float32Array(size * size); const mt = new Float32Array(size * size);
     const mask = new Float32Array(size * size);
@@ -173,7 +173,7 @@ export function paintSet(size = 512) {
     scratchInto(h, mask, size, 24, 60, size * 0.25, 0.6);
     for (let i = 0; i < mask.length; i++) {
       const u = (i % size) / size; const v = Math.floor(i / size) / size;
-      const chip = chipN(u, v) > 0.74 ? 1 : 0;
+      const chip = chips && chipN(u, v) > 0.74 ? 1 : 0;
       const m = Math.max(mask[i] * 0.8, chip);
       al[i] = al[i] * (1 - m) + 0.62 * m; // the colour is multiplied in: scratches and chips read as grey primer or steel
       ro[i] = ro[i] * (1 - m) + 0.62 * m;
@@ -373,7 +373,7 @@ roughnessFactor = clamp(roughnessFactor + dustM * ${WEAR.dustRough.toFixed(2)},
 export const MAT = {
   // painted steel: semi-gloss enamel with a faint clearcoat, scratches and chips (paintSet)
   paint(color, o = {}) {
-    const t = paintSet();
+    const t = paintSet(512, o.chips !== false); // chips: false keeps the scratches and leaves the dark chips out
     return wear(new THREE.MeshPhysicalMaterial({ color, map: t.map, roughnessMap: t.rough, metalnessMap: t.rough, normalMap: t.normal, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 1, metalness: 1, clearcoat: o.clearcoat ?? 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.7 }), o);
   },
   brushed(color = PALETTE.alu, o = {}) {
```
