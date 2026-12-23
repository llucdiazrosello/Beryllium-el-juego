// Genera arte/piezas.json: todo lo que hornea Blender
import fs from 'fs';
import { B, shade } from './kit.mjs';
import * as D from './modelos.mjs';
import { LOOK, person } from './gente.mjs';
const out = {}, put = (n, o, x = {}) => out[n] = { ops: o, ...x }, S = (n, f, x) => { const b = new B(); f(b); put(n, b.o, x); };
for (let l = 1; l <= 6; l++) S('b_quirofano_' + l, b => D.BM.quirofano(b, l), { px: 1024 });
for (const t in D.BM) if (t != 'quirofano') for (const l of [1, 3, 5]) S(`b_${t}_${l}`, b => D.BM[t](b, l), { px: 1024 });
for (const k in LOOK) { const p = person(k); put('c_' + k, null, { parts: p.parts, px: 768, s: p.s, f: p.f, ghost: p.ghost }); }
for (const th of ['nube', 'casino', 'parl', 'cristal', 'aldea']) for (const k of ['core', 'tw', 'mort', 'wall']) put(`e_${th}_${k}`, D.enemy(k, th), { px: k == 'core' ? 1024 : 512 });
put('e_loot', D.enemy('loot', 'nube'), { px: 512 }); put('p_obra3', D.scaffold(3), { px: 512 }); put('p_obra4', D.scaffold(4), { px: 512 });
D.props(S); fs.writeFileSync(new URL('./piezas.json', import.meta.url), JSON.stringify(out)); console.log(Object.keys(out).length, 'modelos');
