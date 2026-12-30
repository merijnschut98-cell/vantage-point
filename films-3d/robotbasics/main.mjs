// Render-only 3D stage for the film eng.lines.robotbasics ("Een robot leren kennen / Getting to know a robot"). Not
// shipped. The shipped page stays the one source of storyline, timing, numbers, words and cards: it runs in an iframe
// on top of the WebGL canvas with its flat world hidden (harness.cjs adds two read-only hooks). Per frame: seek it to
// t, read the state its flat stage would draw, and draw that state in 3D. The few words of the flat world (axis N,
// P10..P40, the tool centre point dot) are drawn flat in the overlay, at the projected 3D points.
// The layout is the room of films/eng.lines.robots/room.mjs; the live constants come from the overlay.
import * as THREE from 'three';
import { V, PALETTE, MAT, TEX_CM, worldUV, labelTex, addLights, addHaze, setHaze, contactShadow, addHall, FOCUS, makePost, placeCamera, glide, CAMERA } from '../style/style.mjs';
import { createKit, roundCylGeo } from '../style/kit.mjs';
import { armModel, buildArm, mixAngles, orient, vec } from '../style/robot6.mjs';

const { add, mul } = vec;
const Q = new URLSearchParams(location.search);
const LANG = Q.get('lang') || 'en';
const W = 1920; const H = 1080; // the design frame; ?w= renders smaller (contact sheet)
const OUTW = Number(Q.get('w') || W); const OUTH = (OUTW * 9) / 16;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
const spanE = (t, a, b) => ease((t - a) / (b - a));

// ---------------------------------------------------------------- the overlay
const ov = document.getElementById('ov');
ov.src = `/films-out/films-3d/eng.lines.robotbasics/overlay.html?render=1&lang=${LANG}&theme=dark`;
await new Promise((res) => ov.addEventListener('load', res, { once: true }));
const OW = ov.contentWindow;
for (let i = 0; i < 200 && !(OW.__film && OW.__rb); i++) await new Promise((r) => setTimeout(r, 25));
await OW.document.fonts.ready;
const R = OW.__rb; const C = R.C; const P = R.P;
const { PED, SH_Z, LINK, TOOL, BELT_Z, PART, PICK, PLACE, TABLE_Z, HAZ, CUR_Y, FX, LC, BOWL, BOWL_Z, BIN, BIN_Z, CAM, SCAN } = C;

// room constants not in C (films/eng.lines.robots/room.mjs)
const FLOOR = { x: -160, y: -90, w: 280, d: 226 };
const FB = -80; const FF = 85; const FH = 150; const MZ = [8, FH - 4];
const BELT = { x: -100, y: -9, w: 72, d: 18 };
const CAB = { x: -152, y: -72, w: 24, d: 30 }; const CAB_H = 92;
const MACH = { x: 30, y: -76, w: 76, d: 46 }; const MACH_H = 128;
const TAB = { x: 44, y: -22, w: 40, d: 30 };
const SETTER = [-40, 58]; const PERSON = 1.55; // the flat film's figure is 79 cm; next to a 150 cm fence it reads as a child
const plan = (cx, cy, w, d) => ({ x: cx - w / 2, y: cy - d / 2, w, d });

// ---------------------------------------------------------------- the camera framings per beat (build.mjs KEYS)
const NAMED = { WIDE: [[-14, 4, 46], 580], ROBOTV: [[0, -20, 80], 400], FEEDV: [[-50, -20, 70], 420], CTRLV: [[-110, -40, 60], 420], ARMV: [[0, -20, 82], 330], GRIPV: [[-58, -1, 92], 200], PATHV: [[2, -12, 96], 330], CRASHV: [[PLACE[0], PLACE[1], TABLE_Z + 14], 210], LEFT: [[0, 0, 60], 470, [200, 210]], SETV: [[0, 12, 56], 330, [190, 215]] };
const KEYNAMES = [['WIDE', 'ROBOTV', 'FEEDV', 'CTRLV', 'WIDE'], ['ARMV', 'GRIPV', 'LEFT', 'PATHV', 'CRASHV'], ['SETV', 'SETV', 'SETV', 'WIDE']];
KEYNAMES.forEach((row, si) => row.forEach((n, k) => { // guard: these names must give the film's own camera keys
  const [p, w, s = [320, 200]] = NAMED[n]; const [x, y] = R.iso(p, P); const key = C.KEYS[si][k];
  if (Math.hypot(x + ((320 - s[0]) * w) / 640 - key[0], y + ((200 - s[1]) * w) / 640 - key[1]) > 0.6 || w !== key[2]) throw new Error(`camera key ${si}/${k} (${n}) drifted from the film`);
}));

// Scene 1, beat 3 names the machine's loading table: the flat film looks at the belt there; here the camera stays on the
// cell of beat 2, with the belt left and the whole table right.
KEYNAMES[0][2] = 'ROBOTV';
// Scene 3, beat 3: the camera steps back for the 1.5 m move, so the tool, the setter and the nest stay left of the card,
// and is back in the film's framing before the next beat.
NAMED.MOVEV = [[14, 0, 68], 430, [180, 205]];

// ---------------------------------------------------------------- renderer, scene, light, haze
const canvas = document.getElementById('c');
canvas.width = OUTW; canvas.height = OUTH; canvas.style.width = `${OUTW}px`; canvas.style.height = `${OUTH}px`;
// The flat MP4 is made at 1280 x 720 and its lines are in screen pixels: the overlay keeps that size and is scaled up, so
// the lines of the cards keep their share of the picture.
const OVW = 1280; ov.style.width = `${OVW}px`; ov.style.height = `${(OVW * 9) / 16}px`;
ov.style.transformOrigin = '0 0'; ov.style.transform = `scale(${OUTW / OVW})`;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(OUTW, OUTH, false);
const scene = new THREE.Scene();
addHaze(scene);
addLights(renderer, scene, V([-10, 10, 40]));
const camera = new THREE.PerspectiveCamera(CAMERA.fovY, W / H, CAMERA.near, CAMERA.far);
const post = makePost(renderer, OUTW, OUTH);
if (OUTW !== W) { post.mat.uniforms.uMax.value *= OUTW / W; post.mat.uniforms.uAp.value *= OUTW / W; post.mat.uniforms.uBgBlur.value *= OUTW / W; }

const kit = createKit(scene);
const { mesh, box, cyl, local, rod } = kit;

const M = { // real-world colours, as the weld cell
  concrete: MAT.concrete(), yellow: MAT.paint(PALETTE.safety, { chips: false }), floorPaint: MAT.paint(PALETTE.safety, { dust: 0.3, clearcoat: 0 }), floorDark: MAT.paint(PALETTE.hazardDark, { dust: 0.3, clearcoat: 0 }),
  mesh: MAT.mesh('#23292B'), frame: MAT.paint('#2A3033'),
  alu: MAT.brushed(PALETTE.alu), darkAlu: MAT.brushed('#5E6468'), stainless: MAT.brushed('#B9BEC1', { dust: 0.05 }), steel: MAT.steel(), rawSteel: MAT.steel('#8A9096'), blank: MAT.plastic('#AAB0B4', { roughness: 0.34, dust: 0 }),
  robot: MAT.paint(PALETTE.robot, { chips: false }), joint: MAT.paint('#2E3438'), cabinet: MAT.plastic(PALETTE.cabinet, { roughness: 0.42, dust: 0.1 }), machine: MAT.plastic('#AEB2AF', { roughness: 0.4, dust: 0.12 }), slate: MAT.paint(PALETTE.machine), black: MAT.paint('#1E2224', { clearcoat: 0.1 }),
  rubber: MAT.rubber(), wood: MAT.cardboard(), tote: MAT.plastic('#3B5668', { roughness: 0.55 }), red: MAT.plastic(PALETTE.red, { roughness: 0.35 }),
  glass: MAT.glass('#0B1A1F', { opacity: 0.85 }), screen: MAT.glass('#27505C', { opacity: 0.9 }), lamp: MAT.plastic('#B9C3C6', { roughness: 0.3 }),
  coat: MAT.figure(), finger: MAT.plastic('#41484D', { roughness: 0.32, dust: 0 }),
};
M.blank.metalness = 0.45; M.finger.metalness = 0.5;
// guard mesh: a finer, slightly open wire than the weld cell's, so the cell behind it stays readable
M.mesh.color.set('#343B3F'); M.mesh.transparent = true; M.mesh.opacity = 0.62; M.mesh.alphaTest = 0.3; M.mesh.depthWrite = false;
const flat = { r: 0.05, cast: false };

