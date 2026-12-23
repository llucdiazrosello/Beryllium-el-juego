// Todo el contenido del juego: aldeas, edificios, capítulos, personajes y batallas.

export const RES = {
  sangre: { n: 'Sangre', c: '#e8243f' },
  chips: { n: 'Chips', c: '#2fb6a3' },
  berilo: { n: 'Berilo rojo', c: '#ff2e63' },
  almas: { n: 'Almas', c: '#8fd6ff' },
};

export const ERAS = [
  null,
  { n: 'Roslyn', y: '1978', d: 'La casa de los abuelos, junto a la bahía.' },
  { n: 'Bellevue', y: '1982', d: 'El santuario de la medicina.' },
  { n: 'Nueva York', y: '1996', d: 'Otoño, amigos y un mineral imposible.' },
  { n: 'La cámara 208', y: '1997', d: 'De noche cambia todo.' },
  { n: 'Nuevo México', y: '1997', d: 'Desierto, cañones y berilo.' },
  { n: 'Beryllium', y: 'Hoy', d: 'Diez mil almas en una sola aldea.' },
];

// cost: [sangre, chips] del nivel 1 · g: factor por nivel · ch: capítulo en que se desbloquea
export const BLD = {
  quirofano: { n: 'Quirófano', s: 4, max: 1, d: 'El corazón de la aldea. Al subirlo de nivel, la historia avanza y todo a su alrededor cambia.', ch: 1 },
  banco: { n: 'Banco de sangre', s: 3, max: 3, cost: [0, 60], g: 2.15, ch: 1, prod: 'sangre', d: 'Produce sangre. Roja, viva, oxigenada.' },
  taller: { n: 'Taller de chips', s: 3, max: 3, cost: [60, 0], g: 2.15, ch: 2, prod: 'chips', d: 'Fabrica los chips que alimentan la Z4.' },
  biblio: { n: 'Biblioteca del abuelo', s: 3, max: 1, cost: [120, 120], g: 2.1, ch: 3, d: 'Tener cultura es saber dónde buscar. Cada nivel suma un 8 % a toda la producción.' },
  parque: { n: 'Rincón de Central Park', s: 3, max: 1, cost: [150, 100], g: 2.0, ch: 5, mood: 'alegria', d: 'Un banco, una bici y olor a hojas secas. Aquí se alegra la gente.' },
  planta2: { n: 'Planta −2', s: 3, max: 1, cost: [250, 250], g: 2.2, ch: 6, d: 'Pasillos de azulejo blanco. Guarda más sangre y más chips.' },
  z4: { n: 'La Z4', s: 3, max: 1, cost: [400, 500], g: 2.3, ch: 8, d: 'Conserva las almas de los pacientes. Cada nivel abre más escaños en el Parlamento.' },
  muelle: { n: 'Muelle de William', s: 3, max: 1, cost: [500, 300], g: 2.0, ch: 10, d: 'Un velero de ocho metros y un pirata al timón. Desde aquí se sale a la batalla.' },
  roger: { n: 'Despacho de Roger', s: 3, max: 1, cost: [500, 700], g: 2.1, ch: 12, prod: 'berilo', d: 'Lupa, malaquita y un cigarrillo imaginario. Encuentra un poco de berilo.' },
  pinky: { n: 'Pizza Pinky', s: 3, max: 1, cost: [700, 700], g: 2.0, ch: 13, mood: 'comida', d: 'La pizzería de los amigos. Aquí se quita el hambre.' },
  resi: { n: 'Residencia', s: 3, max: 2, cost: [800, 900], g: 2.0, ch: 14, mood: 'descanso', d: 'Camas para dormir tras la guardia. Cada nivel suma 4 plazas a tu equipo de batalla.' },
  musica: { n: 'Rincón de Mont', s: 3, max: 1, cost: [1200, 1200], g: 1.9, ch: 16, mood: 'alegria', d: 'Casetes grabados de la radio. Tócalo para cambiar la música.' },
  imagine: { n: 'Strawberry Fields', s: 3, max: 1, cost: [1500, 1500], g: 1.9, ch: 17, mood: 'alegria', d: 'El mosaico de Central Park. Sube el ánimo de toda la aldea.' },
  mina: { n: 'Mina de Taylor Creek', s: 3, max: 1, cost: [3000, 3000], g: 1.8, ch: 24, prod: 'berilo', d: 'Dicen que se agotó. Nadie buscó en la otra dirección.' },
};

