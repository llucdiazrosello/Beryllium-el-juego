// Modelos: los .glb salen de Blender (carpeta arte/); aquí se cargan, se comparten y se colocan
import * as T from '../vendor/three.module.min.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/meshopt_decoder.module.js';

export const MAT = new T.MeshLambertMaterial({ vertexColors: true });
export const GLOW = new T.MeshBasicMaterial({ vertexColors: true });
const C = new T.Color(), M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), V2 = new T.Vector3();
const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), cache = {}; let onload = () => { };
export const loads = { n: 0, ok: 0 };
const WHITE = 0xfff4e2, RED = 0xe8243f, DARK = 0x3a3140, GOLD = 0xffc545;

function material(k, map, ghost) {
  const o = { map, transparent: !!ghost, opacity: ghost ? .62 : 1, depthWrite: true };
  if (k == 'g') return new T.MeshBasicMaterial(o); if (k == 'l') return new T.MeshPhongMaterial({ color: 0xb8ffe4, transparent: true, opacity: .34, shininess: 120, specular: 0xffffff, depthWrite: false });
  if (k == 's') return new T.MeshPhongMaterial({ ...o, shininess: 70, specular: 0x6a6a6a }); if (k == 'o') return new T.MeshPhongMaterial({ ...o, shininess: 40, specular: 0xa8803a }); return new T.MeshLambertMaterial(o);
}
// asset(nombre): promesa con { nodo: [{geo, mat, cast}] }
export function asset(n) {
  return cache[n] ||= (loads.n++, L.loadAsync(`modelos/${n}.glb`).then(g => {
    const parts = {}, mats = {}, ghost = /^c_(leonard|togado|eco)$/.test(n); g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => { if (!o.isMesh) return; const k = o.material.name[0] || 'm', map = o.material.map; if (map) { map.anisotropy = 4; map.colorSpace = T.SRGBColorSpace; } const geo = o.geometry; geo.userData.shared = 1; let p = o; while (p.parent && p.parent != g.scene) p = p.parent; const mat = mats[k] ||= material(k, map, ghost); mat.userData.shared = 1; (parts[p.name.replace(/_\d+$/, '') || 'm'] ||= []).push({ geo, mat, m: o.matrixWorld.clone(), cast: k != 'l' && k != 'g' && !ghost }); });
    loads.ok++; return parts;
  }).catch(e => { console.error('modelo', n, e.message); loads.ok++; return {}; }));
}
export const preload = L => Promise.all(L.map(asset));
const fill = (g, list) => { for (const p of list) { const m = new T.Mesh(p.geo, p.mat); m.applyMatrix4(p.m); m.castShadow = p.cast; m.receiveShadow = true; g.add(m); } };
// Grupo que se rellena en cuanto llega el modelo
export function prop(n) { const g = new T.Group(); g.userData.ready = asset(n).then(P => { for (const k in P) fill(g, P[k]); return g; }); return g; }
export const tier = (t, l) => t == 'quirofano' ? Math.max(1, Math.min(6, l)) : l >= 5 ? 5 : l >= 3 ? 3 : 1;
export const bname = (t, l = 1) => `b_${t}_${tier(t, l)}`;
export const building = (t, l = 1) => prop(bname(t, l));
export const scaffold = s => prop('p_obra' + s);
export const enemy = (k, th) => prop(k == 'loot' ? 'e_loot' : `e_${th}_${k}`);

