// Modelos 3D construidos por código. Todo es original: cajas redondeadas, conos y cristales.
import * as T from '../vendor/three.module.min.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

export const MAT = new T.MeshLambertMaterial({ vertexColors: true });
export const GLOW = new T.MeshBasicMaterial({ vertexColors: true });
export const GLASS = new T.MeshLambertMaterial({ color: 0x9fe8ea, transparent: true, opacity: .42, depthWrite: false });
const GHOST = new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .55 });

const C = new T.Color(), M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), V2 = new T.Vector3();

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

const RED = 0xe8243f, WOOD = 0xa8683a, STONE = 0xc9c2b4, WHITE = 0xfff4e2, TEAL = 0x2fb6a3, DARK = 0x3a3140, GOLD = 0xffc545, BRICK = 0xc4573f, STEEL = 0xb9c8cf;

function pad(b, s, c = STONE) { b.box(s - .16, .16, s - .16, 0, 0, 0, c, { r: .07 }); b.box(s - .5, .08, s - .5, 0, .14, 0, 0xe4dccb, { r: .03 }); }
function drop(b, x, y, z, s, o = {}) { b.sph(.3 * s, x, y, z, RED, { grad: .5, ...o }); b.cone(.262 * s, .5 * s, x, y + .13 * s, z, RED, { grad: .1, n: 12, ...o }); b.sph(.075 * s, x + .11 * s, y + .06 * s, z + .24 * s, 0xffd0d6, { glow: 1, ...o }); }
function trims(b, l, s) { // el nivel se nota: oro y cristales en las esquinas
  const k = s / 2 - .32;
  const cs = [[k, k], [-k, k], [k, -k], [-k, -k]];
  if (l >= 2) for (const [x, z] of cs) b.cyl(.11, .14, .3, x, .16, z, l >= 4 ? GOLD : 0x8a8272, { n: 8 });
  if (l >= 3) for (const [x, z] of cs) b.sph(.13, x, .52, z, l >= 4 ? 0xffe08a : TEAL, { n: 8, m: 6 });
  if (l >= 5) for (const [x, z] of cs) b.gem(x, .5, z, .22, .1);
}

