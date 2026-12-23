// El mapa: lugares que conquistar, rivales y visitantes
import * as st from './state.js';
const F = (look, n, l, t, mv, b) => ({ look, n, l, t, mv, b });
// k: duelo | asalto | aldea · x,y en % dentro de su región · boss: duelo tras el asalto
export const NODE = [
  { id: 'bahia', r: 1, k: 'aldea', n: 'Cabaña de la bahía', ch: 3, x: 26, y: 70, lv: .6, tw: 1, loot: [220, 220, 2], d: 'Unos vecinos se han llevado los libros del abuelo. Ve a por ellos.' },
  { id: 'ajedrez', r: 1, k: 'duelo', n: 'Club de ajedrez', ch: 4, x: 68, y: 58, item: 'tablero', loot: [160, 260, 2], d: 'Los Aldright ganan todos los torneos de Trinity. Hasta hoy.', foes: [F('aldright', 'Aldright', 3, 'mente', ['jaque', 'golpe', 'mate'])] },
  { id: 'pista', r: 1, k: 'duelo', n: 'Pista de Trinity', ch: 5, x: 30, y: 38, item: 'balon', loot: [300, 260, 3], d: 'Tim Beaudette mide uno noventa y cinco y no falla un tiro.', foes: [F('raymond', 'Suplente', 3, 'alma', ['golpe', 'rebote']), F('tim', 'Tim Beaudette', 5, 'cuerpo', ['rebote', 'canasta', 'golpe'])] },
  { id: 'hempstead', r: 1, k: 'asalto', n: 'Nubes de Hempstead', ch: 5, x: 70, y: 22, th: 'nube', env: 1, lv: 1, tw: 2, loot: [420, 420, 4], d: 'Las primeras nubes bajas. Brand las odia desde ya.' },
  { id: 'guardia', r: 2, k: 'duelo', n: 'Urgencias', ch: 7, x: 30, y: 72, item: 'frontal', loot: [600, 600, 4], d: 'El doctor Blond pasa revista. «No me defrauden».', foes: [F('residente', 'Residente', 7, 'cuerpo', ['golpe', 'bisturi']), F('blond', 'Dr. Blond', 9, 'mente', ['sermon', 'expediente', 'punyo'])] },
  { id: 'avenida', r: 2, k: 'aldea', n: 'Primera Avenida', ch: 6, x: 68, y: 56, lv: 1.6, tw: 3, loot: [900, 900, 4], d: 'Una clínica rival, justo enfrente del Bellevue.' },
  { id: 'adjunto', r: 2, k: 'duelo', n: 'El TAC humano', ch: 8, x: 32, y: 38, item: 'hamilton', loot: [800, 900, 5], d: '«¡Ya tenemos un estudiante que podemos usar como TAC!». A ver quién ríe el último.', foes: [F('enfermera', 'Enfermera', 9, 'alma', ['primum', 'golpe']), F('adjunto', 'El adjunto', 11, 'alma', ['risotada', 'punyo', 'expediente'])] },
  { id: 'morgue', r: 2, k: 'asalto', n: 'Ecos de la morgue', ch: 9, x: 70, y: 20, th: 'cristal', env: 4, lv: 2.2, tw: 4, loot: [1300, 1300, 6], d: 'La Z4 se ha despertado de noche. Sus ecos también.' },
  { id: 'b1', r: 3, k: 'asalto', n: 'Tormenta en la bahía', ch: 10, x: 28, y: 76, th: 'nube', env: 1, lv: 2.8, tw: 4, loot: [2000, 2000, 8], d: 'Un sábado perfecto para navegar… hasta que bajan las nubes.' },
  { id: 'cubierta', r: 3, k: 'duelo', n: 'Cubierta de William', ch: 10, x: 68, y: 66, item: 'brujula', loot: [1500, 1500, 6], d: 'Un combate entre amigos. El que pierda paga las cervezas.', foes: [F('william', 'William', 14, 'cuerpo', ['botella', 'ron', 'abordaje'])] },
  { id: 'schultz', r: 3, k: 'duelo', n: 'Quirófano de Schultz', ch: 12, x: 30, y: 46, item: 'malaq', loot: [2200, 2200, 8], d: 'Brand corrigió una sutura suya y casi le expulsan. El doctor no lo ha olvidado.', foes: [F('residente', 'Residente', 15, 'cuerpo', ['bisturi', 'mosquito']), F('adjunto', 'El adjunto', 15, 'alma', ['risotada', 'punyo']), F('schultz', 'Dr. Schultz', 17, 'mente', ['sermon', 'electro', 'expediente'])] },
  { id: 'columbia', r: 3, k: 'aldea', n: 'Campus de Columbia', ch: 13, x: 70, y: 36, lv: 3.6, tw: 5, loot: [3000, 3000, 9], d: 'Tienen una colección de minerales que Roger lleva años deseando.' },
  { id: 'b2', r: 3, k: 'asalto', n: 'La niebla de febrero', ch: 14, x: 38, y: 17, th: 'nube', env: 3, lv: 4.2, tw: 5, loot: [3800, 3800, 10], d: 'La niebla cubre las calles. Hay que abrirse paso.' },
  { id: 'bryant', r: 4, k: 'aldea', n: 'Bryant Park', ch: 16, x: 28, y: 70, lv: 4.8, tw: 6, loot: [5000, 5000, 11], d: 'Las palomas de Tesla tienen dueño nuevo.' },
  { id: 'empenyos', r: 4, k: 'duelo', n: 'Casa de empeños', ch: 17, x: 68, y: 54, item: 'casete', loot: [4500, 4500, 10], d: 'Dos matones han empeñado los casetes de Mont.', foes: [F('maton', 'Matón', 19, 'cuerpo', ['punyo', 'golpe']), F('maton', 'Matón mayor', 21, 'cuerpo', ['punyo', 'destorn', 'trampa'])] },
  { id: 'central', r: 4, k: 'asalto', n: 'Grand Central', ch: 18, x: 34, y: 32, th: 'parl', env: 4, lv: 5.6, tw: 6, loot: [6500, 6500, 12], d: 'Hora punta. Miles de almas con prisa y ninguna quiere escuchar.', boss: [F('togado', 'La Prisa', 23, 'mente', ['clamor', 'mocion', 'clic'])] },
  { id: 'b3', r: 5, k: 'asalto', n: 'The Gold Life', ch: 23, x: 30, y: 78, th: 'casino', env: 4, lv: 6.6, tw: 7, loot: [9000, 9000, 15], item: 'corbata', d: 'Alguien ha hecho daño a Mont. Esta noche, la casa pierde.', boss: [F('antonio', 'Antonio', 26, 'cuerpo', ['punyo', 'destorn', 'trampa']), F('mario', 'Mario', 27, 'mente', ['trampa', 'punyo', 'electro'])] },
  { id: 'roswell', r: 5, k: 'duelo', n: 'Clínica de Roswell', ch: 24, x: 70, y: 62, item: 'herradura', loot: [8000, 8000, 14], d: 'Ray Chávez opera vacas, caballos y lo que haga falta.', foes: [F('maton', 'Ayudante', 26, 'cuerpo', ['punyo', 'tubo']), F('chavez', 'Ray Chávez', 28, 'mente', ['tubo', 'relincho', 'electro'])] },
  { id: 'canyon', r: 5, k: 'duelo', n: 'Cañón Paramount', ch: 24, x: 30, y: 47, item: 'palillo', loot: [8000, 8000, 14], d: 'José quiere saber si el Doc también sabe pelear.', foes: [F('jose', 'José', 29, 'cuerpo', ['winche', 'palillo', 'taconeo'])] },
  { id: 'b4', r: 5, k: 'asalto', n: 'Ícaro', ch: 25, x: 68, y: 32, th: 'nube', env: 5, lv: 7.4, tw: 7, loot: [11000, 11000, 16], d: 'Hay dos remedios para la misonefia: que se vayan las nubes, o volar por encima.' },
  { id: 'b5', r: 5, k: 'asalto', n: 'El Parlamento', ch: 26, x: 36, y: 14, th: 'parl', env: 6, lv: 8.2, tw: 8, loot: [14000, 14000, 20], item: 'mazo', d: 'Todas las voces hablan a la vez. Hay que llegar al estrado.', boss: [F('togado', 'Voz del sí', 29, 'mente', ['clamor', 'mocion']), F('togado', 'Voz del no', 29, 'alma', ['clamor', 'suenyo']), F('leonard', 'Leonard', 31, 'mente', ['mocion', 'mazo', 'dejavu'])] },
  { id: 'sotano', r: 6, k: 'duelo', n: 'Sótano del Greenwich', ch: 27, x: 28, y: 74, loot: [14000, 14000, 18], d: 'Max habla muy deprisa y no mira a los ojos. Nadie le pregunta nunca cómo está.', foes: [F('maton', 'Cliente', 31, 'cuerpo', ['punyo', 'destorn']), F('max', 'Max', 33, 'mente', ['quimica', 'electro', 'golpe'])] },
  { id: 'cristalina', r: 6, k: 'aldea', n: 'Aldea de cristal', ch: 28, x: 70, y: 60, lv: 9, tw: 8, loot: [18000, 18000, 22], d: 'Otra aldea que creció alrededor de un berilo. Es como mirarse.' },
  { id: 'b6', r: 6, k: 'asalto', n: 'Las diez mil almas', ch: 29, x: 30, y: 44, th: 'cristal', env: 6, lv: 9.8, tw: 9, loot: [24000, 24000, 28], d: 'Todo o nada.', boss: [F('eco', 'Eco primero', 34, 'alma', ['clamor', 'suenyo']), F('eco', 'Eco último', 35, 'cuerpo', ['punyo', 'bicoronal', 'mosquito'])] },
  { id: 'espejo', r: 6, k: 'duelo', n: 'El espejo', ch: 29, x: 70, y: 30, item: 'espejo', loot: [24000, 24000, 28], d: 'En el techo hay un espejo. Dentro, otro Brand.', foes: [F('sombra', 'El otro Brand', 36, 'alma', ['bisturi', 'mosquito', 'bicoronal', 'dejavu'])] },
  { id: 'roja', r: 6, k: 'duelo', n: 'La mujer de rojo', ch: 30, x: 40, y: 12, loot: [30000, 30000, 40], d: '«Soy tú». Coge su mano, si te atreves.', foes: [F('sofia', 'La mujer de rojo', 38, 'alma', ['vuelo', 'suenyo', 'dejavu', 'berilo'])] },
];
for (const n of NODE) { st.names[n.id] = n.n; for (const f of n.foes || n.boss || []) f.l += [0, 0, 0, 0, 2, 3, 4][n.r]; }
export const node = id => NODE.find(n => n.id == id);
export const open = n => st.S.ch >= n.ch;
export const won = n => !!st.S.won[n.id];
export const tribute = () => NODE.filter(won).reduce((a, n) => a + n.loot[0] * .02, 0); // por minuto
const PRE = ['Villa', 'Clínica', 'Aldea', 'Sanatorio', 'Colonia', 'Finca'], SUF = ['Haverford', 'Oyster Bay', 'Bellamy', 'Kensico', 'Rockaway', 'Mulberry', 'Hester', 'Montauk', 'Tarrytown', 'Saratoga', 'Lindenhurst', 'Peekskill'];
export function rivals() { // tres aldeas ajenas que van cambiando
  const S = st.S; if (!S.riv || S.clk > S.riv.t) S.riv = { t: S.clk + 900, l: [0, 1, 2].map(i => mk(i)) }; return S.riv.l;
}
function mk(i) { const S = st.S, r = Math.random, base = Math.min(.4 + S.ch * .29, .5 + (S.hero.brand?.l || 1) * .245) + Math.min(10, S.sk || 0) * .03 + (S.end ? 1 : 0), lv = Math.max(.5, base * [.75, 1, 1.25][i]), g = 190 * 1.52 ** Math.min(lv, 10); return { id: 'riv' + i, k: 'aldea', riv: 1, n: PRE[r() * PRE.length | 0] + ' ' + SUF[r() * SUF.length | 0], lv, tw: Math.min(9, 1 + (lv | 0)), env: 1 + (r() * st.q() | 0), seed: r() * 9999 | 0, loot: [g * (.8 + r() * .5) | 0, g * (.8 + r() * .5) | 0, 1 + (lv / 2 | 0)], d: ['Fácil', 'Igualada', 'Difícil'][i] }; }
export function rivDone(id) { const i = +id.slice(3); st.S.sk = (st.S.sk || 0) + 1; if (st.S.riv) st.S.riv.l[i] = mk(i); }