export class B {
  constructor() { this.p = []; this.g = []; }
  add(geo, col, x, y, z, o = {}) {
    if (geo.index) geo = geo.toNonIndexed();
    geo.deleteAttribute('uv');
    geo.computeBoundingBox();
    const pos = geo.attributes.position, n = pos.count, a = new Float32Array(n * 3), b = geo.boundingBox, h = b.max.y - b.min.y || 1;
    C.set(col);
    const k = o.grad ?? .26;
    for (let i = 0; i < n; i++) {
      const f = o.glow ? 1 : 1 - k + k * 1.35 * (pos.getY(i) - b.min.y) / h;
      a[i * 3] = C.r * f; a[i * 3 + 1] = C.g * f; a[i * 3 + 2] = C.b * f;
    }
    geo.setAttribute('color', new T.BufferAttribute(a, 3));
    M4.compose(V.set(x, y, z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), V2.set(o.sx || 1, o.sy || 1, o.sz || 1));
    geo.applyMatrix4(M4);
    (o.glow ? this.g : this.p).push(geo);
    return this;
  }
  // cajas, cilindros y conos se apoyan en y; las esferas van centradas
  box(w, h, d, x, y, z, c, o = {}) {
    const r = Math.min(o.r ?? .06, w / 2.01, h / 2.01, d / 2.01);
    const g = r > .012 ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d);
    g.translate(0, h / 2, 0); return this.add(g, c, x, y, z, o);
  }
  cyl(a, b, h, x, y, z, c, o = {}) { const g = new T.CylinderGeometry(a, b, h, o.n || 12); g.translate(0, h / 2, 0); if (o.flat) { const q = g.toNonIndexed(); q.computeVertexNormals(); return this.add(q, c, x, y, z, o); } return this.add(g, c, x, y, z, o); }
  cone(r, h, x, y, z, c, o = {}) { const g = new T.ConeGeometry(r, h, o.n || 10); g.translate(0, h / 2, 0); if (o.flat) { const q = g.toNonIndexed(); q.computeVertexNormals(); return this.add(q, c, x, y, z, o); } return this.add(g, c, x, y, z, o); }
  sph(r, x, y, z, c, o = {}) { return this.add(new T.SphereGeometry(r, o.n || 12, o.m || 9), c, x, y, z, o); }
  dome(r, x, y, z, c, o = {}) { return this.add(new T.SphereGeometry(r, 16, 7, 0, 7, 0, Math.PI / 2), c, x, y, z, o); }
  tor(r, t, x, y, z, c, o = {}) { return this.add(new T.TorusGeometry(r, t, 6, 18), c, x, y, z, o); }
  roof(w, h, d, x, y, z, c, o = {}) {
    const a = w / 2, b = d / 2, v = [-a, 0, b, a, 0, b, 0, h, b, a, 0, -b, -a, 0, -b, 0, h, -b, a, 0, b, a, 0, -b, 0, h, -b, a, 0, b, 0, h, -b, 0, h, b, -a, 0, -b, -a, 0, b, 0, h, b, -a, 0, -b, 0, h, b, 0, h, -b, -a, 0, -b, a, 0, -b, a, 0, b, -a, 0, -b, a, 0, b, -a, 0, b];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); g.computeVertexNormals();
    return this.add(g, c, x, y, z, o);
  }
  win(x, y, z, ry = 0, w = .34, h = .42, lit = 0xffe39a, fr = 0xfff6e6) {
    const s = Math.sin(ry), c = Math.cos(ry);
    this.box(w + .12, h + .12, .08, x, y - .06, z, fr, { ry, r: .03 });
    this.box(w, h, .05, x + s * .035, y, z + c * .035, lit, { ry, r: 0, glow: 1 });
    this.box(.04, h, .06, x + s * .045, y, z + c * .045, fr, { ry, r: 0 });
    return this.box(w + .2, .07, .14, x + s * .03, y - .1, z + c * .03, fr, { ry, r: .02 });
  }
  gem(x, y, z, h, r, o = {}) {
    const c = o.c ?? 0xff2450;
    this.cyl(r, r * .82, h, x, y, z, c, { n: 6, flat: 1, grad: .5, ...o });
    const g = new T.ConeGeometry(r, r * 1.1, 6); g.translate(0, h + r * .55, 0); const q = g.toNonIndexed(); q.computeVertexNormals();
    return this.add(q, 0xff7d97, x, y, z, { grad: .35, ...o });
  }
  mesh(mat = MAT, shadow = true) {
    const G = new T.Group();
    if (this.p.length) { const m = new T.Mesh(mergeGeometries(this.p), mat); m.castShadow = shadow; m.receiveShadow = true; G.add(m); }
    if (this.g.length) G.add(new T.Mesh(mergeGeometries(this.g), GLOW));
    this.p = this.g = null; return G;
  }
}

