// Estado de la partida, economía y objetivos
import { BLD, RATE, BTIME, QCOST, QGEM, QTIME, BASECAP, CAP2, CHARS, CH, eraOf, TECH } from './data.js';
export const hooks = [], names = {};  // otros módulos escuchan lo que pasa y registran nombres de lugares
const KEY = 'beryllium-juego-1';
const fresh = () => ({ v: 1, clk: 0, t: Date.now(), res: { sangre: 120, chips: 120, berilo: 5, almas: 0 }, b: [{ i: 1, t: 'quirofano', x: -2, z: -3, l: 1, s: 0 }], nid: 2, ch: 1, g: {}, card: 0, need: {}, job: {}, tech: [], army: {}, pat: { n: 1, at: 0 }, ops: 0, sk: 1, won: {}, seen: {}, gift: 0, end: 0, snd: 1, juke: '', hero: {}, team: [], items: [], jobs: [], v2: 1, raid: 0, vis: 0, day: '' });
export let S = fresh();
export const reset = () => { S = fresh(); save(); };
export function save() { S.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }
export function load() { let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch { } d = window.claude?.hot?.data?.S || d; if (d?.v == 1) { const old = !d.v2; S = Object.assign(fresh(), d); if (old) migrate(); S.clk += Math.max(0, Math.min(12 * 3600, (Date.now() - S.t) / 1000)); } return S; }
function migrate() { // partidas de la primera versión: conservan todo y Brand recibe su nivel
  S.v2 = 1; S.g = {}; S.card = 0; const l = Math.max(1, Math.min(4 + S.b[0].l * 6, Math.round(S.ch * 1.15))); S.hero = { brand: { l, x: 0, eq: [], p: l - 1, s: {} } }; for (const k in S.won) if (!/^b\d$/.test(k)) delete S.won[k]; for (const b of S.b) b.s = 0;
}
export const bs = t => S.b.filter(b => b.t == t && !(b.n));           // terminados
export const lvl = t => Math.max(0, ...S.b.filter(b => b.t == t && !b.n).map(b => b.l));
export const q = () => S.b.find(b => b.t == 'quirofano').l;
export const era = () => q();
export const has = id => S.tech.includes(id);
export const cap = r => r == 'berilo' || r == 'almas' ? 9999 : BASECAP + (lvl('planta2') ? CAP2[lvl('planta2')] : 0) + (q() - 1) * 3500;
export function cost(t, l) { // coste de llegar al nivel l
  if (t == 'quirofano') return { sangre: QCOST[l], chips: QCOST[l], ...(QGEM[l] ? { berilo: QGEM[l] } : {}) };
  const d = BLD[t]; let k = d.g ** (l - 1); const n = S.b.filter(b => b.t == t).length; if (l == 1 && d.max > 1 && d.prod && n) k = 7 * n ** 2.2; else if (l == 1 && n) k = 2.2 ** n;
  const r = v => v ? Math.round(v * k / 10) * 10 : 0; return { sangre: r(d.cost[0]), chips: r(d.cost[1]) };
}
export const btime = (t, l) => t == 'quirofano' ? QTIME[l] : l == 1 ? 4 + BLD[t].ch * 3 : BTIME[l];
export const can = c => Object.keys(c).every(k => S.res[k] >= c[k]);
export function pay(c) { if (!can(c)) return false; for (const k in c) S.res[k] -= c[k]; return true; }
export function gain(r, n) { const c = cap(r), a = Math.max(0, Math.min(n, c - S.res[r])); S.res[r] += a; return a; }
export const maxOf = t => { const d = BLD[t]; return d.prod == 'sangre' || d.prod == 'chips' ? Math.min(d.max, q() >= 4 ? 3 : q() >= 2 ? 2 : 1) : t == 'torre' ? Math.max(1, q() - 1) : d.max > 1 ? (q() >= 4 ? 2 : 1) : d.max; };
export const people = () => Object.keys(CHARS).filter(k => S.ch >= CHARS[k].from && S.ch <= (CHARS[k].to || 99));
export function need(k) { return S.need[k] ||= { comida: 78, descanso: 80, alegria: 72 }; }
export function mood() {
  const P = people(); let s = 0; for (const k of P) { const n = need(k); s += (n.comida + n.descanso + n.alegria) / 3; }
  return Math.max(0, Math.min(100, s / P.length + (has('piano') ? 8 : 0) + lvl('imagine') * 2 + lvl('musica') * 1.5 + lvl('parque') + lvl('pinky')));
}
export const workers = r => people().filter(k => S.job[k] == r).length;
export function mult(r) { return (.6 + mood() / 125) * (1 + .08 * lvl('biblio')) * (r == 'berilo' ? 1 : 1 + .12 * workers(r)) * (r == 'chips' && has('tesla') ? 1.25 : 1) * (r == 'sangre' && has('barbero') ? 1.25 : 1); }
export const rate = b => { const r = BLD[b.t].prod; return r && !b.n ? RATE[r][b.l] * mult(r) : 0; }; // por minuto
export const scap = b => { const r = BLD[b.t].prod; return r == 'berilo' ? 3 + b.l * 3 : Math.round(RATE[r][b.l] * 5); };
export const armyCap = () => 6 + lvl('muelle') * 3 + S.b.filter(b => b.t == 'resi' && !b.n).reduce((a, b) => a + b.l * 4, 0) + (q() - 1) * 2 + (has('nora') ? 6 : 0);
export const seats = () => TECH.filter(t => t.z <= lvl('z4'));
export const busy = () => S.b.filter(b => b.e).length;
export const BUILDERS = 2;