export const RATE = { sangre: [0, 150, 260, 420, 650, 950, 1400], chips: [0, 150, 260, 420, 650, 950, 1400], berilo: [0, 2, 3, 4, 6, 8, 11] };
export const BTIME = [0, 4, 10, 18, 28, 40, 55];
export const QCOST = [0, 0, 500, 1500, 4000, 9500, 18000], QGEM = [0, 0, 0, 0, 10, 25, 50];
export const QTIME = [0, 0, 12, 20, 30, 40, 50];
export const BASECAP = 1500, CAP2 = [0, 3500, 8000, 14000, 24000, 40000, 60000];

export const CHARS = {
  brand: { n: 'Brand', from: 1, look: 'brandkid', d: 'Siente, oye y ve treinta veces más que los demás.', q: ['¿Y la sangre?', 'Ese autobús llega en un minuto. Lo oigo.', 'Qué bien se lo debió pasar tocando el piano.', 'Hoy el aire sabe a nitrógeno.', 'No la saborees, no la saborees…', 'Odio las nubes bajas.'] },
  mercy: { n: 'Mercy', from: 1, look: 'mercy', d: 'Neurocirujana. Dibuja cerebros con una mano y salva a gente con la otra.', q: ['¿Aún oyes el pitido?', 'Lo que no se demuestra, no me lo creo.', 'Coge bien el cuchillo, como un bisturí.', 'Hay cosas que te contaré cuando toque.'] },
  paul: { n: 'Paul', from: 1, look: 'paul', d: 'Cirujano cardíaco. Dicen que se parece a Omar Sharif.', q: ['Esto es un santuario.', 'A la gente le asusta lo que no es normal.', 'Un corazón se cose despacio.'] },
  abuelo: { n: 'El abuelo', from: 4, to: 12, look: 'abuelo', d: 'Escribe de pie, en su Hispano-Olivetti.', q: ['La cultura está en saber dónde buscar.', '¿Hay alguien debajo de la mesa?', 'Tac, tac, tac… ¡ding!'] },
  naomi: { n: 'Naomi', from: 5, to: 9, look: 'naomi', d: 'Olor a madreselva, jazmín y magnolia.', q: ['Hola, chico original.', 'La niña se llamará Ela. El niño, Luke.', '¿Cantamos a dos voces?'] },
  mont: { n: 'Mont', from: 6, look: 'mont', d: 'El celador. Alto, con auriculares y toda la música del mundo.', q: ['¡Hola, minicirujano!', '¿Otra vez esa canción?', 'Este edificio tiene habitaciones que no salen en los planos.'] },
  william: { n: 'William', from: 10, look: 'william', d: 'Médico para sus padres, pirata para sí mismo.', q: ['¡Ja, ja, ja!', 'Hoy hace un día perfecto para navegar.', '¿Una cerveza en cubierta?'] },
  laura: { n: 'Laura', from: 11, look: 'laura', d: 'Neurocirujana. Olor a vainilla y ojos verde esmeralda.', q: ['¿Y si el tiempo lo inventa el cerebro?', 'Primum non nocere, ¿recuerdas?', 'Te creo.', 'Que perdemos el tren…'] },
  andrew: { n: 'Dr. Gabauer', from: 11, look: 'andrew', d: 'Jefe de Neurocirugía, amigo de la familia y músico.', q: ['¿Quieres dejar de toquetear la sustancia gris?', '¿Quieres operar tú?'] },
  roger: { n: 'Roger', from: 12, look: 'roger', d: 'Geólogo. Lleva años dejando un vicio que nunca tuvo.', q: ['¡Berilo, berilo, berilo!', 'Espera, que apago el cigarro. Bueno, el gesto.', '¿Esto es una vela o una cerveza?'] },
  nora: { n: 'Nora', from: 18, look: 'klaus', d: 'Actriz berlinesa de los años veinte, recién llegada a otro cuerpo.', q: ['¡Mi voz! ¿Por qué suena así?', '¿Quieres un té?', 'Creo que me gustaría volver a enamorarme.'] },
  jose: { n: 'José', from: 24, look: 'jose', d: 'Guardián de una mina que no es suya. Siempre con palillo.', q: ['Las preguntas las hago yo.', '¿Cómo me ve, Doc?', 'Yo soy más animal que todos los animales.'] },
  leonard: { n: 'Leonard', from: 26, look: 'leonard', d: 'Preside el Parlamento. Mazo en mano.', q: ['¡Silencio en la sala!', 'Yo ya viví. Ahora te toca a ti.', 'Se aprueba por mayoría.'] },
};