export const rnd = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
export function simple(fn) { const b = new B(); fn(b); return b.mesh(); }

// Cada aldea tiene su luz y su horizonte
export const BIO = [null,
  { out: 0x86b84e, sky: 0xa6def0, sun: 0xfff0d0, si: 1.9, hemi: [0xffffff, 0xd8e0b8, 2.0] },
  { out: 0x8a9e62, sky: 0xc4d6de, sun: 0xffecd4, si: 1.7, hemi: [0xf8fbff, 0xd0d0b8, 2.0] },
  { out: 0xbf9a42, sky: 0xffd2a0, sun: 0xffd8a4, si: 1.9, hemi: [0xfff4e6, 0xe0c090, 1.9] },
  { out: 0x4e6880, sky: 0x24345a, sun: 0xc8d6ff, si: 1.35, hemi: [0xb8c8f8, 0x8478a0, 1.75] },
  { out: 0xdfa066, sky: 0xffc892, sun: 0xfff0d4, si: 2, hemi: [0xfff6ea, 0xf0c090, 1.9] },
  { out: 0x6e2e4e, sky: 0x3e1434, sun: 0xffd4c8, si: 1.6, hemi: [0xffd0da, 0x9a5078, 1.9] },
];
const TL = new T.TextureLoader(), floors = {};
const floor = e => floors[e] ||= (() => { const t = TL.load(`modelos/suelo${e}.webp`); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.MeshLambertMaterial({ map: t }); m.userData.shared = 1; return m; })();
const TREES = [null, ['r0', 'r1', 'r2'], ['b0', 'b1', 'r0'], ['o0', 'o1', 'o2'], ['n0', 'n1'], [], []];

