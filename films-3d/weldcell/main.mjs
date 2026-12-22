// Render-only 3D stage for the film eng.joining.weldcell ("De lasrobotcel / The welding robot cell"). Not shipped.
//
// How it fits the existing film: the shipped page (src/content/courses/films/eng.joining.weldcell.html) stays the one
// source of the storyline, the timing, every number, label and card. The render script writes a copy of it with two
// one-line hooks (the stage's cell state and the scene/beat it is in) to films-out/films-3d/overlay.html and this page
// loads it in an iframe on top of the WebGL canvas, with its flat world hidden. Each frame: seek the overlay to t, read
// the cell state the flat stage would draw (robot tool point, arc, table angle, stations, fumes, which part is in
// focus), and draw that state in 3D under the untouched flat cards. So nothing in the story can drift.
//
// The cell's layout is the room of films/eng.joining.weldcell/room.mjs (constants copied below with their lines;
// the live constants TC, TR, TZ, PED, LINK, JOINTS, ... are read from the overlay's own C at runtime).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { V, PALETTE, MAT, TEX_CM, worldUV, labelTex, spriteTex, addLights, addHaze, setHaze, contactShadow, addHall, FOCUS, makePost, placeCamera, glide, CAMERA, LIGHT, rng } from '../style/style.mjs';

const Q = new URLSearchParams(location.search);
const LANG = Q.get('lang') || 'en';
const W = 1920; const H = 1080;

// ---------------------------------------------------------------- the overlay (the shipped film, flat world hidden)
const ov = document.getElementById('ov');
ov.src = `/films-out/films-3d/overlay.html?render=1&lang=${LANG}&theme=dark`;
await new Promise((res) => ov.addEventListener('load', res, { once: true }));
const OW = ov.contentWindow;
for (let i = 0; i < 200 && !OW.__film; i++) await new Promise((r) => setTimeout(r, 25));
await OW.document.fonts.ready;
const { C, P } = OW.__wc;

// ---------------------------------------------------------------- room constants (films/eng.joining.weldcell/room.mjs 48-75)
const FLOOR = { x: -134, y: -92, w: 230, d: 184 };
const FX = 88; const FB = -84; const FS = -35; const FH = 124;
const { TC, TR, TZ, PED, SH_Z, LINK, TOOL, FIXT, BARS, BAR_H, JOINTS, CLAMPS } = C;
const CUR_Y = TC[1] + TR + 10;
const LC = [-TR - 16, TR + 16];
const CAB = { x: -124, y: -62, w: 24, d: 30 }; const CAB_H = 92;
const PS = { x: -80, y: -78, w: 22, d: 30 }; const PS_H = 64;
const DRUM = [-40, -70];
const CART = { x: -116, y: 64, w: 38, d: 22 };
const OP = [-24, CUR_Y + 9];
const MZ = [8, FH - 4];
// the camera framings per beat (films/eng.joining.weldcell/build.mjs KEYS; points from room.mjs 381-391)
const NAMED = { WIDE: [[-14, -4, 50], 640], ROBOTV: [[0, -30, 80], 420], FEEDV: [[-50, -60, 50], 380], PENDV: [[-92, -40, 56], 380], STATV: [[0, 10, 66], 360], TABLEV: [[0, 22, 50], 420], CLEANV: [[30, -60, 80], 320], FUMEV: [[40, -50, 90], 420], CURTV: [[-10, 60, 50], 440] };
const KEYNAMES = [['WIDE', 'ROBOTV', 'FEEDV', 'PENDV'], ['STATV', 'TABLEV', 'TABLEV', 'WIDE', 'WIDE', 'WIDE', 'WIDE'], ['CLEANV', 'FUMEV', 'CURTV', 'WIDE']];
{ // guard: the names above must give the overlay's own camera keys
  const iso = (p) => OW.__wc.iso(p, P);
  KEYNAMES.forEach((row, si) => row.forEach((n, k) => { const [x, y] = iso(NAMED[n][0]); const key = C.KEYS[si][k]; if (Math.hypot(x - key[0], y - key[1]) > 0.6 || NAMED[n][1] !== key[2]) throw new Error(`camera key ${si}/${k} (${n}) drifted from the film`); }));
}

// ---------------------------------------------------------------- renderer, scene, light, haze
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
const scene = new THREE.Scene();
addHaze(scene);
const lights = addLights(renderer, scene, V([0, -10, 40]));
const camera = new THREE.PerspectiveCamera(CAMERA.fovY, W / H, CAMERA.near, CAMERA.far);
const post = makePost(renderer, W, H);

// ---------------------------------------------------------------- building helpers (room coordinates, cm, z up)
const CUES = new Map(); // cue -> materials to light
let seedN = 1;
function tagCue(mesh, cue) { if (!cue) return; for (const c of [].concat(cue)) { if (!CUES.has(c)) CUES.set(c, new Set()); CUES.get(c).add(mesh.material); } }
const ALLMATS = new Set(); // every material with the wear shader (they all take part in the focus dimming)
function own(mat) { const m = mat.clone(); if (mat.userData.uniforms) ALLMATS.add(m); m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey; m.userData = { uniforms: THREE.UniformsUtils.clone(mat.userData.uniforms || {}) }; if (mat.userData.uniforms) { const r = rng(seedN++ * 7919); m.userData.uniforms.uVary.value.set((r() - 0.5) * 0.12, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04); } return m; }
function addMesh(geo, mat, { cue, cast = true, receive = true, parent = scene } = {}) {
  const m = new THREE.Mesh(geo, own(mat)); m.castShadow = cast; m.receiveShadow = receive; parent.add(m); tagCue(m, cue); return m;
}
// a box on a plan rectangle, z0..z1, rounded edges r
function box(p, z0, z1, mat, { r = 0.4, cue, cm = TEX_CM.paint, parent, cast, receive } = {}) {
  const h = z1 - z0; const rr = Math.min(r, p.w / 2 - 0.01, p.d / 2 - 0.01, h / 2 - 0.01);
  const geo = worldUV(new RoundedBoxGeometry(p.w, h, p.d, 2, Math.max(0.02, rr)), cm);
  const m = addMesh(geo, mat, { cue, parent, cast, receive });
  m.position.copy(V([p.x + p.w / 2, p.y + p.d / 2, (z0 + z1) / 2]));
  return m;
}
const plan = (cx, cy, w, d) => ({ x: cx - w / 2, y: cy - d / 2, w, d });
// a cylinder with rounded top and bottom edges (a lathe profile: real parts are never razor-sharp)
function roundCylGeo(r, h, b = 0.4, seg = 40) {
  b = Math.min(b, r * 0.45, h * 0.45);
  const pts = [new THREE.Vector2(0, 0)];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2); pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, b + Math.sin(a) * b)); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h - b + Math.sin(a) * b)); }
  pts.push(new THREE.Vector2(0, h));
  const g = new THREE.LatheGeometry(pts, seg); g.translate(0, -h / 2, 0); g.computeVertexNormals(); return g;
}
function cyl(cx, cy, r, z0, z1, mat, { b = 0.4, seg = 40, cue, cm = TEX_CM.paint, parent } = {}) {
  const m = addMesh(worldUV(roundCylGeo(r, z1 - z0, b, seg), cm), mat, { cue, parent });
  m.position.copy(V([cx, cy, (z0 + z1) / 2])); return m;
}
// orient a Y-axis mesh from a to b (three.js vectors)
const UPY = new THREE.Vector3(0, 1, 0);
function span3(mesh, a, b) { const d = b.clone().sub(a); mesh.position.copy(a).addScaledVector(d, 0.5); mesh.quaternion.setFromUnitVectors(UPY, d.normalize()); }