// Visitantes. k: trueque | pide | paciente | reta | regalo | ladron
export const VIS = [
  { id: 'tere', look: 'tere', n: 'Tía Tere', de: 'Barcelona', ch: 2, k: 'regalo', mood: 22, t: 'Traigo una botella del Priorat y noticias de la familia. ¡Qué grande estás!', b: 'Descorchar', ok: 'Toda la aldea brinda. Sube el ánimo.' },
  { id: 'elena', look: 'elena', n: 'Elena', de: 'Little Italy', ch: 2, k: 'trueque', da: 'sangre', por: 'chips', r: 1.5, t: 'Gorgonzola, gruyer, torta del Casar… Mi hija ha dibujado cada queso. ¿Hacemos un cambio?' },
  { id: 'ana', look: 'ana', n: 'Ana', de: 'Suiza', ch: 3, k: 'pide', r: 'sangre', x: 1, t: 'Estoy esperando una llamada muy importante y me he mareado. ¿Me dais un poco de sangre?' },
  { id: 'ladron', look: 'ladron', n: 'Ladrón', de: 'ninguna parte', ch: 4, k: 'ladron' },
  { id: 'praga', look: 'praga', n: 'Profesor Martinsen', de: 'Praga', ch: 5, k: 'pide', r: 'chips', x: 1.4, t: 'Mi familia opera cerebros desde hace tres generaciones. Necesito vuestro saber para terminar un libro.' },
  { id: 'vicente', look: 'vicente', n: 'Doctor Vicente', de: 'Valencia', ch: 6, k: 'regalo', mood: 30, item: 'paella', t: 'Veinte años en Nuevo México y sigo echando de menos el arroz. ¿Encendemos el fuego?', b: 'A la paella', ok: 'Sin chorizo. Todo el mundo repite.' },
  { id: 'retador', look: 'vigia', n: 'Aspirante', de: 'Boston', ch: 5, k: 'reta', t: 'Dicen que aquí vive el mejor cirujano del mundo. He venido a comprobarlo.' },
  { id: 'soprano', look: 'naomi', n: 'Soprano', de: 'Milán', ch: 7, k: 'paciente', t: 'Canto mañana en el Metropolitan y me duele mucho la cabeza. Solo me fío de vosotros.' },
  { id: 'kioto', look: 'kioto', n: 'Maestra Hanae', de: 'Kioto', ch: 9, k: 'trueque', da: 'chips', por: 'berilo', item: 'abanico', t: 'Una piedra roja a cambio de lo que sabéis. En mi casa decimos que las piedras escuchan.' },
  { id: 'berlin', look: 'klaus', n: 'Actor de paso', de: 'Berlín', ch: 12, k: 'paciente', t: 'He olvidado mi papel, mi nombre y dónde he dejado el sombrero. ¿Tiene arreglo?' },
  { id: 'reta2', look: 'aldright', n: 'Gran maestro', de: 'Reikiavik', ch: 10, k: 'reta', t: 'He ganado a todos los de mi isla. No era difícil: somos pocos.' },
  { id: 'estoc', look: 'roger', n: 'Geólogo', de: 'Estocolmo', ch: 13, k: 'trueque', da: 'sangre', por: 'berilo', t: 'Busco sangre con mucho hierro para un experimento. Pago en berilo.' },
];