const BM = {
  quirofano(b, l) {
    const P = [0, [WHITE, 0xb23a3f, 0xe9d6b6], [BRICK, 0x50606b, WHITE], [0xb4503c, 0x2f8f86, WHITE], [0xdfe9ec, 0x27707c, 0x8fb6c0], [0xe8b27a, 0xc65f36, 0xfff0d2], [0x4a2338, 0xd81f45, 0xffb8a0]][l];
    pad(b, 4, l == 6 ? 0x6b3a52 : STONE);
    const h = 1.15 + .22 * l;
    b.box(2.7, h, 2.3, 0, .2, -.15, P[0], { r: .1 });
    b.box(2.9, .16, 2.5, 0, .2 + h, -.15, P[2], { r: .05 });
    b.box(2.86, .16, 2.44, 0, .2, -.15, P[2], { r: .05 });
    for (const x of [-1.3, 1.3]) b.box(.2, h, .2, x, .2, .95, P[2], { r: .04 });
    // pórtico
    b.box(1.3, .14, .7, 0, .18, 1.3, 0xe4dccb); b.box(1.1, .12, .4, 0, .16, 1.62, 0xd8cfbd);
    for (const x of [-.5, .5]) b.cyl(.09, .1, 1, x, .3, 1.5, P[2]);
    b.roof(1.5, .46, .86, 0, 1.3, 1.3, P[1]); b.box(1.36, .1, .74, 0, 1.24, 1.3, P[2], { r: .03 });
    b.box(.62, .84, .08, 0, .28, 1.02, 0x3f5d63, { r: .03 }); b.box(.5, .7, .05, 0, .34, 1.06, 0xbff4ee, { r: 0, glow: 1 }); b.box(.05, .7, .07, 0, .34, 1.07, 0x3f5d63, { r: 0 });
    for (const x of [-.95, .95]) { b.win(x, .72, 1.02); if (l >= 3) b.win(x, 1.4, 1.02, 0, .34, .34); }
    for (const z of [-.75, .35]) { b.win(1.37, .72, z, Math.PI / 2); if (l >= 3) b.win(1.37, 1.4, z, Math.PI / 2, .34, .34); }
    const y = .36 + h;
    if (l == 1) { b.roof(3, .95, 2.6, 0, y - .04, -.15, P[1]); b.box(.3, .8, .3, -.8, y + .25, -.6, BRICK); b.box(.4, .12, .4, -.8, y + 1.02, -.6, WHITE); drop(b, 0, y + 1.35, .5, .9); b.cyl(.04, .04, .5, 0, y + .75, .5, DARK); }
    else {
      b.cyl(1.02, 1.1, .3, 0, y, -.15, P[2], { n: 20 });
      b.tor(1.02, .07, 0, y + .3, -.15, l >= 4 ? GOLD : P[1], { rx: Math.PI / 2 });
      b.cyl(.5, .5, .12, 0, y + .12, -.15, 0x9fb4b8); b.box(.7, .14, .3, 0, y + .28, -.15, 0xe9fbfa); b.box(.5, .1, .24, .02, y + .4, -.15, TEAL, { r: .05 }); b.sph(.1, .32, y + .47, -.15, 0xf1c39b);
      b.sph(.16, 0, y + .92, -.15, 0xfff6c8, { glow: 1 }); b.cyl(.24, .12, .1, 0, y + .97, -.15, STEEL);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; b.tor(1.02, .035, 0, y + .3, -.15, P[2], { ry: a, sy: 1 }); }
      drop(b, 0, y + 1.55, -.15, .8);
    }
    if (l >= 3) for (const s of [-1, 1]) { b.box(.75, .75 + .1 * l, 1.3, s * 1.5, .2, -.4, P[0], { r: .08 }); b.roof(.95, .34, 1.45, s * 1.5, .95 + .1 * l, -.4, P[1]); b.win(s * 1.5, .5, .28, 0, .3, .34); }
    if (l >= 4) for (const s of [-1, 1]) { b.cyl(.32, .36, 2.5 + .1 * l, s * 1.42, .2, -1.35, P[0], { n: 12 }); b.cone(.46, .8, s * 1.42, 2.7 + .1 * l, -1.35, P[1], { n: 12 }); b.sph(.09, s * 1.42, 3.55 + .1 * l, -1.35, GOLD); b.win(s * 1.42, 1.9, -.99, 0, .2, .4); }
    if (l >= 5) { b.box(.5, .12, .5, 1.55, .2, 1.45, GOLD); b.box(.5, .12, .5, -1.55, .2, 1.45, GOLD); }
    if (l == 5) for (const s of [-1, 1]) { b.cyl(.13, .15, .7, s * 1.55, .3, 1.45, 0x4f9a55, { n: 8 }); b.box(.3, .12, .12, s * 1.55 + .12, .6, 1.45, 0x4f9a55); }
    if (l == 6) { for (const [x, z, H, r, t] of [[1.6, 1.4, .7, .2, .1], [-1.6, 1.45, .55, .18, -.15], [-1.7, .6, .9, .22, .12], [1.75, .75, .5, .16, -.1], [-.9, -1.55, 1.5, .26, .1], [.9, -1.55, 1.3, .26, -.12], [0, -1.6, 2.1, .3, 0]]) b.gem(x, .2, z, H, r, { rz: t, rx: t / 2 }); }
  },
  banco(b, l) {
    pad(b, 3);
    const n = Math.min(3, 1 + (l >> 1)), pos = n == 1 ? [[0, 0]] : n == 2 ? [[-.55, -.3], [.55, .2]] : [[-.6, -.45], [.6, -.35], [0, .55]];
    for (const [x, z] of pos) {
      const R = n == 1 ? .72 : .5, H = n == 1 ? 1.15 : .95 + .06 * l;
      b.cyl(R + .1, R + .16, .24, x, .2, z, l >= 4 ? GOLD : 0x7d8b90, { n: 18 });
      b.cyl(R, R, H, x, .42, z, RED, { n: 18, grad: .55 });
      b.cyl(R * .72, R * .72, .02, x, .42 + H, z, 0xff8b98, { n: 18, glow: 1 });
      for (const a of [.6, 2.2, 3.8, 5.4]) b.box(.08, H, .08, x + Math.cos(a) * (R + .02), .42, z + Math.sin(a) * (R + .02), 0xeef4f6, { r: .02 });
      b.tor(R + .03, .07, x, .42 + H, z, l >= 4 ? GOLD : 0xeef4f6, { rx: Math.PI / 2 });
    }
    b.cyl(.06, .06, 1.7, -1.05, .2, .95, STEEL, { n: 8 }); b.box(.5, .06, .06, -1.05, 1.86, .95, STEEL, { r: .02 });
    b.box(.34, .46, .16, -.88, 1.36, .95, 0xc9142f, { r: .08 }); b.box(.2, .18, .02, -.88, 1.5, 1.04, WHITE, { r: 0 }); b.cyl(.02, .02, .7, -.88, .66, .95, 0xff6d80, { n: 6 });
    drop(b, 1, .58, 1, .75);
    trims(b, l, 3);
  },
  taller(b, l) {
    pad(b, 3);
    const h = .95 + .1 * l;
    b.box(1.9, h, 1.6, -.1, .2, -.25, 0x3e7f86, { r: .08 }); b.box(2.05, .14, 1.75, -.1, .2 + h, -.25, l >= 4 ? GOLD : 0xdff5f0, { r: .04 });
    for (let i = 0; i < 3; i++) b.roof(.66, .42, 1.6, -.74 + i * .64, .34 + h, -.25, i % 2 ? 0x2fb6a3 : 0x37c8b3);
    b.win(-.5, .62, .57, 0, .5, .4, 0xffd7a0); b.box(.5, .74, .08, .4, .22, .56, 0x20444a, { r: .03 }); b.box(.4, .2, .04, .4, .66, .6, 0x9cf5e3, { r: 0, glow: 1 });
    b.cyl(.13, .17, .9 + .1 * l, .7, .3 + h, -.8, BRICK); b.cyl(.19, .19, .12, .7, 1.2 + h + .1 * l, -.8, DARK);
    // chip gigante
    b.box(.9, .16, .9, .85, .24, .85, 0x174c48, { r: .05 });
    for (let i = -1; i < 2; i++) { for (const s of [-1, 1]) { b.box(.1, .06, .2, .85 + i * .25, .24, .85 + s * .52, GOLD, { r: 0 }); b.box(.2, .06, .1, .85 + s * .52, .24, .85 + i * .25, GOLD, { r: 0 }); } }
    b.box(.46, .1, .46, .85, .38, .85, 0xff2e63, { r: .04 }); b.box(.24, .03, .24, .85, .48, .85, 0xffa3b8, { r: 0, glow: 1 });
    trims(b, l, 3);
  },
  biblio(b, l) {
    pad(b, 3);
    const h = 1.1 + .16 * l;
    b.box(2.1, h, 1.7, 0, .2, -.2, 0xf2dcb3, { r: .06 }); b.box(2.3, .14, 1.9, 0, .2 + h, -.2, 0x7a3b2a, { r: .04 });
    b.roof(2.5, .85, 2.1, 0, .32 + h, -.2, 0x8d2f3a);
    for (const x of [-.9, -.3, .3, .9]) b.cyl(.1, .12, h, x, .2, .78, WHITE, { n: 10 });
    b.box(2.1, .12, .3, 0, .16 + h, .78, WHITE, { r: .03 });
    b.box(.46, .8, .08, 0, .22, .66, 0x6d3520, { r: .03 }); b.win(-.6, .7, .64, 0, .28, .5); b.win(.6, .7, .64, 0, .28, .5); b.win(1.06, .7, -.2, Math.PI / 2, .4, .5);
    const cs = [0xd6455a, 0x3a8f8a, 0xe8b04a, 0x4a6fa8, 0xf0e2c8, 0x9a5aa0];
    for (let i = 0; i < 2 + l; i++) b.box(.5 - (i % 3) * .05, .13, .38, 1.05, .2 + i * .13, 1.05, cs[i % 6], { r: .02, ry: (i * 1.7) % .7 - .3 });
    for (let i = 0; i < 3; i++) b.box(.42, .12, .32, -1.05, .2 + i * .12, 1.08, cs[(i + 2) % 6], { r: .02, ry: .4 - i * .3 });
    b.box(.9, .5, .06, 0, .7 + h, .92, 0xfff3dc, { r: .02, rx: -.1 }); b.box(.05, .5, .08, 0, .7 + h, .93, 0x7a3b2a, { r: 0, rx: -.1 });
    trims(b, l, 3);
  },
  parque(b, l) {
    b.cyl(1.42, 1.48, .14, 0, 0, 0, 0x79b356, { n: 22 }); b.box(.7, .04, 2.6, .5, .13, 0, 0xdcc79c, { ry: .5, r: 0 });
    tree(b, -.75, .12, -.65, 1.25, 0xf08a35); tree(b, .95, .12, -.95, .85, 0xffb63e); if (l > 2) tree(b, -1.05, .12, .7, .7, 0xe8602f);
    b.box(1.1, .1, .36, -.15, .42, .25, 0xb06a38, { ry: .5, r: .03 }); b.box(1.1, .36, .08, -.24, .52, .1, 0xc67a44, { ry: .5, r: .03, rx: -.15 }); for (const s of [-1, 1]) b.box(.08, .34, .34, -.15 + s * .42, .12, .25 - s * .23, DARK, { ry: .5, r: 0 });
    // la bici
    for (const s of [-.3, .3]) b.tor(.21, .035, .75 + s, .35, .85, DARK, { ry: 0 });
    b.box(.5, .05, .05, .75, .42, .85, RED, { r: 0, rz: .3 }); b.box(.05, .34, .05, .62, .36, .85, RED, { r: 0 }); b.box(.16, .05, .1, .62, .7, .85, DARK, { r: .02 }); b.box(.05, .4, .05, 1.0, .38, .85, RED, { r: 0 }); b.box(.05, .05, .3, 1.0, .76, .85, DARK, { r: 0 });
    b.cyl(.05, .07, 1.35, -.55, .12, .95, 0x2f4a44, { n: 8 }); b.sph(.15, -.55, 1.55, .95, 0xfff0b8, { glow: 1 }); b.cone(.14, .12, -.55, 1.66, .95, 0x2f4a44);
    if (l > 1) for (let i = 0; i < 4 + l; i++) { const a = i * 2.4; b.sph(.09, Math.cos(a) * 1.2, .2, Math.sin(a) * 1.2, [0xfff4e2, 0xffd05a, 0xff8fa8][i % 3], { n: 7, m: 5 }); }
  },
  planta2(b, l) {
    pad(b, 3, 0xaebabd);
    b.box(2.3, .7 + .1 * l, 2, 0, .2, -.1, 0xeef6f5, { r: .06 }); const y = .9 + .1 * l;
    for (let i = 0; i < 6; i++) b.box(.02, .62 + .1 * l, .03, -1 + i * .4, .22, .91, 0xb6cccc, { r: 0 });
    b.box(2.34, .03, 2.04, 0, .55, -.1, 0xb6cccc, { r: 0 });
    b.box(2.45, .14, 2.15, 0, y, -.1, 0x74888e, { r: .04 });
    b.box(.86, .62, .1, 0, .2, .92, 0x9a6b3a, { r: .03 }); b.box(.04, .6, .04, 0, .2, .98, 0x5a3c1e, { r: 0 });
    b.box(1, .3, .12, 0, y + .14, .8, 0x23343c, { r: .03 }); b.box(.12, .04, .02, -.2, y + .29, .87, 0xff5a70, { r: 0, glow: 1 }); b.box(.22, .04, .02, .12, y + .4, .87, 0xff5a70, { r: 0, glow: 1 }); b.box(.22, .04, .02, .12, y + .29, .87, 0xff5a70, { r: 0, glow: 1 }); b.box(.22, .04, .02, .12, y + .18, .87, 0xff5a70, { r: 0, glow: 1 });
    // cajones apilados
    for (let i = 0; i < 1 + Math.min(4, l); i++) { const x = -.75 + (i % 3) * .72, yy = y + .14 + (i > 2 ? .42 : 0); b.box(.62, .4, .8, x, yy, -.45, STEEL, { r: .04 }); b.box(.24, .06, .06, x, yy + .2, -.03, DARK, { r: .02 }); }
    b.cyl(.2, .22, .55, 1.15, .2, 1.1, RED, { n: 12, grad: .5 }); b.box(.4, .3, .4, -1.12, .2, 1.12, TEAL, { r: .04 });
    trims(b, l, 3);
  },
  z4(b, l) {
    pad(b, 3, 0x5a4a5c);
    const n = 2 + Math.min(3, l >> 1);
    for (let i = 0; i < n; i++) {
      const a = (i - (n - 1) / 2) * .62, x = Math.sin(a) * 1.05, z = -Math.cos(a) * 1.05 + .3, h = 1.5 + .1 * l;
      b.box(.62, h, .34, x, .2, z, 0x37304a, { r: .04, ry: -a });
      const s = Math.sin(-a), c = Math.cos(-a);
      for (let r = 0; r < 5; r++) for (let q = -1; q < 2; q++) b.box(.1, .1, .03, x + c * q * .16 + s * .18, .42 + r * .24 + .02 * l, z - s * q * .16 + c * .18, (r * 3 + q + i) % 4 == 0 ? 0xffd2dc : 0xff2a55, { r: 0, glow: 1, ry: -a });
      b.box(.68, .1, .4, x, .2 + h, z, l >= 4 ? GOLD : 0x8a7f9a, { r: .03, ry: -a });
    }
    b.box(1.1, .5, .5, 0, .2, .55, 0x7a4630, { r: .04 }); b.box(1.2, .08, .6, 0, .7, .55, 0x9a5b3c, { r: .03 });
    b.box(.5, .36, .1, 0, .78, .48, 0x2a2436, { r: .04 }); b.box(.4, .26, .02, 0, .83, .54, 0xff5c7e, { r: 0, glow: 1 });
    b.gem(0, .75, -.15, .5 + .05 * l, .2);
    for (const s of [-1, 1]) { b.cyl(.05, .05, 1, s * .95, .2, .5, 0xc9a35a, { n: 6 }); b.gem(s * .95, 1.15, .5, .14, .1); }
    trims(b, l, 3);
  },
  muelle(b, l) {
    b.box(2.86, .12, 2.86, 0, 0, 0, 0x2f8fb4, { r: .06 }); b.box(2.7, .02, 2.7, 0, .115, 0, 0x57bcd6, { r: 0, glow: 1 });
    for (let i = 0; i < 6; i++) b.box(.4, .1, 1.1, -1.12 + i * .45, .3, 1, i % 2 ? 0xb9773f : 0xa8683a, { r: .02 }); for (const x of [-1.2, 1.2]) for (const z of [.6, 1.4]) b.cyl(.08, .08, .62, x, .05, z, 0x7a4a28, { n: 8 });
    // velero
    b.sph(.62, 0, .34, -.35, 0xffffff, { sx: 1.75, sy: .55, sz: .62, grad: .5 }); b.box(1.7, .1, .62, 0, .5, -.35, 0xc67a44, { r: .05 }); b.box(.6, .22, .4, -.25, .58, -.35, 0xfff4e2, { r: .05 });
    b.cyl(.04, .05, 2 + .08 * l, .1, .5, -.35, 0x8a5a30, { n: 8 });
    const H = 1.75 + .08 * l, sail = (pts, c) => { const g = new T.BufferGeometry(); const v = []; for (const s of [.02, -.02]) { const q = s > 0 ? pts : [pts[0], pts[2], pts[1]]; for (const p of q) v.push(p[0], p[1], -.35 + s); } g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); g.computeVertexNormals(); b.add(g, c, 0, 0, 0, { grad: .15 }); };
    sail([[.06, .75, 0], [.06, .75 + H, 0], [-.95, .75, 0]], 0xfff8ea); sail([[.18, .75, 0], [1.0, .62, 0], [.18, .5 + H, 0]], RED);
    b.box(.34, .22, .03, .28, 2.36 + .08 * l, -.35, DARK, { r: 0 }); b.sph(.06, .28, 2.49 + .08 * l, -.32, WHITE, { n: 7, m: 5 });
    b.cyl(.2, .22, .4, 1.05, .4, .95, 0x9a5b30, { n: 10 }); b.tor(.21, .03, 1.05, .6, .95, GOLD, { rx: Math.PI / 2 }); if (l > 2) b.box(.5, .32, .34, -1, .4, 1.1, 0x9a5b30, { r: .05 }), b.box(.12, .12, .04, -1, .56, 1.29, GOLD, { r: 0 });
  },
  roger(b, l) {
    pad(b, 3);
    const h = 1 + .12 * l;
    b.box(1.7, h, 1.5, -.35, .2, -.35, 0x8fae7a, { r: .07 }); b.box(1.86, .12, 1.66, -.35, .2 + h, -.35, WHITE, { r: .04 }); b.cone(1.25, .75, -.35, .3 + h, -.35, 0x3d6b4f, { n: 4, ry: Math.PI / 4, flat: 1 });
    b.win(-.75, .62, .42); b.box(.44, .74, .08, .05, .22, .42, 0x5a3c1e, { r: .03 }); b.win(.52, .62, -.4, Math.PI / 2, .4);
    b.sph(.36, .85, .4, .8, 0x2fa866, { n: 7, m: 5, grad: .5 }); b.sph(.22, 1.12, .3, .35, 0x9a8f86, { n: 6, m: 4 }); b.gem(.6, .3, 1.1, .24, .12, { rz: .3 }); b.gem(1.1, .2, 1.1, .2, .09);
    b.tor(.34, .06, -1, 1.35, .9, 0x5a3c1e, {}); b.cyl(.05, .06, .85, -1, .2, .9, 0x5a3c1e, { n: 8 }); b.cyl(.31, .31, .03, -1, 1.35, .9, 0xc8f3f5, { rx: Math.PI / 2, glow: 1, n: 16 });
    trims(b, l, 3);
  },
  pinky(b, l) {
    pad(b, 3);
    const h = 1.05 + .1 * l;
    b.box(2.2, h, 1.6, 0, .2, -.4, 0xff9db0, { r: .08 }); b.box(2.36, .14, 1.76, 0, .2 + h, -.4, WHITE, { r: .04 });
    for (let i = 0; i < 7; i++) b.box(.34, .05, .62, -1.02 + i * .34, .98, .62, i % 2 ? WHITE : RED, { r: 0, rx: .5 });
    b.box(1.2, .5, .06, -.35, .42, .42, 0xffe39a, { r: 0, glow: 1 }); b.box(.44, .74, .08, .68, .22, .42, 0x7a2b3c, { r: .03 });
    // pizza gigante
    const y = .34 + h; b.cyl(.72, .72, .12, 0, y + .62, -.2, 0xe0a050, { rx: Math.PI / 2 - .15, n: 20 }); b.cyl(.62, .62, .13, 0, y + .62, -.18, 0xffd45e, { rx: Math.PI / 2 - .15, n: 20 });
    for (const [px, py] of [[-.25, .2], [.28, .1], [0, -.3], [.1, .4], [-.36, -.12]]) b.cyl(.11, .11, .15, px, y + .62 + py, -.17 - py * .1, 0xd8303c, { rx: Math.PI / 2 - .15, n: 10 });
    b.cyl(.36, .36, .05, -.75, .68, 1.05, 0xfff4e2); b.cyl(.05, .05, .5, -.75, .2, 1.05, DARK); b.cyl(.09, .07, .2, -.75, .73, 1.05, 0x2fa866, { n: 8 }); b.sph(.05, -.75, 1, 1.05, 0xffdf7a, { glow: 1 }); for (const s of [-1, 1]) b.cyl(.13, .13, .3, -.75 + s * .5, .2, 1.1, RED);
    b.cyl(.36, .36, .05, .75, .68, 1.05, 0xfff4e2); b.cyl(.05, .05, .5, .75, .2, 1.05, DARK); b.cyl(.28, .28, .03, .75, .73, 1.05, 0xffc654);
    trims(b, l, 3);
  },
  resi(b, l) {
    pad(b, 3);
    const f = 2 + Math.min(2, l >> 1), H = .72 * f;
    b.box(1.9, H, 1.6, -.1, .2, -.25, 0xb4503c, { r: .05 }); b.box(2.08, .16, 1.78, -.1, .2 + H, -.25, l >= 4 ? GOLD : WHITE, { r: .04 });
    for (let i = 0; i < f; i++) { for (const x of [-.7, -.1, .5]) if (i || x != -.1) b.win(x, .48 + i * .7, .57, 0, .28, .36, (i + x * 10 | 0) % 3 ? 0xffe39a : 0x9fd7e4); for (const z of [-.6, .1]) b.win(.87, .48 + i * .7, z, Math.PI / 2, .28, .36); }
    b.box(.4, .68, .08, -.1, .22, .57, 0x2f5d58, { r: .03 }); b.box(.8, .1, .34, -.1, .94, .7, 0x2f5d58, { r: .03 });
    for (let i = 1; i < f; i++) { b.box(.7, .05, .3, .5, .42 + i * .7, .76, DARK, { r: 0 }); b.box(.7, .2, .03, .5, .46 + i * .7, .9, DARK, { r: 0 }); }
    // depósito de agua, muy de Nueva York
    const y = .36 + H; for (const [x, z] of [[-.3, -.2], [.3, -.2], [-.3, .3], [.3, .3]]) b.cyl(.035, .035, .4, -.4 + x * .8, y, -.35 + z * .8, DARK, { n: 6 }); b.cyl(.36, .38, .55, -.4, y + .38, -.32, 0xa8683a); b.cone(.44, .3, -.4, y + .92, -.32, 0x6d4a34);
    trims(b, l, 3);
  },
  musica(b, l) {
    b.box(2.8, .26, 2.8, 0, 0, 0, 0x4a3550, { r: .08 }); b.box(2.5, .06, 2.5, 0, .25, 0, 0x6d4a72, { r: .02 });
    for (const s of [-1, 1]) { b.box(.72, 1.35 + .08 * l, .6, s * .9, .3, -.6, 0x2a2436, { r: .06 }); b.cyl(.26, .26, .08, s * .9, .68, -.31, 0x8a7f9a, { rx: Math.PI / 2, n: 16 }); b.cyl(.12, .12, .1, s * .9, .68, -.29, RED, { rx: Math.PI / 2 }); b.cyl(.16, .16, .08, s * .9, 1.25, -.31, 0x8a7f9a, { rx: Math.PI / 2 }); }
    // casete gigante
    b.box(1.3, .8, .2, 0, .5, .15, 0xffc545, { r: .06, rx: -.15 }); b.box(1.05, .34, .22, 0, .78, .13, WHITE, { r: .02, rx: -.15 }); for (const s of [-1, 1]) { b.cyl(.12, .12, .25, s * .27, .92, .0, DARK, { rx: Math.PI / 2 - .15 }); b.cyl(.06, .06, .27, s * .27, .92, .0, 0xff5c7e, { rx: Math.PI / 2 - .15, glow: 1 }); }
    b.box(.9, .4, .5, -.6, .3, .95, 0xa8683a, { r: .04 }); b.cyl(.2, .2, .03, -.6, .7, .95, 0x1c1822, { n: 16 }); b.cyl(.07, .07, .04, -.6, .7, .95, RED);
    b.box(.16, .7, .07, .95, .34, .95, 0x7a3b2a, { rz: -.25, r: .02 }); b.sph(.2, .86, .5, .95, RED, { sz: .35 }); b.sph(.15, .92, .74, .95, RED, { sz: .4 });
    for (let i = 0; i < l; i++) b.sph(.08, -1.2 + i * .45, .4, 1.28, [0xff5c7e, 0xffd05a, 0x7df0dc][i % 3], { glow: 1, n: 8, m: 6 });
  },
  imagine(b, l) {
    b.cyl(1.42, 1.48, .12, 0, 0, 0, 0x6fa84f, { n: 24 }); b.cyl(1.12, 1.12, .06, 0, .11, 0, 0xcfd6d6, { n: 24 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 7 - i * .045; b.box(.1, .03, .5, Math.cos(i / 8 * Math.PI) * .75, .16, Math.sin(i / 8 * Math.PI) * .75, i % 2 ? 0x37424a : 0xf6faf9, { r: 0, ry: -i / 8 * Math.PI + Math.PI / 2 }); }
    b.cyl(.44, .44, .05, 0, .16, 0, 0xf6faf9, { n: 20 }); b.tor(.44, .04, 0, .2, 0, 0x37424a, { rx: Math.PI / 2 });
    for (let i = 0; i < 5 + l * 2; i++) { const a = i * 2.4, r = .3 + (i % 4) * .2; b.sph(.08, Math.cos(a) * r, .24, Math.sin(a) * r, [RED, 0xff8fa8, 0xfff4e2][i % 3], { n: 7, m: 5 }); }
    tree(b, -1.05, .1, -.85, .75, 0x5f9e4a); tree(b, 1.0, .1, -.9, .65, 0x6fb050);
    b.sph(.05, .3, .28, .3, 0xffdf7a, { glow: 1, n: 6, m: 5 }); b.sph(.05, -.25, .28, .35, 0xffdf7a, { glow: 1, n: 6, m: 5 });
  },
  mina(b, l) {
    b.box(2.86, .14, 2.86, 0, 0, 0, 0xe2a46a, { r: .06 });
    b.sph(1.15, -.1, .1, -.45, 0xf0e2cf, { n: 8, m: 6, sy: 1.15, grad: .5 }); b.sph(.75, .85, .1, -.55, 0xe6cdb0, { n: 7, m: 5, sy: 1.1, grad: .5 }); b.sph(.6, -1, .1, .1, 0xdcb893, { n: 7, m: 5, grad: .5 });
    b.box(.92, 1.02, .5, 0, .12, .45, 0x2a1a20, { r: .04 }); for (const s of [-1, 1]) b.box(.16, 1.05, .2, s * .48, .12, .72, WOOD, { r: .03 }); b.box(1.3, .18, .24, 0, 1.14, .72, 0xb9773f, { r: .03, rz: .04 });
    b.gem(0, .2, .6, .24, .1); b.gem(.2, .15, .62, .14, .07, { rz: -.3 });
    for (const s of [-.2, .2]) b.box(.05, .05, 1, s, .14, 1, 0x6b6f76, { r: 0 }); for (let i = 0; i < 4; i++) b.box(.6, .04, .1, 0, .12, .65 + i * .24, 0x7a4a28, { r: 0 });
    b.box(.56, .3, .46, 0, .26, 1.1, 0x7d8b90, { r: .05 }); for (let i = 0; i < 2 + l; i++) b.gem(-.15 + (i % 3) * .15, .44, 1 + (i % 2) * .16, .1, .07, { rz: i - 1.5 });
    for (let i = 0; i < l; i++) b.gem(-1.1 + i * .32, .7 + (i % 2) * .3, -.1 - (i % 3) * .15, .26, .1, { rz: .5 - i * .2, rx: .4 });
    b.cyl(.12, .14, .8, 1.15, .12, .9, 0x4f9a55, { n: 8 }); b.box(.28, .1, .1, 1.28, .46, .9, 0x4f9a55, { r: .04 }); b.box(.1, .3, .1, 1.4, .46, .9, 0x4f9a55, { r: .04 });
  },
};

