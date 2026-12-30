// Vantage film look, semi-realistic 3D (render-only, never shipped). One module that holds every choice of the look:
// palette, materials (procedural textures, no image files), wear and dust, the main light, the haze, the camera rules
// and the post pass (depth of field, tone mapping, vignette, grain). A film's own scene file builds its geometry and
// asks this module for materials, lights, the camera and the post pass, so every film gets the same look.
//
// Units: the films' world unit is 10 mm (1 unit = 1 cm), z up in the film rooms. three.js is y up; V() maps a room
// point [x, y, z] to three.js [x, z, y]. The world scale matters for the texture density
// (TEX_CM) and the haze (HAZE). Handedness: the films' iso projection shows +x to the right and +y toward the viewer
// with z up, a mirror of a right-handed z-up frame; V() keeps that picture (room y -> three.js +z), so the 3D cell is
// laid out exactly as learners saw it in the flat film (controller left, fume hood back right).
//
// Brief (Merijn, 22 Dec): real depth and perspective; brushed metal, painted steel, concrete, glass, paper; one main
// light, soft shadows, light haze; slow camera, slightly soft background; small imperfections; a good 3D product
// animation, not a photo; people as simple figures; text, numbers and charts flat and sharp (they stay in the HTML
// overlay, never in the 3D scene); the Vantage colours and fonts.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';

export const V = (p) => new THREE.Vector3(p[0], p[2], p[1]);

// ---------------------------------------------------------------- palette
// Merijn, 22 Dec (after the first stills): machines take their REAL-WORLD colours, so a learner recognises the shop
// floor; the brand stays only in the haze, the background and the flat cards (and the focus colour, which is the
// film's own UI colour). The brand ground and haze are the six-shade ramp's petrol-green.
export const PALETTE = {
  ground: '#0D252B', // brand-3: the space around the cell, and the far haze
  haze: '#18363D', // brand-3 lifted a little, so the haze reads as air (a lift, not a new hue)
  petrolLight: '#5C9FAE', // the light-curtain beams at rest (a story device, drawn faint as in the flat film)
  focus: '#8FD3FF', // --fp-focus-glow (dark theme), the original's focus glow, now a rim light on the focused part
  robot: '#E8701A', // industrial orange, the common colour of welding robots
  safety: '#F2B705', // safety yellow (about RAL 1003): fence posts, floor line, light-curtain caps
  hazardDark: '#1E2124', // the black of black-and-yellow hazard tape
  cabinet: '#C9CBC6', // light grey (about RAL 7035): controller, torch-cleaning head
  powerSource: '#3E4448', // anthracite: the welding power source
  machine: '#4A5056', // dark machine grey: pedestal, positioner, cart
  screen: '#2F6B48', // welding-screen green: tinted PVC, as real screens and strip curtains are
  red: '#C21E26', // signal red: clamp handles, the emergency stop
  amber: '#FFB000', // the stack light's arc lamp when it burns
  darkGlass: '#1C2A30', // displays and windows
  steel: '#8C9196', // bare steel (neutral)
  alu: '#C9CCCF', // aluminium extrusions (neutral)
  rubber: '#1B1E1F',
  concrete: '#8A8D89', // a cool neutral concrete; the haze tints it toward the brand ground
  cardboard: '#9C7F5A', // wire drum (paper material)
  paper: '#ECE6D8', // labels: beige-100 family
  figure: '#3A4A55', // the operator silhouette: neutral slate, no face, no detail
  hall: '#8E9294', // the hall's columns and the neighbouring line: mid grey, close to the haze in value, low contrast
};

// ---------------------------------------------------------------- seeded noise (procedural textures and variation)
// Everything is a pure function of a seed, so every frame and every re-render is identical.
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function noiseGrid(n, seed) { const r = rng(seed); const g = new Float32Array(n * n); for (let i = 0; i < g.length; i++) g[i] = r(); return g; }
// tileable value noise: grid size n (tiles), sampled at u, v in 0..1
function vnoise(g, n, u, v) {
  const x = u * n; const y = v * n;
  const x0 = Math.floor(x); const y0 = Math.floor(y);
  const fx = x - x0; const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx); const sy = fy * fy * (3 - 2 * fy);
  const i = (a, b) => g[((b % n + n) % n) * n + ((a % n + n) % n)];
  const a = i(x0, y0) + (i(x0 + 1, y0) - i(x0, y0)) * sx;
  const b = i(x0, y0 + 1) + (i(x0 + 1, y0 + 1) - i(x0, y0 + 1)) * sx;
  return a + (b - a) * sy;
}
function fbm(seed, octaves, base) {
  const grids = Array.from({ length: octaves }, (_, o) => ({ n: base << o, g: noiseGrid(base << o, seed * 31 + o) }));
  return (u, v) => { let s = 0; let a = 0.5; let t = 0; for (const { n, g } of grids) { s += vnoise(g, n, u, v) * a; t += a; a *= 0.5; } return s / t; };
}