export function env(e, half = 18, seed = 7) {
  const G = new T.Group(), bi = BIO[e], R = rnd(seed * 131 + e * 17), H = half, N = H * 2; for (let i = 0; i < 6; i++) R();
  const g = new T.PlaneGeometry(N, N); g.rotateX(-Math.PI / 2); const uv = g.attributes.uv, k = N / 36; for (let i = 0; i < 4; i++) uv.setXY(i, .5 + (uv.getX(i) - .5) * k, .5 + (uv.getY(i) - .5) * k); const f = new T.Mesh(g, floor(e)); f.receiveShadow = true; G.add(f);
  const b = new B(); b.cyl(90, 90, .5, 0, -.58, 0, bi.out, { n: 40, grad: 0 }); b.box(N + .8, .6, N + .8, 0, -.62, 0, new T.Color(bi.out).multiplyScalar(.72).getHex(), { r: .2, grad: 0 });
  if (e == 1) { b.box(120, .1, 34, 0, -.1, -H - 20.5, 0x4fb3d4, { r: 0, grad: 0 }); b.box(120, .1, 1.8, 0, -.07, -H - 3, 0xf6e4b8, { r: 0, grad: 0 }); b.box(120, .1, .5, 0, -.065, -H - 4.1, 0xd8f2f8, { r: 0, grad: 0 }); }
  const base = b.mesh(); base.children[0].castShadow = false; G.add(base);
  const I = {}, put = (n, x, z, s = 1, ry = R() * 6.28, y = 0) => (I[n] ||= []).push([x, y, z, s, ry]);
  const spots = []; for (let i = 0; i < 620; i++) { const a = R() * 6.283, r = H + 1.2 + R() * 13, x = Math.cos(a) * r * 1.14, z = Math.sin(a) * r * 1.14; if (Math.max(Math.abs(x), Math.abs(z)) > H + 1.1 && !spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 2.3)) spots.push([x, z, R()]); }
  for (let i = 0; i < 90; i++) { const x = (R() - .5) * N * .98, z = (R() - .5) * N * .98; put(e < 5 && R() < .3 ? 'p_flores' : 'p_mata', x, z, 1.1 + R() * .8); } if (e == 6 || e == 5) delete I.p_flores;
  const T3 = TREES[e];
  if (e == 1) { for (const [x, z, r] of spots) if (z > -H - 2) r < .22 ? put('p_pino0', x, z, 1.7 + r * 2) : put('p_arbol_' + T3[r > .9 ? 2 : r > .55 ? 1 : 0], x, z, 1.7 + r * .7); put('p_abuelos', -H - 5.5, -3, 1.25, 0); put('p_velero', 5, -H - 9, 1.2, .5); put('p_velero', -9, -H - 14, 1.2, 2.6); }
  else if (e < 5) {
    const n = e == 4 ? ['p_casan0', 'p_casan1'] : ['p_casa0', 'p_casa1', 'p_casa2']; for (let i = 0; i < 19; i++) { const t = -1 + i / 9, d = -H - 6 - (i % 2) * 4; put(n[i % n.length], d, t * 24, 1 + R() * .35, 0); put(n[(i + 1) % n.length], t * 24, d, 1 + R() * .35, 0); }
    for (const [x, z, r] of spots) if (Math.min(x, z) > -H - 3) put('p_arbol_' + T3[r * T3.length | 0], x, z, 1.6 + r * .8); for (const [x, z] of [[-1, 1], [1, -1], [1, 1], [-1, -1]]) put('p_farola', x * (H + .7), z * (H + .7), 1.1, 0);
  } else if (e == 5) { put('p_mesa0', -H - 12, -7, 1.1); put('p_mesa1', -5, -H - 13, 1.3); put('p_mesa1', -H - 15, 9, 1); put('p_mesa0', 12, -H - 16, 1.2); put('p_mesa0', -H - 14, -H - 12, 1.5); for (const [x, z, r] of spots) r < .3 ? put('p_cactus', x, z, 1.6 + r * 3) : r < .52 ? put('p_pino1', x, z, 1.8 + r) : put('p_roca0', x, z, .8 + r); }
  else { for (const [x, z, r] of spots) { const s = x + z < -H * 1.1 ? 2.4 : 1; r < .74 ? put(r < .25 ? 'p_gema1' : 'p_gema0', x, z, (.8 + r * 1.6) * s) : put('p_roca2', x, z, .8 + r); } for (let i = 0; i < 12; i++) { put('p_gema1', -H - 8 - R() * 6, -18 + i * 3.2, 5 + R() * 4); put('p_gema1', -18 + i * 3.2, -H - 8 - R() * 6, 5 + R() * 4); } }
  for (const n in I) asset(n).then(P => { for (const k in P) for (const p of P[k]) { const m = new T.InstancedMesh(p.geo, p.mat, I[n].length); I[n].forEach(([x, y, z, s, ry], i) => { M4.compose(V.set(x, y, z), Q.setFromEuler(E.set(0, ry, 0)), V2.setScalar(s)); m.setMatrixAt(i, M4.clone().multiply(p.m)); }); m.castShadow = p.cast && !/mata|flores|casa|mesa|velero|abuelos/.test(n); m.receiveShadow = true; m.frustumCulled = false; G.add(m); } });
  return G;
}
// sombra de contacto bajo cada edificio
const shTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 12, 32, 32, 32); g.addColorStop(0, 'rgba(30,16,30,.62)'); g.addColorStop(.62, 'rgba(30,16,30,.34)'); g.addColorStop(1, 'rgba(30,16,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
const shMat = new T.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }), shGeo = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); shGeo.userData.shared = 1;
export function contact(s) { const m = new T.Mesh(shGeo, shMat); m.scale.set(s, 1, s); m.position.y = .015; m.renderOrder = -1; return m; }