// ---------------------------------------------------------------- materials (one family each; per-object variation in own())
const M = { // real-world colours (Merijn, 22 Dec): orange robot, grey cabinets and power source, safety-yellow guarding
  concrete: MAT.concrete(), floorPaint: MAT.paint(PALETTE.safety, { dust: 0.3, clearcoat: 0 }), floorDark: MAT.paint(PALETTE.hazardDark, { dust: 0.3, clearcoat: 0 }),
  fencePost: MAT.paint(PALETTE.safety), fenceMesh: MAT.mesh('#23292B'), fenceFrame: MAT.paint('#2A3033'),
  alu: MAT.brushed(PALETTE.alu), darkAlu: MAT.brushed('#5E6468'), steel: MAT.steel(), rawSteel: MAT.steel('#6F767C'), plate: MAT.plate(),
  robot: MAT.paint(PALETTE.robot), cabinet: MAT.paint(PALETTE.cabinet), powerSource: MAT.paint(PALETTE.powerSource), slate: MAT.paint(PALETTE.machine), black: MAT.paint('#1E2224', { clearcoat: 0.1 }),
  rubber: MAT.rubber(), copper: MAT.brushed('#C9895B', { dust: 0, roughness: 0.8 }), card: MAT.cardboard(),
  glassDark: MAT.glass('#0B1A1F', { opacity: 0.8 }), glassPetrol: MAT.glass(PALETTE.darkGlass, { opacity: 0.6 }), pvc: MAT.pvc(PALETTE.screen, { opacity: 0.62 }), pvcFront: MAT.pvc(PALETTE.screen, { opacity: 0.55 }),
  figure: MAT.figure(), bead: MAT.bead(), brick: MAT.plastic(PALETTE.red, { roughness: 0.35 }), lampOff: MAT.plastic('#B9C3C6', { roughness: 0.3 }),
  hall: MAT.paint(PALETTE.hall, { dust: 0.3 }), hallDark: MAT.paint('#6A6F72', { dust: 0.3 }),
};

// ---------------------------------------------------------------- the floor: a hall floor of concrete; the cell area is marked with a painted line
{
  const g = worldUV(new THREE.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), TEX_CM.concrete);
  const m = addMesh(g, M.concrete, { cast: false }); m.position.y = 0;
  const line = 4; const z = [0, 0.15];
  const F = FLOOR;
  for (const p of [{ x: F.x, y: F.y, w: F.w, d: line }, { x: F.x, y: F.y + F.d - line, w: F.w, d: line }, { x: F.x, y: F.y, w: line, d: F.d }, { x: F.x + F.w - line, y: F.y, w: line, d: F.d }]) box(p, ...z, M.floorPaint, { r: 0.05, cast: false });
  // the walkway tape at the loading side (room.mjs 123-128): hazard stripes, yellow and black
  const tape = { x: LC[0] + 4, y: CUR_Y + 5, w: LC[1] - LC[0] - 8, d: 5 };
  for (let x = tape.x, i = 0; x < tape.x + tape.w - 0.1; x += 5, i++) box({ x, y: tape.y, w: Math.min(5, tape.x + tape.w - x), d: tape.d }, 0, 0.16, i % 2 ? M.floorDark : M.floorPaint, { r: 0.05, cast: false });
  // cable ducts on the floor (controller to robot, power source to robot)
  box({ x: CAB.x + CAB.w, y: -47, w: PED[0] - 12.5 - (CAB.x + CAB.w), d: 6 }, 0, 1.4, M.darkAlu, { r: 0.3, cm: TEX_CM.brushed });
  box({ x: PS.x + PS.w + 2, y: -58, w: PED[0] - 16.5 - (PS.x + PS.w + 2), d: 5 }, 0, 1.2, M.darkAlu, { r: 0.3, cm: TEX_CM.brushed });
}