// ---------------------------------------------------------------- floor
{
  const g = worldUV(new THREE.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), TEX_CM.concrete);
  mesh(g, M.concrete, { cast: false });
  const F = FLOOR; const l = 4;
  for (const p of [{ x: F.x, y: F.y, w: F.w, d: l }, { x: F.x, y: F.y + F.d - l, w: F.w, d: l }, { x: F.x, y: F.y, w: l, d: F.d }, { x: F.x + F.w - l, y: F.y, w: l, d: F.d }]) box(p, 0, 0.15, M.floorPaint, flat);
  for (let x = -FX + 4, i = 0; x < FX - 4.1; x += 6, i++) box({ x, y: HAZ - 2, w: Math.min(6, FX - 4 - x), d: 4 }, 0, 0.16, i % 2 ? M.floorDark : M.floorPaint, flat); // the hazard line
  box({ x: CAB.x + CAB.w, y: -31, w: -16.6 - (CAB.x + CAB.w), d: 6 }, 0, 1.4, M.darkAlu, { r: 0.3, cm: TEX_CM.brushed });
}

// ---------------------------------------------------------------- fence (mesh on three sides)
const postsAt = [];
for (const x of [-FX, 0, FX]) postsAt.push([x, FB]);
for (const y of [0, FF]) for (const x of [-FX, FX]) postsAt.push([x, y]);
const nearPosts = [];
for (const [x, y] of postsAt) {
  const from = scene.children.length;
  box(plan(x, y, 9, 9), 0, 1, M.yellow, { r: 0.3, cue: 'fence' });
  box(plan(x, y, 4, 4), 1, FH, M.yellow, { r: 0.35, cue: 'fence' });
  cyl(x, y, 2.4, FH, FH + 0.8, M.black, { b: 0.3, seg: 16 });
  for (const [dx, dy] of [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]]) cyl(x + dx, y + dy, 0.7, 1, 1.6, M.steel, { b: 0.2, seg: 6 });
  if (x === FX && y === FF) nearPosts.push(...scene.children.slice(from));
}
function panel(axis, fixed, u0, u1, z0, z1) {
  const at = (u, z) => (axis === 'y' ? [u, fixed, z] : [fixed, u, z]);
  for (const [a, b] of [[at(u0, z0), at(u1, z0)], [at(u0, z1), at(u1, z1)], [at(u0, z0), at(u0, z1)], [at(u1, z0), at(u1, z1)]]) rod(a, b, 0.9, M.frame, { seg: 8, cue: 'fence' });
  const g = new THREE.PlaneGeometry(u1 - u0, z1 - z0); const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (u1 - u0)) / 9, (uv.getY(i) * (z1 - z0)) / 9);
  const m = mesh(g, M.mesh, { cue: 'fence' }); m.position.copy(V(at((u0 + u1) / 2, (z0 + z1) / 2)));
  if (axis === 'x') m.rotation.y = Math.PI / 2;
}
panel('y', FB, -FX + 2, -2, ...MZ); panel('y', FB, 2, FX - 2, ...MZ);
for (const x of [-FX, FX]) {
  panel('x', x, FB + 2, -2, ...MZ);
  const from = scene.children.length;
  panel('x', x, 2, FF - 2, ...MZ);
  if (x > 0) nearPosts.push(...scene.children.slice(from));
}

// ---------------------------------------------------------------- light curtain
const nearSide = []; // what stands between the camera and the nest in the close-ups
for (const x of LC) {
  const from = scene.children.length;
  box(plan(x, CUR_Y, 8, 8), 0, 2, M.black, { r: 0.4 });
  box(plan(x, CUR_Y, 4.4, 4.4), 2, 140, M.yellow, { r: 0.6 });
  box(plan(x + (x < 0 ? 2.2 : -2.2), CUR_Y, 0.4, 2.6), 8, 136, M.glass, { r: 0.1, cast: false });
  cyl(x, CUR_Y, 2.4, 140, 142.5, M.black, { b: 0.5, seg: 20 });
  if (x > 0) nearSide.push(...scene.children.slice(from));
}
{
  const pts = []; for (let z = 12; z <= 132; z += 8) pts.push(V([LC[0] + 2.5, CUR_Y, z]), V([LC[1] - 2.5, CUR_Y, z]));
  var beams = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: PALETTE.petrolLight, transparent: true, opacity: 0.08, fog: true })); scene.add(beams);
}

// ---------------------------------------------------------------- robot pedestal (static part of the base)
{
  const [px, py] = PED;
  cyl(px, py, 16, 0, 2, M.slate);
  for (let q = 0; q < 8; q++) { const a = (q / 8) * Math.PI * 2 + 0.2; cyl(px + 13.4 * Math.cos(a), py + 13.4 * Math.sin(a), 0.9, 2, 3.2, M.steel, { b: 0.25, seg: 6 }); }
  cyl(px, py, 10, 2, 30, M.slate, { b: 0.2 });
  cyl(px, py, 14, 30, 33, M.slate, { b: 0.5 });
  cyl(px, py, 12, 33, 42, M.robot, { b: 1.0, cue: 'robot' });
  box({ x: px - 15.5, y: py - 4, w: 4, d: 8 }, 34, 40, M.black, { r: 0.6 });
}
// area scanner at the pedestal's foot (safety scanners are yellow with a dark window)
{
  const [sx, sy] = SCAN;
  box(plan(sx, sy, 10, 6), 0, 8, M.yellow, { r: 1 });
  cyl(sx, sy, 2.8, 8, 11, M.black, { b: 0.6, seg: 24 });
  box(plan(sx, sy + 3, 7, 0.4), 2, 5, M.glass, { r: 0.1 });
}

// ---------------------------------------------------------------- infeed belt
for (const x of [-94, -36]) for (const y of [-7, 7]) { cyl(x, y, 2.6, 0, 1, M.black, { seg: 14 }); box(plan(x, y, 3, 3), 1, BELT_Z - 6, M.alu, { r: 0.4, cm: TEX_CM.brushed }); }
for (const x of [-94, -36]) rod([x, -7, 22], [x, 7, 22], 0.9, M.alu, { seg: 8 });
rod([-94, -7, 22], [-36, -7, 22], 0.9, M.alu, { seg: 8 });
box(BELT, BELT_Z - 6, BELT_Z - 2, M.alu, { r: 0.5, cue: 'belt', cm: TEX_CM.brushed });
box({ x: BELT.x + 0.4, y: BELT.y + 1.4, w: BELT.w - 0.8, d: BELT.d - 2.8 }, BELT_Z - 2, BELT_Z, M.rubber, { r: 0.3, cue: 'belt' });
const slats = Array.from({ length: 18 }, () => box({ x: 0, y: BELT.y + 1.6, w: 0.5, d: BELT.d - 3.2 }, BELT_Z - 0.1, BELT_Z + 0.12, M.black, { r: 0.05, cast: false, cue: 'belt' }));
for (const x of [BELT.x - 1.6, BELT.x + BELT.w + 1.6]) rod([x, BELT.y + 1, BELT_Z - 3], [x, BELT.y + BELT.d - 1, BELT_Z - 3], 2.8, M.steel, { seg: 24, cue: 'belt' });
box({ x: PICK[0] + PART.w / 2 + 1, y: BELT.y - 4.8, w: 2.4, d: 2.4 }, 0 + BELT_Z - 6, BELT_Z + 3, M.darkAlu, { r: 0.3 });
// a low bar with two lugs: the gripper's finger comes down between the lugs, over the bar
box({ x: PICK[0] + PART.w / 2 + 1, y: BELT.y - 4.8, w: 2.4, d: BELT.d + 5 }, BELT_Z + 0.4, BELT_Z + 3.4, M.yellow, { r: 0.4, cue: 'belt' });
for (const y of [PICK[1] - 7.2, PICK[1] + 4.6]) box({ x: PICK[0] + PART.w / 2 + 1, y, w: 2.4, d: 2.6 }, BELT_Z + 0.4, BELT_Z + 7.4, M.yellow, { r: 0.4, cue: 'belt' });
for (const y of [BELT.y - 2.2, BELT.y + BELT.d]) {
  box({ x: BELT.x + 2, y, w: BELT.w - 4, d: 2.2 }, BELT_Z - 2, BELT_Z + 3, M.alu, { r: 0.4, cue: 'belt', cm: TEX_CM.brushed });
}
rod([BELT.x + 8, BELT.y + BELT.d - 2, BELT_Z - 9], [BELT.x + 21, BELT.y + BELT.d - 2, BELT_Z - 9], 3.2, M.slate, { seg: 24, bevel: 0.8, cue: 'belt' });

