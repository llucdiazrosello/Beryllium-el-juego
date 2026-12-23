// Personajes: piezas separadas (cuerpo, cabeza, brazos, piernas) para poder animarlos
import { B, shade } from './kit.mjs';
const W = 0xfff6ea, DK = 0x2a1a20, GOLD = 0xffc545, RED = 0xe8243f, SK = 0xf2bd94;
export const LOOK = {
  brandkid: { h: 0x7a4a2c, top: 0x2fb6a3, bot: 0x3f5d8a, s: .74, hair: 'mop', stripe: 0xfff4e2, short: 1 },
  brandkids: { h: 0x7a4a2c, top: 0x2fb6a3, bot: 0x3f5d8a, s: .74, hair: 'mop', stripe: 0xfff4e2, short: 1, m: 'flat' },
  brandest: { h: 0x6d4128, top: 0x9c2438, bot: 0x3f5d8a, hair: 'mop', pack: 1 },
  brand: { h: 0x6d4128, top: 0x2fa08f, bot: 0x2fa08f, coat: W, hair: 'mop', steth: 1 },
  brandc: { h: 0x5f3622, top: 0x1f8478, bot: 0x1f8478, hair: 'mop', belt: 1, gloves: 0xeaf6f4, headlamp: 1, scarf: 0xc81e3c },
  brandr: { h: 0x4a2018, top: 0x7a1030, bot: 0x2a1424, hair: 'mop', eye: 0xff2450, coat: 0x2a1424, gem: 1, gloves: 0xb01838 },
  sombra: { h: 0x2a1c3a, top: 0x3a2850, bot: 0x2a1c3a, hair: 'mop', eye: 0xff2450, coat: 0x3a2850, sk: 0x6a5880, gem: 1, m: 'flat' },
  mercy: { h: 0xe6b558, top: 0x3f93b0, bot: 0x3f93b0, coat: W, hair: 'messy', steth: 1, lash: 1 },
  paul: { h: 0x241c20, top: 0xd8e2e6, bot: 0x46505e, coat: W, hair: 'short', must: 1, sk: 0xdba274, tie: 0x9c2438 },
  abuelo: { h: 0xe8e6e0, top: 0x9a6a44, bot: 0x5a4a40, hair: 'bald', glass: 1, must: 1, vest: 0x6a4a34, tie: 0x2f7d74 },
  naomi: { h: 0x8a5230, top: 0xffc23e, bot: 0x4a72b0, hair: 'long', s: .94, lash: 1, book: 1 },
  mont: { h: 0xa06c3c, top: 0x46a581, bot: 0x46a581, hair: 'short', s: 1.18, phones: 1, badge: 1 },
  william: { h: 0x5a3622, top: W, bot: 0x2c3a5a, hair: 'pirate', beard: 1, stripe: RED, belt: 1, vest: 0x3a2a4a },
  laura: { h: 0x2c1a3c, top: 0x2a2438, bot: 0x2a2438, hair: 'long', eye: 0x1f9e5a, coat: W, lash: 1, steth: 1 },
  lauras: { h: 0x2c1a3c, top: 0x2a2438, bot: 0x2a2438, hair: 'long', eye: 0x1f9e5a, lash: 1, collar: W },
  andrew: { h: 0x1c181c, top: 0x3f93b0, bot: 0x3f93b0, coat: W, hair: 'short', fat: 1.13, badge: 1 },
  roger: { h: 0x4a474c, top: 0xb8c98a, bot: 0x4a72b0, hair: 'mop', glass: 1, collar: W, belt: 1 },
  klaus: { h: 0xeec660, top: 0xf4e6cc, bot: 0x8a5a34, hair: 'short', glass: 1, s: 1.1, beard: 1, eye: 0x2f78c8, scarf: 0xb03a5a },
  jose: { h: 0x1a1618, top: 0xb5452f, bot: 0x4a5a7a, hair: 'hat', sk: 0xc98a58, stick: 1, poncho: 1, must: 1 },
  leonard: { h: 0xf4f8fa, top: 0x6ab4de, bot: 0x4a8cbc, hair: 'bald', glass: 1, beard: 1, ghost: 1, sk: 0xc4e4fa, coat: 0x8fd0f2 },
  residente: { h: 0x8a5230, top: 0x35b2c4, bot: 0x35b2c4, hair: 'cap', cap: 0x2a93a4, gloves: 0xeaf6f4 },
  enfermera: { h: 0x5a3020, top: 0xff9fb4, bot: 0xff9fb4, hair: 'cap', cap: W, lash: 1, collar: W, drop: 1 },
  seidel: { h: 0x9a8a78, top: 0x7a6650, bot: 0x5a4a3c, hair: 'none', sk: 0xb09470, dead: 1 },
  sofia: { h: 0xd81f45, top: 0xa01438, bot: 0x7a0e2a, hair: 'long', sk: 0xffe6dc, eye: 0xff2450, s: 1.1, lash: 1, gem: 1 },
  ela: { h: 0xc98a4a, top: 0xff8fa8, bot: 0x7a5aa0, hair: 'long', s: .64, eye: 0x2f78c8, lash: 1 },
  luke: { h: 0x6d4128, top: 0xf0913a, bot: 0x3f5d8a, hair: 'mop', s: .68, stripe: W, short: 1 },
  raymond: { h: 0xf0cc6a, top: 0xe8604a, bot: 0x46618a, hair: 'mop', s: .86, eye: 0x2f78c8 },
  iguana: { iguana: 1, top: W },
  // rivales
  tim: { h: 0x8a4a22, top: 0xe8702a, bot: 0xe8702a, hair: 'short', s: 1.3, band: W, bare: 1, short: 1, num: 1, m: 'grin' },
  aldright: { h: 0xe0b04a, top: 0x2a3a66, bot: 0xc8b48a, hair: 'side', s: .92, glass: 1, collar: W, tie: RED, badge: 1, m: 'smirk' },
  blond: { h: 0xe8c86a, top: 0x5a6a48, bot: 0x4a5638, hair: 'flat', s: 1.12, coat: W, m: 'shout', fat: 1.1, angry: 1 },
  adjunto: { h: 0x5a3622, top: 0x3a7fae, bot: 0x3a7fae, hair: 'side', coat: W, m: 'grin', badge: 1, fat: 1.06 },
  schultz: { h: 0xb8bcc0, top: 0x8a2436, bot: 0x3a3a44, hair: 'bald', coat: W, m: 'flat', angry: 1, must: 1, glass: 1, tie: DK },
  max: { h: 0x14121a, top: 0x2a2632, bot: 0x1e1a24, hair: 'beanie', cap: 0x1e1a24, s: .9, sk: 0xe6cdb4, m: 'flat', bags: 1 },
  chavez: { h: 0x2a1c18, top: 0x5a9ec8, bot: 0x6a5240, hair: 'hat', s: .82, fat: 1.35, sk: 0xcf9466, m: 'grin', must: 1, apron: W },
  antonio: { h: 0x1c1618, top: DK, bot: DK, hair: 'slick', s: 1.12, fat: 1.2, suit: 0x3a2a34, tie: GOLD, m: 'flat', angry: 1, sk: 0xe0a87c },
  mario: { h: 0x2a1c18, top: DK, bot: 0x5a1a34, hair: 'fedora', cap: 0x5a1a34, s: 1.05, suit: 0x5a1a34, tie: W, m: 'smirk', angry: 1, must: 1 },
  maton: { h: 0x2a1c18, top: 0x4a4250, bot: 0x2f2a36, hair: 'fedora', cap: 0x2f2a36, suit: 0x4a4250, tie: RED, m: 'flat', angry: 1, fat: 1.12 },
  togado: { h: 0xf0f4f6, top: 0x3a5a8a, bot: 0x3a5a8a, hair: 'wig', ghost: 1, sk: 0xc4e4fa, robe: 0x4a6ea4, m: 'shout', angry: 1 },
  eco: { h: 0xff5c86, top: 0xc81e4a, bot: 0x7a1030, hair: 'mop', ghost: 1, sk: 0xffc0cc, eye: 0xffffff, m: 'flat', angry: 1 },
  vigia: { h: 0x6a4a34, top: 0x7a5aa0, bot: 0x4a3a66, hair: 'cap', cap: 0x5a3f86, belt: 1, m: 'flat', angry: 1 },
  // visitantes
  tere: { h: 0xb8482a, top: 0x2f8fb4, bot: W, hair: 'curly', lash: 1, shades: 1, scarf: 0xffc23e, bag: 1 },
  vicente: { h: 0x3a2a24, top: W, bot: 0x46505e, hair: 'short', must: 1, apron: 0xe8702a, fat: 1.12, sk: 0xe6ab7c, pan: 1 },
  elena: { h: 0x2a1a1c, top: 0xd8384a, bot: 0x3a5a48, hair: 'bun', lash: 1, apron: W, sk: 0xeab488 },
  ana: { h: 0xf0cc6a, top: 0xc8303c, bot: 0x46618a, hair: 'braids', lash: 1, eye: 0x2f78c8, scarf: W, bag: 1 },
  praga: { h: 0xd8d8d4, top: 0x3f4a5e, bot: 0x2f3644, hair: 'tophat', cap: 0x26202c, suit: 0x3f4a5e, must: 1, glass: 1, tie: 0x9c2438 },
  kioto: { h: 0x1a161c, top: 0x3f5a9a, bot: 0x2a3a66, hair: 'bun', robe: 0x4a68ac, belt: 1, sk: 0xf0c49c },
  ladron: { h: 0x2a1c18, top: 0x3a3a44, bot: 0x26242e, hair: 'beanie', cap: 0x26242e, stripe: W, mask: 1, bag: 1, m: 'smirk' },
};
export function person(look) {
  const L = LOOK[look], sk = L.sk || SK, f = L.fat || 1, P = {}, add = (n, b) => P[n] = b.o; let b = new B();
  const arm = s => { const b = new B(), c = L.robe || L.coat || L.suit || L.top, hand = L.gloves || (L.iguana ? 0x55b24a : sk), id = 'h' + s;
    if (L.bare) { b.sph(.09, 0, -.03, 0, L.top); b.cyl(.058, .064, .24, 0, -.27, 0, sk); } else { b.sph(.088, 0, -.01, 0, c, { blob: 's' }); b.cyl(.08, .076, .24, 0, -.25, 0, c, { blob: 's' }); b.cyl(L.robe ? .12 : .086, L.robe ? .15 : .088, .05, 0, -.27, 0, L.coat || L.suit || L.robe ? shade(c, .93) : shade(c, .85)); }
    b.sph(.078, 0, -.335, 0, hand, { blob: id }); b.sph(.036, -s * .01, -.32, .068, hand, { blob: id }); b.sph(.05, 0, -.385, .01, hand, { blob: id }); return b; };
  const leg = () => { const b = new B(), sh = L.dead ? 0x4a3a30 : L.iguana ? 0x3a3a44 : L.short ? 0xd84a3a : 0x5a3828, c = L.iguana ? 0x46505e : L.bot;
    if (L.short) { b.cyl(.1, .108, .15, 0, -.13, 0, c); b.cyl(.06, .062, .12, 0, -.24, 0, sk); b.cyl(.066, .066, .05, 0, -.25, 0, W); } else b.cyl(.092, .088, .27, 0, -.25, 0, c);
    b.sph(.088, 0, -.265, .0, sh, { blob: 'z', sy: .75 }); b.sph(.09, 0, -.272, .075, sh, { blob: 'z', sy: .62, sx: 1.02 }); b.box(.165, .035, .28, 0, -.315, .035, L.short ? W : shade(sh, .6), { r: .015 }); return b; };
  if (L.iguana) {
    b.sph(.23, 0, .42, 0, W, { blob: 'b' }); b.sph(.21, 0, .6, 0, W, { blob: 'b' }); b.box(.13, .4, .05, 0, .36, .2, 0x4fa84a, { r: .02 }); for (let i = 0; i < 6; i++) b.sph(.13 - i * .018, 0, .32 - i * .035, -.18 - i * .1, 0x55b24a, { blob: 't' }); add('body', b);
    b = new B(); const G = 0x55b24a; b.sph(.23, 0, .2, -.02, G, { blob: 'g' }); b.sph(.17, 0, .12, .16, G, { blob: 'g', sy: .8 }); b.sph(.12, 0, .13, .27, G, { blob: 'g', sy: .75 }); for (const s of [-1, 1]) { b.sph(.1, s * .15, .34, .05, G, { blob: 'g' }); b.sph(.068, s * .19, .36, .1, 0xffe14a, { eye: 1 }); b.sph(.03, s * .215, .365, .155, 0x181018, { eye: 1, sy: 1.8, sx: .7 }); b.sph(.014, s * .045, .16, .385, 0x2a5a2a); } b.arc(.13, .012, 0, .13, .26, 0x2a6a30, { rz: Math.PI, sy: .5, rx: .1 }); for (let i = 0; i < 6; i++) b.cone(.045 - i * .003, .15 - i * .012, 0, .42 - i * .07, -.06 - i * .055, 0xf2a03a, { rx: -.4 - i * .22, n: 7 }); add('head', b);
    b = new B(); b.box(.05, .018, .3, 0, 0, .15, 0xff5a78, { r: .008 }); b.sph(.04, 0, .01, .3, 0xff5a78, { sy: .4 }); add('tongue', b);
  } else {
    const c = L.robe || L.coat || L.suit || L.top;
    // tronco
    b.sph(.185 * f, 0, .35, 0, L.robe ? c : L.bot, { sy: .8, sz: .84 }); b.sph(.195 * f, 0, .46, 0, c, { blob: 'b', sz: .82, sy: .8 }); b.sph(.2 * f, 0, .56, 0, c, { blob: 'b', sz: .8 }); for (const s of [-1, 1]) b.sph(.105, s * .17 * f, .655, 0, c, { blob: 'b' }); b.sph(.13, 0, .68, 0, c, { blob: 'b', sx: 1.3, sz: .85 }); if (!L.coat && !L.robe && !L.belt) b.tor(.183 * f, .018, 0, .365, 0, shade(c, .85), { rx: 1.5708, sy: .84 });
    if (L.coat || L.suit) { const w = .205 * f; if (L.coat) b.cyl(.215 * f, .255 * f, .24, 0, .14, 0, c, { sz: .84, n: 18 }); b.box(.15, .36, .05, 0, .36, .135 * f + .01, L.top, { r: .02 }); for (const s of [-1, 1]) { b.box(.085, .3, .035, s * .098, .42, .15 * f + .012, shade(c, .95), { rz: s * .22, rx: -.06, r: .012 }); b.box(.09, .02, .03, s * .13 * f, .3, .165 * f, shade(c, .84), { r: .006 }); } for (let i = 0; i < 2; i++) b.sph(.014, .03, .3 - i * .08, .19 * f, L.suit ? GOLD : 0xb8c4c8); }
    if (L.robe) { b.cyl(.2 * f, .29 * f, .34, 0, .06, 0, c, { sz: .9, n: 18 }); b.box(.1, .5, .04, 0, .16, .2, shade(c, 1.25), { rx: -.12, r: .02 }); b.box(.26, .1, .06, 0, .64, .12, W, { r: .03 }); }
    if (L.vest) for (const s of [-1, 1]) b.sph(.19, s * .07, .5, .005, L.vest, { sz: .86, sx: .82, sy: 1.15 });
    if (L.vest) b.box(.1, .34, .06, 0, .36, .155, L.top, { r: .02 });
    if (L.stripe) for (let i = 0; i < 3; i++) b.tor(.198 * f, .017, 0, .4 + i * .09, 0, L.stripe, { rx: 1.5708, sy: .8, sz: 1.4 });
    if (L.collar || L.tie) for (const s of [-1, 1]) b.box(.09, .05, .05, s * .055, .7, .1, L.collar || W, { rz: s * .5, r: .015 });
    if (L.tie) { b.box(.05, .05, .04, 0, .67, .16 * f, L.tie, { r: .012 }); b.box(.062, .2, .025, 0, .47, .172 * f, L.tie, { r: .012 }); }
    if (L.belt) { b.tor(.185 * f, .026, 0, .34, 0, 0x5a3820, { rx: 1.5708, sy: .84 }); b.box(.07, .055, .03, 0, .31, .165 * f, GOLD, { r: .01 }); }
    if (L.steth) { b.tor(.115, .014, 0, .66, .045, DK, { rx: 1.2 }); b.cyl(.012, .012, .16, .06, .47, .195, DK); b.cyl(.032, .032, .02, .06, .46, .205, 0xc8d4d8, { rx: 1.5708 }); }
    if (L.badge) { b.box(.07, .09, .016, -.1, .52, .175 * f, W, { r: .008 }); b.box(.05, .02, .02, -.1, .585, .176 * f, RED, { r: 0 }); }
    if (L.poncho) { b.cone(.4, .4, 0, .36, 0, 0x2f7d74, { n: 20, sz: .84 }); b.cyl(.345, .385, .06, 0, .4, 0, GOLD, { n: 20, sz: .84 }); b.cyl(.25, .29, .05, 0, .54, 0, RED, { n: 20, sz: .84 }); }
    if (L.scarf) { b.tor(.12, .05, 0, .72, .01, L.scarf, { rx: 1.5708 }); b.box(.09, .24, .05, .08, .48, .17, L.scarf, { r: .02, rz: .1 }); }
    if (L.apron) { b.box(.26 * f, .36, .04, 0, .22, .155 * f, L.apron, { r: .02 }); b.box(.12, .1, .02, 0, .3, .18 * f, shade(L.apron, .88), { r: .01 }); }
    if (L.pack) { b.box(.3, .36, .16, 0, .34, -.2, 0x2f6d9a, { r: .06 }); b.box(.22, .14, .05, 0, .37, -.29, 0x3f86b8, { r: .03 }); for (const s of [-1, 1]) b.box(.045, .32, .03, s * .1, .4, .155, 0x2f6d9a, { r: .01 }); }
    if (L.gem) b.gem(0, .56, .17 * f, .06, .035); if (L.num) b.box(.03, .14, .02, 0, .48, .16, W, { r: 0 }), b.box(.24, .03, .02, 0, .4, .165, W, { r: 0 });
    if (L.bag) { b.box(.2, .18, .1, .24 * f, .22, .02, L.mask ? 0xc8a878 : 0x9a5b30, { r: .05 }); b.box(.03, .5, .02, .02, .34, .17, 0x7a4426, { rz: -.6, r: .005 }); }
    if (L.pan) { b.cyl(.19, .17, .05, -.3, .26, .2, DK, { n: 18, rx: .5 }); b.cyl(.17, .17, .02, -.3, .3, .215, 0xffb52a, { n: 18, rx: .5 }); for (let i = 0; i < 5; i++) b.sph(.028, -.3 + Math.cos(i * 1.25) * .09, .325 + Math.sin(i) * .01, .225 - Math.sin(i * 1.25) * .08, [0xe8502a, 0x4f9a4a, 0x2a2436][i % 3]); }
    b.cyl(.075, .085, .12, 0, .7, 0, sk, { n: 12 }); add('body', b);
    // cabeza
    b = new B(); b.sph(.262, 0, .26, 0, sk, { blob: 'k', sz: .94 }); b.sph(.2, 0, .13, .035, sk, { blob: 'k', sx: 1.05 }); for (const s of [-1, 1]) { b.sph(.09, s * .13, .15, .14, sk, { blob: 'k' }); b.sph(.066, s * .262, .22, -.01, sk, { blob: 'k', sx: .55 }); } b.sph(.047, 0, .185, .262, shade(sk, .94), { sy: .85 });
    if (!L.dead) for (const s of [-1, 1]) b.sph(.05, s * .165, .15, .19, L.ghost ? sk : 0xf08a7a, { sz: .35, soft: 1, ry: s * .6 });
    const er = L.lash ? .068 : .062; for (const s of [-1, 1]) {
      const x = s * .102, y = .265, z = .222; if (L.dead) { b.sph(.07, x, y, z, 0x2a1c18, { sz: .5 }); continue; } if (L.shades) continue;
      if (L.mask) b.box(.17, .11, .06, x * .95, y - .05, z - .015, 0x26202c, { r: .03, ry: s * .3 });
      b.sph(er, x, y, z, W, { eye: 1, sy: 1.22, sz: .45, ry: s * .22 }); b.sph(er * .72, x * .97, y - .004, z + .017, L.eye || 0x5a3420, { eye: 1, sy: 1.18, sz: .4, ry: s * .22 }); b.sph(er * .42, x * .97, y - .004, z + .03, 0x120a10, { eye: 1, sy: 1.15, sz: .35, ry: s * .22 }); b.sph(er * .24, x * .97 + .017, y + .024, z + .043, 0xffffff, { eye: 1, sz: .4 });
      b.arc(er * 1.02, .011, x, y + .012, z + .012, DK, { ry: s * .22, sy: 1.18 }); if (L.lash) b.box(.035, .012, .012, x + s * .072, y + .045, z - .004, DK, { rz: s * .6, r: .003 }); if (L.bags) b.arc(er, .009, x, y - .012, z + .012, 0x9a7a90, { rz: Math.PI, ry: s * .22, sy: 1.1 });
      b.box(.115, .03, .03, x, y + .1, z + .008, L.h == 0xf4f8fa ? 0xffffff : shade(L.h, .85), { rz: L.angry ? s * .42 : -s * .1, r: .013, ry: s * .3 });
      if (L.glass) b.tor(.088, .011, x, y, z + .034, 0x3a2a2a, { ry: s * .16 });
    }
    if (L.glass) b.box(.045, .014, .014, 0, .265, .266, 0x3a2a2a, { r: .004 }); if (L.shades) { for (const s of [-1, 1]) b.sph(.095, s * .105, .265, .215, 0x2a1a2a, { sz: .4, ry: s * .25, shiny: 1 }); b.box(.06, .018, .02, 0, .28, .255, 0x2a1a2a); }
    const my = .088, mz = .232, lip = L.ghost ? 0x3a6a8a : 0x8a2c34, M = L.dead ? 'flat' : L.m || 'smile'; if (M == 'smile') b.arc(.058, .011, 0, my + .025, mz, lip, { rz: Math.PI }); if (M == 'flat') b.box(.095, .017, .02, 0, my - .008, mz, lip, { r: .007 }); if (M == 'smirk') b.arc(.055, .011, .02, my + .025, mz, lip, { rz: Math.PI + .5 }); if (M == 'grin') { b.sph(.07, 0, my, mz - .012, 0x6a1c28, { sy: .55, sz: .35 }); b.box(.105, .026, .02, 0, my + .004, mz + .004, W, { r: .008 }); } if (M == 'shout') { b.sph(.055, 0, my - .01, mz - .008, 0x6a1c28, { sy: 1, sz: .35 }); b.box(.07, .02, .02, 0, my + .022, mz, W, { r: .006 }); }
    const h = L.h, k = (r, x, y, z, o = {}) => b.sph(r, x, y, z, h, { blob: 'p', hair: 1, ...o }), H = L.hair, base = () => { k(.268, 0, .33, -.035, { sz: .98 }); k(.24, 0, .24, -.09); };
    if (['mop', 'messy', 'long', 'short', 'side', 'slick', 'flat', 'curly', 'bun', 'braids'].includes(H)) base();
    if (H == 'mop') { for (const [r, x, y, z] of [[.115, -.13, .46, .14], [.12, .02, .48, .15], [.11, .15, .45, .13], [.085, .21, .38, .13], [.08, -.21, .39, .12], [.1, -.05, .56, -.02], [.09, .1, .56, .02], [.08, .25, .3, -.06], [.08, -.25, .3, -.06]]) k(r, x, y, z); k(.05, .06, .39, .235, { sy: 1.5, rz: .5 }); k(.05, -.05, .395, .235, { sy: 1.5, rz: .4 }); }
    if (H == 'messy') { for (let i = 0; i < 11; i++) { const a = i * 2.4; k(.09 + (i % 3) * .015, Math.cos(a) * .19, .44 + (i % 4) * .035, Math.sin(a) * .17 - .02); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k(.09, s * .25, .3 - i * .1, -.04 - i * .015); k(.07, .1, .42, .2); k(.07, -.09, .43, .2); }
    if (H == 'long') { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k(.095 - i * .006, s * (.235 - i * .006), .34 - i * .1, -.02 - i * .008, { sy: 1.2 }); for (let i = 0; i < 5; i++) for (const x of [-.12, 0, .12]) k(.11, x, .3 - i * .1, -.18); k(.12, -.1, .46, .13, { sx: 1.3 }); k(.1, .12, .46, .12); k(.06, -.18, .4, .18, { sy: 1.3 }); }
    if (H == 'short') { k(.12, .06, .47, .14, { sx: 1.7 }); k(.1, -.12, .45, .14); k(.09, .2, .42, .08); } if (H == 'side') { k(.12, .06, .48, .13, { sx: 1.9, rz: -.15 }); k(.08, -.17, .44, .13); k(.08, .22, .4, .08); } if (H == 'slick') { k(.2, 0, .42, -.02, { sx: 1.2 }); k(.08, .0, .45, .16, { sx: 2 }); } if (H == 'flat') { b.box(.4, .1, .36, 0, .47, -.02, h, { r: .04 }); }
    if (H == 'curly') for (let i = 0; i < 22; i++) { const a = i * 2.4, q = i / 22; k(.092, Math.cos(a) * (.27 - q * .16), .2 + q * .36, Math.sin(a) * (.25 - q * .14) - .06 + q * .05); } if (H == 'bun') { k(.13, 0, .6, -.1); k(.1, .1, .47, .13, { sx: 1.4 }); k(.1, -.1, .47, .13, { sx: 1.4 }); } if (H == 'braids') { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k(.066 - i * .004, s * (.27 + i * .008), .2 - i * .085, .03); k(.1, .1, .46, .13, { sx: 1.4 }); k(.1, -.1, .46, .13, { sx: 1.4 }); }
    if (H == 'bald') for (const s of [-1, 1]) { k(.09, s * .255, .27, -.07); k(.08, s * .22, .2, -.15); k(.08, s * .1, .18, -.22); } if (H == 'wig') { for (let i = 0; i < 3; i++) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) k(.075, s * .25, .36 - j * .11, -.1 + i * .07); base(); k(.11, 0, .49, .1, { sx: 1.7 }); }
    if (H == 'cap') { b.sph(.285, 0, .34, -.02, L.cap, { sy: .82 }); b.tor(.272, .028, 0, .335, -.01, shade(L.cap, .85), { rx: 1.45 }); if (L.drop) { b.sph(.04, 0, .47, .245, RED); b.cone(.034, .07, 0, .485, .245, RED); } k(.1, .2, .24, -.12); k(.1, -.2, .24, -.12); k(.1, 0, .2, -.2); }
    if (H == 'beanie') { b.sph(.285, 0, .34, -.02, L.cap, { sy: .95 }); b.tor(.27, .045, 0, .34, -.01, shade(L.cap, 1.3), { rx: 1.5 }); k(.08, .22, .24, .02); k(.08, -.22, .24, .02); }
    if (H == 'fedora' || H == 'tophat') { b.cyl(.4, .41, .03, 0, .42, 0, L.cap, { n: 26, rx: .08 }); b.cyl(H == 'tophat' ? .25 : .2, .245, H == 'tophat' ? .38 : .2, 0, .43, -.01, L.cap, { n: 20 }); b.cyl(.25, .255, .055, 0, .44, -.01, L.tie || RED, { n: 20 }); k(.1, .2, .26, -.12); k(.1, -.2, .26, -.12); k(.1, 0, .22, -.2); }
    if (H == 'pirate') { for (const s of [-1, 1]) b.sph(.25, s * .13, .47, 0, 0x2a2438, { sx: 1.25, sy: .5, sz: .75, rz: -s * .28 }); b.sph(.2, 0, .5, -.02, 0x2a2438); for (const s of [-1, 1]) b.tor(.2, .014, s * .19, .5, .1, GOLD, { sx: 1.1, sy: .42, rz: -s * .28 }); b.sph(.06, 0, .52, .175, W); for (const s of [-1, 1]) { b.box(.17, .025, .025, 0, .45, .18, W, { rz: s * .5, r: .01 }); b.sph(.014, s * .022, .53, .23, DK); } k(.1, .2, .26, -.1); k(.1, -.2, .26, -.1); k(.1, 0, .2, -.2); }
    if (H == 'hat') { b.cyl(.44, .46, .035, 0, .41, 0, 0xd9ac6c, { n: 26 }); b.tor(.45, .025, 0, .43, 0, 0xe8c48a, { rx: 1.5708 }); b.cyl(.19, .245, .22, 0, .43, 0, 0xe0b87a, { n: 18 }); b.sph(.19, 0, .64, 0, 0xe0b87a, { sy: .5 }); b.cyl(.247, .25, .055, 0, .44, 0, RED, { n: 18 }); k(.1, .2, .24, -.1); k(.1, -.2, .24, -.1); k(.1, 0, .2, -.2); }
    if (L.must) for (const s of [-1, 1]) b.sph(.045, s * .042, .128, .25, h, { sx: 1.45, sy: .6, sz: .6, rz: -s * .25, blob: 'm' }); if (L.beard) { for (const [r, x, y, z] of [[.1, 0, .0, .15], [.09, .1, .03, .14], [.09, -.1, .03, .14], [.08, .18, .1, .08], [.08, -.18, .1, .08]]) b.sph(r, x, y, z, h, { blob: 'q', hair: 1 }); }
    if (L.phones) { b.tor(.292, .026, 0, .27, -.01, 0x2a2436); for (const s of [-1, 1]) { b.cyl(.1, .1, .08, s * .27, .22, -.01, RED, { rz: -s * 1.5708, n: 18 }); b.cyl(.06, .06, .02, s * .35, .22, -.01, 0x2a2436, { rz: -s * 1.5708, n: 14 }); } }
    if (L.band) b.tor(.268, .03, 0, .37, -.01, L.band, { rx: 1.5 }); if (L.headlamp) { b.tor(.275, .018, 0, .39, -.01, DK, { rx: 1.45 }); b.cyl(.05, .045, .05, 0, .42, .25, 0xc8d4d8, { rx: 1.5708, n: 14 }); b.cyl(.038, .038, .01, 0, .42, .302, 0xfff3c0, { rx: 1.5708, glow: 1, n: 14 }); }
    if (L.stick) b.cyl(.008, .008, .17, .04, .08, .25, 0xf6e2b0, { rx: 1.3, ry: .7 }); add('head', b);
  }
  add('aL', arm(-1)); add('aR', arm(1)); add('lL', leg()); add('lR', leg()); return { parts: P, s: L.s || 1, f, ghost: L.ghost ? 1 : 0 };
}