// ---------------------------------------------------------------- the fence (room.mjs 132-161)
const postsAt = [];
for (const x of [-FX, 0, FX]) postsAt.push([x, FB]);
for (const y of [FS, TC[1]]) for (const x of [-FX, FX]) postsAt.push([x, y]);
for (const [x, y] of postsAt) {
  box(plan(x, y, 9, 9), 0, 1, M.fencePost, { r: 0.3, cue: 'fence' });
  box(plan(x, y, 4, 4), 1, FH, M.fencePost, { r: 0.35, cue: 'fence' });
  cyl(x, y, 2.4, FH, FH + 0.8, M.black, { b: 0.3, seg: 16 });
  for (const [dx, dy] of [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]]) cyl(x + dx, y + dy, 0.7, 1, 1.6, M.steel, { b: 0.2, seg: 6 }); // anchor bolts
}
function meshPanel(axis, fixed, u0, u1, z0, z1) {
  const len = u1 - u0; const h = z1 - z0; const mid = (u0 + u1) / 2;
  const at = (u, z) => (axis === 'y' ? [u, fixed, z] : [fixed, u, z]);
  // frame tube
  const t = 1.6;
  const fr = (a, b) => { const m = addMesh(worldUV(new RoundedBoxGeometry(t, 1, t, 1, 0.3), TEX_CM.paint), M.fenceFrame, { cue: 'fence' }); const A = V(a); const B = V(b); const d = B.clone().sub(A); m.scale.set(1, d.length(), 1); span3(m, A, B); return m; };
  fr(at(u0, z0), at(u1, z0)); fr(at(u0, z1), at(u1, z1)); fr(at(u0, z0), at(u0, z1)); fr(at(u1, z0), at(u1, z1));
  const g = new THREE.PlaneGeometry(len, h);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * len) / 9, (uv.getY(i) * h) / 9);
  const m = addMesh(g, M.fenceMesh, { cue: 'fence' });
  m.position.copy(V(at(mid, (z0 + z1) / 2)));
  if (axis === 'x') m.rotation.y = Math.PI / 2;
}
meshPanel('y', FB, -FX + 2, -2, ...MZ); meshPanel('y', FB, 2, FX - 2, ...MZ);
meshPanel('x', -FX, FB + 2, FS - 2, ...MZ); meshPanel('x', -FX, FS + 2, TC[1] - 2, ...MZ);
meshPanel('x', FX, FB + 2, FS - 2, ...MZ); meshPanel('x', FX, FS + 2, TC[1] - 2, ...MZ);
// welding curtains on the front line beside the table (room.mjs 155-161)
function curtainPanel(x0, x1) {
  const y = TC[1]; const g = new THREE.PlaneGeometry(x1 - x0, 100 - MZ[0], 24, 1);
  const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getX(i) / 4) * Math.PI) * 0.8); // pleats
  g.computeVertexNormals();
  const m = addMesh(g, M.pvcFront, { cast: false }); m.position.copy(V([(x0 + x1) / 2, y, (MZ[0] + 100) / 2]));
  const rail = addMesh(worldUV(new RoundedBoxGeometry(x1 - x0, 1.6, 1.6, 1, 0.3), TEX_CM.brushed), M.darkAlu); rail.position.copy(V([(x0 + x1) / 2, y, 100.8]));
}
curtainPanel(-FX + 2, -TR - 2); curtainPanel(TR + 2, FX - 2);

// ---------------------------------------------------------------- the light curtain at the loading side (room.mjs 163-175)
for (const x of LC) {
  box(plan(x, CUR_Y, 8, 8), 0, 2, M.black, { r: 0.4, cue: 'curtain' });
  box(plan(x, CUR_Y, 4, 4), 2, 100, M.alu, { r: 0.5, cue: 'curtain', cm: TEX_CM.brushed });
  const face = x < 0 ? x + 2 : x - 2;
  const win = addMesh(new RoundedBoxGeometry(0.4, 88, 2.6, 1, 0.15), M.glassDark, { cast: false, cue: 'curtain' }); win.position.copy(V([face + (x < 0 ? 0.1 : -0.1), CUR_Y, 52]));
  cyl(x, CUR_Y, 2.2, 100, 103, M.fencePost, { b: 0.6, seg: 20, cue: 'curtain' });
}
const beamMat = new THREE.LineBasicMaterial({ color: PALETTE.petrolLight, transparent: true, opacity: 0.16, fog: true });
{
  const pts = []; for (let z = 12; z <= 92; z += 8) pts.push(V([LC[0] + 2, CUR_Y, z]), V([LC[1] - 2, CUR_Y, z]));
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), beamMat));
}

// ---------------------------------------------------------------- robot pedestal and base (room.mjs 177-189)
{
  const [px, py] = PED;
  cyl(px, py, 16, 0, 2, M.slate, { b: 0.4 });
  for (let q = 0; q < 8; q++) { const a = (q / 8) * Math.PI * 2 + 0.2; cyl(px + 13.4 * Math.cos(a), py + 13.4 * Math.sin(a), 0.9, 2, 3.2, M.steel, { b: 0.25, seg: 6 }); }
  cyl(px, py, 10, 2, 26, M.slate, { b: 0.2 });
  cyl(px, py, 14, 26, 29, M.slate, { b: 0.5 });
  cyl(px, py, 12, 29, 38, M.robot, { b: 1.0, cue: 'robot' });
  box({ x: px - 15.5, y: py - 4, w: 4, d: 8 }, 30, 36, M.black, { r: 0.5 });
}
// ---------------------------------------------------------------- the turntable positioner, static part (room.mjs 191-209)
{
  const [cx, cy] = TC;
  box(plan(cx, cy, 40, 40), 0, 2.4, M.slate, { r: 0.5, cue: 'positioner' });
  cyl(cx, cy, 15, 2.4, 50, M.slate, { b: 0.3, cue: 'positioner' });
  cyl(cx + 14, cy + 14, 4.2, 2.4, 18, M.black, { b: 0.4, seg: 24, cue: 'positioner' });
  cyl(cx + 14, cy + 14, 3.4, 18, 19.4, M.alu, { b: 0.3, seg: 24 });
  box(plan(cx + 14, cy + 14, 4, 4), 19.4, 22.4, M.black, { r: 0.4 });
  cyl(cx, cy, 21, 50, 55, M.darkAlu, { b: 0.4, cm: TEX_CM.brushed });
}
// the table and everything on it turns (theta): one group about the table axis
const table = new THREE.Group(); table.position.copy(V([TC[0], TC[1], 0])); scene.add(table);
{
  const t = addMesh(worldUV(roundCylGeo(TR, TZ - 55, 0.6, 96), TEX_CM.paint), M.slate, { cue: 'positioner', parent: table }); t.position.y = (55 + TZ) / 2;
  for (let q = 0; q < 16; q++) { const a = (q / 16) * Math.PI * 2; const m = addMesh(roundCylGeo(0.8, 0.8, 0.2, 8), M.steel, { parent: table }); m.position.set(Math.cos(a) * (TR - 3.5), TZ + 0.3, Math.sin(a) * (TR - 3.5)); }
}
// local (u, v, z) of the table to a position in the table group
const TL = (u, v, z) => new THREE.Vector3(u, z, v); // with rotation.y = -phi this is stage-lib.js toWorld()