// objetivos
export function goals() {
  const c = CH[S.ch]; if (!c || S.end) return [];
  return c.g.map((g, i) => { let v = 0, n = 1; const p = S.g[i] || 0;
    if (g.t == 'build') v = bs(g.id).length ? 1 : 0; else if (g.t == 'level') { v = lvl(g.id); n = g.n; } else if (g.t == 'q') { v = q(); n = g.n; } else if (g.t == 'mood') { v = Math.round(mood()); n = g.n; if (p) v = n; } else if (g.t == 'tech') { v = S.tech.length; n = g.n; } else if (g.t == 'heroe') { v = S.hero[g.id]?.l || 1; n = g.n; } else if (g.t == 'nodo') v = S.won[g.id] ? 1 : 0;
    else if (['collect', 'op', 'visita', 'defensa'].includes(g.t)) { v = Math.floor(p); n = g.n; } else v = p ? 1 : 0;
    return { ...g, i, v: Math.min(v, n), n, ok: v >= n }; });
}
export function ev(t, id, n = 1) { for (const h of hooks) h(t, id, n); const c = CH[S.ch]; if (!c || S.end) return; c.g.forEach((g, i) => { if (g.t == t && (g.id == id || g.r == id || ['op', 'visita', 'defensa'].includes(g.t) || (g.t == 'prec' && id >= g.n))) S.g[i] = (S.g[i] || 0) + n; }); }
export const gname = g => ({ build: () => `Construye: ${BLD[g.id].n}`, level: () => `${BLD[g.id].n} a nivel ${g.n}`, collect: () => `Recoge ${g.n} de ${({ sangre: 'sangre', chips: 'saber', berilo: 'berilo' })[g.r]}`, q: () => `Sube el Quirófano a nivel ${g.n}`, mood: () => `Ánimo de la aldea al ${g.n} %`, tech: () => g.n == 1 ? 'Despierta un alma en la Z4' : `Despierta ${g.n} almas en la Z4`, op: () => g.n == 1 ? 'Opera a un paciente' : `Opera a ${g.n} pacientes`, prec: () => `Opera con un ${g.n} % de precisión`, talk: () => `Habla con ${CHARS[g.id].n}`, nodo: () => `Conquista: ${names[g.id] || g.id}`, heroe: () => `${CHARS[g.id].n} a nivel ${g.n}`, visita: () => 'Atiende a un visitante', defensa: () => 'Defiende la aldea de un asalto', mini: () => ({ piano: 'Repite la melodía de la pianista', clic: 'Encuentra el origen del clic', uber: 'Completa la transferencia', mont: 'Opera a Mont', mina: 'Encuentra berilo en la mina', final: 'La última cirugía' })[g.id] })[g.t]();