// Encargos: tres a la vez, siempre hay algo que hacer
export const JOBS = [
  { t: 'collect', id: 'sangre', q: l => 300 * l ** 1.5, s: n => `Recoge ${n} de sangre` }, { t: 'collect', id: 'chips', q: l => 300 * l ** 1.5, s: n => `Recoge ${n} de saber` }, { t: 'op', q: () => 2, s: n => `Opera a ${n} pacientes`, ch: 2 }, { t: 'duelo', q: () => 1, s: () => 'Gana un duelo', ch: 4 }, { t: 'saqueo', q: () => 1, s: () => 'Gana un asalto a otra aldea', ch: 4 }, { t: 'mejora', q: () => 1, s: () => 'Mejora un edificio', ch: 2 }, { t: 'visita', q: () => 2, s: n => `Atiende a ${n} visitantes`, ch: 3 }, { t: 'nube', q: () => 2, s: n => `Revienta ${n} nubes bajas`, ch: 3 }, { t: 'charla', q: () => 3, s: n => `Charla con ${n} vecinos` }, { t: 'defensa', q: () => 1, s: () => 'Defiende la aldea de un asalto', ch: 8 },
];
export function jobs() { const S = st.S; S.jobs ||= []; while (S.jobs.length < 3) { const L = JOBS.filter((j, i) => (j.ch || 0) <= S.ch && !S.jobs.some(o => o.i == JOBS.indexOf(j)) && i != S.lastJ), j = L[Math.random() * L.length | 0], n = Math.round(j.q(st.q()) / 10) * 10 || j.q(st.q()); S.jobs.push({ i: JOBS.indexOf(j), n, v: 0 }); } return S.jobs; }
st.hooks.push((t, id, n) => { for (const o of jobs()) { const j = JOBS[o.i]; if (j.t == t && (!j.id || j.id == id)) o.v = Math.min(o.n, o.v + (n || 1)); } });
export const jobPay = () => ({ sangre: 180 * st.q() ** 1.7 | 0, chips: 180 * st.q() ** 1.7 | 0, berilo: 2 });