// ---------------------------------------------------------------- the two stations (stage-lib.js stationSvg): built once, toggled per frame
function lbox(parent, u0, u1, v0, v1, z0, z1, mat, { r = 0.25, cue, cm } = {}) {
  const w = u1 - u0; const d = v1 - v0; const h = z1 - z0;
  const m = addMesh(worldUV(new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.2, d / 2.2, h / 2.2)), cm ?? TEX_CM.paint), mat, { cue, parent });
  m.position.copy(TL((u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2)); return m;
}
const Z1 = TZ + FIXT.h; const ZTOP = Z1 + BAR_H;
function makeStation(flip) {
  const g = new THREE.Group(); g.rotation.y = flip ? Math.PI : 0; table.add(g);
  lbox(g, FIXT.u[0], FIXT.u[1], FIXT.v[0], FIXT.v[1], TZ, Z1, M.plate, { r: 0.3, cue: 'fixture', cm: TEX_CM.plate });
  lbox(g, -30, -28, -32, -30, Z1, Z1 + 3, M.steel, { cue: 'fixture' }); lbox(g, -30, -28, -10, -8, Z1, Z1 + 3, M.steel, { cue: 'fixture' });
  const bars = BARS.map(([u0, u1, v0, v1]) => lbox(g, u0, u1, v0, v1, Z1, Z1 + BAR_H, M.rawSteel, { r: 0.35, cue: 'fixture', cm: TEX_CM.brushed }));
  const clamps = CLAMPS.map(([cu, cv]) => {
    const dir = cv < -20 ? 1 : -1;
    const body = lbox(g, cu - 1.5, cu + 1.5, Math.min(cv, cv + dir * 2), Math.max(cv, cv + dir * 2), Z1, Z1 + 6, M.steel, { cue: 'fixture' });
    const a0 = cv + dir * 1; const a1 = cv + dir * 6.5; const tip = cv + dir * 5.6;
    const closed = [lbox(g, cu - 0.7, cu + 0.7, tip - 0.7, tip + 0.7, Z1 + BAR_H, Z1 + 6, M.rubber, { cue: 'fixture' }), lbox(g, cu - 1, cu + 1, Math.min(a0, a1), Math.max(a0, a1), Z1 + 6, Z1 + 7.4, M.brick, { cue: 'fixture' })];
    const b0 = cv + dir * 0.3; const b1 = cv + dir * 1.7;
    const open = [lbox(g, cu - 1, cu + 1, Math.min(b0, b1), Math.max(b0, b1), Z1 + 6, Z1 + 12, M.brick, { cue: 'fixture' })];
    void body; return { closed, open };
  });
  const beads = JOINTS.map(([[ua, va], [ub, vb]]) => {
    const m = addMesh(new THREE.CapsuleGeometry(0.55, 1, 3, 8), M.bead, { parent: g, cue: 'fixture' });
    const hot = new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 1, 3, 8), new THREE.MeshBasicMaterial({ color: '#FFB066', transparent: true, opacity: 0.9, fog: false }));
    g.add(hot);
    return { m, hot, a: TL(ua, va, ZTOP + 0.4), b: TL(ub, vb, ZTOP + 0.4) };
  });
  return { g, bars, clamps, beads };
}
const stations = [makeStation(false), makeStation(true)];
function setStation(S, s) {
  S.bars.forEach((b, i) => { b.visible = i < s.bars; });
  S.clamps.forEach((c) => { c.closed.forEach((m) => { m.visible = !!s.clamps; }); c.open.forEach((m) => { m.visible = !s.clamps; }); });
  S.beads.forEach((bd, j) => {
    const p = (s.beads || [])[j] || 0;
    bd.m.visible = p > 0.001; bd.hot.visible = p > 0.001 && s.hot === j;
    if (p > 0.001) { const b = bd.a.clone().lerp(bd.b, p); const len = Math.max(0.01, b.distanceTo(bd.a)); for (const m of [bd.m, bd.hot]) { m.scale.set(1, len / 2.1, 1); span3(m, bd.a, b); } bd.hot.scale.set(1, Math.min(len, 1.6) / 2.2, 1); if (bd.hot.visible) span3(bd.hot, b.clone().lerp(bd.a, Math.min(1, 0.8 / len)), b); }
  });
}
// the screen between the stations (stage-lib.js screenSvg): two posts, a pleated green PVC panel, a top rail
{
  const zt = TZ + 54; const cu = TR - 4;
  for (const sg of [-1, 1]) lbox(table, sg * (TR - 3) - 1, sg * (TR - 3) + 1, -1, 1, TZ, zt, M.darkAlu, { cue: 'positioner', cm: TEX_CM.brushed });
  const g = new THREE.PlaneGeometry(cu * 2, zt - 2 - TZ, 40, 1);
  const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getX(i) / 5) * Math.PI) * 0.7);
  g.computeVertexNormals();
  const m = addMesh(g, M.pvc, { parent: table, cast: true, cue: 'positioner' }); m.position.copy(TL(0, 0, (TZ + zt - 2) / 2));
  lbox(table, -(TR - 2), TR - 2, -1.2, 1.2, zt - 2, zt + 1, M.darkAlu, { cue: 'positioner', cm: TEX_CM.brushed });
}