// ---------------------------------------------------------------- vibratory bowl feeder (stainless bowl, spiral track)
{
  const [bx, by] = BOWL;
  box(plan(bx, by, 22, 22), 0, 3, M.black, { r: 1 });
  cyl(bx, by, 6, 3, BOWL_Z - 12, M.slate);
  cyl(bx, by, 9, BOWL_Z - 12, BOWL_Z - 2, M.slate, { b: 1 });
  const prof = [[0, -2], [12.6, -2], [13.2, -1], [13.2, 8], [12.4, 8], [12, 1], [0, 1.6]].map(([r, z]) => new THREE.Vector2(r, z));
  const bowl = mesh(worldUV(new THREE.LatheGeometry(prof, 48), TEX_CM.brushed), M.stainless); bowl.position.copy(V([bx, by, BOWL_Z])); bowl.material.side = THREE.DoubleSide;
  const sp = []; for (let i = 0; i <= 120; i++) { const q = i / 120; const a = q * Math.PI * 3.2; const r = 11 - q * 4; sp.push(V([bx + r * Math.cos(a), by + r * Math.sin(a), BOWL_Z + 2 + q * 5])); }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 120, 0.6, 8, false), M.stainless);
  cyl(bx, by, 2, BOWL_Z + 1, BOWL_Z + 8, M.darkAlu, { b: 0.6, seg: 16 });
  box({ x: bx + 10, y: by - 2.6, w: 26, d: 5.2 }, BOWL_Z + 4, BOWL_Z + 5, M.stainless, { r: 0.3, cm: TEX_CM.brushed });
  for (const s of [-2.4, 1.8]) box({ x: bx + 10, y: by + s, w: 26, d: 0.6 }, BOWL_Z + 5, BOWL_Z + 6.6, M.stainless, { r: 0.2, cm: TEX_CM.brushed });
  for (const x of [13, 17, 21, 25, 29, 33]) box(plan(bx + x, by, 2.6, 2.6), BOWL_Z + 5, BOWL_Z + 7, M.rawSteel, { r: 0.4 });
  cyl(bx + 33, by, 1.4, 0, BOWL_Z + 4, M.alu, { seg: 12 });
}
// ---------------------------------------------------------------- bin of loose parts on a pallet, and the 3D camera over it
{
  for (const y of [BIN.y - 1.5, BIN.y + BIN.d / 2 - 2, BIN.y + BIN.d - 2.5]) box({ x: BIN.x - 1.5, y, w: BIN.w + 3, d: 4 }, 2.2, BIN_Z, M.wood, { r: 0.3 });
  for (const x of [BIN.x - 1.5, BIN.x + BIN.w / 2 - 2, BIN.x + BIN.w - 2.5]) box({ x, y: BIN.y - 1.5, w: 4, d: BIN.d + 3 }, 0, 2.2, M.wood, { r: 0.3 });
  box(BIN, BIN_Z, BIN_Z + 1.5, M.tote, { r: 0.4 });
  for (const p of [{ x: BIN.x, y: BIN.y, w: BIN.w, d: 1.6 }, { x: BIN.x, y: BIN.y + BIN.d - 1.6, w: BIN.w, d: 1.6 }, { x: BIN.x, y: BIN.y, w: 1.6, d: BIN.d }, { x: BIN.x + BIN.w - 1.6, y: BIN.y, w: 1.6, d: BIN.d }]) box(p, BIN_Z + 1, BIN_Z + 10, M.tote, { r: 0.6 });
  [[4, 5, 0.3], [10, 4, 1.1], [16, 7, 0.7], [7, 11, 1.9], [14, 13, 0.2], [20, 12, 1.4], [5, 15, 2.6], [11, 8, 2.2], [19, 4, 0.9], [9, 14, 0.4]].forEach(([dx, dy, a], i) => {
    const m = box(plan(BIN.x + 1.6 + dx * 0.92, BIN.y + 1.2 + dy * 0.9, 6, 3.4), BIN_Z + 1.5 + (i % 3) * 1.1, BIN_Z + 4.5 + (i % 3) * 1.1, M.rawSteel, { r: 0.6 });
    m.rotation.set(0.25 * Math.sin(i * 2.3), a, 0.2 * Math.cos(i * 1.7));
  });
  const PX = BIN.x + BIN.w + 9;
  cyl(PX, CAM[1], 4, 0, 1.6, M.black);
  cyl(PX, CAM[1], 1.8, 1.6, CAM[2] + 8.4, M.alu, { seg: 20 });
  box({ x: CAM[0] - 4, y: CAM[1] - 1.4, w: PX - CAM[0] + 6, d: 2.8 }, CAM[2] + 6, CAM[2] + 8.4, M.alu, { r: 0.3, cm: TEX_CM.brushed });
  box(plan(CAM[0], CAM[1], 12, 6), CAM[2], CAM[2] + 6, M.black, { r: 1 });
  for (const dx of [-3, 3]) cyl(CAM[0] + dx, CAM[1], 1.4, CAM[2] - 0.6, CAM[2] + 0.2, M.glass, { b: 0.2, seg: 16 });
}

// ---------------------------------------------------------------- the machine and its loading table
const NEST_IN = -42; // the nest's y inside the machine
{
  const fy = MACH.y + MACH.d;
  box(MACH, 4, MACH_H, M.machine, { r: 1.2, cue: 'machine' });
  box({ x: MACH.x + 1, y: MACH.y + 1, w: MACH.w - 2, d: MACH.d - 2 }, 0, 4.5, M.black, { r: 0.5, cue: 'machine' });
  box({ x: MACH.x + 6, y: fy - 0.2, w: 46, d: 0.8 }, 30, 112, M.machine, { r: 0.3, cue: 'machine' }); // the door leaf
  for (const x of [MACH.x + 5, MACH.x + 52.5]) box({ x, y: fy, w: 0.6, d: 0.8 }, 30, 112, M.black, { r: 0.1 });
  box({ x: MACH.x + 14, y: fy + 0.5, w: 30, d: 0.5 }, 90, 108, M.glass, { r: 0.1, cast: false }); // window
  // the loading opening above the table, dark, where the nest slides in
  box({ x: MACH.x + 14, y: fy + 0.55, w: 38, d: 0.3 }, TABLE_Z - 1, TABLE_Z + 14, M.black, { r: 0.1, cast: false });
  for (const z of [24, 116]) box({ x: MACH.x + 2, y: fy - 0.05, w: MACH.w - 4, d: 0.2 }, z, z + 0.5, M.black, { r: 0.05, cast: false });
  box({ x: MACH.x + MACH.w - 0.05, y: MACH.y + MACH.d / 2, w: 0.2, d: 0.5 }, 8, MACH_H - 4, M.black, { r: 0.05, cast: false });
  for (const z of [10, 14, 18]) box({ x: MACH.x + 58, y: fy, w: 12, d: 0.4 }, z, z + 1.6, M.black, { r: 0.1 });
  box({ x: MACH.x + 53.6, y: fy, w: 2, d: 2.4 }, 60, 90, M.alu, { r: 0.8, cm: TEX_CM.brushed });
  box({ x: MACH.x + 58, y: fy, w: 14, d: 3 }, 72, 108, M.slate, { r: 0.8 });
  box({ x: MACH.x + 60, y: fy + 3, w: 10, d: 0.3 }, 94, 104, M.screen, { r: 0.1, cast: false });
  for (const [x, z] of [[62, 88], [65, 88], [68, 88], [62, 84], [65, 84]]) box({ x: MACH.x + x - 1, y: fy + 3, w: 2, d: 0.8 }, z - 1, z + 1, M.cabinet, { r: 0.3 });
  rod([MACH.x + 68, fy + 3, 80], [MACH.x + 68, fy + 4.6, 80], 1.8, M.red, { seg: 20 });
  const lab = mesh(new THREE.PlaneGeometry(10, 6), MAT.paper(labelTex(3)), { cast: false }); lab.position.copy(V([MACH.x + 64, fy + 0.3, 48]));
}
const lamp = { machine: cyl(MACH.x + MACH.w - 10, MACH.y + 10, 2.4, MACH_H + 2, MACH_H + 8, M.lamp, { seg: 20 }) };
cyl(MACH.x + MACH.w - 10, MACH.y + 10, 3, MACH_H, MACH_H + 2, M.black, { seg: 20 });
for (const [x, y] of [[TAB.x + 3, TAB.y + 3], [TAB.x + TAB.w - 3, TAB.y + 3], [TAB.x + 3, TAB.y + TAB.d - 3], [TAB.x + TAB.w - 3, TAB.y + TAB.d - 3]]) { cyl(x, y, 2.4, 0, 1, M.black, { seg: 12 }); box(plan(x, y, 3, 3), 1, TABLE_Z - 4, M.slate, { r: 0.4, cue: 'machine' }); }
box(TAB, TABLE_Z - 4, TABLE_Z, M.darkAlu, { r: 0.6, cue: 'machine', cm: TEX_CM.brushed });
for (const x of [PLACE[0] - 7, PLACE[0] + 7]) box({ x: x - 1, y: MACH.y + MACH.d, w: 2, d: TAB.y + TAB.d - 2 - (MACH.y + MACH.d) }, TABLE_Z, TABLE_Z + 0.3, M.steel, { r: 0.1, cue: 'machine' }); // rails of the nest
const nest = new THREE.Group(); scene.add(nest);
local(nest, 0, TABLE_Z + 0.75, 0, 20, 0.9, 20, M.stainless, { r: 0.3, cue: 'machine', cm: TEX_CM.brushed });
for (const s of [-1, 1]) { const m = mesh(roundCylGeo(0.9, 2.8, 0.3, 12), M.steel, { parent: nest }); m.position.set(s * 8.4, TABLE_Z + 2.6, s * 8.4); }

