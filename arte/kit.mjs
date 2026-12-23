// Lista de piezas de cada modelo. arte/hornear.py la convierte en modelos de Blender con texturas y luz horneada.
class V3 { set(c) { this.v = typeof c == 'number' ? c : c.v; return this; } }
export const shade = (c, k) => { const f = s => Math.max(0, Math.min(255, Math.round((c >> s & 255) * k))); return f(16) << 16 | f(8) << 8 | f(0); };
export class B {
  constructor() { this.o = []; }
  add(k, a, c, x, y, z, o = {}) { this.o.push({ k, a, c, p: [x, y, z], ...o }); return this; }
  box(w, h, d, x, y, z, c, o) { return this.add('box', [w, h, d], c, x, y, z, o); }
  cyl(a, b, h, x, y, z, c, o) { return this.add('cyl', [a, b, h], c, x, y, z, o); }
  cone(r, h, x, y, z, c, o) { return this.add('cone', [r, h], c, x, y, z, o); }
  sph(r, x, y, z, c, o) { return this.add('sph', [r], c, x, y, z, o); }
  dome(r, x, y, z, c, o) { return this.add('dome', [r], c, x, y, z, o); }
  tor(r, t, x, y, z, c, o) { return this.add('tor', [r, t], c, x, y, z, o); }
  arc(r, t, x, y, z, c, o) { return this.add('arc', [r, t], c, x, y, z, o); }
  roof(w, h, d, x, y, z, c, o) { return this.add('roof', [w, h, d], c, x, y, z, o); }
  gem(x, y, z, h, r, o = {}) { return this.add('gem', [h, r], o.c ?? 0xff1c48, x, y, z, { ...o, c: o.c ?? 0xff1c48 }); }
  leaf(r, x, y, z, c, o) { return this.add('leaf', [r], c, x, y, z, o); }
  tri(pts, c) { return this.add('tri', pts, c, 0, 0, 0); }
  // con dos hojas de contraventana, alféizar y luz dentro
  win(x, y, z, ry = 0, w = .34, h = .42, lit = 0xffc860, fr = 0xfff6e6, sh) {
    const s = Math.sin(ry), c = Math.cos(ry), at = (a, b) => [x + c * a + s * b, z - s * a + c * b];
    let q = at(0, 0); this.box(w + .12, h + .12, .08, q[0], y - .06, q[1], fr, { ry, r: .025 }); q = at(0, .035); this.box(w, h, .03, q[0], y, q[1], lit, { ry, r: 0, glow: 1 });
    q = at(0, .05); this.box(.03, h, .03, q[0], y, q[1], fr, { ry, r: 0 }); this.box(w, .03, .03, q[0], y + h * .55, q[1], fr, { ry, r: 0 }); q = at(0, .05); this.box(w + .22, .06, .16, q[0], y - .1, q[1], fr, { ry, r: .02 }); this.box(w + .18, .05, .11, q[0], y + h + .05, q[1], fr, { ry, r: .015 });
    if (sh) for (const e of [-1, 1]) { q = at(e * (w / 2 + .12), .02); this.box(.14, h + .06, .05, q[0], y - .03, q[1], sh, { ry, r: .015 }); for (let i = 0; i < 4; i++) { q = at(e * (w / 2 + .12), .05); this.box(.1, .035, .02, q[0], y + .03 + i * h / 4.3, q[1], shade(sh, .8), { ry, r: 0 }); } }
    return this;
  }
  flowers(x, y, z, w, ry = 0) { const s = Math.sin(ry), c = Math.cos(ry); this.box(w, .1, .14, x, y, z, 0x9a5b30, { ry, r: .02 }); const n = Math.round(w / .09); for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * .09; this.sph(.055, x + c * a, y + .12 + (i % 2) * .03, z - s * a, i % 3 ? [0xff5c7e, 0xffd05a, 0xfff4e2][i % 3] : 0x4f9a4a, { n: 7, m: 5 }); } return this; }
  lamp(x, z, h = 1.1) { this.cyl(.05, .075, .1, x, .16, z, 0x2f3a44); this.cyl(.025, .035, h, x, .2, z, 0x2f3a44); this.box(.15, .18, .15, x, h + .2, z, 0xffdf90, { r: .02, glow: 1 }); this.cone(.14, .11, x, h + .38, z, 0x2f3a44, { n: 4, flat: 1, ry: .785 }); return this; }
  bush(x, y, z, s, c = 0x5f9e4a) { this.leaf(.2 * s, x, y + .12 * s, z, c); this.leaf(.15 * s, x + .17 * s, y + .08 * s, z + .05 * s, c); this.leaf(.14 * s, x - .15 * s, y + .08 * s, z + .06 * s, c); return this; }
  mesh() { return this.o; }
}