export const TECH = [
  { id: 'piano', n: 'La pianista', d: 'Elisabeth Walden. +8 de ánimo para todos.', z: 1, c: 1 },
  { id: 'marinero', n: 'El marinero', d: 'Puestas de sol y delfines. +30 % de botín en batalla.', z: 1, c: 2 },
  { id: 'policia', n: 'El policía', d: 'Patrulla tu memoria. +20 % de vida del equipo.', z: 1, c: 3 },
  { id: 'nora', n: 'La actriz', d: 'Talento para ser muchas personas. +6 plazas de equipo.', z: 2, c: 4 },
  { id: 'tesla', n: 'El inventor', d: 'Da de comer a las palomas. +25 % de chips.', z: 2, c: 5 },
  { id: 'barbero', n: 'El barbero cirujano', d: 'Siglos de oficio. +25 % de sangre.', z: 3, c: 6 },
  { id: 'darwin', n: 'El naturalista', d: 'A bordo del Beagle. +20 % de daño del equipo.', z: 3, c: 7 },
  { id: 'anatomista', n: 'El anatomista', d: 'Conoce cada surco. Pulso más firme en las cirugías.', z: 4, c: 8 },
];

export const UNITS = {
  residente: { n: 'Residente', c: 15, s: 1, hp: 80, dps: 15, sp: 2.3, r: .8, ch: 1, look: 'residente', d: 'Rápido y barato. No duerme.' },
  celador: { n: 'Celador', c: 40, s: 3, hp: 380, dps: 15, sp: 1.5, r: .9, ch: 6, look: 'mont', d: 'Aguanta lo que le echen y va a por las torres.', def: 1 },
  enfermera: { n: 'Enfermera', c: 35, s: 2, hp: 75, heal: 22, sp: 1.9, r: 2.8, ch: 9, look: 'enfermera', d: 'Cura a quien tenga más cerca.' },
  pirata: { n: 'Pirata', c: 45, s: 3, hp: 110, dps: 30, sp: 1.8, r: 3.2, splash: 1.3, ch: 10, look: 'william', d: 'Lanza botellas que golpean en área.' },
  geologo: { n: 'Geólogo', c: 30, s: 2, hp: 70, dps: 24, sp: 1.8, r: 4.2, ch: 12, look: 'roger', d: 'Tira piedras desde muy lejos.' },
};
export const HEROES = {
  brand: { n: 'Brand', hp: 520, dps: 42, sp: 2.3, r: 1, ch: 1, look: 'brand', ab: 'Sentidos', abd: 'El doble de daño y velocidad durante 6 segundos.' },
  laura: { n: 'Laura', hp: 400, dps: 34, sp: 2, r: 3.4, ch: 11, look: 'laura', ab: 'Tiempo', abd: 'Detiene las torres durante 5 segundos.' },
  jose: { n: 'José', hp: 440, dps: 58, sp: 1.9, r: 5, ch: 24, look: 'jose', ab: 'Winchester', abd: 'Un disparo enorme a la torre más cercana.' },
};