// ---------------------------------------------------------------- the parts (machined blanks, 140 x 140 x 100)
function makePart(parent = scene) {
  const g = new THREE.Group(); parent.add(g);
  local(g, 0, 0, 0, PART.w, PART.h, PART.w, M.blank, { r: 0.9, cm: TEX_CM.brushed });
  const bore = mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.2, 32), M.slate, { parent: g, cast: false }); bore.position.y = PART.h / 2 + 0.02;
  return g;
}
const parts = { belt: makePart(), next: makePart(), queue: makePart(), table: makePart(), held: null };

// ---------------------------------------------------------------- the controller outside the fence, the hook pendant
const stack = {};
{
  const fy = CAB.y + CAB.d;
  box(CAB, 3, CAB_H, M.cabinet, { r: 0.8, cue: 'ctrl' });
  box({ x: CAB.x + 1, y: CAB.y + 1, w: CAB.w - 2, d: CAB.d - 2 }, 0, 3.5, M.black, { r: 0.4 });
  box({ x: CAB.x + 1.6, y: fy - 0.1, w: CAB.w - 3.2, d: 0.4 }, 6, CAB_H - 2, M.cabinet, { r: 0.15, cue: 'ctrl' });
  for (const z of [10, 13, 16]) box({ x: CAB.x + 6, y: fy + 0.2, w: 12, d: 0.3 }, z, z + 1.2, M.black, { r: 0.1 });
  const lab = mesh(new THREE.PlaneGeometry(10, 6), MAT.paper(labelTex(7)), { cast: false }); lab.position.copy(V([CAB.x + 9, fy + 0.45, 75]));
  rod([CAB.x + CAB.w - 5, fy, 56], [CAB.x + CAB.w - 5, fy + 1.4, 56], 3, M.yellow, { seg: 24 });
  rod([CAB.x + CAB.w - 5, fy + 1.2, 56], [CAB.x + CAB.w - 5, fy + 3, 56], 1.6, M.red, { seg: 20 });
  box({ x: CAB.x + CAB.w, y: CAB.y + 12, w: 1.6, d: 6 }, 62, 64, M.black, { r: 0.2 });
  const tx = CAB.x + 6; const ty = CAB.y + 6;
  cyl(tx, ty, 2.6, CAB_H, CAB_H + 2, M.black, { seg: 20 });
  stack.auto = cyl(tx, ty, 2.1, CAB_H + 2, CAB_H + 6, M.lamp, { seg: 20 });
  cyl(tx, ty, 2.3, CAB_H + 6, CAB_H + 6.4, M.black, { seg: 20 });
  stack.hand = cyl(tx, ty, 2.1, CAB_H + 6.4, CAB_H + 10.4, M.lamp, { seg: 20 });
  cyl(tx, ty, 2.3, CAB_H + 10.4, CAB_H + 11.6, M.black, { seg: 20 });
}
// A teach pendant: local x = width, y = thickness (screen up), z = length (top toward -z). Screen, joystick, keys, a
// red emergency stop on a yellow collar, and the enabling switch as a long bar on the back.
function makePendant(parent, cue) {
  const g = new THREE.Group(); parent.add(g);
  local(g, 0, 0, 0, 15, 3, 21, M.joint, { r: 1.4, cue });
  local(g, 0, 1.6, -3.6, 11.6, 0.4, 9.6, M.screen, { r: 0.15, cue });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) local(g, -4.4 + i * 2.6, 1.7, 3.4 + j * 2.4, 1.8, 0.5, 1.5, M.cabinet, { r: 0.2, cue });
  const cylL = (r, h, mat, x, y, z) => { const m = mesh(roundCylGeo(r, h, 0.25, 20), mat, { parent: g, cue }); m.position.set(x, y, z); return m; };
  cylL(2.6, 0.8, M.yellow, 4.6, 1.9, 7.6); cylL(1.8, 2, M.red, 4.6, 2.8, 7.6);
  cylL(0.5, 2, M.black, 4.8, 2.4, 2.6); cylL(1.1, 1, M.black, 4.8, 3.6, 2.6); // joystick
  local(g, -6.2, -2.2, 1, 2.4, 1.8, 11, M.yellow, { r: 0.8, cue }); // enabling switch
  return g;
}
const hookPendant = makePendant(scene, []);
orient(hookPendant, [CAB.x + CAB.w + 3.4, CAB.y + 15, 52], [1, 0, 0], [0, 0, -1]);
hookPendant.scale.setScalar(0.85);