export function tree(b, x, y, z, s, c = 0x5f9e4a) {
  b.cyl(.07 * s, .11 * s, .55 * s, x, y, z, 0x7a4a2c, { n: 7 });
  b.sph(.42 * s, x, y + .8 * s, z, c, { n: 9, m: 7, grad: .5 }); b.sph(.3 * s, x + .24 * s, y + .62 * s, z + .16 * s, c, { n: 8, m: 6, grad: .45 }); b.sph(.27 * s, x - .22 * s, y + .66 * s, z + .1 * s, c, { n: 8, m: 6, grad: .45 });
}
function pine(b, x, z, s, c = 0x2f6b4c) { b.cyl(.07 * s, .1 * s, .4 * s, x, 0, z, 0x6b4028, { n: 6 }); for (let i = 0; i < 3; i++) b.cone((.52 - i * .12) * s, .62 * s, x, (.3 + i * .38) * s, z, c, { n: 8, grad: .4 }); }
function cactus(b, x, z, s) { const c = 0x4f9a55; b.cyl(.14 * s, .16 * s, 1.1 * s, x, 0, z, c, { n: 8 }); b.sph(.14 * s, x, 1.1 * s, z, c, { n: 8, m: 5 }); b.box(.4 * s, .13 * s, .13 * s, x + .2 * s, .5 * s, z, c, { r: .05 }); b.cyl(.07 * s, .07 * s, .4 * s, x + .37 * s, .5 * s, z, c, { n: 7 }); b.box(.34 * s, .12 * s, .12 * s, x - .18 * s, .36 * s, z, c, { r: .05 }); b.cyl(.065 * s, .065 * s, .34 * s, x - .33 * s, .36 * s, z, c, { n: 7 }); }
function mesa(b, x, z, w, h) { b.cyl(w * .8, w, h * .5, x, 0, z, 0xc65f36, { n: 9, flat: 1 }); b.cyl(w * .66, w * .72, h * .3, x, h * .5, z, 0xe08a4c, { n: 9, flat: 1 }); b.cyl(w * .6, w * .68, h * .2, x, h * .8, z, 0xb54e30, { n: 9, flat: 1 }); }
function tower(b, x, z, w, h, c, lit) { b.box(w, h, w, x, 0, z, c, { r: .05, grad: .4 }); const n = Math.floor(h / .8), m = Math.floor(w / .55); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = (j - (m - 1) / 2) * .5; if ((i * 7 + j * 5 + (x * 3 | 0)) % 3) { b.box(.24, .36, .04, x + o, .5 + i * .8, z + w / 2, lit, { r: 0, glow: 1 }); b.box(.04, .36, .24, x + w / 2, .5 + i * .8, z + o, lit, { r: 0, glow: 1 }); } } }
const rnd = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
export { rnd };