export const BATTLES = {
  b1: { n: 'Tormenta en la bahía', th: 'nube', lv: 1, env: 1, d: 'Un sábado perfecto para navegar… hasta que bajan las nubes.', tw: 3, loot: [500, 500, 3] },
  b2: { n: 'La niebla de febrero', th: 'nube', lv: 2, env: 3, d: 'La niebla cubre las calles. Hay que abrirse paso.', tw: 4, loot: [900, 900, 5] },
  b3: { n: 'The Gold Life', th: 'casino', lv: 4, env: 4, d: 'Alguien ha hecho daño a Mont. Esta noche, la casa pierde.', tw: 6, loot: [3000, 3000, 12] },
  b4: { n: 'Ícaro', th: 'nube', lv: 5, env: 5, d: 'Hay dos remedios para la misonefia: que se vayan las nubes, o volar por encima.', tw: 6, loot: [3500, 3500, 14] },
  b5: { n: 'El Parlamento', th: 'parl', lv: 6, env: 6, d: 'Todas las voces hablan a la vez. Hay que llegar al estrado.', tw: 7, loot: [4500, 4500, 18] },
  b6: { n: 'Las diez mil almas', th: 'cristal', lv: 7, env: 6, d: 'Todo o nada.', tw: 8, loot: [6000, 6000, 25] },
};