// ---------------------------------------------------------------- the setter inside the cell: a plain silhouette with the pendant
const setter = new THREE.Group(); scene.add(setter);
const setterMats = [];
{
  setter.position.copy(V([SETTER[0], SETTER[1], 0])); setter.scale.setScalar(PERSON);
  // local: y up, +z the way he faces; turned toward the robot's working side
  setter.rotation.y = Math.atan2(58, -36);
  const cap = (a, b, r, mat = M.coat) => { const A = new THREE.Vector3(...a); const B = new THREE.Vector3(...b); const m = mesh(new THREE.CapsuleGeometry(r, A.distanceTo(B), 6, 16), mat, { parent: setter }); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return m; };
  // a tube that changes thickness along its path, closed at both ends: legs, arms
  const limb = (pts, radii) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'); const n = 24; const seg = 14;
    const geo = new THREE.TubeGeometry(curve, n, 1, seg, false); const pos = geo.attributes.position; const c = new THREE.Vector3(); const v = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { const f = (i / n) * (radii.length - 1); const k = Math.min(radii.length - 2, Math.floor(f)); const r = radii[k] + (radii[k + 1] - radii[k]) * (f - k); curve.getPointAt(i / n, c); for (let j = 0; j <= seg; j++) { const o = i * (seg + 1) + j; v.fromBufferAttribute(pos, o).sub(c).multiplyScalar(r).add(c); pos.setXYZ(o, v.x, v.y, v.z); } }
    mesh(geo, M.coat, { parent: setter });
    for (const [q, r] of [[pts[0], radii[0]], [pts[pts.length - 1], radii[radii.length - 1]]]) { const b = mesh(new THREE.SphereGeometry(r, 14, 10), M.coat, { parent: setter }); b.position.set(...q); }
  };
  for (const x of [-1, 1]) { limb([[x * 3.4, 3, 0], [x * 3.3, 21, 0.4], [x * 2.8, 40, 0]], [1.9, 2.6, 3.4]); local(setter, x * 3.4, 1.4, 1.2, 4.4, 2.8, 7.4, M.rubber, { r: 1.2 }); }
  const prof = [[0, 36], [5.4, 37], [6.2, 41], [5.6, 47], [6.4, 53], [7.6, 59], [7.2, 62], [4.6, 64.4], [2.4, 65.4], [2.1, 68], [0, 68]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = mesh(new THREE.LatheGeometry(prof, 32), M.coat, { parent: setter }); torso.scale.set(1.15, 1, 0.68);
  for (const x of [-1, 1]) { limb([[x * 7.4, 61, 0], [x * 9.4, 51, 0.4], [x * 5.2, 48.6, 9]], [2.7, 2, 1.4]); const h = mesh(new THREE.SphereGeometry(1.8, 12, 10), M.coat, { parent: setter }); h.position.set(x * 5, 48.6, 9.4); }
  const head = mesh(new THREE.SphereGeometry(4.2, 24, 16), M.coat, { parent: setter }); head.scale.set(1, 1.15, 1.02); head.position.set(0, 71.6, 0.4);
  const helmet = mesh(new THREE.SphereGeometry(4.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.slate, { parent: setter }); helmet.position.set(0, 73, 0.4); // the flat figure's cap
  const brim = mesh(roundCylGeo(5.2, 0.7, 0.2, 28), M.slate, { parent: setter }); brim.position.set(0, 73.1, 1);
  const pd = makePendant(setter, ['pendant']); pd.position.set(0, 50, 10); pd.rotation.set(0.5, Math.PI, 0); pd.scale.setScalar(0.62);
}
// the pendant's cable: from his pendant down to the floor and under the fence to the controller
{
  const hand = setter.localToWorld.bind(setter); setter.updateMatrixWorld();
  const a = hand(new THREE.Vector3(0, 46, 6)); const b = hand(new THREE.Vector3(3, 20, 8));
  const pts = [a, b, V([SETTER[0] - 2, SETTER[1] - 6, 0.9]), V([SETTER[0] - 6, SETTER[1] - 9, 0.9]), V([SETTER[0] - 16, SETTER[1] - 13, 0.9]), V([-78, 34, 0.9]), V([-108, -8, 0.8]), V([-124, -36, 1]), V([CAB.x + CAB.w + 1, CAB.y + 22, 10])];
  var cable = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 90, 0.75, 8, false), M.black);
}

// ---------------------------------------------------------------- the hall, behind the cell
addHall(scene, { columns: [[-330, -190], [235, -270]], lines: [{ x0: -580, x1: 130, y: -215 }], fences: [{ x0: 200, x1: 440, y: -280, h: 180 }] });

// ---------------------------------------------------------------- contact shadows
{
  const cs = (cx, cy, w, d, k) => contactShadow(scene, cx, cy, w, d, k);
  for (const [x, y] of postsAt) cs(x, y, 9, 9, 0.6);
  for (const x of LC) cs(x, CUR_Y, 8, 8, 0.6);
  cs(PED[0], PED[1], 32, 32, 0.55);
  for (const x of [-94, -36]) for (const y of [-7, 7]) cs(x, y, 6, 6, 0.55);
  cs(BOWL[0], BOWL[1], 22, 22, 0.6); cs(BIN.x + BIN.w / 2, BIN.y + BIN.d / 2, BIN.w + 3, BIN.d + 3, 0.55);
  cs(BIN.x + BIN.w + 9, CAM[1], 8, 8, 0.6); cs(SCAN[0], SCAN[1], 10, 6, 0.5);
  cs(MACH.x + MACH.w / 2, MACH.y + MACH.d / 2, MACH.w, MACH.d, 0.65); cs(CAB.x + CAB.w / 2, CAB.y + CAB.d / 2, CAB.w, CAB.d, 0.65);
  for (const [x, y] of [[TAB.x + 3, TAB.y + 3], [TAB.x + TAB.w - 3, TAB.y + 3], [TAB.x + 3, TAB.y + TAB.d - 3], [TAB.x + TAB.w - 3, TAB.y + TAB.d - 3]]) cs(x, y, 5, 5, 0.6);
}
const setterShadow = contactShadow(scene, SETTER[0], SETTER[1], 16, 12, 0.55);

// ---------------------------------------------------------------- the robot and its gripper
const model = armModel({ base: PED, shoulderZ: SH_Z, upper: LINK[0], fore: LINK[1], tool: TOOL });
const arm = buildArm(kit, { body: M.robot, joint: M.joint, black: M.black, steel: M.steel, dark: M.darkAlu }, { upper: LINK[0], fore: LINK[1], side: -1 });
// gripper: local origin at the wrist centre, y along the tool, z the closing axis. `bend` pivots at the flange.
const tool = new THREE.Group(); scene.add(tool);
const bend = new THREE.Group(); bend.position.y = 6.2; tool.add(bend);
const G = new THREE.Group(); G.position.y = -6.2; G.rotation.y = Math.PI / 2; bend.add(G); // turned on the flange: the camera sees both fingers
const EOAT = ['gripper'];
{
  const a = mesh(roundCylGeo(3.6, 1.6, 0.3, 32), M.slate, { parent: G, cue: EOAT }); a.position.y = 7;
  local(G, 0, 9.4, 0, 8, 3.6, 25, M.alu, { r: 0.9, cue: EOAT, cm: TEX_CM.brushed });
  local(G, 4.1, 9.4, 0, 0.5, 2, 20, M.slate, { r: 0.2, cue: EOAT });
  for (const z of [-5, 5]) { const f = mesh(roundCylGeo(0.9, 1.6, 0.2, 10), M.steel, { parent: G }); f.position.set(-4.4, 9, z); f.rotation.z = Math.PI / 2; } // air fittings
}
const fingers = [-1, 1].map((s) => {
  const f = new THREE.Group(); G.add(f);
  local(f, 0, 11.9, 0, 6, 1.6, 3.4, M.steel, { r: 0.4, cue: EOAT }); // jaw carriage
  local(f, 0, 16.6, 0, 6.4, 9.2, 2.4, M.finger, { r: 0.6, cue: EOAT });
  local(f, 0, 18.8, -s * 1.15, 5.6, 4.6, 0.4, M.rubber, { r: 0.15, cue: EOAT }); // grip pad
  return { f, s };
});
parts.held = makePart(G); parts.held.position.y = TOOL + PART.h / 2;
const hoses = [];
function setHoses(p) {
  const wp = (v) => V(v);
  tool.updateMatrixWorld(true);
  [-1, 1].forEach((s, i) => {
    const a = wp(add(add(p.E, mul(p.fa, 18)), add(mul(p.n4, s * 1.4), mul(upOf(p), 5.6))));
    const b = wp(add(add(p.E, mul(p.fa, LINK[1] - 10)), add(mul(p.n4, s * 2), mul(upOf(p), 7.4))));
    const end = G.localToWorld(new THREE.Vector3(-5, 9, s * 5));
    const mid = G.localToWorld(new THREE.Vector3(-10, 1, s * 5));
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, b, mid, end], false, 'centripetal'), 32, 0.55, 8, false);
    if (hoses[i]) { hoses[i].geometry.dispose(); hoses[i].geometry = geo; } else hoses[i] = mesh(geo, M.black, { cue: EOAT });
  });
}
// the side of the forearm that faces up with J4 at rest
const upOf = (p) => { const u = vec.crs(p.fa, p.n4); return u[2] >= 0 ? u : mul(u, -1); };