// ---------------------------------------------------------------- power source and wire drum (room.mjs 211-233)
{
  const fy = PS.y + PS.d;
  box({ x: PS.x - 1.5, y: PS.y - 1.5, w: PS.w + 3, d: PS.d + 3 }, 3, 6, M.black, { r: 0.4 });
  for (const [x, y] of [[PS.x + 1, PS.y + 1], [PS.x + PS.w - 1, PS.y + 1], [PS.x + 1, PS.y + PS.d - 1], [PS.x + PS.w - 1, PS.y + PS.d - 1]]) cyl(x, y, 1.6, 0, 3, M.rubber, { b: 0.5, seg: 14 });
  box(PS, 6, PS_H, M.powerSource, { r: 0.8, cue: 'feed' });
  for (let z = 14; z <= 30; z += 3) box({ x: PS.x + 4, y: fy - 0.2, w: 14, d: 0.5 }, z, z + 1.2, M.black, { r: 0.1 }); // grille slots
  const disp = addMesh(new RoundedBoxGeometry(10, 6, 0.4, 1, 0.1), M.glassPetrol, { cast: false, cue: 'feed' }); disp.position.copy(V([PS.x + 9, fy + 0.05, 55]));
  for (const [x, z] of [[PS.x + 17, 55], [PS.x + 17, 46], [PS.x + 12, 46], [PS.x + 7, 46]]) { const k = addMesh(roundCylGeo(0.9, 1.2, 0.3, 14), M.black); k.position.copy(V([x, fy + 0.6, z])); k.rotation.x = Math.PI / 2; }
  const lab = addMesh(new THREE.PlaneGeometry(9, 5.6), MAT.paper(labelTex(3)), { cast: false }); lab.position.copy(V([PS.x + PS.w + 0.05, PS.y + 15, 36])); lab.rotation.y = Math.PI / 2;
  box({ x: PS.x + 3, y: PS.y + 3, w: 2, d: PS.d - 6 }, PS_H, PS_H + 4, M.black, { r: 0.6 });
  box({ x: PS.x + PS.w - 5, y: PS.y + 3, w: 2, d: PS.d - 6 }, PS_H, PS_H + 4, M.black, { r: 0.6 });
  const [dx, dy] = DRUM;
  cyl(dx, dy, 11.5, 0, 3, M.rawSteel, { b: 0.3 });
  cyl(dx, dy, 10, 3, 62, M.card, { b: 0.6, cue: 'feed', cm: TEX_CM.card });
  const dl = addMesh(new THREE.CylinderGeometry(10.02, 10.02, 16, 48, 1, true, -0.9, 1.3), MAT.paper(labelTex(5)), { cast: false }); dl.position.copy(V([dx, dy, 36]));
  cyl(dx, dy, 10.6, 62, 64, M.black, { b: 0.4 });
  cyl(dx, dy, 3.6, 64, 71, M.lampOff, { b: 0.8, seg: 24, cue: 'feed' });
}
// ---------------------------------------------------------------- torch cleaning station (room.mjs 235-252)
{
  const [cx, cy] = C.CLEAN;
  box(plan(cx, cy, 14, 14), 0, 1.6, M.slate, { r: 0.3 });
  cyl(cx, cy, 3.4, 1.6, 58, M.slate, { b: 0.2, seg: 24, cue: 'clean' });
  const head = plan(cx, cy, 16, 11);
  box(head, 58, 72, M.cabinet, { r: 0.6, cue: 'clean' });
  const win = addMesh(new RoundedBoxGeometry(6, 4, 0.3, 1, 0.1), M.glassPetrol, { cast: false }); win.position.copy(V([head.x + 5, head.y + head.d + 0.05, 68]));
  cyl(cx - 3, cy, 2.6, 72, 75, M.alu, { b: 0.5, seg: 24, cue: 'clean', cm: TEX_CM.brushed });
  cyl(cx + 4, cy - 2, 1.2, 72, 74, M.copper, { b: 0.3, seg: 12 });
  box({ x: cx + 2.5, y: cy + 1.4, w: 4, d: 2.6 }, 72, 74.4, M.black, { r: 0.3 });
}
// ---------------------------------------------------------------- fume extraction (room.mjs 254-264): spiral-seam galvanised duct and a hood
{
  const [dx, dy] = C.FUME;
  cyl(dx, dy, 5, 0, 108, M.alu, { b: 0.2, seg: 32, cue: 'fume', cm: TEX_CM.brushed });
  for (let z = 6; z < 106; z += 14) cyl(dx, dy, 5.25, z, z + 0.6, M.alu, { b: 0.25, seg: 32 }); // seams
  const hood = { x: dx - 16, y: dy - 4, w: 32, d: 26 };
  box(hood, 108, 118, M.alu, { r: 0.8, cue: 'fume', cm: TEX_CM.brushed });
  for (let x = hood.x + 5; x < hood.x + hood.w - 4; x += 4) box({ x: x - 0.4, y: hood.y + 2.5, w: 0.8, d: hood.d - 5 }, 107.2, 108.2, M.darkAlu, { r: 0.1 });
}
// ---------------------------------------------------------------- the controller outside the fence, with the teach pendant (room.mjs 266-294)
const stackArc = { mesh: null };
{
  const fy = CAB.y + CAB.d;
  box(CAB, 0, CAB_H, M.cabinet, { r: 0.6, cue: 'pendant' });
  box({ x: CAB.x + 1.6, y: fy - 0.1, w: CAB.w - 3.2, d: 0.3 }, 3, CAB_H - 2, M.cabinet, { r: 0.12, cue: 'pendant' }); // the door leaf
  for (const z of [8, 11, 14]) box({ x: CAB.x + 6, y: fy + 0.1, w: 12, d: 0.3 }, z, z + 1.2, M.black, { r: 0.1 });
  const lab = addMesh(new THREE.PlaneGeometry(10, 6), MAT.paper(labelTex(7)), { cast: false }); lab.position.copy(V([CAB.x + 9, fy + 0.3, 75]));
  const sw = addMesh(roundCylGeo(3, 1.2, 0.4, 24), M.slate); sw.position.copy(V([CAB.x + CAB.w - 5, fy + 0.6, 56])); sw.rotation.x = Math.PI / 2;
  const kn = addMesh(roundCylGeo(1.6, 2, 0.5, 20), M.brick); kn.position.copy(V([CAB.x + CAB.w - 5, fy + 1.9, 56])); kn.rotation.x = Math.PI / 2;
  const sx = CAB.x + CAB.w;
  box({ x: sx, y: CAB.y + 12, w: 1.6, d: 6 }, 62, 64, M.black, { r: 0.2 });
  box({ x: sx + 1.6, y: CAB.y + 9, w: 2.4, d: 12 }, 44, 62, M.cabinet, { r: 0.8, cue: 'pendant' });
  const scr = addMesh(new RoundedBoxGeometry(0.2, 7, 8, 1, 0.05), M.glassPetrol, { cast: false, cue: 'pendant' }); scr.position.copy(V([sx + 4.05, CAB.y + 15, 55.5]));
  cyl(sx + 2.8, CAB.y + 18, 1.1, 62, 63.6, M.brick, { b: 0.3, seg: 14 });
  const tx = CAB.x + 6; const ty = CAB.y + 6;
  cyl(tx, ty, 2.6, CAB_H, CAB_H + 2, M.black, { b: 0.3, seg: 20 });
  cyl(tx, ty, 2.1, CAB_H + 2, CAB_H + 6, M.lampOff, { b: 0.2, seg: 20 });
  cyl(tx, ty, 2.3, CAB_H + 6, CAB_H + 6.4, M.black, { b: 0.1, seg: 20 });
  stackArc.mesh = cyl(tx, ty, 2.1, CAB_H + 6.4, CAB_H + 10.4, M.lampOff, { b: 0.2, seg: 20 });
  cyl(tx, ty, 2.3, CAB_H + 10.4, CAB_H + 11.6, M.black, { b: 0.4, seg: 20 });
}
// ---------------------------------------------------------------- the parts cart at the loading side (room.mjs 296-311)
{
  for (const [x, y] of [[CART.x + 2.5, CART.y + 2.5], [CART.x + CART.w - 2.5, CART.y + 2.5], [CART.x + 2.5, CART.y + CART.d - 2.5], [CART.x + CART.w - 2.5, CART.y + CART.d - 2.5]]) cyl(x, y, 1.8, 0, 3.6, M.rubber, { b: 0.6, seg: 14 });
  box(CART, 3.6, 6, M.slate, { r: 0.3 });
  for (const x of [CART.x + 1, CART.x + CART.w - 3]) box({ x, y: CART.y + 1, w: 2, d: CART.d - 2 }, 6, 22, M.slate, { r: 0.3 });
  box({ x: CART.x - 4, y: CART.y + 4, w: 4, d: 2 }, 6, 30, M.black, { r: 0.6 });
  for (let row = 0; row < 3; row++) for (let q = 0; q < 4 - row; q++) {
    const y0 = CART.y + 3 + q * 4.2 + row * 2.1; const z0 = 6 + row * 4;
    box({ x: CART.x + 3.5, y: y0, w: CART.w - 7, d: 4 }, z0, z0 + 4, M.rawSteel, { r: 0.35, cm: TEX_CM.brushed });
  }
}
// ---------------------------------------------------------------- the operator: a simple figure, no face, no detail (room.mjs 313-326)
{
  const [ox, oy] = OP;
  const cap = (a, b, r) => { const A = V(a); const B = V(b); const m = addMesh(new THREE.CapsuleGeometry(r, Math.max(0.01, A.distanceTo(B)), 6, 16), M.figure, { cue: 'operator' }); span3(m, A, B); return m; };
  for (const dx of [-2.6, 2.6]) { cap([ox + dx, oy, 3], [ox + dx * 0.9, oy, 40], 2.0); box({ x: ox + dx - 1.8, y: oy - 3.4, w: 3.6, d: 6 }, 0, 1.8, M.rubber, { r: 0.8 }); }
  const torso = addMesh(new THREE.CapsuleGeometry(5.2, 18, 8, 20), M.figure, { cue: 'operator' }); torso.scale.set(1.05, 1, 0.62); torso.position.copy(V([ox, oy, 53]));
  for (const dx of [-7.2, 7.2]) cap([ox + dx, oy, 62], [ox + dx * 1.08, oy - 1, 41], 1.7);
  cap([ox, oy, 64], [ox, oy, 69], 1.8);
  const head = addMesh(new THREE.SphereGeometry(3.7, 24, 16), M.figure, { cue: 'operator' }); head.scale.set(1, 1.15, 1); head.position.copy(V([ox, oy, 73.5]));
}

