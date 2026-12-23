import { B, shade } from './kit.mjs';
const RED = 0xe8243f, WOOD = 0xa8683a, STONE = 0xc9c2b4, WHITE = 0xfff4e2, TEAL = 0x2fb6a3, DARK = 0x3a3140, GOLD = 0xffc545, BRICK = 0xc4573f, STEEL = 0xb9c8cf;

function pad(b, s, c = STONE) { // zócalo de losas
  b.box(s - .16, .13, s - .16, 0, 0, 0, shade(c, .8), { r: .05 }); const n = s * 2, k = (s - .26) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) b.box(k - .025, .1 + ((i * 7 + j * 5) % 3) * .008, k - .025, (i - (n - 1) / 2) * k, .08, (j - (n - 1) / 2) * k, shade(c, .93 + ((i * 5 + j * 3) % 5) * .035), { r: .03 });
}
function drop(b, x, y, z, s, o = {}) { b.sph(.3 * s, x, y, z, RED, { grad: .5, ...o }); b.cone(.262 * s, .5 * s, x, y + .13 * s, z, RED, { grad: .1, n: 12, ...o }); b.sph(.075 * s, x + .11 * s, y + .06 * s, z + .24 * s, 0xffd0d6, { glow: 1, ...o }); }
function trims(b, l, s) { if (l >= 2) { const q = s / 2 - .3; b.bush(-q + .3, .16, q - .05, .8); if (l >= 3) b.bush(q - .05, .16, -q + .3, .9); } // el nivel se nota: oro y cristales en las esquinas
  const k = s / 2 - .32;
  const cs = [[k, k], [-k, k], [k, -k], [-k, -k]];
  if (l >= 2) for (const [x, z] of cs) b.cyl(.11, .14, .3, x, .16, z, l >= 4 ? GOLD : 0x8a8272, { n: 8 });
  if (l >= 3) for (const [x, z] of cs) b.leaf(.15, x, .56, z, 0x5f9e4a);
  if (l >= 5) for (const [x, z] of cs) b.gem(x, .5, z, .22, .1);
}