// ---------------------------------------------------------------- the state of one moment
let ATL = null;
let MARKS = null; // the moments certain words are said (harness.cjs, spokenMarks)
window.__timing = (a, m) => { ATL = a; MARKS = m; OW.__film.setTiming(a); };
const beatAt = (t) => {
  let si = 0; while (si + 1 < ATL.scenes.length && t >= ATL.scenes[si + 1].start) si++;
  let bi = 0; const b = ATL.scenes[si].beats; while (bi + 1 < b.length && t >= b[bi + 1].start) bi++;
  return { si, bi, start: b[bi].start, dur: b[bi].dur };
};
// The axis tour (beat 2.1) in step with the words: axis 1 while the sentence on turning joints is said, once more at "the
// base", then axis 2 at "shoulder", axis 3 at "elbow", axis 4 just before the two last wrist axes, which keep the flat
// film's clock (a sixth of the beat each). Returns [joint 0..5, how far through its swing 0..1].
function axisTour(t, p) {
  const [b, next] = ATL.scenes[1].beats; const t5 = b.start + ((next.start - b.start) * 4) / 6;
  if (t >= t5) { const j = Math.min(5, Math.floor(p * 6)); return [j, p * 6 - j]; }
  const { base, shoulder, elbow } = MARKS; const wrist = t5 - 0.82;
  if (t < base) return [0, Math.min(1, p * 6)];
  const from = [base, shoulder, elbow, wrist, t5]; let j = 0; while (j < 3 && t >= from[j + 1]) j++;
  return [j, (t - from[j]) / (from[j + 1] - from[j])];
}
const PARK = R.lerpCyl(R.HOME, R.PICK_UP, 0.5);
const smooth3 = (a, b, f) => R.lerpCyl(a, b, ease(f));
const onBelt = { pos: [PICK[0], PICK[1], BELT_Z + PART.h / 2], next: -86, queue: -106 };
// the cycle's parts at cycle time ct: where the nest is (y), what lies where
function cycleParts(ct) {
  const n = R.CYCLE.length; let tt = ((ct % R.CYCLE_T) + R.CYCLE_T) % R.CYCLE_T; let i = 0;
  while (i < n - 1 && tt > R.CYCLE[i][2]) { tt -= R.CYCLE[i][2]; i++; }
  const f = tt / R.CYCLE[i][2];
  // the nest takes the placed part into the machine while the arm goes back, and returns empty
  // while the arm waits above the table (in the first cycle it is there already)
  const nestY = i === 5 ? PLACE[1] + (NEST_IN - PLACE[1]) * spanE(f, 0.15, 0.9) : i >= 6 || (i === 0 && ct > R.CYCLE_T) ? NEST_IN : i === 1 && ct > R.CYCLE_T ? NEST_IN + (PLACE[1] - NEST_IN) * spanE(f, 0, 0.8) : PLACE[1];
  const onNest = (i === 3 && f >= 0.5) || i === 4 || i === 5 || i === 6;
  // after the pick the belt brings the next part up to the stop (while the arm carries this one away)
  const fed = i === 8 ? 0 : i === 0 ? spanE(f, 0.1, 1) : 1;
  const holdingPick = i === 8 || i === 0 || i === 1 || i === 2;
  return { nestY, onNest, beltX: holdingPick && i !== 8 ? -86 + (PICK[0] + 86) * fed : PICK[0], feed: fed, belt: !(i === 8) };
}
// what the flat stage shows at time t, as joint angles and positions (no transitions yet)
function raw(t) {
  OW.__film.seek(t);
  const s = OW.__st;
  const { sid, kb, p, st, opt } = s;
  const out = { s, open: st.open ?? 0, holding: !!st.holding, bend: opt.bend || 0, beltPart: !st.holding, beltX: PICK[0], feed: 1, nestY: PLACE[1], nestPart: false, setter: s.setter ? 1 : 0 };
  out.q = model.ik(st.tcp, opt.twist || 0);
  if (sid === 1 && kb === 0) { // the axis tour: exactly one joint moves at a time
    const [j, f] = axisTour(t, p); const q = Math.sin(f * Math.PI * 2);
    out.q = model.ik(R.HOME);
    const k = ['q1', 'a2', 'a3', 'q4', 'a5', 'q6'][j];
    // axes 1 and 2 go to the open side only and back: the other way the elbow would go into the machine
    const once = (1 - Math.cos(f * Math.PI * 2)) / 2;
    out.q[k] += j < 2 ? [-0.7, -0.26][j] * once : [0, 0, 0.22, 0.6, 0.55, 1.5][j] * q;
    if (j === 1) out.q.a3 -= 0.26 * once; // a3 is the forearm's angle to the floor: with only axis 2 turning it tilts along
    out.lit = j;
  }
  if (sid === 1 && (kb >= 2 || s.listKind)) out.beltPart = false;
  if (s.listKind) out.beltPart = true;
  if (st.seg !== undefined) { const c = cycleParts(OW.__rb.ct(t)); Object.assign(out, { beltPart: c.belt && !(st.holding && c.feed === 0), beltX: c.beltX, feed: c.feed, nestY: c.nestY, nestPart: c.onNest }); }
  return out;
}
// cycle time of the flat stage at t: recovered from the state it just drew (see the hook in cycleAt)
R.ct = () => OW.__ct;
// a robot motion between two beats as a row of [seconds, to-angles, open, holding] steps
function steps(dt, from, list) {
  let q = from.q; let open = from.open; let holding = from.holding; let t0 = 0;
  for (const [end, to, o, h] of list) {
    if (dt < end) { const f = ease((dt - t0) / (end - t0)); return { q: mixAngles(q, to ?? q, f), open: open + ((o ?? open) - open) * f, holding: h === undefined ? holding : (f > 0.5 ? h : holding) }; }
    q = to ?? q; open = o ?? open; holding = h ?? holding; t0 = end;
  }
  return null;
}
const PICKQ = { up: () => model.ik(R.PICK_UP), dn: () => model.ik(R.PICK_DN) };
// The worked example (beat 3.3): 1,500 mm at 250 mm/s, so six seconds at a constant speed. The setter, 1.80 m tall with his
// helmet, sets the scale of the room (1 unit is 1.5 cm). From where the tool stands it swings out over the loading table
// and down onto the nest, the whole way away from him; the bulge of the swing makes the path exactly 1.5 m long.
const MOVE_LEN = 150 / (180 / (77.8 * PERSON));
const MOVE = (() => {
  const A = add(R.PLACE_UP, [0, 0, 8]); const B = add(R.lerpCyl(R.PICK_UP, R.PLACE_UP, 0.45), [0, 0, 14]);
  const from = R.lerpCyl(A, B, 0.5); const over = add(R.PLACE_DN, [0, 0, 34]);
  const path = (bulge) => {
    const pts = [];
    for (let i = 0; i <= 200; i++) { const f = i / 200; const p = R.lerpCyl(from, over, f); const c = R.cylOf(p); c.r += bulge * Math.sin(Math.PI * f); pts.push(R.fromCyl(c)); }
    for (let i = 1; i <= 100; i++) pts.push(add(over, [0, 0, (-34 * i) / 100]));
    // round the corner above the nest
    for (let n = 0; n < 60; n++) for (let i = 1; i < pts.length - 1; i++) if (Math.abs(i - 200) < 45) pts[i] = mul(add(pts[i - 1], pts[i + 1]), 0.5);
    const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(...add(pts[i], mul(pts[i - 1], -1))));
    return { pts, at, len: at[at.length - 1] };
  };
  let lo = -20; let hi = 45; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (path(m).len < MOVE_LEN) lo = m; else hi = m; }
  const best = path(lo); if (Math.abs(best.len - MOVE_LEN) > 0.05) throw new Error(`the 1.5 m move is ${best.len.toFixed(1)} units, not ${MOVE_LEN.toFixed(1)}`);
  return { ...best, bulge: lo };
})();
function moveAt(f) {
  const d = f * MOVE.len; let i = 1; while (i < MOVE.at.length - 1 && MOVE.at[i] < d) i++;
  return add(MOVE.pts[i - 1], mul(add(MOVE.pts[i], mul(MOVE.pts[i - 1], -1)), clamp((d - MOVE.at[i - 1]) / (MOVE.at[i] - MOVE.at[i - 1]), 0, 1)));
}
function stateAt(t) {
  const b = beatAt(t); const dt = t - b.start;
  const cur = raw(t);
  const trans = (list, extra) => {
    const from = raw(b.start - 0.002); const now = raw(t); const x = steps(dt, from, typeof list === 'function' ? list(now) : list);
    return x ? { ...now, ...x, ...extra?.(from, now) } : now;
  };
  // flat cuts the arm from pose to pose at some beat changes; in 3D the arm has to drive there
  if (b.si === 1 && b.bi === 2) { // the list card: put the part back on the belt, move aside
    const r = trans((now) => [[0.7, PICKQ.dn(), 0, true], [1.0, null, 1, false], [1.6, PICKQ.up()], [2.4, now.q, now.open]]);
    r.beltPart = dt > 0.85; return r;
  }
  if (b.si === 1 && b.bi === 3) { // the program: take the part again, then drive the points
    const r = trans((now) => [[0.6, PICKQ.up(), 1, false], [1.1, PICKQ.dn()], [1.4, null, 0, true], [1.9, now.q, 0, true]]);
    r.beltPart = dt < 1.25; return r;
  }
  if (b.si === 1 && b.bi === 4) { // after the crash: the part goes into the machine, the arm comes back to the taught point
    const up = model.ik(R.PLACE_UP); const dn = model.ik(R.PLACE_DN);
    const r = trans([[0.35, dn, 1, false], [0.9, up], [1.7, up], [2.3, dn, 0]]);
    r.nestPart = dt < 1.7; r.nestY = PLACE[1] + (NEST_IN - PLACE[1]) * spanE(dt, 0.9, 1.6) * (1 - spanE(dt, 2.4, 3.2));
    r.bend = spanE(dt, 2.5, 4.3); r.beltPart = false; return r;
  }
  if (b.si === 2 && b.bi === 3) { // automatic: drive to the belt, take a part, then run the cycle from there
    const from = { ...raw(b.start - 0.002), q: model.ik(moveAt(1)) }; // the tool stands where the taught move ended
    const x = steps(dt, from, [[0.3, model.ik(R.PLACE_UP), 1, false], [1.3, PICKQ.up()], [1.6, PICKQ.dn()], [1.8, null, 0, true], [2.2, PICKQ.up()]]);
    if (x) { const now = raw(t); return { ...now, ...x, beltPart: dt < 1.7, beltX: PICK[0], feed: 1, nestPart: false, nestY: PLACE[1], setter: 0, wait: false }; }
    const ct = (dt - 2.2) * 1.4; const c = cycleParts(ct); const st = R.cycleAt(ct); const now = raw(t);
    return { ...now, q: model.ik(st.tcp), open: st.open, holding: st.holding, beltPart: c.belt, beltX: c.beltX, feed: c.feed, nestY: c.nestY, nestPart: c.onNest, setter: 0, wait: st.what === 'wait' };
  }
  if (b.si === 2 && b.bi === 2) { // the worked example: still, then the 1.5 metres in six seconds, then still again
    cur.move = clamp((t - MARKS.move[0]) / (MARKS.move[1] - MARKS.move[0]), 0, 1); cur.q = model.ik(moveAt(cur.move));
  }
  if (b.si === 2) { cur.beltPart = true; if (b.bi === 2) cur.setter = 1 - spanE(t, b.start + b.dur, ATL.scenes[2].beats[3].start - 0.05); } // gone before automatic starts
  return cur;
}

