// A six-axis articulated robot built and moved like a real one (render-only). Each joint is one rotation:
//   J1 turns everything about the vertical on the base          J4 rolls the forearm about its own length
//   J2 tilts the upper arm (shoulder, horizontal axis)          J5 bends the wrist (axis across the forearm)
//   J3 tilts the forearm (elbow, axis parallel to J2)           J6 turns the flange and the tool about their axis
// The upper arm sits to one side of the shoulder and elbow housings, the forearm and wrist in the arm's centre plane,
// the wrist is a fork round J5: the build of common 10 kg industrial arms. Room coordinates (cm, z up).
// angles: { q1, a2 (upper arm elevation), a3 (forearm elevation), q4, a5 (bend from the forearm), q6 }, radians.
import * as THREE from 'three';
import { V, TEX_CM, worldUV } from './style.mjs';
import { roundCylGeo } from './kit.mjs';

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const sub = (a, b) => add(a, mul(b, -1));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
const rot = (v, k, t) => add(add(mul(v, Math.cos(t)), mul(crs(k, v), Math.sin(t))), mul(k, dot(k, v) * (1 - Math.cos(t))));
export const vec = { add, sub, mul, dot, crs, nrm, rot };

export function armModel({ base, shoulderZ, offset = 6, upper, fore, tool }) {
  // the pose that puts the tool centre point at tcp with the tool straight down, elbow up
  function ik(tcp, twist = 0) {
    const wrist = add(tcp, [0, 0, tool]);
    const q1 = Math.atan2(wrist[1] - base[1], wrist[0] - base[0]);
    const u = [Math.cos(q1), Math.sin(q1), 0];
    const s = add([base[0], base[1], shoulderZ], mul(u, offset));
    const d = sub(wrist, s);
    const D = Math.min(Math.hypot(...d), upper + fore - 0.1);
    const a = (upper * upper - fore * fore + D * D) / (2 * D);
    const h = Math.sqrt(Math.max(0, upper * upper - a * a));
    const dn = nrm(d); const up = nrm(sub([0, 0, 1], mul(dn, dn[2])));
    const e = add(add(s, mul(dn, a)), mul(up, h));
    const el = (v) => Math.atan2(v[2], dot(v, u));
    const a2 = el(sub(e, s)); const a3 = el(sub(add(s, mul(dn, D)), e));
    // q6 = q1 keeps the gripper's closing axis square to the room (parts lie square on the belt and the nest)
    return { q1, a2, a3, q4: 0, a5: a3 + Math.PI / 2, q6: q1 + twist };
  }
  // forward kinematics: every point and axis the drawing needs
  function fk(q) {
    const u = [Math.cos(q.q1), Math.sin(q.q1), 0]; const n = [-u[1], u[0], 0];
    const at = (e) => add(mul(u, Math.cos(e)), [0, 0, Math.sin(e)]);
    const S = add([base[0], base[1], shoulderZ], mul(u, offset));
    const E = add(S, mul(at(q.a2), upper));
    const fa = at(q.a3);
    const W = add(E, mul(fa, fore));
    const n4 = rot(n, fa, q.q4); // the J5 axis
    const td = rot(fa, n4, q.a5); // tool direction
    const c = rot(n4, td, q.q6); // gripper closing axis
    return { u, n, S, E, fa, W, n4, td, c, tcp: add(W, mul(td, tool)) };
  }
  return { ik, fk };
}
export const mixAngles = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * t]));

// Orients a mesh or group: local y along yDir, local z toward zDir (room vectors), at room point p.
const X3 = new THREE.Vector3(); const MX = new THREE.Matrix4();
export function orient(o, p, yDir, zDir) {
  const Y = V(yDir).normalize(); const Z = V(zDir).normalize(); X3.crossVectors(Y, Z).normalize(); Z.crossVectors(X3, Y).normalize();
  o.quaternion.setFromRotationMatrix(MX.makeBasis(X3, Y, Z)); if (p) o.position.copy(V(p));
}