export const BM = {
  torre(b, l) {
    b.cyl(1.15, 1.25, .16, 0, 0, 0, STONE, { n: 20 }); for (let i = 0; i < 4; i++) b.cyl(.78 - i * .05, .82 - i * .05, .42, 0, .14 + i * .42, 0, shade(0xb8ae9e, .92 + (i % 2) * .1), { n: 16, mat: 'brick' }); const y = 1.8 + l * .06; b.cyl(.62, .7, y - 1.6, 0, 1.6, 0, 0xb8ae9e, { n: 16, mat: 'brick' });
    b.cyl(.95, .8, .18, 0, y, 0, WOOD, { n: 16 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; b.box(.22, .28, .12, Math.cos(a) * .84, y + .16, Math.sin(a) * .84, i % 2 ? 0xa8683a : 0xb9773f, { ry: -a + 1.571, r: .02 }); }
    for (const [x, z] of [[.5, .5], [-.5, .5], [.5, -.5], [-.5, -.5]]) b.cyl(.05, .06, .95, x, y + .1, z, WOOD, { n: 8 }); b.cone(1.05, .75, 0, y + 1, 0, l >= 4 ? 0xc81e3c : 0x2f8f86, { n: 14 }); b.sph(.08, 0, y + 1.76, 0, GOLD); b.box(.26, .16, .02, .15, y + 1.86, 0, RED, { r: 0 }); b.cyl(.015, .015, .3, 0, y + 1.75, 0, DARK);
    b.cyl(.2, .26, .2, 0, y + .16, 0, DARK, { n: 12 }); b.box(.16, .16, .8, 0, y + .36, .2, STEEL, { r: .04 }); b.gem(0, y + .5, -.05, .16 + l * .02, .1); b.box(.36, .6, .08, 0, .16, .8, 0x5a3c1e, { r: .03 }); b.win(0, 1.05, .74, 0, .16, .3); b.bush(-.8, .14, .7, .8); b.bush(.85, .14, .5, .7); if (l >= 3) for (const s of [-1, 1]) b.box(.3, .5, .03, s * .5, .9, .55, RED, { ry: s * .75, r: .01 });
  },
  estacion(b, l) {
    pad(b, 3); b.box(1.9, .95, 1.1, -.2, .2, -.75, BRICK, { r: .05 }); b.box(2, .1, 1.2, -.2, 1.13, -.75, WHITE, { r: .02 }); b.roof(2.3, .7, 1.5, -.2, 1.2, -.75, 0x3f6d5a); b.win(-.85, .55, -.19, 0, .28, .38, 0xffc860, WHITE, 0x3f6d5a); b.win(.45, .55, -.19, 0, .28, .38, 0xffc860, WHITE, 0x3f6d5a); b.box(.4, .7, .06, -.2, .2, -.19, 0x5a3c1e, { r: .03 });
    b.box(2.6, .1, .7, 0, .2, .15, 0xd8cfbd, { r: .02 }); for (const x of [-1.1, 0, 1.1]) b.cyl(.04, .05, .95, x, .28, .4, 0x2f4a44, { n: 8 }); b.box(2.6, .06, .95, 0, 1.2, .2, 0x3f6d5a, { r: .02, rx: .12 });
    b.cyl(.2, .2, .07, -.2, 1.75, .02, WHITE, { rx: 1.571, n: 18 }); b.box(.02, .12, .02, -.2, 1.74, .07, DARK, { r: 0 }); b.box(.09, .02, .02, -.17, 1.74, .07, DARK, { r: 0 });
    for (const z of [.82, 1.16]) b.box(2.8, .05, .06, 0, .3, z, STEEL, { r: .01 }); for (let i = 0; i < 9; i++) b.box(.14, .06, .6, -1.25 + i * .31, .24, 1, WOOD, { r: .015 });
    // locomotora
    b.box(.55, .5, .46, -.75, .42, 1, 0xc02238, { r: .06 }); b.box(.62, .06, .54, -.75, .92, 1, 0x7a1424, { r: .02 }); b.cyl(.2, .2, .85, -.5, .62, 1, 0xc02238, { rz: -1.571, n: 18 }); b.cyl(.21, .21, .06, .3, .62, 1, DARK, { rz: -1.571, n: 18 }); b.cyl(.07, .05, .26, .15, .78, 1, DARK); b.sph(.06, .4, .66, 1, 0xfff0b8, { glow: 1 }); for (const x of [-.8, -.3, .15]) for (const z of [-.24, .24]) b.cyl(.13, .13, .05, x, .42, 1 + z + (z > 0 ? 0 : -.03), DARK, { rx: 1.571, n: 14 });
    b.box(.3, .22, .2, 1.05, .3, .2, 0x9a5b30, { r: .03 }); b.box(.24, .18, .18, 1.02, .52, .2, 0x3a6f9a, { r: .03 }); b.lamp(1.25, -.4, .9); trims(b, l, 3);
  },
  quirofano(b, l) {
    const P = [0, [WHITE, 0xb23a3f, 0xe9d6b6], [BRICK, 0x50606b, WHITE], [0xb4503c, 0x2f8f86, WHITE], [0xdfe9ec, 0x27707c, 0x8fb6c0], [0xe8b27a, 0xc65f36, 0xfff0d2], [0x4a2338, 0xd81f45, 0xffb8a0]][l];
    pad(b, 4, l == 6 ? 0x6b3a52 : STONE);
    const h = 1.15 + .22 * l;
    b.box(2.7, h, 2.3, 0, .2, -.15, P[0], { r: .1 });
    b.box(2.9, .16, 2.5, 0, .2 + h, -.15, P[2], { r: .05 });
    b.box(2.86, .16, 2.44, 0, .2, -.15, P[2], { r: .05 });
    for (const x of [-1.3, 1.3]) b.box(.2, h, .2, x, .2, .95, P[2], { r: .04 });
    // pórtico
    for (const x of [-.95, .95]) b.flowers(x, .5, 1.1, .5); b.flowers(1.45, .5, .35, .5, Math.PI / 2); b.lamp(-1.05, 1.62); b.lamp(1.05, 1.62); b.box(1.3, .14, .7, 0, .18, 1.3, 0xe4dccb); b.box(1.1, .12, .4, 0, .16, 1.62, 0xd8cfbd);
    for (const x of [-.5, .5]) b.cyl(.09, .1, 1, x, .3, 1.5, P[2]);
    b.roof(1.5, .46, .86, 0, 1.3, 1.3, P[1]); b.box(1.36, .1, .74, 0, 1.24, 1.3, P[2], { r: .03 });
    b.box(.62, .84, .08, 0, .28, 1.02, 0x3f5d63, { r: .03 }); b.box(.5, .7, .05, 0, .34, 1.06, 0xbff4ee, { r: 0, glow: 1 }); b.box(.05, .7, .07, 0, .34, 1.07, 0x3f5d63, { r: 0 });
    for (const x of [-.95, .95]) { b.win(x, .72, 1.02, 0, .34, .42, 0xffc860, 0xfff6e6, l < 4 ? P[1] : 0); if (l >= 3) b.win(x, 1.4, 1.02, 0, .34, .34); }
    for (const z of [-.75, .35]) { b.win(1.37, .72, z, Math.PI / 2); if (l >= 3) b.win(1.37, 1.4, z, Math.PI / 2, .34, .34); }
    const y = .36 + h;
    if (l == 1) { b.roof(3, .95, 2.6, 0, y - .04, -.15, P[1]); for (const s of [-1, 1]) { b.box(.44, .5, .5, s * .72, y + .16, .72, P[0], { r: .03 }); b.roof(.6, .3, .7, s * .72, y + .64, .74, P[1]); b.win(s * .72, y + .24, .98, 0, .2, .26); } b.box(.3, .8, .3, -.8, y + .25, -.6, BRICK); b.box(.4, .12, .4, -.8, y + 1.02, -.6, WHITE); drop(b, 0, y + 1.35, .5, .9); b.cyl(.04, .04, .5, 0, y + .75, .5, DARK); }
    else {
      b.cyl(1.02, 1.1, .3, 0, y, -.15, P[2], { n: 24 }); for (let i = 0; i < 12; i++) b.box(.12, .22, .06, Math.cos(i / 6 * Math.PI) * 1.07, y + .03, -.15 + Math.sin(i / 6 * Math.PI) * 1.07, shade(P[2], .86), { ry: -i / 6 * Math.PI + Math.PI / 2, r: .015 }); for (const [cx, cz] of [[-1.3, .95], [1.3, .95], [-1.3, -1.25], [1.3, -1.25]]) { b.box(.26, .2, .26, cx, y, cz, P[2], { r: .03 }); b.sph(.12, cx, y + .3, cz, l >= 4 ? GOLD : P[1]); }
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
    b.box(.42, .3, .42, 1.05, .2, -1.05, 0xb9773f, { r: .03 }); b.box(.34, .26, .34, 1.02, .5, -1.02, 0xd8ecee, { r: .03, ry: .3 }); b.tor(.13, .03, .55, .24, 1.18, 0x9c1c30, { rx: Math.PI / 2 }); b.tor(.13, .03, .55, .3, 1.18, 0x9c1c30, { rx: Math.PI / 2 });
    b.cyl(.06, .06, 1.7, -1.05, .2, .95, STEEL, { n: 8 }); b.box(.5, .06, .06, -1.05, 1.86, .95, STEEL, { r: .02 });
    b.box(.34, .46, .16, -.88, 1.36, .95, 0xc9142f, { r: .08 }); b.box(.2, .18, .02, -.88, 1.5, 1.04, WHITE, { r: 0 }); b.cyl(.02, .02, .7, -.88, .66, .95, 0xff6d80, { n: 6 });
    drop(b, 1, .58, 1, .75);
    trims(b, l, 3);
  },
  taller(b, l) { // aula de anatomía: el cerebro en su frasco
    pad(b, 3); const h = 1 + .12 * l;
    b.box(1.75, h, 1.35, -.45, .2, -.6, 0x7fb8ae, { r: .05 }); b.box(1.85, .1, 1.45, -.45, .2 + h, -.6, WHITE, { r: .03 }); b.roof(2.1, .7, 1.75, -.45, .28 + h, -.6, 0x2c6f78); b.win(-.95, .6, .08, 0, .34, .42, 0xffc860, WHITE, 0x2c6f78); b.win(.43, .6, -.6, 1.571, .34, .42, 0xffc860, WHITE, 0x2c6f78); b.box(.4, .74, .07, -.2, .22, .08, 0x5a3c1e, { r: .03 }); b.box(.6, .07, .3, -.2, 1.02, .2, 0x2c6f78, { rx: .25, r: .02 }); b.flowers(-.95, .4, .16, .5);
    b.box(.7, .34, .04, -.45, .5 + h, .2, 0x2f5d50, { r: .02 }); b.box(.78, .42, .03, -.45, .46 + h, .19, WOOD, { r: .02 }); b.arc(.08, .01, -.55, .6 + h, .23, WHITE, {}); b.box(.2, .02, .02, -.35, .66 + h, .23, WHITE, { r: 0 }); b.box(.14, .02, .02, -.35, .6 + h, .23, WHITE, { r: 0 });
    // el frasco
    const y = .3 + (l >= 3 ? .1 : 0), k = 1 + l * .05; b.cyl(.58 * k, .64 * k, y - .1, .78, .2, .72, l >= 4 ? GOLD : 0x8a5a3c, { n: 22 }); b.cyl(.48 * k, .48 * k, .95 * k, .78, y + .1, .72, 0x8fe0c0, { n: 26, glass: 1 }); b.cyl(.5 * k, .5 * k, .14, .78, y + .1 + .95 * k, .72, DARK, { n: 22 }); b.sph(.1, .78, y + .32 + .95 * k, .72, l >= 4 ? GOLD : STEEL);
    const by = y + .1 + .5 * k; for (const q of [-1, 1]) { b.sph(.2 * k, .78 + q * .11 * k, by, .74, 0xff9fae, { brain: 1, sz: 1.35, sy: .95 }); } b.sph(.1 * k, .78, by - .2 * k, .62, 0xf08a9c, { brain: 1 }); b.cyl(.04, .03, .2 * k, .78, by - .4 * k, .68, 0xf0a0a8);
    // esqueleto de clase y libros
    b.cyl(.02, .02, 1, -1.15, .2, .85, STEEL, { n: 6 }); b.sph(.12, -1.15, 1.14, .88, 0xf6efdc); b.box(.1, .06, .08, -1.15, 1, .92, 0xf6efdc, { r: .02 }); for (const q of [-1, 1]) b.sph(.03, -1.15 + q * .045, 1.15, .985, DARK); b.cyl(.018, .018, .36, -1.15, .64, .87, 0xf6efdc, { n: 6 }); for (let i = 0; i < 4; i++) b.tor(.1 - Math.abs(i - 1.5) * .012, .013, -1.15, .74 + i * .06, .88, 0xf6efdc, { rx: 1.571, sy: .7 }); for (const q of [-1, 1]) { b.cyl(.014, .014, .34, -1.15 + q * .14, .55, .88, 0xf6efdc, { n: 6 }); b.cyl(.016, .016, .4, -1.15 + q * .06, .24, .88, 0xf6efdc, { n: 6 }); }
    for (let i = 0; i < 2 + l; i++) b.box(.36, .08, .27, -.45, .2 + i * .08, 1.12, [0xd6455a, 0x3a8f8a, 0xe8b04a, 0x4a6fa8][i % 4], { r: .015, ry: (i * 1.7) % .7 - .3 }); trims(b, l, 3);
  },
  biblio(b, l) {
    pad(b, 3);
    const h = 1.1 + .16 * l;
    b.box(2.1, h, 1.7, 0, .2, -.2, 0xf2dcb3, { r: .06 }); b.box(2.3, .14, 1.9, 0, .2 + h, -.2, 0x7a3b2a, { r: .04 });
    b.roof(2.5, .85, 2.1, 0, .32 + h, -.2, 0x8d2f3a); b.box(1.5, .06, .4, 0, .2, .98, 0xe4dccb, { r: .02 }); b.box(1.8, .06, .3, 0, .16, 1.14, 0xd8cfbd, { r: .02 }); b.lamp(-1.2, .85); b.box(.24, .6, .24, -.8, .8 + h, -.7, BRICK, { r: .02 }); b.box(.3, .08, .3, -.8, 1.38 + h, -.7, WHITE, { r: .02 });
    for (const x of [-.9, -.3, .3, .9]) b.cyl(.1, .12, h, x, .2, .78, WHITE, { n: 10 });
    b.box(2.1, .12, .3, 0, .16 + h, .78, WHITE, { r: .03 });
    b.box(.46, .8, .08, 0, .22, .66, 0x6d3520, { r: .03 }); b.win(-.6, .7, .64, 0, .28, .5); b.win(.6, .7, .64, 0, .28, .5); b.win(1.06, .7, -.2, Math.PI / 2, .4, .5);
    const cs = [0xd6455a, 0x3a8f8a, 0xe8b04a, 0x4a6fa8, 0xf0e2c8, 0x9a5aa0];
    for (let i = 0; i < 2 + l; i++) b.box(.5 - (i % 3) * .05, .13, .38, 1.05, .2 + i * .13, 1.05, cs[i % 6], { r: .02, ry: (i * 1.7) % .7 - .3 });
    for (let i = 0; i < 3; i++) b.box(.42, .12, .32, -1.05, .2 + i * .12, 1.08, cs[(i + 2) % 6], { r: .02, ry: .4 - i * .3 });
    for (const q of [-1, 1]) b.box(.34, .3, .05, q * .17, .46 + h, .9, 0xfff3dc, { r: .02, ry: q * .18 }); b.box(.05, .34, .07, 0, .44 + h, .9, 0x7a3b2a, { r: .01 });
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
    b.box(2.34, .03, 2.04, 0, .55, -.1, 0xb6cccc, { r: 0 }); b.box(.5, .5, .06, -.82, .26, .95, 0x74888e, { r: .03 }); for (let i = 0; i < 4; i++) b.box(.4, .04, .04, -.82, .34 + i * .1, .98, 0x4c5e64, { r: 0 }); b.cyl(.09, .09, .3, .8, .26, .96, RED, { n: 10 }); b.cyl(.05, .07, .08, .8, .56, .96, 0x23343c); b.lamp(-1.2, 1.2);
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
    for (let i = 0; i < 5; i++) b.tor(.3 + i * .05, .022, -.7 + i * .35, .2, .05, i % 2 ? 0xff4a6c : 0x2a2436, { rx: 1.57, sx: 1.4 }); b.box(.4, .08, .34, .95, .2, 1.02, 0x8d2f3a, { ry: .4, r: .02 }); b.box(.36, .07, .3, .97, .28, 1, 0x3a6f6a, { ry: .1, r: .02 }); b.box(1.1, .5, .5, 0, .2, .55, 0x7a4630, { r: .04 }); for (const s of [-1, 1]) b.box(.42, .34, .03, s * .27, .28, .81, 0x9a5b3c, { r: .02 }), b.sph(.025, s * .27, .45, .84, GOLD); b.box(1.2, .08, .6, 0, .7, .55, 0x9a5b3c, { r: .03 });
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
    const H = 1.75 + .08 * l, sail = (pts, c) => { b.tri(pts.map(p => [p[0], p[1], -.35]), c); };
    sail([[.06, .75, 0], [.06, .75 + H, 0], [-.95, .75, 0]], 0xfff8ea); sail([[.18, .75, 0], [1.0, .62, 0], [.18, .5 + H, 0]], RED);
    b.box(.34, .22, .03, .28, 2.36 + .08 * l, -.35, DARK, { r: 0 }); b.sph(.06, .28, 2.49 + .08 * l, -.32, WHITE, { n: 7, m: 5 });
    b.tor(.12, .03, -.4, .43, .75, 0xe8dcc0, { rx: 1.57 }); b.tor(.1, .03, -.4, .48, .75, 0xe8dcc0, { rx: 1.57 }); b.tor(.13, .045, 0, .62, -.03, 0xff5a4a, { }); b.cyl(.2, .22, .4, 1.05, .4, .95, 0x9a5b30, { n: 12 }); b.tor(.21, .03, 1.05, .6, .95, GOLD, { rx: Math.PI / 2 }); if (l > 2) b.box(.5, .32, .34, -1, .4, 1.1, 0x9a5b30, { r: .05 }), b.box(.12, .12, .04, -1, .56, 1.29, GOLD, { r: 0 });
  },
  roger(b, l) {
    pad(b, 3);
    const h = 1 + .12 * l;
    b.box(1.7, h, 1.5, -.35, .2, -.35, 0x8fae7a, { r: .07 }); b.box(1.86, .12, 1.66, -.35, .2 + h, -.35, WHITE, { r: .04 }); b.cone(1.25, .75, -.35, .3 + h, -.35, 0x3d6b4f, { n: 4, ry: Math.PI / 4, flat: 1 });
    b.win(-.75, .62, .42, 0, .34, .42, 0xffc860, 0xfff6e6, 0x3d6b4f); b.flowers(-.75, .4, .5, .5); b.box(.44, .74, .08, .05, .22, .42, 0x5a3c1e, { r: .03 }); b.box(.56, .06, .26, .05, .98, .5, 0x3d6b4f, { r: .02, rx: .3 }); b.bush(-1.15, .16, .5, .9); b.win(.52, .62, -.4, Math.PI / 2, .4);
    b.sph(.36, .85, .4, .8, 0x2fa866, { n: 7, m: 5, grad: .5 }); b.sph(.22, 1.12, .3, .35, 0x9a8f86, { n: 6, m: 4 }); b.gem(.6, .3, 1.1, .24, .12, { rz: .3 }); b.gem(1.1, .2, 1.1, .2, .09);
    b.tor(.34, .06, -1, 1.35, .9, 0x5a3c1e, {}); b.cyl(.05, .06, .85, -1, .2, .9, 0x5a3c1e, { n: 8 }); b.cyl(.31, .31, .03, -1, 1.35, .9, 0xc8f3f5, { rx: Math.PI / 2, glow: 1, n: 16 });
    trims(b, l, 3);
  },
  pinky(b, l) {
    pad(b, 3);
    const h = 1.05 + .1 * l;
    b.box(2.2, h, 1.6, 0, .2, -.4, 0xff9db0, { r: .08 }); b.box(2.36, .14, 1.76, 0, .2 + h, -.4, WHITE, { r: .04 });
    for (let i = 0; i < 7; i++) b.box(.34, .05, .62, -1.02 + i * .34, .98, .62, i % 2 ? WHITE : RED, { r: 0, rx: .5 });
    b.box(1.3, .6, .06, -.35, .37, .4, WHITE, { r: .02 }); b.box(1.2, .5, .06, -.35, .42, .42, 0xffc860, { r: 0, glow: 1 }); for (const q of [-.65, -.05]) b.box(.03, .5, .03, -.35 + q + .3, .42, .46, WHITE, { r: 0 }); b.win(1.13, .62, -.4, Math.PI / 2, .5, .4, 0xffc860, WHITE); b.lamp(-1.25, 1.25, .9); b.box(.44, .74, .08, .68, .22, .42, 0x7a2b3c, { r: .03 });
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
    b.box(.7, .1, .4, -.1, .18, .78, 0xe4dccb, { r: .02 }); b.bush(-.85, .16, .85, .8); b.bush(.7, .16, .9, .7); b.lamp(1.15, 1.1); for (let i = 1; i <= f; i++) b.box(1.96, .06, 1.66, -.1, .14 + i * .7, -.25, 0xe8d8bc, { r: .02 }); b.box(.4, .68, .08, -.1, .22, .57, 0x2f5d58, { r: .03 }); b.box(.8, .1, .34, -.1, .94, .7, 0x2f5d58, { r: .03 });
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
    b.lamp(-.85, .95, .7); b.box(.5, .3, .1, 1, .5, 1.25, 0xb9773f, { r: .02 }); b.cyl(.03, .03, .5, 1, .12, 1.2, WOOD); b.sph(.22, -1.1, .18, .85, 0xdcb893, { n: 6, m: 4, flat: 1 }); b.gem(0, .2, .6, .24, .1); b.gem(.2, .15, .62, .14, .07, { rz: -.3 });
    for (const s of [-.2, .2]) b.box(.05, .05, 1, s, .14, 1, 0x6b6f76, { r: 0 }); for (let i = 0; i < 4; i++) b.box(.6, .04, .1, 0, .12, .65 + i * .24, 0x7a4a28, { r: 0 });
    b.box(.56, .3, .46, 0, .26, 1.1, 0x7d8b90, { r: .05 }); for (let i = 0; i < 2 + l; i++) b.gem(-.15 + (i % 3) * .15, .44, 1 + (i % 2) * .16, .1, .07, { rz: i - 1.5 });
    for (let i = 0; i < l; i++) b.gem(-1.1 + i * .32, .7 + (i % 2) * .3, -.1 - (i % 3) * .15, .26, .1, { rz: .5 - i * .2, rx: .4 });
    b.cyl(.12, .14, .8, 1.15, .12, .9, 0x4f9a55, { n: 8 }); b.box(.28, .1, .1, 1.28, .46, .9, 0x4f9a55, { r: .04 }); b.box(.1, .3, .1, 1.4, .46, .9, 0x4f9a55, { r: .04 });
  },
};

export function tree(b, x, y, z, s, c = 0x5f9e4a) {
  b.cyl(.075 * s, .13 * s, .62 * s, x, y, z, 0x7a4a2c, { n: 9 }); for (const a of [.4, 2.5, 4.6]) b.cone(.07 * s, .2 * s, x + Math.cos(a) * .1 * s, y - .02, z + Math.sin(a) * .1 * s, 0x6b4028, { n: 6, rz: -Math.cos(a) * .7, rx: Math.sin(a) * .7 });
  b.leaf(.44 * s, x, y + .92 * s, z, c); b.leaf(.3 * s, x + .3 * s, y + .72 * s, z + .16 * s, shade(c, .95)); b.leaf(.3 * s, x - .28 * s, y + .74 * s, z + .1 * s, shade(c, .9)); b.leaf(.27 * s, x + .02 * s, y + .7 * s, z - .28 * s, shade(c, .85));
}
function pine(b, x, z, s, c = 0x2f6b4c) { b.cyl(.07 * s, .11 * s, .4 * s, x, 0, z, 0x6b4028, { n: 8 }); for (let i = 0; i < 4; i++) b.cone((.56 - i * .115) * s, .56 * s, x, (.26 + i * .3) * s, z, shade(c, .85 + i * .08), { n: 9, frond: 1 }); }
function cactus(b, x, z, s) { const c = 0x4f9a55; b.cyl(.14 * s, .16 * s, 1.1 * s, x, 0, z, c, { n: 8 }); b.sph(.14 * s, x, 1.1 * s, z, c, { n: 8, m: 5 }); b.box(.4 * s, .13 * s, .13 * s, x + .2 * s, .5 * s, z, c, { r: .05 }); b.cyl(.07 * s, .07 * s, .4 * s, x + .37 * s, .5 * s, z, c, { n: 7 }); b.box(.34 * s, .12 * s, .12 * s, x - .18 * s, .36 * s, z, c, { r: .05 }); b.cyl(.065 * s, .065 * s, .34 * s, x - .33 * s, .36 * s, z, c, { n: 7 }); }
function mesa(b, x, z, w, h) { b.cyl(w * .8, w, h * .5, x, 0, z, 0xc65f36, { n: 9, flat: 1 }); b.cyl(w * .66, w * .72, h * .3, x, h * .5, z, 0xe08a4c, { n: 9, flat: 1 }); b.cyl(w * .6, w * .68, h * .2, x, h * .8, z, 0xb54e30, { n: 9, flat: 1 }); }
function tower(b, x, z, w, h, c, lit) { b.box(w, h, w, x, 0, z, c, { r: .05, grad: .4 }); const n = Math.floor(h / .8), m = Math.floor(w / .55); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = (j - (m - 1) / 2) * .5; if ((i * 7 + j * 5 + (x * 3 | 0)) % 3) { b.box(.24, .36, .04, x + o, .5 + i * .8, z + w / 2, lit, { r: 0, glow: 1 }); b.box(.04, .36, .24, x + w / 2, .5 + i * .8, z + o, lit, { r: 0, glow: 1 }); } } }

export function scaffold(s) { const b = new B(), k = s / 2 - .3; b.box(s - .2, .12, s - .2, 0, 0, 0, 0xc9a878, { r: .04 }); for (const [x, z] of [[k, k], [-k, k], [k, -k], [-k, -k]]) b.box(.12, 1.9, .12, x, 0, z, 0xb9773f, { r: .02 }); for (const y of [.8, 1.6]) for (const q of [-1, 1]) { b.box(s - .4, .1, .1, 0, y, q * k, 0xd89a54, { r: .02 }); b.box(.1, .1, s - .4, q * k, y, 0, 0xd89a54, { r: .02 }); } b.box(s * .5, .4, s * .5, 0, .1, 0, BRICK, { r: .03 }); b.box(s * .4, .3, s * .3, .1, .5, 0, 0xd2694c, { r: .03 }); return b.mesh(); }

function cloud(b, x, y, z, s, c) { const id = 'n' + b.o.length; for (const [a, h, d, r] of [[0, 0, 0, .55], [.5, -.05, .1, .4], [-.5, -.08, .05, .42], [.2, .22, -.1, .4], [-.25, .2, .1, .36], [.1, -.05, .35, .36]]) b.sph(r * s, x + a * s, y + h * s, z + d * s, c, { blob: id }); }
export function enemy(k, th) {
  const AL = th == 'aldea';
  const b = new B();
  const face = (y, z, s, c = 0xffe14a) => { for (const q of [-1, 1]) { b.sph(.1 * s, q * .2 * s, y, z, c, { glow: 1, n: 8, m: 6, sy: 1.1 }); b.box(.26 * s, .07 * s, .08, q * .21 * s, y + .1 * s, z + .02, 0x1c1822, { r: 0, rz: q * .45 }); } b.box(.3 * s, .06 * s, .05, 0, y - .2 * s, z + .02, 0x1c1822, { r: 0 }); };
  if (k == 'core') {
    b.cyl(1.5, 1.65, .3, 0, 0, 0, th == 'cristal' ? 0x5a2844 : 0x8a8f98, { n: 16 });
    if (th == 'nube') { b.cyl(.5, .8, .9, 0, .3, 0, 0x6b7280, { n: 9, flat: 1 }); cloud(b, 0, 1.85, 0, 1.75, 0x5f6a84); face(1.85, .98, 1.5); }
    if (th == 'casino') { b.box(2.3, 1.7, 1.9, 0, .3, -.1, 0x5a1a34, { r: .1 }); b.box(2.5, .2, 2.1, 0, 1.95, -.1, GOLD, { r: .05 }); b.box(1.9, .6, .2, 0, 2.15, .5, 0x2a1020, { r: .05 }); for (let i = 0; i < 9; i++) b.sph(.06, -.85 + i * .21, 2.68, .62, i % 2 ? 0xffe14a : 0xff5c7e, { glow: 1, n: 6, m: 5 }); b.cyl(.2, .2, .1, -.4, 2.42, .6, GOLD, { rx: Math.PI / 2, glow: 1 }); b.box(.6, .12, .06, .3, 2.45, .62, GOLD, { r: 0, glow: 1 }); b.box(.7, 1.05, .1, 0, .3, .88, 0x1c1018, { r: .04 }); b.box(.3, .16, .04, 0, 1, .94, 0xffb13a, { r: 0, glow: 1 }); for (const s of [-1, 1]) b.win(s * .8, .8, .87, 0, .32, .5, 0xff6a5a, GOLD); }
    if (th == 'parl') { for (let i = 0; i < 3; i++) b.cyl(1.4 - i * .22, 1.45 - i * .22, .2, 0, .3 + i * .2, 0, 0xcfe0ea, { n: 18 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; b.cyl(.12, .14, 1.4, Math.cos(a) * .82, .9, Math.sin(a) * .82, 0xf4f8fa, { n: 9 }); } b.cyl(1.05, 1.05, .16, 0, 2.3, 0, 0x8fc6e6, { n: 18 }); b.dome(.95, 0, 2.44, 0, 0x5aa0cc); b.sph(.14, 0, 3.5, 0, GOLD); b.box(.6, .5, .4, 0, .9, .1, 0x7a4630, { r: .04 }); b.box(.4, .16, .16, 0, 1.45, .12, 0x9a5b3c, { r: .04, rz: .4 }); }
    if (AL) { b.box(2.1, 1.3, 1.8, 0, .3, 0, 0xd8c4e4, { r: .06 }); b.box(2.3, .12, 2, 0, 1.58, 0, WHITE, { r: .03 }); b.roof(2.5, .95, 2.2, 0, 1.68, 0, 0x6a4a9a); b.box(.5, .8, .08, 0, .3, .92, 0x4a3066, { r: .03 }); for (const q of [-.65, .65]) b.win(q, .85, .92, 0, .3, .4, 0xffc860, WHITE, 0x6a4a9a); b.win(1.07, .85, 0, 1.571, .3, .4, 0xffc860, WHITE, 0x6a4a9a); b.cyl(.03, .03, 1, .9, 2.2, -.6, DARK); b.box(.5, .32, .03, 1.15, 2.85, -.6, 0x6a4a9a, { r: .01 }); b.box(.3, .7, .3, -.7, 2, -.5, BRICK, { r: .02 }); b.lamp(-1.1, 1.1); b.lamp(1.1, 1.1); }
    if (th == 'cristal') { b.gem(0, .2, 0, 1.9, .62); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; b.gem(Math.cos(a) * .95, .2, Math.sin(a) * .95, .7 + (i % 2) * .4, .24, { rz: -Math.cos(a) * .4, rx: Math.sin(a) * .4 }); } }
  } else if (k == 'tw' || k == 'mort') {
    const big = k == 'mort';
    b.cyl(.62, .74, .24, 0, 0, 0, th == 'cristal' ? 0x5a2844 : 0x8a8f98, { n: 12 });
    if (th == 'nube') { b.cyl(.2, .4, 1.1, 0, .2, 0, 0x6b7280, { n: 7, flat: 1 }); cloud(b, 0, 1.6, 0, big ? .95 : .72, big ? 0x46506c : 0x7f8aa6); face(1.6, big ? .56 : .42, big ? .9 : .7); if (big) b.box(.12, .5, .06, .05, .75, .25, 0xffe14a, { glow: 1, r: 0, rz: .3 }); }
    if (th == 'casino') { if (big) { b.cyl(.55, .55, .5, 0, .2, 0, 0x2a7a4a, { n: 14 }); b.cyl(.5, .5, .1, 0, .7, 0, 0x37a060, { n: 14 }); for (let i = 0; i < 5; i++) b.cyl(.13, .13, .24, Math.cos(i * 1.25) * .28, .8, Math.sin(i * 1.25) * .28, [RED, GOLD, WHITE, 0x3f93b0, DARK][i], { n: 9 }); } else { b.box(.86, 1.35, .62, 0, .2, 0, 0xc4203c, { r: .1 }); b.box(.66, .36, .06, 0, .92, .3, 0xfff4e2, { r: 0, glow: 1 }); for (let i = -1; i < 2; i++) b.sph(.085, i * .2, 1.1, .34, [RED, GOLD, 0x2fa866][i + 1], { n: 7, m: 6 }); b.box(.7, .2, .5, 0, 1.5, 0, GOLD, { r: .05 }); b.box(.5, .12, .2, 0, .5, .32, 0x4a1020, { r: .02 }); b.box(.07, .5, .07, .52, .9, 0, STEEL, { r: .02 }); b.sph(.11, .52, 1.42, 0, GOLD); } }
    if (th == 'parl') { b.cyl(.34, .4, 1 + (big ? .3 : 0), 0, .2, 0, 0xf4f8fa, { n: 10 }); b.box(.86, .14, .86, 0, 1.2 + (big ? .3 : 0), 0, 0x8fc6e6, { r: .04 }); const y = 1.34 + (big ? .3 : 0); if (big) { b.box(.8, .36, .36, 0, y + .18, 0, 0x9a5b3c, { r: .08 }); b.cyl(.06, .06, .5, 0, y, 0, GOLD); } else { b.sph(.3, 0, y + .28, 0, 0xcfe0ea); face(y + .3, .26, .6, 0x8fe0ff); } }
    if (AL) { b.cyl(.36, .44, 1.1, 0, .2, 0, 0xb8ae9e, { n: 14, mat: 'brick' }); b.cyl(.52, .42, .16, 0, 1.3, 0, WOOD, { n: 14 }); for (let i = 0; i < 7; i++) b.box(.16, .2, .1, Math.cos(i * .898) * .46, 1.44, Math.sin(i * .898) * .46, 0xb8ae9e, { ry: -i * .898 + 1.571, r: .02 }); if (big) { b.cyl(.24, .3, .5, 0, 1.45, 0, 0x4a4652, { rx: .5, n: 14 }); b.tor(.24, .05, 0, 1.88, .24, 0x6a6674, { rx: 2.07 }); } else { b.box(.14, .14, .7, 0, 1.6, .15, 0x4a4652, { r: .04 }); b.sph(.16, 0, 1.6, -.1, 0x6a4a9a); } }
    if (th == 'cristal') { b.gem(0, .15, 0, big ? 1.2 : .9, big ? .36 : .26, { c: big ? 0x8a1f9a : 0xff2450 }); b.gem(.32, .15, .2, .4, .14, { rz: -.4, c: 0xb01c48 }); b.gem(-.3, .15, .24, .34, .13, { rz: .4, c: 0xb01c48 }); }
  } else if (k == 'loot') {
    b.box(1.3, .16, 1.3, 0, 0, 0, 0x8a8f98, { r: .05 }); b.box(.8, .5, .56, 0, .14, 0, WOOD, { r: .06 }); b.box(.84, .22, .6, 0, .6, 0, 0xb9773f, { r: .1 }); b.box(.86, .08, .62, 0, .56, 0, GOLD, { r: .02 }); b.box(.14, .18, .06, 0, .5, .3, GOLD, { r: .02 });
    b.cyl(.2, .2, .4, -.45, .14, .4, RED, { n: 10, grad: .5 }); b.box(.3, .1, .3, .45, .14, .42, TEAL, { r: .03 });
  } else { // muro
    const c = th == 'casino' ? 0xc49a3a : th == 'cristal' ? 0x9a1a44 : th == 'parl' ? 0xb8d2e2 : AL ? 0xa89a88 : 0x7f8794; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) b.box(.45, .3, .45, (i - .5) * .46 + (k ? .02 : 0), k * .3, (j - .5) * .46, shade(c, .9 + ((i + j * 2 + k * 3) % 4) * .06), { r: .06 }); b.box(.8, .12, .8, 0, .6, 0, shade(c, 1.12), { r: .05 }); if (th == 'cristal') b.gem(0, .68, 0, .16, .12);
  }
  return b.mesh();
}