// How far the near corner is out of the way (0..1): in the two close-ups on the nest it would stand in front of the
// named thing; the flat film draws it as thin lines, here it turns faint over the camera's glide.
function seeThrough(m, a) { const mat = m.material; if (mat.transparent !== a < 1) { mat.transparent = a < 1; mat.needsUpdate = true; } mat.opacity = a; m.castShadow = a > 0.5; }
const CLOSE = new Set(['PATHV', 'CRASHV']);
function ghost(t) {
  const b = beatAt(t); const names = KEYNAMES[b.si];
  const to = CLOSE.has(names[b.bi]) ? 1 : 0; const from = CLOSE.has(names[Math.max(0, b.bi - 1)]) ? 1 : 0;
  const g = from + (to - from) * ease((t - b.start) / b.dur / CAMERA.glide);
  for (const m of [...nearSide, ...nearPosts]) { const mat = m.material; if (!mat.transparent) { mat.transparent = true; mat.needsUpdate = true; } mat.opacity = 1 - g; m.visible = g < 0.98; mat.depthWrite = g < 0.5; m.castShadow = g < 0.5; }
}

// ---------------------------------------------------------------- camera from the film's beat framings
const UNIT = Math.sqrt(1.6);
const HFOV = 2 * Math.atan(Math.tan((CAMERA.fovY * Math.PI) / 360) * (W / H));
function framing(name) {
  const [pt, w, s = [320, 200]] = NAMED[name]; const worldW = ((W / (H / 400)) * w) / 640 / (P.scale * UNIT);
  return { target: V(pt), dist: worldW / 2 / Math.tan(HFOV / 2), shift: [96 + 2.7 * s[0] - W / 2, 2.7 * s[1] - H / 2] };
}
let camDist = 0;
function cameraAt(t) {
  const b = beatAt(t); const names = KEYNAMES[b.si]; let to = framing(names[b.bi]); const from = framing(names[Math.max(0, b.bi - 1)]);
  let e = clamp((t - b.start) / b.dur / CAMERA.glide, 0, 1);
  if (b.si === 2 && b.bi === 2) { // out over the first sentence, back in the pause at the end
    to = framing('MOVEV'); const end = ATL.scenes[2].beats[3].start;
    e = t < end - 2.4 ? clamp((t - b.start) / 5, 0, 1) : 1 - clamp((t - (end - 2.4)) / 2.3, 0, 1);
  }
  const f = glide(from, to, e);
  const s = ease(e); const sx = from.shift[0] + (to.shift[0] - from.shift[0]) * s; const sy = from.shift[1] + (to.shift[1] - from.shift[1]) * s;
  placeCamera(camera, f.target, f.dist, P.azimuth + CAMERA.sway * Math.sin((2 * Math.PI * t) / CAMERA.period), P.elevation);
  camera.setViewOffset(W, H, -sx, -sy, W, H);
  camera.updateMatrixWorld();
  camDist = f.dist;
  return b;
}