// Cada aldea tiene su suelo, su luz y su horizonte
export const BIO = [null,
  { g: [0x8fc25a, 0x87ba54], out: 0x6fa648, sky: 0xa6def0, sun: 0xfff0d0, si: 2.6, hemi: [0xdff4ff, 0x8fae66, 1.5], path: 0xe0c898 },
  { g: [0x93ab72, 0x8aa36b], out: 0x728a5a, sky: 0xc4d6de, sun: 0xffe8cc, si: 2.3, hemi: [0xe6f0f6, 0x8a9070, 1.6], path: 0xcfc6b6 },
  { g: [0xc6a852, 0xbd9f4c], out: 0xa5863c, sky: 0xffcf9a, sun: 0xffd29a, si: 2.7, hemi: [0xffe9d2, 0xb08a50, 1.4], path: 0xdcd2c2 },
  { g: [0x46688a, 0x406182], out: 0x304c6c, sky: 0x1d2b4c, sun: 0xd4dcff, si: 2, hemi: [0xb4c6f6, 0x5a4a68, 1.55], path: 0x8794a8 },
  { g: [0xe9ab6c, 0xe2a262], out: 0xd38c4e, sky: 0xffc48e, sun: 0xfff0d0, si: 2.9, hemi: [0xffeeda, 0xd08a58, 1.4], path: 0xf6d6a6 },
  { g: [0x6a2f4c, 0x632b47], out: 0x4a1f38, sky: 0x3a1230, sun: 0xffd8cc, si: 2.4, hemi: [0xffb8c6, 0x6a3058, 1.8], path: 0xa8637a },
];