// a texture from per-pixel functions; returns { map, rough, normal } as THREE textures (any may be absent)
function canvasOf(size, fill) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  fill(img.data);
  ctx.putImageData(img, 0, 0);
  return c;
}
function tex(canvas, srgb) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
// height field (Float32Array size*size, 0..1) to a tangent-space normal map (tileable Sobel)
function normalFromHeight(h, size, strength) {
  return canvasOf(size, (d) => {
    const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1);
      const o = (y * size + x) * 4;
      d[o] = (-dx / l * 0.5 + 0.5) * 255; d[o + 1] = (dy / l * 0.5 + 0.5) * 255; d[o + 2] = (1 / l * 0.5 + 0.5) * 255; d[o + 3] = 255;
    }
  });
}
const grey = (d, o, v, a = 255) => { const b = Math.max(0, Math.min(255, v * 255)); d[o] = d[o + 1] = d[o + 2] = b; d[o + 3] = a; };

// scratches: thin random strokes into a height and a mask array (used by paint and metal)
function scratchInto(h, mask, size, seed, count, maxLen, depth) {
  const r = rng(seed);
  for (let s = 0; s < count; s++) {
    let x = r() * size; let y = r() * size;
    const a = r() * Math.PI * 2; const len = (0.2 + r() * 0.8) * maxLen; const curl = (r() - 0.5) * 0.02;
    let ang = a;
    for (let i = 0; i < len; i++) {
      ang += curl; x += Math.cos(ang); y += Math.sin(ang);
      const o = ((Math.round(y) + size) % size) * size + ((Math.round(x) + size) % size);
      const w = Math.sin((i / len) * Math.PI); // a scratch fades in and out
      h[o] -= depth * w; mask[o] = Math.max(mask[o], w);
    }
  }
}

const CACHE = new Map();
const once = (key, make) => { if (!CACHE.has(key)) CACHE.set(key, make()); return CACHE.get(key); };

// ---------------------------------------------------------------- texture sets
// TEX_CM: how many cm of surface one texture tile covers (the uv helper below sets uv = position / TEX_CM).
export const TEX_CM = { concrete: 160, paint: 60, brushed: 50, plate: 100, mesh: 9, card: 40 };

export function concreteSet(size = 1024) {
  return once('concrete', () => {
    const lo = fbm(11, 4, 4); const mid = fbm(12, 4, 16); const fine = fbm(13, 2, 128);
    const stain = fbm(14, 3, 3);
    const h = new Float32Array(size * size); const al = new Float32Array(size * size); const ro = new Float32Array(size * size);
    const r = rng(15);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size; const v = y / size; const i = y * size + x;
      const f = fine(u, v); const m = mid(u, v); const l = lo(u, v); const s = stain(u, v);
      h[i] = f * 0.25 + m * 0.3;
      al[i] = 0.90 + (l - 0.5) * 0.16 + (m - 0.5) * 0.05 + (f - 0.5) * 0.03 - Math.max(0, s - 0.66) * 0.5; // large soft tone drift, faint oil stains
      ro[i] = 0.62 + (m - 0.5) * 0.12 - Math.max(0, 0.42 - l) * 0.35; // sealed floor: a soft sheen, glossier along worn paths
    }
    for (let p = 0; p < size * 1.2; p++) { // a few small pits (fix 2: was size * 6, read as sandpaper)
      const x = Math.floor(r() * size); const y = Math.floor(r() * size); const rad = 0.6 + r() * 0.9;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        if (dx * dx + dy * dy > rad * rad) continue;
        const i = ((y + dy + size) % size) * size + ((x + dx + size) % size); h[i] -= 0.3; al[i] -= 0.05;
      }
    }
    const mask = new Float32Array(size * size);
    scratchInto(h, mask, size, 16, 26, size * 0.35, 0.25); // hairline cracks and scuffs
    for (let i = 0; i < mask.length; i++) al[i] -= mask[i] * 0.08;
    return {
      map: tex(canvasOf(size, (d) => { for (let i = 0; i < al.length; i++) grey(d, i * 4, al[i]); }), true),
      rough: tex(canvasOf(size, (d) => { for (let i = 0; i < ro.length; i++) grey(d, i * 4, ro[i]); }), false),
      normal: tex(normalFromHeight(h, size, 2.2), false),
    };
  });
}