// ---------------------------------------------------------------- the flat world words, at their 3D points
const svg = OW.document.querySelector('.fp-stage svg');
const fx = OW.document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.appendChild(fx);
const toStage = (p) => { const v = V(p).project(camera); return [(((v.x + 1) / 2) * W - 96) / 2.7, (((1 - v.y) / 2) * H) / 2.7]; };
const px = (r, p) => (r / V(p).distanceTo(camera.position)) * (H / 2 / Math.tan((CAMERA.fovY * Math.PI) / 360)) / 2.7; // world radius -> stage units
const f2 = (v) => v.toFixed(2);
// The flat film's thin marks were drawn on its dark ground; on the lit floor and grey mesh each line gets a dark
// under-stroke and each word a small card (the same card colours), so they stay readable on a phone.
const under = (tag, w) => `<${tag} style="fill:none;stroke:var(--anatomy-shade-0);stroke-width:${(w * OVW) / W};opacity:.75" vector-effect="non-scaling-stroke"/>`;
const circle = (cls, p, r) => { const [x, y] = toStage(p); const at = `cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}"`; return (cls === 'rb-tcp' ? '' : under(`circle ${at}`, 7)) + `<circle class="${cls}" ${at}${cls === 'rb-ghost' ? ' style="stroke-width:1.6"' : ''}${cls === 'rb-s' ? ' style="stroke-width:2.4"' : ''}/>`; };
const line = (cls, d, style = '') => under(`path d="${d}"`, 7) + `<path class="${cls}" d="${d}" style="${style}"/>`;
const text = (p, s, anchor = 'middle', size = 20) => {
  const [x, y] = toStage(p); const w = s.length * size * 0.6 + 12; const x0 = anchor === 'start' ? x - 6 : x - w / 2;
  return `<rect class="fp-hud-bg" x="${f2(x0)}" y="${f2(y - size)}" width="${f2(w)}" height="${f2(size * 1.35)}" rx="5"/><text class="fp-tx fp-big" x="${f2(x)}" y="${f2(y)}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
};
function words(x, joints, tcp) {
  const { sid, kb, p } = x.s;
  let h = '';
  if (sid === 1 && kb === 0) {
    const j = x.lit; const jp = joints[j];
    if (j === 0) { const pts = Array.from({ length: 37 }, (_, i) => toStage([PED[0] + 13 * Math.cos((i / 36) * Math.PI * 2), PED[1] + 13 * Math.sin((i / 36) * Math.PI * 2), 47])); h += line('rb-s', `M${pts.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}Z`, 'stroke-width:2.4'); } else h += circle('rb-s', jp, px([0, 15, 12, 9, 8, 8][j], jp));
    h += text(add(jp, [0, 0, j === 0 ? 14 : 18]), `${LANG === 'en' ? 'axis' : 'as'} ${j + 1}`);
  }
  if (sid === 1 && kb >= 2) {
    const pts = [R.PICK_UP, add(R.lerpCyl(R.PICK_UP, R.PLACE_UP, 0.5), [0, 0, 10]), R.PLACE_UP, R.PLACE_DN];
    const way = pts.slice(1).flatMap((q, i) => Array.from({ length: 16 }, (_, k) => R.lerpCyl(pts[i], q, (k + (i ? 1 : 0)) / (i ? 16 : 15)))); // the arc the tool really drives
    const sc = way.map(toStage);
    h += line('rb-dash', `M${sc.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}`, 'stroke:var(--fp-accent);stroke-width:1.5') + pts.map((q) => circle('rb-ghost', q, px(2.2, q))).join('');
    if (kb === 2) h += pts.map((q, n) => (n === 3 ? text(add(q, [12, 8, -2]), 'P40', 'start') : text(add(q, [0, 0, 7]), `P${(n + 1) * 10}`))).join('');
    if (kb === 3 && x.bend > 0) h += circle('rb-ghost', R.PLACE_DN, px(2.8, R.PLACE_DN));
  }
  if (x.move !== undefined) { // the taught move: the way still to go dashed, the way done solid, a ring at both ends
    const way = MOVE.pts.filter((_, i) => i % 5 === 0).map(toStage); const n = Math.max(1, Math.round(MOVE.at.findIndex((d) => d >= x.move * MOVE.len - 1e-6) / 5));
    const d = (a) => `M${a.map((q) => `${f2(q[0])} ${f2(q[1])}`).join('L')}`;
    h += line('rb-dash', d(way), 'stroke:var(--fp-accent);stroke-width:1.5') + (x.move > 0 ? line('rb-s', d([...way.slice(0, n), toStage(tcp)]), 'stroke-width:2.4') : '') + [0, MOVE.pts.length - 1].map((i) => circle('rb-ghost', MOVE.pts[i], px(2.2, MOVE.pts[i]))).join('');
  }
  if (x.motors) x.motors.forEach((v, j) => { if (v > 0.05) h += `<g style="opacity:${f2(v)}">${circle('rb-s', joints[j], px([13, 13, 11, 8, 7, 7][j], joints[j]))}</g>`; });
  if (!(sid === 1 && kb === 0)) h += circle('rb-tcp', tcp, px(sid === 1 && kb >= 2 ? 1.6 : 1.1, tcp));
  fx.innerHTML = h;
}

// ---------------------------------------------------------------- one frame
const lampSet = (m, on, col) => { m.material.emissive.set(on ? col : '#000000'); m.material.emissiveIntensity = on ? 1.8 : 0; };
window.__frame = (t) => {
  // the focus over the last FOCUS.fade seconds (5 samples), so a newly named part fades in and the old one out
  const strength = new Map(); const N = 5; const b0 = beatAt(t);
  for (let i = N - 1; i >= 0; i--) {
    OW.__film.seek(Math.max(ATL.scenes[b0.si].start, t - (FOCUS.fade * i) / (N - 1)));
    for (const c of new Set([...OW.document.querySelectorAll('[data-cue][data-on]')].map((e) => e.getAttribute('data-cue')))) strength.set(c, (strength.get(c) || 0) + 1 / N);
  }
  OW.__move = clamp((t - MARKS.move[0]) / (MARKS.move[1] - MARKS.move[0]), 0, 1); // the counter runs with the tool
  OW.__rows = MARKS.rows.filter((r) => r <= t).length; // the tools card: a row as its tool is said
  const x = stateAt(t);
  if (x.lit !== undefined) strength.set(`joint${x.lit + 1}`, 1);
  // "each joint has a servo motor": the six joints light up one after another and stay lit until the sentence is over
  if (b0.si === 0 && b0.bi === 3) {
    const [a, z] = MARKS.motors; const gone = 1 - spanE(t, z, z + FOCUS.fade); const step = (z - a - 1) / 6;
    x.motors = Array.from({ length: 6 }, (_, j) => spanE(t, a + j * step, a + j * step + 0.3) * gone);
    x.motors.forEach((v, j) => { if (v > 0) strength.set(`joint${j + 1}`, v); });
    strength.set('ctrl', (strength.get('ctrl') || 0) * (1 - spanE(t, a, a + FOCUS.fade) * gone));
  }
  const cues = [...strength].map(([c, v]) => `${c}:${v.toFixed(1)}`);
  OW.__film.seek(t); // the cards of this moment (stateAt may have looked back)
  const b = cameraAt(t);
  ghost(t);
  beams.visible = NAMED[KEYNAMES[b.si][b.bi]][1] >= 400; // real beams are invisible; drawn faint in the wide shots only
  const p = model.fk(x.q);
  const { joints } = arm.set(PED, p);
  orient(tool, p.W, p.td, p.c);
  // a bent tool after a crash: the tool centre point moves about 54 mm off (as in the flat film)
  bend.rotation.set(0, 0, 0);
  const off = x.bend * 5.4;
  let tcp = p.tcp;
  if (x.bend > 0) {
    tool.updateMatrixWorld(true);
    const want = V(add(add(p.tcp, mul(p.n, off)), [0, 0, off * 0.4]));
    const from = new THREE.Vector3(0, TOOL - 6.2, 0); const to = G.parent.parent.worldToLocal(want.clone()).sub(bend.position);
    bend.quaternion.setFromUnitVectors(from.clone().normalize(), to.normalize());
    tool.updateMatrixWorld(true);
    const v = G.localToWorld(new THREE.Vector3(0, TOOL, 0)); tcp = [v.x, v.z, v.y];
  }
  for (const { f, s } of fingers) f.position.z = s * (8.2 + 3.4 * x.open);
  setHoses(p);
  parts.held.visible = x.holding;
  parts.belt.visible = x.beltPart; parts.belt.position.copy(V([x.beltX, PICK[1], BELT_Z + PART.h / 2]));
  // the queue behind the stop: the next part waits at -86 and a new one rides in from the belt's end
  const feeding = x.beltX < PICK[0] - 0.01;
  parts.next.visible = true; parts.next.position.copy(V([feeding ? -93 + 28 * Math.max(0, x.feed - 0.75) : -86, PICK[1], BELT_Z + PART.h / 2]));
  parts.next.visible = !feeding || x.feed > 0.75; parts.queue.visible = false;
  parts.next.traverse((m) => { if (m.isMesh) seeThrough(m, feeding ? clamp((x.feed - 0.75) / 0.2, 0, 1) : 1); }); // no part from nothing in one frame
  nest.position.set(PLACE[0], 0, x.nestY);
  parts.table.visible = x.nestPart; parts.table.position.copy(V([PLACE[0], x.nestY, TABLE_Z + 1.2 + PART.h / 2]));
  // belt ribs ride along when the belt feeds
  slats.forEach((s, i) => { s.position.x = BELT.x + 3 + i * 4 - 1 + (x.beltX - PICK[0]) % 4; });
  setter.visible = x.setter > 0.02; cable.visible = setter.visible; setterShadow.visible = x.setter > 0.5;
  setter.traverse((m) => { if (m.isMesh) seeThrough(m, x.setter); }); seeThrough(cable, x.setter);
  hookPendant.visible = !setter.visible;
  const s = x.s;
  lampSet(stack.hand, s.handLamp && x.setter > 0.5, PALETTE.amber);
  lampSet(stack.auto, s.autoLamp || (b.si === 2 && b.bi === 3), '#2FBF5B');
  lampSet(lamp.machine, x.wait ?? s.st.what === 'wait', PALETTE.amber);
  kit.setFocus(Q.has('nofocus') ? new Map() : strength);
  words(x, joints, tcp);
  setHaze(scene, camDist);
  post.render(scene, camera, camDist, Math.floor(t * 30));
  const gl = renderer.getContext(); const one = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); // wait for the software GPU
  return { si: b.si, k: b.bi, cues, tcp: tcp.map((v) => Math.round(v)) };
};
// numbers only (no rendering): the pose, the tool and what stands where, to scan the whole film for jumps
window.__probe = (t) => {
  const x = stateAt(t); const p = model.fk(x.q);
  return { si: beatAt(t).si, q: Object.values(x.q), tcp: p.tcp, holding: x.holding, belt: x.beltPart ? x.beltX : null, table: x.nestPart ? x.nestY : null, nest: x.nestY, bend: x.bend };
};
window.__ready = true;