export function env(e, half = 12, seed = 7) {
  const G = new T.Group(), bi = BIO[e], R = rnd(seed * 131 + e * 17);
  // suelo a cuadros
  const N = half * 2, geo = new T.PlaneGeometry(N, N, N, N).toNonIndexed(); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), a = new T.Color(bi.g[0]), b2 = new T.Color(bi.g[1]), pc = new T.Color(bi.path);
  for (let i = 0; i < pos.count; i += 6) {
    let x = 0, z = 0; for (let k = 0; k < 6; k++) { x += pos.getX(i + k) / 6; z += pos.getZ(i + k) / 6; }
    const ix = Math.floor(x), iz = Math.floor(z), c = C.copy((ix + iz) & 1 ? a : b2).multiplyScalar(.96 + R() * .08);
    if (e != 6 && (Math.abs(x - .5) < 1 && z > 2.5)) c.copy(pc).multiplyScalar(.94 + R() * .1);
    for (let k = 0; k < 6; k++) c.toArray(col, (i + k) * 3);
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.deleteAttribute('uv');
  const gm = new T.Mesh(geo, MAT); gm.receiveShadow = true; G.add(gm);
  const b = new B(), H = half;
  b.cyl(60, 60, .5, 0, -.56, 0, bi.out, { n: 40, grad: 0 });
  b.box(N + .7, .5, N + .7, 0, -.53, 0, new T.Color(bi.out).multiplyScalar(.82).getHex(), { r: .2, grad: 0 });
  // bosque o ciudad alrededor
  const spots = []; for (let i = 0; i < 420; i++) { const an = R() * Math.PI * 2, r = H + 1 + R() * 10, x = Math.cos(an) * r * 1.12, z = Math.sin(an) * r * 1.12; if (Math.max(Math.abs(x), Math.abs(z)) > H + .9 && !spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 1.35)) spots.push([x, z, R()]); }
  for (let i = 0; i < 90; i++) { // matas, flores y piedras
    const x = (R() - .5) * N * .98, z = (R() - .5) * N * .98, r = R(); if (Math.abs(x - .5) < 1.3 && z > 2) continue;
    if (e == 6) r < .3 ? b.gem(x, -.05, z, .12, .05, { rz: r }) : b.sph(.09, x, .02, z, 0x8a3a60, { n: 6, m: 4 });
    else if (e == 5) r < .6 ? b.sph(.1 + r * .1, x, .02, z, 0xcf8f5c, { n: 6, m: 4 }) : b.cone(.09, .2, x, 0, z, 0x8f9a55, { n: 5 });
    else r < .62 ? (b.cone(.06, .2, x, 0, z, bi.out, { n: 5 }), b.cone(.05, .15, x + .09, 0, z + .04, bi.out, { n: 5 })) : r < .85 && e < 4 ? b.sph(.055, x, .09, z, [0xfff4e2, 0xffd05a, 0xff8fa8][i % 3], { n: 6, m: 4 }) : b.sph(.09, x, .02, z, e == 4 ? 0xdce8fa : 0xb8b0a4, { n: 6, m: 4 });
  }
  const back = (x, z) => x + z < -H * 1.1;
  if (e == 1) {
    b.box(70, .1, 24, 0, -.1, -H - 14.5, 0x4fb3d4, { r: 0, grad: 0 }); b.box(70, .1, 1.4, 0, -.07, -H - 2.6, 0xf2dfb0, { r: 0, grad: 0 });
    for (const [x, z, r] of spots) if (z > -H - 1.5) r < .25 ? pine(b, x, z, 1.3 + r * 2) : tree(b, x, 0, z, 1.4 + r, [0x5f9e4a, 0x6fb050, 0x4f8c42, 0x7fbf5a, 0xb8463a][r * 5 | 0]);
    // la casa de los abuelos
    b.box(4.4, 2, 2.6, -H - 4.5, 0, -2, WHITE); b.roof(4.9, 1.5, 3.1, -H - 4.5, 2, -2, 0x7d5a50); for (let i = 0; i < 4; i++) b.win(-H - 2.28, 1, -3 + i * .7, Math.PI / 2); b.box(.5, 1.4, .5, -H - 5.4, 2.6, -2.4, BRICK);
    for (const [x, z] of [[4, -H - 7], [-7, -H - 10]]) { b.sph(.7, x, 0, z, 0xffffff, { sx: 1.7, sy: .5, sz: .7 }); b.cone(.8, 2.2, x, .4, z, 0xfff8ea, { n: 3, flat: 1 }); }
  } else if (e == 2 || e == 3 || e == 4) {
    const cs = e == 2 ? [0xb4705c, 0xc9b8a0, 0x9aa8ad, 0xa85f4c] : e == 3 ? [0xc98a5e, 0xa8b0b4, 0xd8bc90, 0x9c5a48] : [0x2f3f66, 0x3a4a72, 0x28345a, 0x46507c], lit = e == 4 ? 0xffd98a : 0xfff0c0;
    for (let i = 0; i < 15; i++) { const t = -1 + i / 7, x = -H - 5 - (i % 2) * 3.4, z = t * 15; tower(b, x, z, 2.3 + R(), 5 + R() * 8, cs[i % 4], lit); tower(b, z, x, 2.3 + R(), 5 + R() * 8, cs[(i + 1) % 4], lit); }
    for (const [x, z, r] of spots) if (Math.min(x, z) > -H - 2.6) { const c = e == 2 ? [0x7f9a4a, 0xb0a04a, 0x6f8f4a] : e == 3 ? [0xf08a35, 0xffb63e, 0xd8502f] : [0x35607a, 0x2c5070, 0x44708c]; tree(b, x, 0, z, 1.3 + r, c[r * 3 | 0]); if (e == 4 && r > .6) b.sph(.4, x, 1.75, z, 0xe8f2ff, { sy: .45, n: 8, m: 5 }); }
    if (e == 4) for (let i = 0; i < 26; i++) b.sph(.5 + R() * .6, (R() - .5) * 34, -.02, H + 1.5 + R() * 6, 0xdce8fa, { sy: .22, n: 9, m: 5 });
    if (e > 2) for (const [x, z] of [[-H - .4, H + .4], [H + .4, -H - .4], [H + .4, H + .4], [-H - .4, -H - .4]]) { b.cyl(.09, .13, 2.4, x, 0, z, 0x2f3a44, { n: 8 }); b.sph(.24, x, 2.55, z, 0xfff0b8, { glow: 1 }); }
  } else if (e == 5) {
    mesa(b, -H - 10, -6, 5, 8); mesa(b, -4, -H - 11, 6, 6.5); mesa(b, -H - 13, 7, 4, 6); mesa(b, 10, -H - 14, 5, 9); mesa(b, -H - 12, -H - 10, 6, 11);
    for (const [x, z, r] of spots) r < .3 ? cactus(b, x, z, 1.3 + r * 2) : r < .55 ? pine(b, x, z, 1.4 + r, 0x5f8a56) : r < .8 ? b.sph(.5 + r * .4, x, .1, z, 0xc98a5a, { n: 7, m: 5, grad: .5 }) : b.sph(.35, x, .15, z, 0x9a9a58, { n: 7, m: 5 });
  } else {
    for (const [x, z, r] of spots) { const s = back(x, z) ? 2.6 : 1; r < .72 ? b.gem(x, -.1, z, (.6 + r * 1.6) * s, (.22 + r * .22) * s ** .5, { rz: (R() - .5) * .5, rx: (R() - .5) * .5, c: r < .3 ? 0xb01c48 : 0xff2450 }) : b.sph(.6 + r * .4, x, 0, z, 0x5a2844, { n: 7, m: 5, grad: .5 }); }
    for (let i = 0; i < 9; i++) b.gem(-H - 6 - R() * 5, -.2, -12 + i * 3, 4 + R() * 6, .9 + R() * .6, { rz: (R() - .5) * .3, c: 0x9a1a44 }), b.gem(-12 + i * 3, -.2, -H - 6 - R() * 5, 4 + R() * 6, .9 + R() * .6, { rx: (R() - .5) * .3, c: 0x9a1a44 });
  }
  const m = b.mesh(); m.children[0].castShadow = false; G.add(m); return G;
}

