// Motor: render, cámara, partículas y reloj
import * as T from '../vendor/three.module.min.js';
import { BIO, env } from './models.js';

export const canvas = document.getElementById('c');
export const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
let pr = Math.min(2, devicePixelRatio || 1);
export const view = { w: 1, h: 1 };
const cams = new Set();
export function resize() { view.w = innerWidth; view.h = innerHeight; R.setPixelRatio(pr); R.setSize(view.w, view.h, false); for (const c of cams) { c.aspect = view.w / view.h; c.updateProjectionMatrix(); } }
export function quality(down) { if (down && pr > 1) { pr = Math.max(1, pr - .35); resize(); } }
addEventListener('resize', resize);

export function makeCam(fov = 26, near = 5) { const c = new T.PerspectiveCamera(fov, view.w / view.h, near, 260); cams.add(c); return c; }

export class Stage {
  constructor(bio, half = 18, o = {}) {
    this.scene = new T.Scene(); this.bi = { ...BIO[bio], ...o }; const b = this.bi;
    this.scene.background = new T.Color(b.sky); this.scene.fog = new T.Fog(b.sky, o.fog?.[0] ?? 78, o.fog?.[1] ?? 150);
    this.hemi = new T.HemisphereLight(...b.hemi); this.scene.add(this.hemi);
    this.sun = new T.DirectionalLight(b.sun, b.si); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.normalBias = .05; this.sun.shadow.bias = -.0004;
    const k = o.sh ?? 17; Object.assign(this.sun.shadow.camera, { left: -k, right: k, top: k, bottom: -k, near: 1, far: 80 });
    this.sun.position.set(-9, 19, 11); this.scene.add(this.sun, this.sun.target);
    if (!o.noenv) { this.env = env(bio, half, o.seed); this.scene.add(this.env); }
    this.cam = makeCam(26, o.near); this.tx = 0; this.tz = 0; this.ty = 0; this.dist = 44; this.shake = 0; this.go = null;
    this.fx = new Fx(this.scene, o.px || 420);
  }
  aim(dt = 0) {
    if (this.go) { const g = this.go; g.t += dt; const k = Math.min(1, g.t / g.d), e = 1 - (1 - k) ** 3; this.tx = g.x0 + (g.x - g.x0) * e; this.tz = g.z0 + (g.z - g.z0) * e; this.dist = g.k0 + (g.k - g.k0) * e; if (k >= 1) this.go = null; }
    const s = this.shake; this.shake = Math.max(0, s - dt * 1.6); const d = this.dist, q = s * s * .8;
    this.cam.position.set(this.tx + d * .5525 + (Math.random() - .5) * q, d * .624 + (Math.random() - .5) * q, this.tz + d * .5525);
    this.cam.lookAt(this.tx, 0, this.tz); this.cam.updateMatrixWorld(); const q2 = Math.round(this.tx * 2) / 2, q3 = Math.round(this.tz * 2) / 2; this.sun.position.set(q2 - 10, 22, q3 + 12); this.sun.target.position.set(q2, 0, q3);
  }
  fly(x, z, k = this.dist, d = .7) { this.go = { t: 0, d, x, z, k, x0: this.tx, z0: this.tz, k0: this.dist }; }
  render() { R.render(this.scene, this.cam); }
  ground(px, py) { ray.setFromCamera(v2.set(px / view.w * 2 - 1, 1 - py / view.h * 2), this.cam); const o = ray.ray.origin, d = ray.ray.direction, t = -o.y / d.y; return { x: o.x + d.x * t, z: o.z + d.z * t }; }
  rayAt(px, py) { ray.setFromCamera(v2.set(px / view.w * 2 - 1, 1 - py / view.h * 2), this.cam); return ray.ray; }
  screen(x, y, z) { v3.set(x, y, z).project(this.cam); return { x: (v3.x + 1) / 2 * view.w, y: (1 - v3.y) / 2 * view.h, on: v3.z < 1 }; }
  free() { cams.delete(this.cam); this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); }); this.sun.shadow.map?.dispose(); }
}
const ray = new T.Raycaster(), v2 = new T.Vector2(), v3 = new T.Vector3();