// painted steel: orange-peel, mottling, scratches (lighter, rougher), small chips that show grey primer
export function paintSet(size = 512, chips = true) {
  return once(chips ? 'paint' : 'paint-whole', () => {
    const peel = fbm(21, 2, 64); const mott = fbm(22, 3, 4); const chipN = fbm(23, 4, 8);
    const h = new Float32Array(size * size); const al = new Float32Array(size * size); const ro = new Float32Array(size * size); const mt = new Float32Array(size * size);
    const mask = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size; const v = y / size; const i = y * size + x;
      h[i] = peel(u, v) * 0.5;
      al[i] = 0.93 + (mott(u, v) - 0.5) * 0.12;
      ro[i] = 0.42 + (mott(u, v) - 0.5) * 0.12;
    }
    scratchInto(h, mask, size, 24, 60, size * 0.25, 0.6);
    for (let i = 0; i < mask.length; i++) {
      const u = (i % size) / size; const v = Math.floor(i / size) / size;
      const chip = chips && chipN(u, v) > 0.74 ? 1 : 0;
      const m = Math.max(mask[i] * 0.8, chip);
      al[i] = al[i] * (1 - m) + 0.62 * m; // the colour is multiplied in: scratches and chips read as grey primer or steel
      ro[i] = ro[i] * (1 - m) + 0.62 * m;
      mt[i] = chip * 0.0 + mask[i] * 0.35;
      if (chip) h[i] -= 0.4;
    }
    return {
      map: tex(canvasOf(size, (d) => { for (let i = 0; i < al.length; i++) grey(d, i * 4, al[i]); }), true),
      rough: tex(canvasOf(size, (d) => { for (let i = 0; i < ro.length; i++) { const o = i * 4; d[o] = 0; d[o + 1] = ro[i] * 255; d[o + 2] = mt[i] * 255; d[o + 3] = 255; } }), false), // g = roughness, b = metalness (three's convention)
      normal: tex(normalFromHeight(h, size, 1.2), false),
    };
  });
}

// brushed metal: long streaks along u, a few scratches across
export function brushedSet(size = 512) {
  return once('brushed', () => {
    const r = rng(31);
    const rows = new Float32Array(size); for (let y = 0; y < size; y++) rows[y] = r();
    const smooth = new Float32Array(size); for (let y = 0; y < size; y++) smooth[y] = (rows[y] + rows[(y + 1) % size] + rows[(y + size - 1) % size]) / 3;
    const along = fbm(32, 3, 8);
    const h = new Float32Array(size * size); const al = new Float32Array(size * size); const ro = new Float32Array(size * size); const mask = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x; const s = smooth[y] * 0.7 + rows[y] * 0.3; const a = along(x / size, y / size);
      h[i] = s * 0.5; al[i] = 0.88 + (s - 0.5) * 0.10 + (a - 0.5) * 0.06; ro[i] = 0.30 + (s - 0.5) * 0.10 + (a - 0.5) * 0.10;
    }
    scratchInto(h, mask, size, 33, 22, size * 0.2, 0.5);
    for (let i = 0; i < mask.length; i++) { ro[i] += mask[i] * 0.15; al[i] += mask[i] * 0.05; }
    return {
      map: tex(canvasOf(size, (d) => { for (let i = 0; i < al.length; i++) grey(d, i * 4, al[i]); }), true),
      rough: tex(canvasOf(size, (d) => { for (let i = 0; i < ro.length; i++) { const o = i * 4; d[o] = 0; d[o + 1] = ro[i] * 255; d[o + 2] = 255; d[o + 3] = 255; } }), false),
      normal: tex(normalFromHeight(h, size, 0.8), false),
    };
  });
}

// a welding-table top: ground steel with a hole grid (100 mm pitch on a 1 m tile, like a D28 table), heat tint and spatter
export function plateSet(size = 512) {
  return once('plate', () => {
    const base = brushedSet();
    const heat = fbm(41, 3, 4); const r = rng(42);
    const al = new Float32Array(size * size); const ro = new Float32Array(size * size); const h = new Float32Array(size * size);
    const pitch = size / 10;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x; const hx = (x % pitch) - pitch / 2; const hy = (y % pitch) - pitch / 2; const d = Math.hypot(hx, hy);
      const hole = d < pitch * 0.28 ? 1 : 0; const chamfer = d >= pitch * 0.28 && d < pitch * 0.34 ? 1 : 0;
      const ht = heat(x / size, y / size);
      al[i] = hole ? 0.05 : 0.62 - Math.max(0, ht - 0.55) * 0.5 - chamfer * 0.15;
      ro[i] = hole ? 0.9 : 0.38 + ht * 0.2;
      h[i] = hole ? -1 : chamfer ? -0.5 : 0;
    }
    for (let s = 0; s < 900; s++) { // spatter balls
      const x = Math.floor(r() * size); const y = Math.floor(r() * size);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = ((y + dy + size) % size) * size + ((x + dx + size) % size); h[i] += 0.6; al[i] = 0.35; ro[i] = 0.5; }
    }
    void base;
    return {
      map: tex(canvasOf(size, (d) => { for (let i = 0; i < al.length; i++) grey(d, i * 4, al[i]); }), true),
      rough: tex(canvasOf(size, (d) => { for (let i = 0; i < ro.length; i++) { const o = i * 4; d[o] = 0; d[o + 1] = ro[i] * 255; d[o + 2] = 255; d[o + 3] = 255; } }), false),
      normal: tex(normalFromHeight(h, size, 2.5), false),
    };
  });
}

// welded wire mesh (fence infill): 1 tile = one 90 x 90 mm cell... repeated; alpha cut-out
export function meshSet(size = 128) {
  return once('mesh', () => {
    const wire = size * 0.07;
    const c = canvasOf(size, (d) => {
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const o = (y * size + x) * 4; const on = x < wire || y < wire;
        d[o] = d[o + 1] = d[o + 2] = on ? 255 : 0; d[o + 3] = on ? 255 : 0;
      }
    });
    return { alpha: tex(c, false) };
  });
}