export function building(type, lvl = 1) { const b = new B(); BM[type](b, Math.max(1, Math.min(6, lvl))); return b.mesh(); }
export function scaffold(s) { const b = new B(), k = s / 2 - .3; b.box(s - .2, .12, s - .2, 0, 0, 0, 0xc9a878, { r: .04 }); for (const [x, z] of [[k, k], [-k, k], [k, -k], [-k, -k]]) b.box(.12, 1.9, .12, x, 0, z, 0xb9773f, { r: .02 }); for (const y of [.8, 1.6]) for (const q of [-1, 1]) { b.box(s - .4, .1, .1, 0, y, q * k, 0xd89a54, { r: .02 }); b.box(.1, .1, s - .4, q * k, y, 0, 0xd89a54, { r: .02 }); } b.box(s * .5, .4, s * .5, 0, .1, 0, BRICK, { r: .03 }); b.box(s * .4, .3, s * .3, .1, .5, 0, 0xd2694c, { r: .03 }); return b.mesh(); }

// ---------- Personajes ----------
const SKIN = 0xf3c6a0;
const LOOK = {
  brandkid: { h: 0x7a4a2c, top: 0x2fb6a3, bot: 0x3f5d8a, s: .72, hair: 'mop' },
  brandkids: { h: 0x7a4a2c, top: 0x2fb6a3, bot: 0x3f5d8a, s: .72, hair: 'mop', flat: 1 },
  brand: { h: 0x6d4128, top: 0x2fa08f, bot: 0x2fa08f, coat: 0xffffff, hair: 'mop' },
  brandr: { h: 0x5a2f20, top: 0x8a1430, bot: 0x3a1828, hair: 'mop', eye: 0xff2450 },
  mercy: { h: 0xe8bd6a, top: 0x3f93b0, bot: 0x3f93b0, coat: 0xffffff, hair: 'messy' },
  paul: { h: 0x201a1e, top: 0xd8dfe2, bot: 0x46505e, coat: 0xffffff, hair: 'short', must: 1, sk: 0xe2ab7e },
  abuelo: { h: 0xe8e6e0, top: 0x8a5a3c, bot: 0x5a4a40, hair: 'bald', glass: 1, must: 1 },
  naomi: { h: 0x8a5230, top: 0xffc23e, bot: 0x4a72b0, hair: 'long', s: .92 },
  mont: { h: 0xa87848, top: 0x4aa884, bot: 0x4aa884, hair: 'short', s: 1.18, phones: 1 },
  william: { h: 0x5a3622, top: 0xfff4e2, bot: 0x2c3a5a, hair: 'pirate', beard: 1, stripe: 1 },
  laura: { h: 0x2a1836, top: 0x1f1b26, bot: 0x1f1b26, hair: 'long', eye: 0x1f9e5a, coat: 0xffffff },
  lauras: { h: 0x2a1836, top: 0x1f1b26, bot: 0x1f1b26, hair: 'long', eye: 0x1f9e5a },
  andrew: { h: 0x1c181c, top: 0x3f93b0, bot: 0x3f93b0, coat: 0xffffff, hair: 'short', fat: 1.12 },
  roger: { h: 0x4a474c, top: 0xc9d6a0, bot: 0x4a72b0, hair: 'mop', glass: 1 },
  klaus: { h: 0xf2cf72, top: 0xfff4e2, bot: 0x8a5a34, hair: 'short', glass: 1, s: 1.1, beard: 1, eye: 0x2f78c8 },
  jose: { h: 0x1a1618, top: 0xb5452f, bot: 0x4a5a7a, hair: 'hat', sk: 0xcf9668, toothpick: 1, poncho: 1 },
  leonard: { h: 0xf4f4f4, top: 0x7ac4ee, bot: 0x5a9ccc, hair: 'bald', glass: 1, beard: 1, ghost: 1, sk: 0xcfeaff },
  residente: { h: 0x8a5230, top: 0x35b2c4, bot: 0x35b2c4, hair: 'cap', capc: 0x2a93a4 },
  enfermera: { h: 0x5a3020, top: 0xffb0c0, bot: 0xffb0c0, hair: 'cap', capc: 0xffffff },
  seidel: { h: 0x9a8a78, top: 0x6b5a48, bot: 0x5a4a3c, hair: 'none', sk: 0xb09878, dead: 1 },
  sofia: { h: 0xd81f45, top: 0x9a1030, bot: 0x9a1030, hair: 'long', sk: 0xffeee6, eye: 0xff2450, s: 1.1 },
  ela: { h: 0xc98a4a, top: 0xff8fa8, bot: 0x7a5aa0, hair: 'long', s: .62, eye: 0x2f78c8 },
  luke: { h: 0x6d4128, top: 0xf0913a, bot: 0x3f5d8a, hair: 'mop', s: .66 },
  raymond: { h: 0xf2d27a, top: 0xe8604a, bot: 0x46618a, hair: 'mop', s: .84, eye: 0x2f78c8 },
  iguana: { iguana: 1, top: 0xffffff },
};
export function person(look) {
  const L = LOOK[look], G = new T.Group(), sk = L.sk || SKIN, f = L.fat || 1, mat = L.ghost ? GHOST : MAT;
  const body = new T.Group(), head = new T.Group(); G.add(body); body.add(head);
  const part = (b, par, x, y, z) => { const m = b.mesh(mat, !L.ghost); m.position.set(x, y, z); par.add(m); return m; };
  let b = new B();
  if (L.iguana) {
    b.box(.46, .5, .32, 0, .3, 0, WHITE, { r: .13 }); b.box(.16, .4, .02, 0, .36, .165, 0x4fa84a, { r: 0 }); b.cone(.12, .7, 0, .34, -.1, 0x4fa84a, { rx: -1.9 }); part(b, body, 0, 0, 0);
    b = new B(); b.sph(.27, 0, .18, -.02, 0x5cba52, { sy: .85 }); b.sph(.2, 0, .1, .2, 0x6cc860, { sy: .7 }); for (const s of [-1, 1]) { b.sph(.1, s * .17, .34, .06, 0x5cba52); b.sph(.065, s * .2, .36, .11, 0xffe14a, { glow: 1 }); b.sph(.03, s * .21, .36, .168, 0x111111, { glow: 1, sy: 1.8 }); } for (let i = 0; i < 4; i++) b.cone(.05, .16, 0, .38 - i * .07, -.02 - i * .1, 0xf2a03a, { rx: -.5 }); part(b, head, 0, .8, 0);
    b = new B(); b.box(.06, .02, .3, 0, 0, .15, 0xff5a78, { r: 0, glow: 1 }); const tg = part(b, head, 0, .86, .3); tg.scale.z = .01; G.userData.tongue = tg;
  } else {
    if (L.top != null) {
      const jc = L.coat || L.top;
      b.box(.44 * f, .46, .3 * f, 0, .3, 0, jc, { r: .12 });
      if (L.coat) { b.box(.17, .42, .04, 0, .33, .14 * f, L.top, { r: .01 }); b.box(.5 * f, .3, .36 * f, 0, .14, 0, L.coat, { r: .08 }); b.box(.12, .24, .05, 0, .14, .17 * f, L.bot, { r: 0 }); }
      if (L.stripe) for (let i = 0; i < 3; i++) b.box(.452, .05, .312, 0, .38 + i * .11, 0, RED, { r: .02 });
      if (L.poncho) b.cone(.42, .44, 0, .34, 0, 0x2f7d74, { n: 10 }), b.cyl(.36, .4, .06, 0, .4, 0, 0xffc545, { n: 10 });
      b.cyl(.09, .1, .1, 0, .72, 0, sk, { n: 8 });
    }
    part(b, body, 0, 0, 0);
    b = new B();
    b.box(.54, .5, .48, 0, 0, 0, sk, { r: .2, grad: .16 }); for (const s of [-1, 1]) b.sph(.075, s * .28, .22, 0, sk, { n: 8, m: 6 });
    b.sph(.055, 0, .19, .25, new T.Color(sk).multiplyScalar(.88).getHex(), { n: 8, m: 6 });
    for (const s of [-1, 1]) {
      if (L.dead) b.sph(.075, s * .12, .26, .21, 0x2a1c18, { n: 8, m: 6 }); else {
        b.sph(.062, s * .12, .26, .222, WHITE, { glow: 1, n: 8, m: 7, sy: 1.25, sz: .4 }); b.sph(.044, s * .118, .255, .238, L.eye || 0x2a1a18, { glow: 1, n: 8, m: 7, sy: 1.25, sz: .45 }); b.sph(.015, s * .118 + .014, .28, .258, 0xffffff, { glow: 1, n: 5, m: 4 });
        b.box(.12, .03, .03, s * .12, .355, .232, L.h, { r: 0, rz: -s * .12 });
      }
      if (L.glass) b.tor(.095, .013, s * .12, .26, .25, 0x3a2a2a);
    }
    if (L.glass) b.box(.06, .015, .015, 0, .26, .26, 0x3a2a2a, { r: 0 });
    L.dead || L.flat ? b.box(.12, .025, .03, 0, .09, .232, L.dead ? 0x3a2820 : 0x9a3a3a, { r: 0 }) : b.add(new T.TorusGeometry(.055, .014, 5, 9, Math.PI), 0x9a3a3a, 0, .125, .243, { rz: Math.PI, grad: 0 });
    const h = L.h, hr = L.hair;
    if (hr != 'none' && hr != 'bald') b.box(.58, .24, .52, 0, .34, -.02, h, { r: .11, grad: .2 });
    if (hr == 'mop' || hr == 'messy') { b.sph(.14, -.14, .46, .17, h, { n: 8, m: 6 }); b.sph(.16, .1, .48, .14, h, { n: 8, m: 6 }); b.sph(.13, .24, .4, .1, h, { n: 8, m: 6 }); b.box(.58, .26, .2, 0, .16, -.17, h, { r: .08 }); }
    if (hr == 'messy') { for (const s of [-1, 1]) { b.box(.13, .36, .24, s * .26, .04, -.08, h, { r: .06 }); b.sph(.12, s * .26, .5, -.05, h, { n: 7, m: 5 }); } b.sph(.15, 0, .57, -.08, h, { n: 7, m: 5 }); }
    if (hr == 'long') { b.box(.6, .6, .22, 0, -.1, -.2, h, { r: .1, grad: .2 }); for (const s of [-1, 1]) b.box(.11, .5, .28, s * .27, -.04, -.04, h, { r: .05, grad: .2 }); b.sph(.15, -.1, .47, .16, h, { n: 8, m: 6, sx: 1.4 }); }
    if (hr == 'short') { b.box(.57, .2, .2, 0, .2, -.17, h, { r: .08 }); b.sph(.12, .06, .5, .17, h, { n: 8, m: 6, sx: 1.7 }); }
    if (hr == 'bald') { for (const s of [-1, 1]) b.sph(.12, s * .27, .27, -.09, h, { n: 8, m: 6 }); b.box(.5, .2, .12, 0, .14, -.21, h, { r: .05 }); }
    if (hr == 'cap') { b.box(.6, .22, .54, 0, .34, 0, L.capc, { r: .1 }); b.box(.62, .07, .56, 0, .32, 0, new T.Color(L.capc).multiplyScalar(.85).getHex(), { r: .03 }); if (look == 'enfermera') drop(b, 0, .44, .28, .2); b.box(.5, .2, .1, 0, .1, -.22, h, { r: .05 }); }
    if (hr == 'pirate') { b.box(.84, .16, .34, 0, .42, .06, 0x2a2436, { r: .06, rx: .2 }); b.box(.62, .26, .4, 0, .44, -.06, 0x2a2436, { r: .1 }); b.box(.86, .04, .36, 0, .57, .02, GOLD, { r: .01, rx: .2 }); b.sph(.075, 0, .54, .22, WHITE, { n: 8, m: 6 }); b.box(.5, .26, .14, 0, .1, -.22, h, { r: .05 }); }
    if (hr == 'hat') { b.cyl(.5, .52, .06, 0, .4, 0, 0xd9b27a, { n: 16 }); b.cyl(.24, .3, .24, 0, .44, 0, 0xe6c48e, { n: 12 }); b.cyl(.305, .31, .07, 0, .45, 0, RED, { n: 12 }); b.box(.5, .2, .1, 0, .14, -.21, h, { r: .05 }); }
    if (L.must) b.box(.24, .06, .06, 0, .115, .235, h, { r: .02 });
    if (L.beard) { b.box(.5, .2, .2, 0, -.04, .13, h, { r: .09 }); b.add(new T.TorusGeometry(.055, .016, 5, 9, Math.PI), 0xb04a4a, 0, .12, .25, { rz: Math.PI, grad: 0 }); }
    if (L.phones) { b.tor(.31, .035, 0, .28, 0, 0x2a2436); for (const s of [-1, 1]) b.cyl(.13, .13, .1, s * .3 - s * .02, .22, 0, RED, { rz: -s * Math.PI / 2, n: 12 }); }
    if (L.toothpick) b.box(.2, .02, .02, .1, .09, .28, 0xf6e2b0, { r: 0, ry: -.7 });
    part(b, head, 0, .78, 0);
  }
  const limbs = {};
  for (const s of [-1, 1]) {
    b = new B(); b.box(.15, .34, .16, 0, -.3, 0, L.coat || L.top || WHITE, { r: .06 }); b.sph(.085, 0, -.34, 0, L.iguana ? 0x5cba52 : sk, { n: 8, m: 6 }); limbs[s < 0 ? 'aL' : 'aR'] = part(b, body, s * .285 * f, .7, 0);
    b = new B(); b.box(.17, .28, .19, 0, -.27, 0, L.iguana ? 0x46505e : L.bot, { r: .05 }); b.box(.19, .11, .28, 0, -.31, .04, L.dead ? 0x4a3a30 : 0x4a3028, { r: .05 }); limbs[s < 0 ? 'lL' : 'lR'] = part(b, G, s * .115, .31, 0);
  }
  const sc = L.s || 1; G.scale.setScalar(sc);
  Object.assign(G.userData, { body, head, ...limbs, sc, ph: Math.random() * 6, look });
  return G;
}
// Animación por poses; a: idle, walk, work, cheer, talk, sit, down
export function pose(p, a, t, k = 1) {
  const u = p.userData, q = t * (a == 'walk' ? 10 * k : a == 'work' ? 7 : 2.4) + u.ph, s = Math.sin(q), c = Math.cos(q);
  u.body.position.y = 0; u.body.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.aL.rotation.set(0, 0, -.12); u.aR.rotation.set(0, 0, .12); u.lL.rotation.x = u.lR.rotation.x = 0;
  if (a == 'walk') { u.lL.rotation.x = s * .85; u.lR.rotation.x = -s * .85; u.aL.rotation.x = -s * .8; u.aR.rotation.x = s * .8; u.body.position.y = Math.abs(c) * .07; u.body.rotation.z = s * .05; }
  else if (a == 'idle') { u.body.position.y = s * .015; u.body.scale.y = 1 + s * .015; u.head.rotation.y = Math.sin(q * .37) * .35; }
  else if (a == 'work') { u.aR.rotation.x = -1.6 + s * .8; u.aL.rotation.x = -.6 - s * .2; u.body.rotation.x = .12 + s * .06; }
  else if (a == 'cheer') { const j = Math.abs(Math.sin(q * 2.2)); u.body.position.y = j * .28; u.lL.position.y = u.lR.position.y = .31 + j * .24; u.aL.rotation.set(0, 0, -2.6 + s * .2); u.aR.rotation.set(0, 0, 2.6 - s * .2); u.head.rotation.x = -.15; return; }
  else if (a == 'talk') { u.body.position.y = Math.abs(Math.sin(q * 2)) * .03; u.head.rotation.x = Math.sin(q * 3) * .07; u.aR.rotation.x = -.7 + Math.sin(q * 1.7) * .4; u.head.rotation.z = s * .06; }
  else if (a == 'point') { u.aR.rotation.x = -1.5; u.body.position.y = s * .01; }
  else if (a == 'sit') { u.lL.rotation.x = u.lR.rotation.x = -1.4; u.body.position.y = s * .01; }
  else if (a == 'desk') { u.lL.rotation.x = u.lR.rotation.x = -1.4; u.body.position.y = .22; u.body.rotation.x = .42; u.aL.rotation.x = u.aR.rotation.x = -1.75; u.head.rotation.x = .5; u.lL.position.y = u.lR.position.y = .53; return; }
  u.lL.position.y = u.lR.position.y = .31;
}