// Objetivos: build, level, collect, mini, battle, mood, op, talk, tech, q
export const CH = [
  null,
  { n: 'Sangre y felicidad', t: 'Brand imagina la felicidad como una cascada en el día más caluroso del año. Solo hay algo mejor: que el agua sea roja. Empecemos por ahí.', g: [{ t: 'build', id: 'banco' }, { t: 'collect', r: 'sangre', n: 60 }] },
  { n: 'El Big Boom', cine: 'boom', t: 'Cuatro de Julio en la bahía. Brand tiene seis años y nunca llegó a ver la cascada de fuego. Al despertar, el mundo suena distinto.', g: [{ t: 'build', id: 'taller' }, { t: 'collect', r: 'chips', n: 60 }] },
  { n: 'El despertar', t: 'En el sótano hay un frasco. Brand toca lo que guarda y oye música. Mercy irá luego al registro: la donante era pianista.', g: [{ t: 'mini', id: 'piano' }, { t: 'build', id: 'biblio' }] },
  { n: 'Tripitaka', t: 'Cinco libros sagrados en dos años y, de postre, Darwin. En casa del abuelo los libros no caben en las estanterías.', g: [{ t: 'level', id: 'biblio', n: 2 }, { t: 'level', id: 'banco', n: 2 }] },
  { n: 'Naomi', t: 'Una bici, un candado y, de pronto, olor a jazmín. «Hola, chico original». El mejor día del instituto.', g: [{ t: 'build', id: 'parque' }, { t: 'talk', id: 'naomi' }, { t: 'q', n: 2 }] },

  { n: 'Bellevue', t: 'Escondido en una mesa con ruedas, Brand entra en el santuario de la medicina. Allí le espera un celador muy alto con auriculares.', g: [{ t: 'talk', id: 'mont' }, { t: 'build', id: 'planta2' }] },
  { n: 'El 307', t: '4 de noviembre de 1996. En la planta −2 algo hace clic cada dos segundos. Nadie más puede oírlo. Sigue el sonido.', g: [{ t: 'mini', id: 'clic' }], cineOut: '307' },
  { n: 'Thomas Seidel', t: 'Detrás del cajón hay una cámara que no sale en los planos: libros, polvo, una mesa de caoba y un ordenador que brilla en rojo.', g: [{ t: 'build', id: 'z4' }, { t: 'level', id: 'taller', n: 2 }] },
  { n: 'Eternidad', t: 'Diez mil nombres en una pantalla y un botón: Übermitteln. ¿Y si la muerte no fuera el final? Primero hay que aprender el oficio.', g: [{ t: 'op', n: 2 }, { t: 'tech', n: 1 }, { t: 'q', n: 3 }] },

  { n: 'La vida pirata, la vida mejor', t: 'William tiene dos oficios: médico y pirata. Sábado de noviembre, sol, un velero y unas nubes que nadie ha invitado.', g: [{ t: 'build', id: 'muelle' }, { t: 'battle', id: 'b1' }] },
  { n: 'Espacio-tiempo', cine: 'laura', t: 'Laura Martinsen sostiene que el tiempo lo inventa el cerebro. El público la escucha con la boca abierta y la lengua fuera.', g: [{ t: 'talk', id: 'laura' }, { t: 'level', id: 'biblio', n: 3 }] },
  { n: 'Berilo rojo', t: '¡Es bixbita! Roger casi suelta su cigarrillo imaginario. Be₃Al₂(SiO₃)₆: de los minerales más raros del mundo, y la Z4 está llena.', g: [{ t: 'build', id: 'roger' }, { t: 'collect', r: 'berilo', n: 3 }] },
  { n: 'Pizza Pinky', t: '¡Aceptados los dos! Cerveza, pizza y un brindis de Roger con el candelero. Después, un paseo por Roslyn y un tren que casi se escapa.', g: [{ t: 'build', id: 'pinky' }, { t: 'mood', n: 70 }] },
  { n: 'Miedo y valor', t: 'Febrero. La niebla borra las calles y Brand ve el miedo ajeno en forma de copos morados. Toca reunir un equipo.', g: [{ t: 'build', id: 'resi' }, { t: 'battle', id: 'b2' }] },
  { n: 'Vida y muerte', t: 'Otra guardia. Entre tanto paciente, Grace y Anthony: cincuenta y cinco años juntos y una despedida de puntillas. Somos polvo de estrellas.', g: [{ t: 'op', n: 3 }, { t: 'q', n: 4 }] },

  { n: 'Tristeza', t: 'Primer ensayo con la Z4. Funciona a medias. Brand camina horas y termina en Bryant Park, donde Tesla daba de comer a las palomas.', g: [{ t: 'build', id: 'musica' }, { t: 'level', id: 'z4', n: 2 }] },
  { n: 'Imagine', t: 'Una almendra, un banco de Central Park y un músico cantando a Lennon. Laura pide una promesa. Brand se la da con los dedos cruzados.', g: [{ t: 'build', id: 'imagine' }, { t: 'mood', n: 75 }] },
  { n: 'Grand Central', t: 'Entre miles de viajeros, uno destaca: Klaus, profesor de filosofía, un cuerpo sin alma. Al otro lado, en la Z4, espera una actriz sin cuerpo.', g: [{ t: 'level', id: 'resi', n: 2 }, { t: 'op', n: 2 }] },
  { n: 'Übermitteln', t: 'Suena Wagner en la cámara. Siete sondas de berilo y un botón. Repite la secuencia sin fallar.', g: [{ t: 'mini', id: 'uber' }], cineOut: 'uber' },
  { n: 'Pasión', t: 'Laura escucha a Bach. Brand sonríe y calla. Por dentro ya no habla una sola voz: empieza a formarse un Parlamento.', g: [{ t: 'tech', n: 3 }, { t: 'level', id: 'musica', n: 2 }] },
  { n: 'La verdad', cine: 'verdad', t: 'Dos arañas rojas en un escáner. Mercy abre el cajón 208 y cuenta, por fin, lo que pasó en julio del 78.', g: [{ t: 'talk', id: 'mercy' }, { t: 'q', n: 5 }] },

  { n: 'Ex calce liberatus', t: 'Mont está en la UCI. No hay tiempo de esperar a nadie. Brand pide el bisturí que le regaló su amigo: el de su primera cirugía.', g: [{ t: 'mini', id: 'mont' }] },
  { n: 'Venganza', t: 'Un club de apuestas en Chinatown, un rabino que cojea y un disco de rock progresivo. La pasión dulcísima.', g: [{ t: 'battle', id: 'b3' }] },
  { n: 'Nuevo México', cine: 'nm', t: 'Pinos, tierra blanca y un Winchester. José ofrece un trato: la mitad del berilo a cambio de una cara nueva. Roswell queda cerca.', g: [{ t: 'mini', id: 'mina' }, { t: 'build', id: 'mina' }] },
  { n: 'Ícaro y sus nubes bajas', t: 'Misonefia: odio a las nubes bajas. Brand diseña alas, imagina una policía aérea y decide despegar.', g: [{ t: 'battle', id: 'b4' }, { t: 'op', n: 2 }] },
  { n: 'El Presidente', cine: 'presi', t: 'Mercy pronuncia un nombre: Leonard. En el Parlamento de Brand hablan todos a la vez, hasta que alguien golpea con el mazo.', g: [{ t: 'battle', id: 'b5' }, { t: 'q', n: 6 }] },

  { n: 'Secuestro', t: 'Un bloody mary poco picante en el Greenwich. Nora anda dando brincos y quiere enamorarse. Brand le pide ayuda, y no para algo bueno.', g: [{ t: 'talk', id: 'nora' }, { t: 'level', id: 'z4', n: 4 }] },
  { n: 'Primum non nocere', t: 'Ante todo, no hacer daño. Laura abre la puerta de la cámara y para la cirugía. Demuestra que se puede operar de otra manera.', g: [{ t: 'prec', n: 85 }, { t: 'mood', n: 80 }] },
  { n: 'Todo o nada', t: 'José estrena cara y ojos azules. Brand quiere serlo todo: todas las almas, todas las voces. En sueños, una mujer pelirroja le pide que abra los ojos.', g: [{ t: 'tech', n: 7 }, { t: 'battle', id: 'b6' }] },
  { n: 'Nacimiento', t: 'Un espejo en el techo, un disco girando y quince piedras rojas. Laura entra en la sala. Esta vez, operáis juntos.', g: [{ t: 'mini', id: 'final' }], cineOut: 'final' },
];
export const eraOf = c => c <= 5 ? 1 : c <= 9 ? 2 : c <= 15 ? 3 : c <= 21 ? 4 : c <= 26 ? 5 : 6;