// cardboard (the wire drum) with corrugation and fibres
export function cardSet(size = 512) {
  return once('card', () => {
    const fib = fbm(51, 3, 64); const blot = fbm(52, 3, 4);
    const al = new Float32Array(size * size); const h = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x; const f = fib(x / size, y / size); const b = blot(x / size, y / size);
      al[i] = 0.92 + (f - 0.5) * 0.12 + (b - 0.5) * 0.14; h[i] = Math.sin((x / size) * Math.PI * 2 * 64) * 0.2 + f * 0.3;
    }
    return { map: tex(canvasOf(size, (d) => { for (let i = 0; i < al.length; i++) grey(d, i * 4, al[i]); }), true), normal: tex(normalFromHeight(h, size, 0.8), false) };
  });
}

// a printed paper label: no readable words (none were in the original), only a heading bar, lines and a code block
export function labelTex(seed = 1) {
  return once(`label${seed}`, () => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 160;
    const g = c.getContext('2d'); const r = rng(seed);
    g.fillStyle = '#EEE8DB'; g.fillRect(0, 0, 256, 160);
    g.fillStyle = '#2B3236'; g.fillRect(14, 14, 120, 16);
    g.fillStyle = '#8C9196';
    for (let i = 0; i < 5; i++) g.fillRect(14, 44 + i * 16, 90 + r() * 120, 6);
    for (let i = 0; i < 26; i++) { g.fillStyle = r() > 0.5 ? '#2B3236' : '#EEE8DB'; g.fillRect(176 + (i % 6) * 11, 92 + Math.floor(i / 6) * 11, 10, 10); }
    g.globalAlpha = 0.12; g.fillStyle = '#6E4A1C'; g.beginPath(); g.ellipse(60 + r() * 120, 120, 70, 30, 0.3, 0, Math.PI * 2); g.fill(); // a grubby thumb mark
    const t = tex(c, true); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  });
}

export function spriteTex(kind) {
  return once(`sprite-${kind}`, () => {
    const s = 128; const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d');
    if (kind === 'glow') {
      const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.12, 'rgba(220,240,255,0.65)'); gr.addColorStop(0.4, 'rgba(160,210,255,0.12)'); gr.addColorStop(1, 'rgba(160,210,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    } else { // smoke: a soft blob with noise
      const n = fbm(61, 4, 4); const img = g.createImageData(s, s);
      for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
        const d = Math.hypot(x - s / 2, y - s / 2) / (s / 2); const a = Math.max(0, 1 - d) ** 1.6 * (0.5 + n(x / s, y / s));
        const o = (y * s + x) * 4; img.data[o] = img.data[o + 1] = img.data[o + 2] = 255; img.data[o + 3] = Math.min(255, a * 200);
      }
      g.putImageData(img, 0, 0);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

// ---------------------------------------------------------------- uv helper
// Box-projected object-space uvs so a texture keeps one density on every part (BoxGeometry's 0..1 per face would
// stretch a scratch on a long post and shrink it on a small cap). cm: the size of one tile.
export function worldUV(geo, cm) {
  const p = geo.attributes.position; const n = geo.attributes.normal; const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)); const ay = Math.abs(n.getY(i)); const az = Math.abs(n.getZ(i));
    let u; let v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); } else if (ax >= az) { u = p.getZ(i); v = p.getY(i); } else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u / cm; uv[i * 2 + 1] = v / cm;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