// ---------- Personajes ----------
export const SIZE = { brandkid: .74, brandkids: .74, naomi: .94, mont: 1.18, klaus: 1.1, sofia: 1.1, ela: .64, luke: .68, raymond: .86, tim: 1.3, aldright: .92, blond: 1.12, max: .9, chavez: .82, antonio: 1.12, mario: 1.05 };
const FAT = { andrew: 1.13, blond: 1.1, adjunto: 1.06, chavez: 1.35, antonio: 1.2, maton: 1.12, vicente: 1.12 };
export function person(look) {
  const f = FAT[look] || 1, G = new T.Group(), u = G.userData, grp = (par, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); par.add(g); return g; };
  u.body = grp(G, 0, 0, 0); u.head = grp(u.body, 0, .78, 0); u.aL = grp(u.body, -.25 * f, .685, 0); u.aR = grp(u.body, .25 * f, .685, 0); u.lL = grp(G, -.115, .31, 0); u.lR = grp(G, .115, .31, 0); if (look == 'iguana') { u.tongue = grp(u.head, 0, .08, .3); u.tongue.scale.z = .01; }
  G.scale.setScalar(u.sc = SIZE[look] || 1); u.ph = Math.random() * 6; u.look = look; const sh = contact(.95); sh.position.y = .02; G.add(sh);
  u.ready = asset('c_' + look).then(P => { for (const k in P) if (u[k]?.isGroup) for (const p of P[k]) { const m = new T.Mesh(p.geo, p.mat); m.applyMatrix4(p.m); m.castShadow = p.cast && (k == 'body' || k == 'head'); m.receiveShadow = true; u[k].add(m); } return G; }); return G;
}
// Animación por poses; a: idle, walk, work, cheer, talk, sit, down
export function pose(p, a, t, k = 1) {
  const u = p.userData, q = t * (a == 'walk' ? 10 * k : a == 'work' ? 7 : 2.4) + u.ph, s = Math.sin(q), c = Math.cos(q);
  u.body.position.y = 0; u.body.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.aL.rotation.set(0, 0, -.1); u.aR.rotation.set(0, 0, .1); u.lL.rotation.x = u.lR.rotation.x = 0;
  if (a == 'walk') { u.lL.rotation.x = s * .85; u.lR.rotation.x = -s * .85; u.aL.rotation.x = -s * .8; u.aR.rotation.x = s * .8; u.body.position.y = Math.abs(c) * .07; u.body.rotation.z = s * .05; }
  else if (a == 'idle') { u.body.position.y = s * .015; u.body.scale.y = 1 + s * .015; u.head.rotation.y = Math.sin(q * .37) * .35; }
  else if (a == 'work') { u.aR.rotation.x = -1.6 + s * .8; u.aL.rotation.x = -.6 - s * .2; u.body.rotation.x = .12 + s * .06; }
  else if (a == 'cheer') { const j = Math.abs(Math.sin(q * 2.2)); u.body.position.y = j * .28; u.lL.position.y = u.lR.position.y = .31 + j * .24; u.aL.rotation.set(0, 0, -2.6 + s * .2); u.aR.rotation.set(0, 0, 2.6 - s * .2); u.head.rotation.x = -.15; return; }
  else if (a == 'talk') { u.body.position.y = Math.abs(Math.sin(q * 2)) * .03; u.head.rotation.x = Math.sin(q * 3) * .07; u.aR.rotation.x = -.7 + Math.sin(q * 1.7) * .4; u.head.rotation.z = s * .06; }
  else if (a == 'hit') { u.body.rotation.x = -.35; u.head.rotation.x = -.3; u.aL.rotation.set(-.6, 0, -.9); u.aR.rotation.set(-.6, 0, .9); }
  else if (a == 'guard') { u.aL.rotation.x = -1.1; u.aR.rotation.x = -1.3 + s * .08; u.body.position.y = Math.abs(s) * .025; u.body.rotation.x = .1; u.lL.rotation.x = -.25; u.lR.rotation.x = .25; }
  else if (a == 'point') { u.aR.rotation.x = -1.5; u.body.position.y = s * .01; }
  else if (a == 'sit') { u.lL.rotation.x = u.lR.rotation.x = -1.4; u.body.position.y = s * .01; }
  else if (a == 'desk') { u.lL.rotation.x = u.lR.rotation.x = -1.4; u.body.position.y = .22; u.body.rotation.x = .42; u.aL.rotation.x = u.aR.rotation.x = -1.75; u.head.rotation.x = .5; u.lL.position.y = u.lR.position.y = .53; return; }
  u.lL.position.y = u.lR.position.y = .31;
}