// ---------------------------------------------------------------- a hint of the hall (Merijn, 22 Dec): behind and beside the cell, out of focus
addHall(scene, {
  // the camera looks down at 34 degrees, so the frame's top edge meets the floor only about 3.5 m behind the wide
  // shot's target: the hall must stand within that band to be seen at all (columns rise out of the top of the frame)
  columns: [[-300, -175], [235, -255]],
  lines: [{ x0: -560, x1: 120, y: -205 }],
  fences: [{ x0: 190, x1: 430, y: -265, h: 180 }],
});

// ---------------------------------------------------------------- contact shadows (fix 3): a soft footprint under everything on the floor
{
  const cs = (cx, cy, w, d, k) => contactShadow(scene, cx, cy, w, d, k);
  for (const [x, y] of postsAt) cs(x, y, 9, 9, 0.6);
  for (const x of LC) cs(x, CUR_Y, 8, 8, 0.6);
  cs(PED[0], PED[1], 32, 32, 0.55); cs(TC[0], TC[1], 40, 40, 0.6);
  cs(PS.x + PS.w / 2, PS.y + PS.d / 2, PS.w + 3, PS.d + 3, 0.6); cs(DRUM[0], DRUM[1], 23, 23, 0.6);
  cs(C.CLEAN[0], C.CLEAN[1], 14, 14, 0.5); cs(C.FUME[0], C.FUME[1], 10, 10, 0.5);
  cs(CAB.x + CAB.w / 2, CAB.y + CAB.d / 2, CAB.w, CAB.d, 0.65); cs(CART.x + CART.w / 2, CART.y + CART.d / 2, CART.w, CART.d, 0.45);
  cs(OP[0], OP[1], 10, 7, 0.5);
}