// ---------------------------------------------------------------- wear, dust and variation (shader injection)
// Added to every material: (1) dust settles on faces that look up (a world-space noise decides where), lighter and
// rougher; (2) grime darkens the lowest 12 cm of everything that stands on the floor (shoes, forklifts, mopping);
// (3) each object gets its own small brightness and hue shift (uVary) so two identical posts are never identical;
// (4) the focus: the part the narration names gets a rim light in the film's focus colour (uFocus 0..1), the 3D form of
// the original's glow, and the rest of the cell dims a little (uDim). History: a full-surface glow turned steel into
// blue plastic (first stills, fake no. 1); a pow-6 edge rim fixed that but was too thin to find (Merijn, 22 Dec: "a
// bit stronger", plus dim the rest, never blur it). Now a band rim: smoothstep over the grazing angle, so curved and
// bevelled edges carry a clear band while faces seen head-on stay their own material.
export const FOCUS = { rimFrom: 0.5, rimTo: 0.86, rimGain: 1.5, dim: 0.38 /* the rest of the cell loses 38 % of its light */, fade: 0.4 /* s, cross-fade when the named part changes */ };
export const WEAR = { dust: 0.22, dustColor: '#9C9A8F', dustRough: 0.35, grimeHeight: 12, grime: 0.28, vary: 0.06 };
export function wear(mat, { dust = WEAR.dust, grime = WEAR.grime, vary = WEAR.vary, seed = 0, veil = 0 } = {}) {
  const r = rng(seed * 977 + 3);
  mat.userData.uniforms = {
    uDust: { value: dust }, uGrime: { value: grime }, uFocus: { value: 0 }, uDim: { value: 0 },
    uVary: { value: new THREE.Vector3((r() - 0.5) * vary * 2, (r() - 0.5) * vary * 0.6, (r() - 0.5) * vary * 0.6) },
    uFocusCol: { value: new THREE.Color(PALETTE.focus) }, uDustCol: { value: new THREE.Color(WEAR.dustColor) },
    uVeil: { value: veil }, uVeilCol: { value: new THREE.Color(PALETTE.concrete) }, // (5) the hall's veil, see HALL
  };
  mat.onBeforeCompile = function onWear(sh) {
    Object.assign(sh.uniforms, this.userData.uniforms); // `this`: each clone brings its own uniforms
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWNrm = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vWPos; varying vec3 vWNrm;
uniform float uDust; uniform float uGrime; uniform float uFocus; uniform float uDim; uniform vec3 uVary; uniform vec3 uFocusCol; uniform vec3 uDustCol; uniform float uVeil; uniform vec3 uVeilCol;
float h3(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb *= 1.0 + uVary.x;
diffuseColor.rgb = mix(diffuseColor.rgb, uVeilCol, uVeil);
diffuseColor.rgb += vec3(uVary.y, uVary.z, -uVary.y) * diffuseColor.rgb;
float upF = smoothstep(0.55, 0.95, vWNrm.y);
float dN = n3(vWPos * 0.09) * 0.65 + n3(vWPos * 0.5) * 0.35;
float dustM = uDust * upF * smoothstep(0.35, 0.75, dN);
diffuseColor.rgb = mix(diffuseColor.rgb, uDustCol, dustM);
float grimeM = uGrime * (1.0 - smoothstep(0.0, ${WEAR.grimeHeight.toFixed(1)}, vWPos.y)) * (0.6 + 0.4 * n3(vWPos * 0.2)) * (1.0 - upF);
diffuseColor.rgb *= 1.0 - grimeM;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + dustM * ${WEAR.dustRough.toFixed(2)}, 0.04, 1.0);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ vec3 vd = normalize(cameraPosition - vWPos); float rim = smoothstep(${FOCUS.rimFrom.toFixed(2)}, ${FOCUS.rimTo.toFixed(2)}, 1.0 - abs(dot(normalize(vWNrm), vd)));
  totalEmissiveRadiance += uFocusCol * uFocus * rim * ${FOCUS.rimGain.toFixed(2)}; }`)
      .replace('#include <opaque_fragment>', `outgoingLight *= 1.0 - uDim;
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'vantage-wear';
  return mat;
}

// ---------------------------------------------------------------- materials
// Each factory returns a fresh material (so wear's per-object variation can differ); textures are shared.
export const MAT = {
  // painted steel: semi-gloss enamel with a faint clearcoat, scratches and chips (paintSet)
  paint(color, o = {}) {
    const t = paintSet(512, o.chips !== false); // chips: false keeps the scratches and leaves the dark chips out
    return wear(new THREE.MeshPhysicalMaterial({ color, map: t.map, roughnessMap: t.rough, metalnessMap: t.rough, normalMap: t.normal, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 1, metalness: 1, clearcoat: o.clearcoat ?? 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.7 }), o);
  },
  brushed(color = PALETTE.alu, o = {}) {
    const t = brushedSet();
    return wear(new THREE.MeshStandardMaterial({ color, map: t.map, roughnessMap: t.rough, normalMap: t.normal, normalScale: new THREE.Vector2(0.25, 0.25), roughness: o.roughness ?? 1, metalness: 1, envMapIntensity: 1.0 }), { dust: 0.12, ...o });
  },
  plate(o = {}) { // the fixture's welding table top
    const t = plateSet();
    return wear(new THREE.MeshStandardMaterial({ color: '#9AA0A4', map: t.map, roughnessMap: t.rough, normalMap: t.normal, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 1, metalness: 0.85, envMapIntensity: 0.8 }), { dust: 0.05, ...o });
  },
  steel(color = PALETTE.steel, o = {}) { // bare, mill-scale or ground steel (the frame tubes, clamps)
    const t = brushedSet();
    return wear(new THREE.MeshStandardMaterial({ color, map: t.map, roughnessMap: t.rough, normalMap: t.normal, roughness: 1.6, metalness: 0.9, envMapIntensity: 0.6 }), { dust: 0.1, ...o });
  },
  concrete(o = {}) {
    const t = concreteSet();
    return wear(new THREE.MeshStandardMaterial({ color: PALETTE.concrete, map: t.map, roughnessMap: t.rough, normalMap: t.normal, normalScale: new THREE.Vector2(0.3, 0.3), roughness: 1, metalness: 0, envMapIntensity: 0.45 }), { dust: 0, grime: 0, vary: 0, ...o });
  },
  rubber(o = {}) { return wear(new THREE.MeshStandardMaterial({ color: PALETTE.rubber, roughness: 0.75, metalness: 0, envMapIntensity: 0.3 }), o); },
  plastic(color, o = {}) { return wear(new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? 0.5, metalness: 0, envMapIntensity: 0.5 }), o); },
  // glass: a light-curtain window, a display; reflective, nearly clear, dark
  glass(tint = PALETTE.darkGlass, o = {}) {
    return new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.06, metalness: 0, transparent: true, opacity: o.opacity ?? 0.35, envMapIntensity: 1.4, clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false });
  },
  // tinted PVC strip curtain: translucent, slightly glossy
  pvc(color = PALETTE.screen, o = {}) {
    return new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, metalness: 0, transparent: true, opacity: o.opacity ?? 0.55, side: THREE.DoubleSide, envMapIntensity: 0.9, depthWrite: false });
  },
  paper(map, o = {}) { return wear(new THREE.MeshStandardMaterial({ color: '#ffffff', map, roughness: 0.85, metalness: 0, envMapIntensity: 0.3, polygonOffset: true, polygonOffsetFactor: -2 }), { dust: 0.1, ...o }); },
  cardboard(o = {}) { const t = cardSet(); return wear(new THREE.MeshStandardMaterial({ color: PALETTE.cardboard, map: t.map, normalMap: t.normal, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.9, metalness: 0 }), o); },
  mesh(color = '#2A2F31', o = {}) { // wire mesh infill: cut-out, painted
    const t = meshSet();
    return wear(new THREE.MeshStandardMaterial({ color, alphaMap: t.alpha, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.5, envMapIntensity: 0.6 }), { dust: 0.1, ...o });
  },
  figure() { return wear(new THREE.MeshStandardMaterial({ color: PALETTE.figure, roughness: 0.85, metalness: 0 }), { dust: 0, grime: 0, vary: 0 }); },
  bead() { return wear(new THREE.MeshStandardMaterial({ color: '#4C4F52', roughness: 0.45, metalness: 0.9, envMapIntensity: 0.9 }), { dust: 0, grime: 0 }); },
};