// ---------- Enemigos ----------
export function cloud(b, x, y, z, s, c) { for (const [a, h, d, r] of [[0, 0, 0, .55], [.5, -.05, .1, .4], [-.5, -.08, .05, .42], [.2, .22, -.1, .4], [-.25, .2, .1, .36], [.1, -.05, .35, .36]]) b.sph(r * s, x + a * s, y + h * s, z + d * s, c, { n: 10, m: 7, grad: .42 }); }
export function enemy(k, th) {
  const b = new B();
  const face = (y, z, s, c = 0xffe14a) => { for (const q of [-1, 1]) { b.sph(.1 * s, q * .2 * s, y, z, c, { glow: 1, n: 8, m: 6, sy: 1.1 }); b.box(.26 * s, .07 * s, .08, q * .21 * s, y + .1 * s, z + .02, 0x1c1822, { r: 0, rz: q * .45 }); } b.box(.3 * s, .06 * s, .05, 0, y - .2 * s, z + .02, 0x1c1822, { r: 0 }); };
  if (k == 'core') {
    b.cyl(1.5, 1.65, .3, 0, 0, 0, th == 'cristal' ? 0x5a2844 : 0x8a8f98, { n: 16 });
    if (th == 'nube') { b.cyl(.5, .8, .9, 0, .3, 0, 0x6b7280, { n: 9, flat: 1 }); cloud(b, 0, 1.85, 0, 1.75, 0x5f6a84); face(1.85, .98, 1.5); }
    if (th == 'casino') { b.box(2.3, 1.7, 1.9, 0, .3, -.1, 0x5a1a34, { r: .1 }); b.box(2.5, .2, 2.1, 0, 1.95, -.1, GOLD, { r: .05 }); b.box(1.9, .6, .2, 0, 2.15, .5, 0x2a1020, { r: .05 }); for (let i = 0; i < 9; i++) b.sph(.06, -.85 + i * .21, 2.68, .62, i % 2 ? 0xffe14a : 0xff5c7e, { glow: 1, n: 6, m: 5 }); b.cyl(.2, .2, .1, -.4, 2.42, .6, GOLD, { rx: Math.PI / 2, glow: 1 }); b.box(.6, .12, .06, .3, 2.45, .62, GOLD, { r: 0, glow: 1 }); b.box(.7, 1.05, .1, 0, .3, .88, 0x1c1018, { r: .04 }); b.box(.3, .16, .04, 0, 1, .94, 0xffb13a, { r: 0, glow: 1 }); for (const s of [-1, 1]) b.win(s * .8, .8, .87, 0, .32, .5, 0xff6a5a, GOLD); }
    if (th == 'parl') { for (let i = 0; i < 3; i++) b.cyl(1.4 - i * .22, 1.45 - i * .22, .2, 0, .3 + i * .2, 0, 0xcfe0ea, { n: 18 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; b.cyl(.12, .14, 1.4, Math.cos(a) * .82, .9, Math.sin(a) * .82, 0xf4f8fa, { n: 9 }); } b.cyl(1.05, 1.05, .16, 0, 2.3, 0, 0x8fc6e6, { n: 18 }); b.dome(.95, 0, 2.44, 0, 0x5aa0cc); b.sph(.14, 0, 3.5, 0, GOLD); b.box(.6, .5, .4, 0, .9, .1, 0x7a4630, { r: .04 }); b.box(.4, .16, .16, 0, 1.45, .12, 0x9a5b3c, { r: .04, rz: .4 }); }
    if (th == 'cristal') { b.gem(0, .2, 0, 1.9, .62); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; b.gem(Math.cos(a) * .95, .2, Math.sin(a) * .95, .7 + (i % 2) * .4, .24, { rz: -Math.cos(a) * .4, rx: Math.sin(a) * .4 }); } }
  } else if (k == 'tw' || k == 'mort') {
    const big = k == 'mort';
    b.cyl(.62, .74, .24, 0, 0, 0, th == 'cristal' ? 0x5a2844 : 0x8a8f98, { n: 12 });
    if (th == 'nube') { b.cyl(.2, .4, 1.1, 0, .2, 0, 0x6b7280, { n: 7, flat: 1 }); cloud(b, 0, 1.6, 0, big ? .95 : .72, big ? 0x46506c : 0x7f8aa6); face(1.6, big ? .56 : .42, big ? .9 : .7); if (big) b.box(.12, .5, .06, .05, .75, .25, 0xffe14a, { glow: 1, r: 0, rz: .3 }); }
    if (th == 'casino') { if (big) { b.cyl(.55, .55, .5, 0, .2, 0, 0x2a7a4a, { n: 14 }); b.cyl(.5, .5, .1, 0, .7, 0, 0x37a060, { n: 14 }); for (let i = 0; i < 5; i++) b.cyl(.13, .13, .24, Math.cos(i * 1.25) * .28, .8, Math.sin(i * 1.25) * .28, [RED, GOLD, WHITE, 0x3f93b0, DARK][i], { n: 9 }); } else { b.box(.86, 1.35, .62, 0, .2, 0, 0xc4203c, { r: .1 }); b.box(.66, .36, .06, 0, .92, .3, 0xfff4e2, { r: 0, glow: 1 }); for (let i = -1; i < 2; i++) b.sph(.085, i * .2, 1.1, .34, [RED, GOLD, 0x2fa866][i + 1], { n: 7, m: 6 }); b.box(.7, .2, .5, 0, 1.5, 0, GOLD, { r: .05 }); b.box(.5, .12, .2, 0, .5, .32, 0x4a1020, { r: .02 }); b.box(.07, .5, .07, .52, .9, 0, STEEL, { r: .02 }); b.sph(.11, .52, 1.42, 0, GOLD); } }
    if (th == 'parl') { b.cyl(.34, .4, 1 + (big ? .3 : 0), 0, .2, 0, 0xf4f8fa, { n: 10 }); b.box(.86, .14, .86, 0, 1.2 + (big ? .3 : 0), 0, 0x8fc6e6, { r: .04 }); const y = 1.34 + (big ? .3 : 0); if (big) { b.box(.8, .36, .36, 0, y + .18, 0, 0x9a5b3c, { r: .08 }); b.cyl(.06, .06, .5, 0, y, 0, GOLD); } else { b.sph(.3, 0, y + .28, 0, 0xcfe0ea); face(y + .3, .26, .6, 0x8fe0ff); } }
    if (th == 'cristal') { b.gem(0, .15, 0, big ? 1.2 : .9, big ? .36 : .26, { c: big ? 0x8a1f9a : 0xff2450 }); b.gem(.32, .15, .2, .4, .14, { rz: -.4, c: 0xb01c48 }); b.gem(-.3, .15, .24, .34, .13, { rz: .4, c: 0xb01c48 }); }
  } else if (k == 'loot') {
    b.box(1.3, .16, 1.3, 0, 0, 0, 0x8a8f98, { r: .05 }); b.box(.8, .5, .56, 0, .14, 0, WOOD, { r: .06 }); b.box(.84, .22, .6, 0, .6, 0, 0xb9773f, { r: .1 }); b.box(.86, .08, .62, 0, .56, 0, GOLD, { r: .02 }); b.box(.14, .18, .06, 0, .5, .3, GOLD, { r: .02 });
    b.cyl(.2, .2, .4, -.45, .14, .4, RED, { n: 10, grad: .5 }); b.box(.3, .1, .3, .45, .14, .42, TEAL, { r: .03 });
  } else { // muro
    const c = th == 'casino' ? 0xc49a3a : th == 'cristal' ? 0x9a1a44 : th == 'parl' ? 0xb8d2e2 : 0x7f8794; b.box(.94, .62, .94, 0, 0, 0, c, { r: .12 }); b.box(.7, .2, .7, 0, .58, 0, new T.Color(c).multiplyScalar(1.15).getHex(), { r: .08 });
  }
  return b.mesh();
}
export function simple(fn) { const b = new B(); fn(b); return b.mesh(); }