// ---------------------------------------------------------------- the robot arm (stage-lib.js poseOf and armSvg, in 3D)
const VIEW = OW.__wc.towardViewer(P);
const SHOULDER = [PED[0], PED[1], SH_Z];
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vmul = (a, s) => [a[0] * s, a[1] * s, a[2] * s]; const vlen = (a) => Math.hypot(a[0], a[1], a[2]); const vn = (a) => vmul(a, 1 / (vlen(a) || 1));
const vlerp = (a, b, t) => vadd(a, vmul(vsub(b, a), t));
function poseOf(tcp) { // copied from stage-lib.js so the 3D arm reaches exactly where the flat one does
  const wrist = vadd(tcp, [0, 0, TOOL]);
  const yaw = Math.atan2(wrist[1] - PED[1], wrist[0] - PED[0]);
  const u = [Math.cos(yaw), Math.sin(yaw), 0];
  const s = vadd(SHOULDER, vmul(u, 6));
  const d = vsub(wrist, s);
  let D = vlen(d); const maxD = LINK[0] + LINK[1] - 0.1; if (D > maxD) D = maxD;
  const a = (LINK[0] * LINK[0] - LINK[1] * LINK[1] + D * D) / (2 * D);
  const h = Math.sqrt(Math.max(0, LINK[0] * LINK[0] - a * a));
  const dn = vn(d); const up = vn(vsub([0, 0, 1], vmul(dn, dn[2])));
  const elbow = vadd(vadd(s, vmul(dn, a)), vmul(up, h));
  return { yaw, u, n: [-Math.sin(yaw), Math.cos(yaw), 0], elbow, wrist, tcp };
}
const robot = {};
{
  const unit = (geo, mat, cue = 'robot') => addMesh(geo, mat, { cue });
  robot.turret = unit(worldUV(roundCylGeo(10, 8, 1.2, 40), TEX_CM.paint), M.robot);
  robot.housing = unit(worldUV(new RoundedBoxGeometry(22, 16, 18, 3, 3), TEX_CM.paint), M.robot);
  robot.shoulder = unit(worldUV(roundCylGeo(10.5, 18, 1.5, 48), TEX_CM.paint), M.robot);
  robot.shoulderCap = unit(roundCylGeo(4.6, 19, 0.6, 32), M.slate);
  robot.upper = unit(worldUV(new RoundedBoxGeometry(11, 1, 9, 3, 3.2), TEX_CM.paint), M.robot);
  robot.elbow = unit(worldUV(roundCylGeo(7.4, 12, 1.2, 40), TEX_CM.paint), M.robot);
  robot.elbowCap = unit(roundCylGeo(3, 12.6, 0.5, 24), M.slate);
  robot.motor = unit(worldUV(roundCylGeo(4.2, 10, 1, 32), TEX_CM.paint), M.slate);
  robot.fore = unit(worldUV(new RoundedBoxGeometry(8.4, 1, 7.4, 3, 2.6), TEX_CM.paint), M.robot);
  robot.wrist = unit(worldUV(roundCylGeo(4, 9.2, 0.8, 32), TEX_CM.paint), M.robot, 'torch');
  robot.feeder = addMesh(worldUV(new RoundedBoxGeometry(6.6, 1, 6, 2, 1.6), TEX_CM.paint), M.powerSource, { cue: 'feed' });
  robot.flange = unit(roundCylGeo(4.2, 2, 0.4, 32), M.darkAlu, 'torch');
  robot.body = unit(new THREE.CapsuleGeometry(2.3, 1, 6, 20), M.black, 'torch');
  robot.neck = unit(new THREE.CapsuleGeometry(1.25, 1, 6, 16), M.black, 'torch');
  robot.nozzle = unit(roundCylGeo(1.5, 3.4, 0.35, 24), M.copper, 'torch');
  robot.wire = unit(new THREE.CylinderGeometry(0.12, 0.12, 1, 6), M.steel, 'torch');
  robot.hose = null;
}
const Y3 = new THREE.Vector3(); const Z3 = new THREE.Vector3(); const X3 = new THREE.Vector3(); const MX = new THREE.Matrix4();
// orient a mesh whose local Y is the segment a->b and local Z faces `side` (room vectors), scaled to the length
function link(mesh, a, b, side, scaleLen = true) {
  const A = V(a); const B = V(b); Y3.copy(B).sub(A); const len = Y3.length(); Y3.normalize();
  Z3.copy(V(side)).normalize(); X3.crossVectors(Y3, Z3).normalize(); Z3.crossVectors(X3, Y3).normalize();
  MX.makeBasis(X3, Y3, Z3); mesh.quaternion.setFromRotationMatrix(MX); mesh.position.copy(A).add(B).multiplyScalar(0.5);
  if (scaleLen) mesh.scale.set(1, len, 1);
}
function axisAt(mesh, c, axis) { mesh.position.copy(V(c)); mesh.quaternion.setFromUnitVectors(UPY, V(axis).normalize()); }
function setArm(tcp) {
  const { yaw, u, n, elbow, wrist } = poseOf(tcp);
  const side = n[0] * VIEW[0] + n[1] * VIEW[1] >= 0 ? 1 : -1;
  const ns = vmul(n, side);
  const so = vadd(SHOULDER, vmul(u, 6));
  robot.turret.position.copy(V([PED[0], PED[1], 42])); robot.turret.rotation.y = -yaw;
  link(robot.housing, [PED[0], PED[1], 44], [PED[0], PED[1], 60], [u[0], u[1], 0], false); robot.housing.position.copy(V(vadd([PED[0], PED[1], 52], vmul(u, 2))));
  axisAt(robot.shoulder, so, ns); axisAt(robot.shoulderCap, so, ns);
  link(robot.upper, vadd(so, vmul(ns, 5)), vadd(elbow, vmul(ns, 5)), ns);
  axisAt(robot.elbow, vadd(elbow, vmul(ns, 5)), ns); axisAt(robot.elbowCap, vadd(elbow, vmul(ns, 5)), ns);
  const fa = vn(vsub(wrist, elbow));
  axisAt(robot.motor, vadd(elbow, vmul(fa, -7)), fa);
  link(robot.fore, vadd(elbow, vmul(ns, 5)), wrist, ns);
  const up = vn(vsub([0, 0, 1], vmul(fa, fa[2])));
  const f0 = vadd(vadd(elbow, vmul(fa, 6)), vadd(vmul(up, 7.6), vmul(ns, 4)));
  const fe = vadd(vadd(elbow, vmul(fa, 22)), vadd(vmul(up, 7.6), vmul(ns, 4)));
  link(robot.feeder, f0, fe, ns);
  axisAt(robot.wrist, wrist, ns);
  const fl0 = vadd(wrist, [0, 0, -3.6]); const fl1 = vadd(wrist, [0, 0, -5.6]); const tb1 = vadd(wrist, [0, 0, -12]);
  link(robot.flange, fl0, fl1, ns, false); robot.flange.position.copy(V(vlerp(fl0, fl1, 0.5)));
  link(robot.body, fl1, tb1, ns); robot.body.scale.set(1, vlen(vsub(fl1, tb1)) / 5.6, 1);
  const tip = vadd(tcp, [0, 0, 3.4]);
  link(robot.neck, tb1, tip, ns); robot.neck.scale.set(1, vlen(vsub(tb1, tip)) / 3.5, 1);
  link(robot.nozzle, vadd(tcp, [0, 0, 5]), vadd(tcp, [0, 0, 1.6]), ns, false); robot.nozzle.position.copy(V(vadd(tcp, [0, 0, 3.3])));
  link(robot.wire, vadd(tcp, [0, 0, 1.6]), tcp, ns);
  const end = vadd(fl1, vmul(ns, 2.6)); const mid = vadd(vlerp(fe, end, 0.5), vadd(vmul(up, 6), vmul(ns, 3)));
  const curve = new THREE.QuadraticBezierCurve3(V(fe), V(mid), V(end));
  if (robot.hose) { robot.hose.geometry.dispose(); robot.hose.geometry = new THREE.TubeGeometry(curve, 24, 1.2, 12, false); } else robot.hose = addMesh(new THREE.TubeGeometry(curve, 24, 1.2, 12, false), M.rubber, { cue: 'torch' });
}