// ---------------------------------------------------------------- the hall (a hint, never the subject)
// Merijn, 22 Dec: "a hint of a hall": a few columns and a neighbouring line, far out of focus and low in contrast, so
// the cell reads as standing in a real shop but stays the subject. Mid-grey paint close to the haze in value, no
// signage, no people, no colour accents. The film supplies the positions (behind and beside its subject, outside the
// camera's near field); depth of field and the haze do the rest.
export const HALL = { column: 40 /* cm square, a painted steel column */, height: 900, beltZ: 80, beltW: 70, boxEvery: 240, veil: 0.55 /* colours pulled 55 % toward the floor */ };
export function addHall(scene, { columns = [], lines = [], fences = [] } = {}) {
  const low = { dust: 0, grime: 0, vary: 0, veil: HALL.veil }; // low contrast: no dust pattern, colours veiled toward the floor
  const hall = MAT.paint(PALETTE.hall, { ...low, seed: 91 });
  const dark = MAT.paint('#6A6F72', { ...low, seed: 92 });
  const belt = MAT.paint('#55595C', { ...low, seed: 93 });
  const card = MAT.cardboard({ ...low, seed: 94 });
  const meshM = MAT.mesh('#4A4F52', { ...low, seed: 95 });
  const put = (w, h, d, mat, x, y, z, cast = true) => { // room x, room y, room z of the box centre; h is the height
    const m = new THREE.Mesh(worldUV(new THREE.BoxGeometry(w, h, d), TEX_CM.paint), mat); m.position.copy(V([x, y, z])); m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m;
  };
  const c = HALL.column;
  for (const [x, y] of columns) {
    put(c, HALL.height, c, hall, x, y, HALL.height / 2);
    put(c + 16, 3, c + 16, dark, x, y, 1.5); // base plate
    contactShadow(scene, x, y, c + 10, c + 10, 0.45);
  }
  for (const { x0, x1, y } of lines) { // a roller conveyor with cartons, on legs
    const len = x1 - x0; const mid = (x0 + x1) / 2;
    put(len, 4, HALL.beltW, belt, mid, y, HALL.beltZ);
    for (const sy of [-1, 1]) put(len, 8, 3, hall, mid, y + sy * (HALL.beltW / 2 + 1.5), HALL.beltZ + 1);
    for (let x = x0 + 20; x < x1; x += 200) for (const sy of [-1, 1]) put(5, HALL.beltZ, 5, dark, x, y + sy * (HALL.beltW / 2 - 4), HALL.beltZ / 2);
    const r = rng(Math.round(x0 * 13 + y));
    for (let x = x0 + 60; x < x1 - 40; x += HALL.boxEvery * (0.7 + r() * 0.6)) { const w = 40 + r() * 20; const h = 26 + r() * 18; put(w, h, 44, card, x, y, HALL.beltZ + 2 + h / 2); }
    contactShadow(scene, mid, y, len, HALL.beltW, 0.35);
  }
  for (const { x0, x1, y, h = 200 } of fences) { // another cell's fence: posts and mesh
    for (let x = x0; x <= x1 + 0.1; x += 150) { put(6, h, 6, dark, x, y, h / 2); contactShadow(scene, x, y, 10, 10, 0.4); }
    const g = new THREE.PlaneGeometry(x1 - x0, h - 20); const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (x1 - x0)) / 9, (uv.getY(i) * (h - 20)) / 9);
    const m = new THREE.Mesh(g, meshM); m.position.copy(V([(x0 + x1) / 2, y, h / 2])); scene.add(m);
  }
}

