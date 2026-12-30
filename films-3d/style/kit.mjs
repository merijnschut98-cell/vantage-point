// Building helpers for a film's 3D scene (render-only, never shipped): meshes in room coordinates (cm, z up) with the
// style's materials, and the focus cue. New next to style.mjs so films after the weld cell do not copy them; the weld
// cell keeps its own copy (its render must not change).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { V, TEX_CM, worldUV, FOCUS, rng } from './style.mjs';

export const UPY = new THREE.Vector3(0, 1, 0);

export function roundCylGeo(r, h, b = 0.4, seg = 40) {
  b = Math.min(b, r * 0.45, h * 0.45);
  const pts = [new THREE.Vector2(0, 0)];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2); pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, b + Math.sin(a) * b)); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h - b + Math.sin(a) * b)); }
  pts.push(new THREE.Vector2(0, h));
  const g = new THREE.LatheGeometry(pts, seg); g.translate(0, -h / 2, 0); g.computeVertexNormals(); return g;
}

export function createKit(scene) {
  const CUES = new Map(); // cue -> materials to light
  const ALLMATS = new Set(); // every material with the wear shader (they all take part in the focus dimming)
  let seedN = 1;
  function own(mat) {
    const m = mat.clone();
    m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey;
    m.userData = { uniforms: THREE.UniformsUtils.clone(mat.userData.uniforms || {}) };
    if (mat.userData.uniforms) { ALLMATS.add(m); const r = rng(seedN++ * 7919); m.userData.uniforms.uVary.value.set((r() - 0.5) * 0.12, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04); }
    return m;
  }
  function mesh(geo, mat, { cue, cast = true, receive = true, parent = scene } = {}) {
    const m = new THREE.Mesh(geo, own(mat)); m.castShadow = cast; m.receiveShadow = receive; parent.add(m);
    for (const c of cue ? [].concat(cue) : []) { if (!CUES.has(c)) CUES.set(c, new Set()); CUES.get(c).add(m.material); }
    return m;
  }
  const rbox = (w, h, d, r, cm = TEX_CM.paint) => worldUV(new RoundedBoxGeometry(w, h, d, 2, Math.max(0.02, Math.min(r, w / 2.2, h / 2.2, d / 2.2))), cm);
  // a box on a plan rectangle { x, y, w, d }, z0..z1
  function box(p, z0, z1, mat, { r = 0.4, cm, ...o } = {}) {
    const m = mesh(rbox(p.w, z1 - z0, p.d, r, cm), mat, o);
    m.position.copy(V([p.x + p.w / 2, p.y + p.d / 2, (z0 + z1) / 2])); return m;
  }
  function cyl(cx, cy, r, z0, z1, mat, { b = 0.4, seg = 40, cm = TEX_CM.paint, ...o } = {}) {
    const m = mesh(worldUV(roundCylGeo(r, z1 - z0, b, seg), cm), mat, o);
    m.position.copy(V([cx, cy, (z0 + z1) / 2])); return m;
  }
  // a box in a parent's local three.js coordinates, centred at (x, y, z)
  function local(parent, x, y, z, w, h, d, mat, { r = 0.3, cm, ...o } = {}) {
    const m = mesh(rbox(w, h, d, r, cm), mat, { ...o, parent }); m.position.set(x, y, z); return m;
  }
  // a cylinder of radius r from room point a to room point b
  function rod(a, b, r, mat, { seg = 16, bevel = 0.2, ...o } = {}) {
    const A = V(a); const B = V(b); const d = B.clone().sub(A);
    const m = mesh(worldUV(roundCylGeo(r, d.length(), bevel, seg), TEX_CM.paint), mat, o);
    m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UPY, d.normalize()); return m;
  }
  // strength: cue -> 0..1. The named part gets the rim; everything else loses FOCUS.dim of its light while a part of
  // the world is named (a cue with no part in the world, such as a card's, dims nothing).
  function setFocus(strength) {
    let any = 0; for (const [cue, v] of strength) if (CUES.has(cue)) any = Math.max(any, v);
    const mine = new Map(); for (const [cue, mats] of CUES) for (const m of mats) mine.set(m, Math.max(mine.get(m) || 0, strength.get(cue) || 0));
    for (const m of ALLMATS) { const o = mine.get(m) || 0; m.userData.uniforms.uFocus.value = o; m.userData.uniforms.uDim.value = FOCUS.dim * any * (1 - o); }
  }
  return { scene, mesh, box, cyl, local, rod, rbox, setFocus, CUES };
}