export const PATIENTS = ['un taxista del Bronx', 'una pianista con migraña', 'un pitcher de los Yankees', 'un marinero de New Rochelle', 'una profesora de Trinity', 'un quesero de Little Italy', 'una soprano nerviosa', 'un vendedor de perritos calientes', 'un veterinario de Roswell', 'una violinista de la Filarmónica'];

const p = {
  gota: '<path d="M32 5C22 20 13 29 13 41a19 19 0 0 0 38 0C51 29 42 20 32 5z" fill="#e8243f" stroke="#5c0716" stroke-width="4"/><path d="M22 40a10 10 0 0 0 8 11" fill="none" stroke="#ff9aa6" stroke-width="5" stroke-linecap="round"/>',
  chip: '<g stroke="#0d3a36" stroke-width="4" stroke-linecap="round"><path d="M22 6v10M32 6v10M42 6v10M22 48v10M32 48v10M42 48v10M6 22h10M6 32h10M6 42h10M48 22h10M48 32h10M48 42h10"/></g><rect x="13" y="13" width="38" height="38" rx="7" fill="#2fb6a3" stroke="#0d3a36" stroke-width="4"/><rect x="23" y="23" width="18" height="18" rx="4" fill="#ff2e63" stroke="#0d3a36" stroke-width="3"/>',
  gema: '<path d="M32 4 54 17v30L32 60 10 47V17z" fill="#ff2e63" stroke="#5c0716" stroke-width="4" stroke-linejoin="round"/><path d="M32 4v18L10 17M32 22l22-5M32 22 18 42l-8 5M32 22l14 20 8 5M18 42h28M32 60 18 42M32 60l14-18" fill="none" stroke="#ffb3c4" stroke-width="2.5" stroke-linejoin="round"/>',
  alma: '<path d="M32 6c13 0 19 10 19 21v28l-7-6-6 7-6-7-6 7-6-7-7 6V27C13 16 19 6 32 6z" fill="#8fd6ff" stroke="#123a55" stroke-width="4" stroke-linejoin="round"/><circle cx="25" cy="27" r="4" fill="#123a55"/><circle cx="39" cy="27" r="4" fill="#123a55"/>',
  bisturi: '<path d="M50 6c4 4 4 8 1 12L36 36l-8-8L43 9c2-3 5-4 7-3z" fill="#eef4f6" stroke="#23343c" stroke-width="4" stroke-linejoin="round"/><path d="M28 28l8 8-20 21c-3 3-7 2-9-1-2-2-2-5 1-8z" fill="#2fb6a3" stroke="#23343c" stroke-width="4" stroke-linejoin="round"/>',
  libro: '<path d="M8 12c9-3 17-2 24 3 7-5 15-6 24-3v38c-9-3-17-2-24 3-7-5-15-6-24-3z" fill="#fff3dc" stroke="#4a1420" stroke-width="4" stroke-linejoin="round"/><path d="M32 15v38" stroke="#4a1420" stroke-width="4"/><path d="M15 22c4-1 7 0 10 1M15 31c4-1 7 0 10 1M39 23c3-1 6-2 10-1M39 32c3-1 6-2 10-1" stroke="#e8243f" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
  martillo: '<path d="M10 20 26 6l14 12-6 7-5-4-11 10z" fill="#c9d6db" stroke="#23343c" stroke-width="4" stroke-linejoin="round"/><path d="m27 27 7-6 23 26c3 4-4 11-8 7z" fill="#c67a3b" stroke="#23343c" stroke-width="4" stroke-linejoin="round"/>',
  ancla: '<circle cx="32" cy="12" r="6" fill="none" stroke="#fff" stroke-width="6"/><path d="M32 18v36M18 27h28M8 36c2 13 12 19 24 19s22-6 24-19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  sonrisa: '<circle cx="32" cy="32" r="25" fill="#ffd05a" stroke="#5a3a06" stroke-width="4"/><circle cx="23" cy="26" r="3.6" fill="#5a3a06"/><circle cx="41" cy="26" r="3.6" fill="#5a3a06"/><path d="M19 37c6 11 20 11 26 0" fill="none" stroke="#5a3a06" stroke-width="4.5" stroke-linecap="round"/>',
  serio: '<circle cx="32" cy="32" r="25" fill="#ffd05a" stroke="#5a3a06" stroke-width="4"/><circle cx="23" cy="26" r="3.6" fill="#5a3a06"/><circle cx="41" cy="26" r="3.6" fill="#5a3a06"/><path d="M21 42h22" fill="none" stroke="#5a3a06" stroke-width="4.5" stroke-linecap="round"/>',
  estrella: '<path d="m32 5 8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2z" fill="#ffc93c" stroke="#6b4200" stroke-width="4" stroke-linejoin="round"/>',
  check: '<path d="m12 34 14 14 26-32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
  equis: '<path d="m16 16 32 32M48 16 16 48" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
  nota: '<path d="M24 48V14l28-7v34" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="17" cy="48" r="8" fill="#fff"/><circle cx="45" cy="41" r="8" fill="#fff"/>',
  mudo: '<path d="M24 48V14l28-7v34" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" opacity=".45"/><path d="m10 10 44 44" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  casa: '<path d="M6 32 32 9l26 23" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 32v23h36V32" fill="#fff"/>',
  parl: '<path d="M8 24 32 8l24 16z" fill="#8fd6ff" stroke="#123a55" stroke-width="4" stroke-linejoin="round"/><path d="M15 28v20M26 28v20M38 28v20M49 28v20" stroke="#8fd6ff" stroke-width="6"/><path d="M8 54h48" stroke="#8fd6ff" stroke-width="7" stroke-linecap="round"/>',
};
export const svg = (k, s = '') => `<svg viewBox="0 0 64 64" ${s} aria-hidden="true">${p[k]}</svg>`;
export const svgURI = k => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${p[k]}</svg>`);
export const RI = { sangre: 'gota', chips: 'chip', berilo: 'gema', almas: 'alma' };