// ---------------------------------------------------------------- light
// One main light: a large overhead source high at the back left (a hall light band), warm-neutral, casting soft shadows
// (VSM, blurred). Fill comes only from the environment (a neutral studio room at low strength), so shadows stay readable
// but never black. The arc adds its own small blue-white point light when it burns: it is part of the story, not a
// second key light.
export const LIGHT = {
  key: { color: '#FFF4E6', intensity: 3.2, dir: [-0.55, 1.0, 0.35], shadowMap: 4096, shadowRadius: 14, blurSamples: 25, frustum: 190, bias: -0.0004 },
  env: { intensity: 0.28 },
  arc: { color: '#CFE9FF', intensity: 2200, distance: 180, decay: 1.6 },
};
// Fix 3 (22 Dec): the first stills' shadows had stepped edges (2048 map over a 520 cm square) and nothing darkened
// where a part meets the floor, so posts and machines seemed to hover. Now a 4096 map over 380 cm with a wider blur
// (a big hall light gives wide penumbras, see the reference renders), plus contact shadows: a soft dark footprint
// under everything that stands on the floor, the cheap stand-in for ambient occlusion.
export const CONTACT = { strength: 0.55, spread: 1.7 /* footprint grows by this factor */ };
let contactTexCache = null;
function contactTex() {
  if (contactTexCache) return contactTexCache;
  const s = 128; const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'); const img = g.createImageData(s, s);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const dx = Math.max(0, Math.abs(x - s / 2 + 0.5) / (s / 2) * 1.0); const dy = Math.max(0, Math.abs(y - s / 2 + 0.5) / (s / 2));
    const d = Math.pow(Math.pow(dx, 4) + Math.pow(dy, 4), 0.25); // a rounded square, so boxes and discs both fit
    const a = Math.pow(Math.max(0, 1 - d), 1.8);
    const o = (y * s + x) * 4; img.data[o] = img.data[o + 1] = img.data[o + 2] = 0; img.data[o + 3] = a * 255;
  }
  g.putImageData(img, 0, 0); contactTexCache = new THREE.CanvasTexture(c); return contactTexCache;
}
// a contact shadow under a footprint w x d (three.js x and z sizes) centred at (x, z)
export function contactShadow(scene, x, z, w, d, strength = CONTACT.strength) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w * CONTACT.spread, d * CONTACT.spread).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, opacity: strength, depthWrite: false, fog: true, color: '#000000' }));
  m.position.set(x, 0.2, z); m.renderOrder = 1; scene.add(m); return m;
}
export function addLights(renderer, scene, center) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = LIGHT.env.intensity;
  const k = LIGHT.key;
  const key = new THREE.DirectionalLight(k.color, k.intensity);
  const d = new THREE.Vector3(...k.dir).normalize();
  key.position.copy(center).addScaledVector(d, 600);
  key.target.position.copy(center);
  key.castShadow = true;
  key.shadow.mapSize.set(k.shadowMap, k.shadowMap);
  key.shadow.radius = k.shadowRadius; key.shadow.blurSamples = k.blurSamples; key.shadow.bias = k.bias;
  Object.assign(key.shadow.camera, { left: -k.frustum, right: k.frustum, top: k.frustum, bottom: -k.frustum, near: 200, far: 1100 });
  scene.add(key, key.target);
  const arc = new THREE.PointLight(LIGHT.arc.color, 0, LIGHT.arc.distance, LIGHT.arc.decay);
  scene.add(arc);
  return { key, arc };
}

// ---------------------------------------------------------------- haze
// Light haze toward the brand ground (lifted), so distance fades into the Vantage colour rather than into grey.
// Fix 2 (22 Dec): the first stills used FogExp2 at one density for every shot; it tinted near and far almost alike, so
// the floor ran to the frame edge at full contrast and the cell read as a model on a table. Now linear haze set per
// frame relative to the focus distance: clear up to just before the subject, fully the brand haze at 3x the distance.
export const HAZE = { color: PALETTE.haze, near: 0.8, far: 3.2 };
export function addHaze(scene) {
  scene.fog = new THREE.Fog(HAZE.color, 400, 1600);
  scene.background = new THREE.Color(HAZE.color);
}
export function setHaze(scene, focusDist) { scene.fog.near = focusDist * HAZE.near; scene.fog.far = focusDist * HAZE.far; }