// ---------------------------------------------------------------- the arc, sparks, fumes
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('glow'), color: '#DDF2FF', blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, fog: false }));
glow.renderOrder = 10; scene.add(glow);
const sparks = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('glow'), color: '#FFD7A0', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); scene.add(s); return s; });
const fumes = Array.from({ length: 12 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('smoke'), color: '#9AA6A8', depthWrite: false, transparent: true, opacity: 0 })); scene.add(s); return s; });
const frac = (v) => v - Math.floor(v);
const ease = (t) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
function setArc(st) {
  const on = !!st.arc; const u = st.u || 0;
  glow.visible = on; sparks.forEach((s) => { s.visible = on; });
  lights.arc.intensity = on ? LIGHT.arc.intensity * (0.85 + 0.15 * Math.sin(u * 997) * Math.sin(u * 433)) : 0;
  if (stackArc.mesh) { const m = stackArc.mesh.material; m.emissive = new THREE.Color(on ? PALETTE.amber : '#000000'); m.emissiveIntensity = on ? 2.2 : 0; }
  if (on) {
    const p = V(st.tcp); lights.arc.position.copy(p).add(new THREE.Vector3(0, 3, 0));
    glow.position.copy(p); const fl = 0.85 + 0.15 * Math.sin(u * 997) * Math.sin(u * 433); glow.scale.setScalar(16 * fl);
    sparks.forEach((s, i) => { const t = frac(u * 61.7 + i * 0.37); const a = frac(u * 37.3 + i * 0.61) * Math.PI * 2; const r = 1.5 + t * 9; s.position.copy(p).add(new THREE.Vector3(Math.cos(a) * r, 1 + Math.sin(t * Math.PI) * 5 - t * t * 4, Math.sin(a) * r)); s.scale.setScalar(0.9 * (1 - t) + 0.2); });
  }
  const strength = st.fumes || 0;
  const hood = [C.FUME[0], C.FUME[1] + 9, 106];
  fumes.forEach((s, i) => {
    if (strength <= 0.01 || !st.tcp) { s.visible = false; return; }
    const t = frac(u * 6 + i / fumes.length);
    const q = vlerp(vadd(st.tcp, [0, 0, 3]), hood, ease(t));
    s.visible = true; s.position.copy(V(vadd(q, [Math.sin(i * 2.1 + t * 5) * 3, 0, 0]))); s.scale.setScalar(4 + 10 * t);
    s.material.opacity = strength * 0.28 * Math.sin(Math.PI * t); s.material.rotation = i * 1.7 + t;
  });
}

// ---------------------------------------------------------------- focus (the original's glow on the part the narration names)
// strength: cue -> 0..1 (cross-faded over FOCUS.fade seconds). The named part gets the rim; everything else in the
// scene loses FOCUS.dim of its light while something is named. Only parts of the 3D world count (a card's cue, such
// as the closing list, dims nothing: its own scrim already does).
function setFocus(strength) { // ?nofocus: a debug view without the focus
  if (Q.has('nofocus')) strength = new Map();
  let any = 0; for (const [cue, v] of strength) if (CUES.has(cue)) any = Math.max(any, v);
  const own = new Map(); for (const [cue, mats] of CUES) for (const m of mats) own.set(m, Math.max(own.get(m) || 0, strength.get(cue) || 0));
  for (const m of ALLMATS) { const o = own.get(m) || 0; m.userData.uniforms.uFocus.value = o; m.userData.uniforms.uDim.value = FOCUS.dim * any * (1 - o); }
  const c = strength.get('curtain') || 0;
  beamMat.opacity = 0.16 + 0.39 * c; beamMat.color.set(PALETTE.petrolLight).lerp(new THREE.Color(PALETTE.focus), c);
}

// ---------------------------------------------------------------- camera from the film's beat framings
const UNIT = Math.sqrt(1.6);
const HFOV = 2 * Math.atan(Math.tan((CAMERA.fovY * Math.PI) / 360) * (W / H));
function framing(name) { // the original framing: world width across the frame = (1920 / 2.7) / (640 / w) / k
  const [pt, w] = NAMED[name]; const k = P.scale * UNIT; const worldW = ((W / (H / 400)) * w) / 640 / k;
  return { target: V(pt), dist: worldW / 2 / Math.tan(HFOV / 2) };
}
function cameraAt(si, k, p, t) {
  const names = KEYNAMES[si]; const to = framing(names[k]); const from = framing(names[Math.max(0, k - 1)]);
  const e = Math.min(1, Math.max(0, p / CAMERA.glide));
  const f = glide(from, to, e);
  const az = P.azimuth + CAMERA.sway * Math.sin((2 * Math.PI * t) / CAMERA.period);
  placeCamera(camera, f.target, f.dist, az, P.elevation);
  camera.updateMatrixWorld();
  return f;
}

// ---------------------------------------------------------------- one frame
window.__frame = (t) => {
  const t0 = performance.now();
  // the focus over the last FOCUS.fade seconds (5 samples), so a newly named part fades in and the old one out
  const strength = new Map(); const N = 5;
  for (let i = N - 1; i >= 0; i--) {
    OW.__film.seek(Math.max(0, t - (FOCUS.fade * i) / (N - 1)));
    const now = new Set([...OW.document.querySelectorAll('[data-cue][data-on]')].map((e) => e.getAttribute('data-cue')));
    for (const c of now) strength.set(c, (strength.get(c) || 0) + 1 / N);
  }
  const st = OW.__st3d; const kp = OW.__kp; // the last seek above is t itself
  const { k, p } = OW.__wc.introBeat(kp.u, kp.d);
  const on = new Set([...strength.keys()]);
  table.rotation.y = -(st.theta || 0);
  st.stations.forEach((s, i) => setStation(stations[i], s));
  setArm(st.tcp); setArc(st); setFocus(strength);
  const f = cameraAt(kp.si, k, p, t);
  setHaze(scene, f.dist);
  post.render(scene, camera, f.dist, Math.floor(t * 30));
  const gl = renderer.getContext(); const px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // wait for the GPU (software) to finish
  return { si: kp.si, k, p, cues: [...strength].map(([c, v]) => `${c}:${v.toFixed(1)}`), ms: performance.now() - t0, arc: !!st.arc, theta: st.theta };
};
// the poster: the caption band covers the bottom of the frame, so the picture moves up by half the band's height
// (a lens shift, the framing itself is unchanged)
window.__viewShift = (px) => { if (px) camera.setViewOffset(W, H, 0, px, W, H); else camera.clearViewOffset(); };
window.__ready = true;