// The arm above the base plate (the pedestal is the film's). M: materials { body, joint, black, steel, dark }.
// side: +1 or -1, the side of the upper arm (fixed, like a real machine; never flips).
export function buildArm(kit, M, { upper, fore, side = -1, cue = 'robot' }) {
  const g = () => { const x = new THREE.Group(); kit.scene.add(x); return x; };
  const c = (j) => [cue, `joint${j}`];
  const L = kit.local;
  const disc = (parent, r, len, mat, x, y, z, rx, rz, j, seg = 44) => { const m = kit.mesh(worldUV(roundCylGeo(r, len, 1.0, seg), TEX_CM.paint), mat, { cue: c(j), parent }); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); return m; };
  const bolts = (parent, r, n, x, y, z, j) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.3; disc(parent, 0.45, 0.7, M.steel, x + Math.cos(a) * r, y + Math.sin(a) * r, z, Math.PI / 2, 0, j, 8); } };
  const H = Math.PI / 2;
  // J1: turntable and the casting up to the shoulder. Local x = forward (u), z = sideways (n), y = up; origin on the floor.
  const turret = g();
  disc(turret, 11, 7, M.body, 0, 45.6, 0, 0, 0, 1);
  L(turret, 1, 53, 0, 15, 12, 15, M.body, { r: 3.5, cue: c(1) });
  L(turret, 4, 60, 0, 15, 14, 12, M.body, { r: 4, cue: c(1) });
  disc(turret, 5, 11, M.joint, -9, 53, 0, 0, H, 1); // J1 motor at the back
  L(turret, -15, 53, 0, 2.4, 6, 6, M.black, { r: 0.8, cue: c(1) });
  // J2 + upper arm. Local origin at the shoulder; y along the upper arm, z = the side of the arm.
  const up = g();
  disc(up, 10, 15, M.body, 0, 0, 0, H, 0, 2); // gear housing on J2
  disc(up, 6, 5, M.joint, 0, 0, -9.5, H, 0, 2); // J2 motor cap
  disc(up, 9, 5, M.body, 0, 0, 10, H, 0, 2);
  L(up, 0, upper / 2, 10.5, 10.5, upper, 5.4, M.body, { r: 2.4, cue: c(2) });
  L(up, 0, upper / 2, 13.4, 5, upper - 18, 0.8, M.body, { r: 0.35, cue: c(2) }); // cover plate
  disc(up, 8.4, 5.4, M.body, 0, upper, 10.5, H, 0, 2);
  disc(up, 4.4, 2, M.joint, 0, 0, 13.5, H, 0, 2); disc(up, 3.6, 2, M.joint, 0, upper, 14, H, 0, 2);
  bolts(up, 6.6, 8, 0, 0, 13, 2); bolts(up, 6, 8, 0, upper, 13.3, 2);
  // J3 + rear forearm. Local origin at the elbow; y along the forearm, z = the side.
  const el = g();
  disc(el, 8, 15, M.body, 0, 0, 0, H, 0, 3);
  L(el, 0, 3.5, 0, 12.5, 17, 11.5, M.body, { r: 3.4, cue: c(3) });
  disc(el, 4.2, 9, M.joint, -2.6, -8.5, -2.8, 0, 0, 3); // J4 motor behind the elbow
  disc(el, 4.2, 9, M.joint, 2.9, -8.5, 2.2, 0, 0, 3); // J5 motor
  disc(el, 5.4, 1, M.black, 0, 12.5, 0, 0, 0, 3); // the J4 joint seam
  // J4: forearm tube and the wrist fork. Local origin at the elbow; rolls about y; z = the J5 axis.
  const tube = g();
  disc(tube, 5.3, 4, M.body, 0, 15, 0, 0, 0, 4);
  disc(tube, 4.6, fore - 24, M.body, 0, 17 + (fore - 24) / 2, 0, 0, 0, 4);
  L(tube, 0, fore - 8, 0, 8.4, 4, 10.4, M.body, { r: 1.4, cue: c(4) });
  for (const s of [-1, 1]) { L(tube, 0, fore - 3, s * 4.7, 7.2, 10, 1.9, M.body, { r: 0.9, cue: c(4) }); disc(tube, 2.6, 1.2, M.joint, 0, fore, s * 5.9, H, 0, 5, 24); }
  // J5: the wrist. Local origin at the wrist centre; y = the tool direction, z = the J5 axis.
  const wrist = g();
  disc(wrist, 3.9, 7.2, M.body, 0, 0, 0, H, 0, 5, 32);
  disc(wrist, 3.5, 3.6, M.body, 0, 2.2, 0, 0, 0, 5, 32);
  // J6: flange, turning about the tool axis. Local origin at the wrist centre.
  const flange = g();
  disc(flange, 4.6, 2.2, M.dark, 0, 4.9, 0, 0, 0, 6, 32);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; disc(flange, 0.5, 0.5, M.steel, Math.cos(a) * 3.6, 6.1, Math.sin(a) * 3.6, 0, 0, 6, 8); }
  L(flange, 4.4, 4.9, 0, 0.7, 1.6, 1.4, M.black, { r: 0.2, cue: c(6) }); // the index notch: the turn can be seen
  function set(base, p) {
    const sideV = mul(p.n, side);
    turret.position.copy(V([base[0], base[1], 0]));
    turret.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(p.u[1], p.u[0]));
    orient(up, p.S, sub(p.E, p.S), sideV);
    orient(el, p.E, p.fa, sideV);
    orient(tube, p.E, p.fa, p.n4);
    orient(wrist, p.W, p.td, p.n4);
    orient(flange, p.W, p.td, p.c);
    return { joints: [[base[0], base[1], 47], p.S, p.E, add(p.E, mul(p.fa, 17)), p.W, add(p.W, mul(p.td, 4.9))] };
  }
  return { set };
}