// Partículas: un solo InstancedMesh por escena
const FM = new T.MeshBasicMaterial({ color: 0xffffff }), m4 = new T.Matrix4(), q4 = new T.Quaternion(), e3 = new T.Euler(), p3 = new T.Vector3(), s3 = new T.Vector3(), col = new T.Color();
class Fx {
  constructor(sc, n = 420) { this.n = n; this.l = []; this.m = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), FM, n); this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); this.m.frustumCulled = false; this.m.count = 0; sc.add(this.m); }
  add(o) { if (this.l.length < this.n) this.l.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 9, s: .12, t: 0, d: .8, c: 0xffffff, drag: 0, ...o }); }
  burst(x, y, z, n, c, o = {}) { const k = o.k ?? 3; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), v = k * (.5 + Math.random() * .5); this.add({ x, y, z, vx: Math.cos(a) * r * v, vy: u * v + (o.up ?? 2), vz: Math.sin(a) * r * v, c: Array.isArray(c) ? c[i % c.length] : c, d: (o.d ?? .8) * (.6 + Math.random() * .6), s: (o.s ?? .13) * (.6 + Math.random() * .7), g: o.g ?? 9, drag: o.drag ?? 0 }); } }
  tick(dt) {
    let i = 0; const L = this.l;
    for (let k = L.length - 1; k >= 0; k--) { const p = L[k]; p.t += dt; if (p.t >= p.d) { L[k] = L[L.length - 1]; L.pop(); } }
    for (const p of L) { if (p.t < 0) continue; const f = Math.exp(-p.drag * dt); p.vx *= f; p.vy = p.vy * f - p.g * dt; p.vz *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .05 && p.g > 0 && p.vy < 0) { p.y = .05; p.vy *= -.35; p.vx *= .6; p.vz *= .6; } const s = p.s * Math.min(1, (1 - p.t / p.d) * 2.2); m4.compose(p3.set(p.x, p.y, p.z), q4.setFromEuler(e3.set(p.t * 4, p.t * 5, 0)), s3.setScalar(s)); this.m.setMatrixAt(i, m4); this.m.setColorAt(i, col.set(p.c)); i++; }
    this.m.count = i; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true;
  }
}

// Retratos y miniaturas
const thumbs = {};
export async function thumb(key, make, o = {}) {
  if (thumbs[key]) return thumbs[key]; const m = make(); await m.userData.ready; if (thumbs[key]) return thumbs[key];
  const s = new T.Scene(); s.add(new T.HemisphereLight(0xffffff, 0xe0d0c0, 2.1)); const d = new T.DirectionalLight(0xfff0dd, 1.7); d.position.set(-4, 7, 8); s.add(d);
  s.add(m); if (!o.face) m.rotation.y = 0; m.updateMatrixWorld(true); const c = new T.PerspectiveCamera(24, 1, .1, 60);
  if (o.face) { c.position.set(.62, 1.16, 2.5); c.lookAt(0, .92, 0); const k = m.userData.sc; m.scale.setScalar(1); } else { const k = (o.size || 3) * 2.05; c.position.set(k * .6, k * .58, k * .85); c.lookAt(0, o.y ?? .75, 0); }
  const N = o.px || 200; const rt = new T.WebGLRenderTarget(N, N, { samples: 4, colorSpace: T.SRGBColorSpace }); R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.render(s, c);
  const px = new Uint8Array(N * N * 4); R.readRenderTargetPixels(rt, 0, 0, N, N, px); R.setRenderTarget(null); rt.dispose();
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N);
  for (let y = 0; y < N; y++) im.data.set(px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);
  x.putImageData(im, 0, 0); return thumbs[key] = cv.toDataURL();
}