export function props(S) {
  const cols = { r: [0x5f9e4a, 0x74b04c, 0xb8463a], o: [0xe8862f, 0xf2b03a, 0xc84a2c], n: [0x3f7488, 0x356a80], b: [0x86a04c, 0xa89a48] }; for (const k in cols) cols[k].forEach((c, i) => S(`p_arbol_${k}${i}`, b => tree(b, 0, 0, 0, 1, c), { px: 512 }));
  S('p_pino0', b => pine(b, 0, 0, 1), { px: 512 }); S('p_pino1', b => pine(b, 0, 0, 1, 0x5f8a56), { px: 512 }); S('p_cactus', b => { cactus(b, 0, 0, 1); b.sph(.07, .37, .92, 0, 0xff8fa8); }, { px: 256 });
  S('p_roca0', b => { b.sph(.5, 0, .2, 0, 0xc98a5a, { rock: 1 }); b.sph(.28, .42, .1, .2, 0xbd7f50, { rock: 1 }); }, { px: 256 }); S('p_roca1', b => { b.sph(.5, 0, .2, 0, 0x9a96a0, { rock: 1 }); b.sph(.26, -.4, .1, .22, 0x8a8690, { rock: 1 }); }, { px: 256 }); S('p_roca2', b => b.sph(.6, 0, .15, 0, 0x5a2844, { rock: 1 }), { px: 256 });
  S('p_gema0', b => { b.gem(0, -.1, 0, 1, .3); b.gem(.3, -.1, .1, .5, .16, { rz: -.4 }); b.gem(-.26, -.1, .16, .4, .14, { rz: .4 }); }, { px: 512 }); S('p_gema1', b => { b.gem(0, -.1, 0, 1, .3, { c: 0xa01848 }); b.gem(.3, -.1, .1, .5, .16, { rz: -.4, c: 0xa01848 }); }, { px: 512 }); S('p_gema', b => b.gem(0, 0, 0, .9, .42), { px: 256, nog: 1 });
  S('p_mesa0', b => mesa(b, 0, 0, 5, 8), { px: 1024 }); S('p_mesa1', b => mesa(b, 0, 0, 5, 5.5), { px: 1024 }); S('p_farola', b => { b.cyl(.14, .18, .18, 0, 0, 0, 0x2f3a44); b.cyl(.05, .07, 2.2, 0, .15, 0, 0x2f3a44, { n: 10 }); b.tor(.12, .025, 0, 2.2, 0, 0x2f3a44, { rx: 1.571 }); b.sph(.2, 0, 2.5, 0, 0xfff0b8, { glow: 1 }); b.cone(.2, .16, 0, 2.66, 0, 0x2f3a44); }, { px: 256 });
  const tw = (n, c, lit, h, st) => S(n, b => { b.box(2.8, h, 2.8, 0, 0, 0, c, { r: .04, mat: st ? 'brick' : 'plaster' }); b.box(3, .22, 3, 0, h, 0, shade(c, 1.15), { r: .04 }); b.box(3, .18, 3, 0, .9, 0, shade(c, 1.2), { r: .04 }); for (let i = 0; i < Math.floor((h - 1.2) / .82); i++) for (let j = -2; j < 3; j++) { const o = (i * 7 + j * 5 + 20) % 3, L = o ? lit : 0x46607a; for (const [x, z, ry] of [[j * .5, 1.41, 0], [1.41, j * .5, 1.571]]) { b.box(ry ? .06 : .36, .52, ry ? .36 : .06, x, 1.3 + i * .82, z, shade(c, 1.25), { r: .01 }); b.box(ry ? .06 : .26, .42, ry ? .26 : .06, x + (ry ? .02 : 0), 1.35 + i * .82, z + (ry ? 0 : .02), L, { r: 0, glow: o ? 1 : 0 }); } } if (st) { for (const x of [-.3, .3]) for (const z of [-.3, .3]) b.cyl(.04, .04, .6, x, h + .2, z, 0x3a3140, { n: 6 }); b.cyl(.55, .58, .9, 0, h + .75, 0, 0xa8683a, { n: 14 }); b.cone(.66, .5, 0, h + 1.65, 0, 0x6d4a34, { n: 14 }); } else { b.box(.9, .6, .9, .5, h + .2, -.4, shade(c, .9), { r: .03 }); b.box(.7, .4, .5, -.7, h + .2, .5, 0x8a98a0, { r: .03 }); b.cyl(.03, .03, 1.4, -.9, h + .2, -.8, 0x3a3140, { n: 6 }); } }, { px: 1024 });
  tw('p_casa0', 0xb4604a, 0xffd890, 7, 1); tw('p_casa1', 0xc8b89c, 0xffd890, 10); tw('p_casa2', 0x9aa8b0, 0xffd890, 12); tw('p_casan0', 0x4a4a78, 0xffc860, 8, 1); tw('p_casan1', 0x3a4a78, 0xffc860, 11);
  S('p_abuelos', b => { b.box(4.4, 2, 2.6, 0, 0, 0, WHITE, { r: .05 }); b.roof(5, 1.5, 3.2, 0, 2, 0, 0x8a5a48); for (let i = 0; i < 4; i++) { b.win(2.22, .6, -.95 + i * .64, 1.571, .3, .5, 0xffc860, WHITE, 0x3f7d6a); if (i < 3) b.win(-1.4 + i * 1.4, .6, 1.32, 0, .34, .5, 0xffc860, WHITE, 0x3f7d6a); } b.box(.5, 1.5, .5, -1.2, 2.4, -.5, BRICK, { r: .03 }); b.box(1.6, .1, .9, 0, 0, 1.7, 0xd8cfbd); b.bush(1.8, 0, 1.6, 2); b.bush(-1.8, 0, 1.6, 2); }, { px: 1024 });
  S('p_velero', b => { b.sph(.8, 0, .16, 0, 0xffffff, { sx: 1.9, sy: .5, sz: .62 }); b.box(2.2, .1, .8, 0, .34, 0, 0xc67a44, { r: .04 }); b.cyl(.04, .05, 3, .1, .3, 0, 0x8a5a30, { n: 8 }); b.tri([[.06, .7, 0], [.06, 3.1, 0], [-1.3, .7, 0]], 0xfff8ea); b.tri([[.18, .7, 0], [1.3, .5, 0], [.18, 2.8, 0]], 0xe8243f); }, { px: 512 });
  S('p_nube', b => { cloud(b, 0, 0, 0, 1.1, 0x9aa6c4); for (const q of [-1, 1]) { b.sph(.1, q * .2, .05, .62, 0xffe14a, { eye: 1 }); b.sph(.045, q * .19, .04, .7, 0x1c1822, { eye: 1 }); b.box(.24, .06, .06, q * .21, .16, .64, 0x3a4058, { r: .02, rz: q * .4 }); } b.arc(.1, .02, 0, -.2, .64, 0x3a4058, {}); }, { px: 512, nog: 1 });
  S('p_camioneta', b => { b.box(1.3, .4, 2.9, 0, .35, 0, 0x2fa08f, { r: .1 }); b.box(1.2, .62, 1.1, 0, .74, -.1, 0x2fa08f, { r: .14 }); b.box(1.04, .34, 1.14, 0, .92, -.1, 0xcff3f2, { r: .05, shiny: 1 }); b.box(1.22, .3, .06, 0, .74, -1.42, 0x2a8f80, { r: .02 }); for (const x of [-.6, .6]) b.box(.06, .3, .9, x, .74, -1, 0x2a8f80, { r: .02 }); for (const x of [-.62, .62]) for (const z of [-.9, .9]) { b.cyl(.3, .3, .24, x + .12, .3, z, 0x2a2436, { rz: 1.571, n: 18 }); b.cyl(.14, .14, .26, x + .13, .3, z, 0xc8d4d8, { rz: 1.571, n: 14 }); } for (const x of [-.42, .42]) b.sph(.12, x, .6, 1.44, 0xfff0b8, { glow: 1 }); b.box(1.36, .12, .12, 0, .34, 1.46, 0xe8eef0, { r: .04 }); for (let i = 0; i < 5; i++) b.box(.04, .2, .03, -.2 + i * .1, .5, 1.46, 0xe8eef0, { r: 0 }); }, { px: 512 });
  S('p_regalo', b => { b.box(1.7, 1.2, 1.7, 0, 0, 0, 0xc91d3a, { r: .06 }); b.box(.34, 1.22, 1.74, 0, 0, 0, GOLD, { r: .02 }); b.box(1.74, 1.22, .34, 0, 0, 0, GOLD, { r: .02 }); }, { px: 512 }); S('p_tapa', b => { b.box(1.9, .36, 1.9, 0, 0, 0, 0xe8304c, { r: .06 }); b.box(.36, .38, 1.94, 0, 0, 0, GOLD, { r: .02 }); b.box(1.94, .38, .36, 0, 0, 0, GOLD, { r: .02 }); for (const s of [-1, 1]) { b.tor(.26, .09, s * .27, .6, 0, GOLD, { rz: s * .5, sz: 1.6 }); b.box(.16, .5, .05, s * .24, .28, .24, GOLD, { rz: s * 1.1, rx: .3, r: .02 }); } b.sph(.14, 0, .44, 0, GOLD); }, { px: 512, nog: 1 });
  S('p_navidad', b => { b.cyl(.3, .4, .8, 0, 0, 0, 0x7a4a2c); for (let i = 0; i < 6; i++) b.cone(1.95 - i * .29, 1.35, 0, .55 + i * .7, 0, shade(0x2f7a54, .85 + i * .05), { n: 14, frond: 1 }); for (let i = 0; i < 44; i++) { const h = i / 44, a = i * 1.9, r = 1.72 * (1 - h) + .16; b.sph(.09, Math.cos(a) * r, .85 + h * 3.9, Math.sin(a) * r, [0xff4a6a, 0xffd05a, 0x7df0dc, 0xffffff][i % 4], { glow: i % 2, shiny: 1 }); } b.gem(0, 5.1, 0, .45, .2); }, { px: 1024 });
  S('p_mesadespacho', b => { b.box(2.6, .14, 1.3, 0, .84, 0, 0x8d3f2c, { r: .04 }); for (const x of [-1.05, 1.05]) for (const z of [-.45, .45]) b.box(.18, .84, .18, x, 0, z, 0x6d2f22, { r: .04 }); b.box(2.2, .16, .06, 0, .66, .5, 0x7a3626, { r: .02 }); for (let i = 0; i < 4; i++) b.box(.4, .012, .3, .7 + (i % 2) * .06, .98 + i * .014, .1, 0xf6e6c4, { ry: .3 + i * .25, r: 0 }); b.box(.5, .03, .36, -.6, .98, -.2, 0xf6e6c4, { ry: -.4, r: 0 }); b.box(.34, .1, .26, -.95, .98, .2, 0x3a6f6a, { r: .02 }); b.box(.32, .08, .24, -.95, 1.08, .2, 0x8d2f3a, { r: .02, ry: .3 }); b.cyl(.09, .11, .05, 1, .98, -.35, GOLD); b.cyl(.015, .015, .35, 1, 1.02, -.35, GOLD); b.cone(.17, .16, 1, 1.3, -.35, 0x2f7d64); }, { px: 512 });
  S('p_losa', b => { b.box(1.1, .72, 2.2, 0, 0, 0, 0xc4beba, { r: .06, mat: 'stone' }); b.box(1.24, .1, 2.34, 0, 0, 0, 0xa8a29e, { r: .03, mat: 'stone' }); b.box(1.5, .16, 2.9, 0, .72, 0, 0xf2eeec, { r: .06, mat: 'marble' }); b.sph(.3, 0, .93, -1.12, 0xffffff, { sx: 1.25, sy: .35, sz: .7 }); }, { px: 512 });
  S('s_camara', b => { for (let i = 0; i < 14; i++) for (let j = 0; j < 12; j++) b.box(.97, .3, .97, -6.5 + i, -.3 + ((i * 5 + j * 3) % 4) * .006, -5.5 + j, shade((i + j) & 1 ? 0x8a7276 : 0x76606a, .93 + ((i * 7 + j) % 5) * .03), { r: .02 }); b.box(14, 6, .4, 0, 0, -6, 0x8a5a5c, { r: 0, mat: 'brick' }); b.box(.4, 6, 12, -7, 0, 0, 0x7a5054, { r: 0, mat: 'brick' }); b.box(14, .3, .2, 0, 0, -5.75, 0x4a343c, { r: .02 }); b.box(.2, .3, 12, -6.75, 0, 0, 0x4a343c, { r: .02 });
    const c = [0x8d2f3a, 0x3a6f6a, 0xc79a3a, 0x54648a, 0xd8c8a0]; for (const x of [-5.4, 5.6]) { b.box(1.9, .1, .5, x, 1.2, -5.5, 0x7a4630, { r: .02 }); b.box(1.9, .1, .5, x, 2.3, -5.5, 0x7a4630, { r: .02 }); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) b.box(.15, .5 + (i * 3 % 4) * .06, .34, x - .75 + i * .18, 1.3 + k * 1.1, -5.5, c[(i * 3 + k) % 5], { r: .015, rz: i == 5 ? .25 : 0 }); } for (let i = 0; i < 26; i++) b.box(.5 + (i % 3) * .1, .13, .4, -6 + (i % 4) * .55 + (i > 13 ? 9.8 : 0), (i / 4 | 0) % 3 * .13, -4.6 + (i % 5) * .45, c[i % 5], { ry: i * 1.3, r: .02 }); b.cyl(.02, .02, 2, 0, 4.1, 0, 0x1c1418); b.cone(.75, .42, 0, 3.75, 0, 0x2f5d58, { n: 24, solid: 1 }); b.sph(.19, 0, 3.75, 0, 0xfff0b8, { glow: 1 }); }, { px: 1024, nog: 1 });
  S('s_morgue', b => { for (let i = 0; i < 16; i++) for (let j = 0; j < 14; j++) b.box(.98, .3, .98, -7.5 + i, -.3, -6.5 + j, shade(0xc4d4d4, (i + j) & 1 ? 1 : .9), { r: .015 }); b.box(16, 7, .4, 0, 0, -5.2, 0xb8d0d0, { r: 0, mat: 'tile' }); for (let p = 0; p < 3; p++) for (let i = 0; i < 11; i++) if (!(p == 1 && i == 5)) { b.box(1.1, 1, .3, -6 + i * 1.2, .15 + p * 1.12, -4.9, 0xb4c4ca, { r: .05, mat: 'metal' }); b.box(.42, .1, .14, -6 + i * 1.2, .5 + p * 1.12, -4.68, 0x4a5a60, { r: .03 }); b.box(.3, .12, .03, -6 + i * 1.2, .78 + p * 1.12, -4.74, 0xfff6e6, { r: 0 }); } b.box(1.1, 1, .1, 0, 1.27, -5.04, 0x120a10, { r: 0 }); b.box(16, .16, .5, 0, 3.6, -4.95, 0x8a9ea4, { r: .03 }); for (const x of [-4, 0, 4]) { b.box(2, .12, .4, x, 5.4, -2, 0xe8eef0, { r: .03 }); b.box(1.8, .06, .26, x, 5.36, -2, 0xf4ffff, { r: 0, glow: 1 }); } }, { px: 1024, nog: 1 }); S('p_cajon', b => { b.box(1.08, .98, .3, 0, 0, 0, 0xf0a0b2, { r: .05 }); b.box(.42, .1, .14, 0, .36, .2, 0x4a5a60, { r: .03 }); b.box(.3, .12, .03, 0, .64, .15, 0xfff6e6, { r: 0 }); b.box(1, .1, 2.6, 0, .05, -1.4, 0x9fb0b6, { r: .01, mat: 'metal' }); }, { px: 512, nog: 1 });
  S('s_aula', b => { for (let i = 0; i < 14; i++) b.box(.98, .3, 14, -6.5 + i, -.3, 0, shade(0xc08a54, .92 + (i * 3 % 4) * .05), { r: .015, mat: 'wood' }); b.box(14, 6, .3, 0, 0, -4.2, 0xf0e0c4, { r: 0, mat: 'plaster' }); b.box(14, 1.1, .1, 0, 0, -4.02, 0xa8683a, { r: .02, mat: 'wood' }); b.box(5.3, 2.8, .1, 0, 1.45, -4, 0xa8683a, { r: .04 }); b.box(5, 2.5, .08, 0, 1.6, -3.95, 0x2f5d50, { r: .02 }); b.box(5.3, .1, .24, 0, 1.42, -3.9, 0xa8683a, { r: .02 }); b.box(1.2, 1.1, .7, 1.7, 0, -2.4, 0x8d4a30, { r: .05 }); b.box(1.36, .08, .84, 1.7, 1.08, -2.4, 0xa8683a, { r: .03 }); for (let i = 0; i < 3; i++) { b.box(7.4, .1, .5, 0, .52, 1 + i * 1.6, 0xb9773f, { r: .03 }); b.box(7.2, .5, .06, 0, .02, 1.18 + i * 1.6, 0x9a5b30, { r: .02 }); } b.tor(.4, .035, -1.3, 3, -3.9, W2); b.box(.04, .3, .03, -1.3, 3, -3.89, W2, { r: 0 }); for (const [w, y] of [[1.4, 3.3], [1, 3], [1.2, 2.7]]) b.box(w, .04, .03, .9, y, -3.9, W2, { r: 0 }); for (const x of [-5, 5]) b.win(x, 1.8, -4.05, 0, 1.4, 2, 0xcfefff); }, { px: 1024, nog: 1 });
  S('s_parlamento', b => { b.cyl(9, 9, .3, 0, -.3, 0, 0x5a8cae, { n: 48 }); b.cyl(3, 3, .02, 0, 0, 0, 0x7ab0d0, { n: 40 }); b.cyl(2.4, 2.4, .04, 0, 0, 0, 0xd8244c, { n: 6 }); for (let r = 0; r < 3; r++) for (let i = 0; i < 9 + r * 2; i++) { const n = 9 + r * 2, a = Math.PI * (.08 + .84 * i / (n - 1)), R = 4.2 + r * 1.5; b.box(1.2, .5 + r * .6, .5, Math.cos(a) * (R - .55), 0, Math.sin(a) * (R - .55), 0x9a6a44, { ry: -a + 1.571, r: .04, mat: 'wood' }); b.box(1.24, .06, .6, Math.cos(a) * (R - .55), .5 + r * .6, Math.sin(a) * (R - .55), 0xc89058, { ry: -a + 1.571, r: .02 }); b.box(1.36, r * .6 + .02, 1.3, Math.cos(a) * R, 0, Math.sin(a) * R, 0x6fa4c4, { ry: -a + 1.571, r: .03 }); } b.box(3.4, 2.1, 1.4, 0, 0, -4.6, 0xeaf2f6, { r: .06, mat: 'marble' }); b.box(3.7, .14, 1.6, 0, 2.1, -4.55, GOLD, { r: .04 }); b.box(3.7, .16, 1.6, 0, 0, -4.55, GOLD, { r: .04 }); for (const s of [-1, 1]) { b.cyl(.3, .36, 6, s * 3, 0, -5.6, 0xf4f8fa, { n: 20, mat: 'marble' }); b.box(.9, .3, .9, s * 3, 0, -5.6, GOLD, { r: .04 }); b.box(1.1, 3.4, .05, s * 1.5, 2.6, -6, 0xb01838, { r: .01 }); } b.gem(0, 1, -3.86, .4, .2); }, { px: 1024, nog: 1 });
  S('p_valla', b => { for (let i = 0; i < 14; i++) b.box(.12, .9, .12, -7 + i * 1.08, 0, 0, 0xf4ead6, { r: .02 }); b.box(15, .1, .16, 0, .82, 0, 0xf4ead6, { r: .03 }); b.box(15, .07, .07, 0, .42, 0, 0xf4ead6, { r: .02 }); }, { px: 512 });
  S('p_flores', b => { for (let i = 0; i < 5; i++) { const a = i * 2.4, r = .05 + i * .03; b.cyl(.008, .01, .12, Math.cos(a) * r, 0, Math.sin(a) * r, 0x4f8a3a, { n: 5 }); b.sph(.035, Math.cos(a) * r, .14, Math.sin(a) * r, [0xffffff, 0xffd05a, 0xff7f9e][i % 3], { sy: .6 }); } }, { px: 128 });
  S('p_mata', b => { for (let i = 0; i < 9; i++) { const a = i * 2.4; b.cone(.022, .2 + (i % 3) * .05, Math.cos(a) * .05, 0, Math.sin(a) * .05, i % 2 ? 0x6fae44 : 0x5a9a3a, { n: 4, rz: -Math.cos(a) * .45, rx: Math.sin(a) * .45 }); } }, { px: 128 });
}
const W2 = 0xfff4e2;