// ---------------------------------------------------------------- camera
// A real lens with mild perspective (vertical field 26 degrees, about a 50 mm lens on full frame at 16:9 width),
// looking down at the cell from the films' own iso direction (azimuth and elevation of the original projection), so a
// learner who saw the flat film sees the same cell from the same side. Moves are slow: framings glide over a quarter of
// a beat like the original, the distance changes as a constant factor per second (log-linear), and a slow orbit drift
// keeps the picture alive between moves (a sine of 5 degrees over 90 s: at most 0.35 degrees a second). Never a cut inside a scene.
export const CAMERA = { fovY: 26, sway: 5 /* degrees of slow orbit either side */, period: 90 /* seconds per sway */, glide: 0.25, near: 20, far: 5000 };
// target: world point (three.js space); dist: camera distance; az, el in degrees (room convention: az from +x toward +y)
export function placeCamera(cam, target, dist, az, el) {
  const a = (az * Math.PI) / 180; const e = (el * Math.PI) / 180;
  const dirRoom = [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)];
  cam.position.copy(target).add(V(dirRoom).multiplyScalar(dist));
  cam.up.set(0, 1, 0);
  cam.lookAt(target);
}
// a glide between framings f0 -> f1 (each { target: Vector3, dist }), e in 0..1 of the glide's time: position eases,
// zoom is log-linear in time (a constant zoom factor per second).
export function glide(f0, f1, e) {
  const s = e * e * (3 - 2 * e);
  return { target: f0.target.clone().lerp(f1.target, s), dist: Math.exp(Math.log(f0.dist) + (Math.log(f1.dist) - Math.log(f0.dist)) * e) };
}

// ---------------------------------------------------------------- post
// One full-screen pass after the scene: depth of field (focus on the subject, the background melts softly, the
// foreground only a little), ACES tone mapping, a gentle vignette and a fine grain (a 3D product render, not a photo:
// grain is barely there and only breaks up banding in the dark haze).
// bgFrom/bgTo/bgBlur: an extra blur for the background beyond the subject (the hall), ramped from 1.12x to 1.45x the
// focus distance, so the hall is clearly soft while the cell's back fence (about 1.1x) stays nearly sharp.
export const POST = { exposure: 1.05, aperture: 9.0 /* px of blur per unit of relative defocus */, maxBlur: 9, bgFrom: 1.12, bgTo: 1.45, bgBlur: 6, nearScale: 0.5, vignette: 0.28, grain: 0.018, samples: 4 };
export function makePost(renderer, w, h) {
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: POST.samples, depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType) });
  const mat = new THREE.ShaderMaterial({
    uniforms: { tC: { value: rt.texture }, tD: { value: rt.depthTexture }, uRes: { value: new THREE.Vector2(w, h) }, uNear: { value: 1 }, uFar: { value: 1000 }, uFocus: { value: 300 }, uAp: { value: POST.aperture }, uMax: { value: POST.maxBlur }, uNearS: { value: POST.nearScale }, uBgFrom: { value: POST.bgFrom }, uBgTo: { value: POST.bgTo }, uBgBlur: { value: POST.bgBlur }, uExp: { value: POST.exposure }, uVig: { value: POST.vignette }, uGrain: { value: POST.grain }, uSeed: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv;
uniform sampler2D tC; uniform sampler2D tD; uniform vec2 uRes; uniform float uNear, uFar, uFocus, uAp, uMax, uNearS, uBgFrom, uBgTo, uBgBlur, uExp, uVig, uGrain, uSeed;
float lin(float d){ return uNear * uFar / (uFar - d * (uFar - uNear)); }
float coc(vec2 uv){ float z = lin(texture2D(tD, uv).x); float r = (z - uFocus) / z; float bg = smoothstep(uBgFrom, uBgTo, z / uFocus) * uBgBlur; return clamp((r > 0.0 ? r * uAp : -r * uAp * uNearS) + bg, 0.0, uMax); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uSeed) * 43758.5453); }
void main(){
  float c0 = coc(vUv);
  vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
  if (c0 > 0.5) {
    for (int i = 1; i < 28; i++) {
      float fi = float(i); float r = sqrt(fi / 28.0) * c0; float a = fi * 2.39996;
      vec2 o = vec2(cos(a), sin(a)) * r / uRes; float cs = coc(vUv + o);
      float w = smoothstep(r - 1.0, r + 0.5, max(cs, c0 * 0.6));
      acc += texture2D(tC, vUv + o).rgb * w; wsum += w;
    }
  }
  vec3 col = acc / wsum * uExp;
  col = aces(col);
  vec2 q = vUv - 0.5; col *= 1.0 - uVig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.75)) * 1.25);
  col = toSRGB(col);
  col += (hash(vUv * uRes) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`,
    depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  const scene = new THREE.Scene(); scene.add(quad);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  return {
    rt, mat,
    render(sceneIn, camera, focusDist, seed = 0) {
      renderer.setRenderTarget(rt); renderer.render(sceneIn, camera);
      mat.uniforms.uNear.value = camera.near; mat.uniforms.uFar.value = camera.far; mat.uniforms.uFocus.value = focusDist; mat.uniforms.uSeed.value = seed;
      renderer.setRenderTarget(null); renderer.render(scene, cam);
    },
  };
}
