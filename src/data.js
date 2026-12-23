// Todo el contenido del juego: aldeas, edificios, capítulos, personajes y batallas.

export const RES = {
  sangre: { n: 'Sangre', c: '#e8243f' },
  chips: { n: 'Saber', c: '#2f9fc4' },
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
  quirofano: { n: 'Quirófano', s: 4, max: 1, d: 'El corazón de la aldea. Cada nivel te lleva a una aldea nueva.', ch: 1 },
  banco: { n: 'Banco de sangre', s: 3, max: 3, cost: [0, 60], g: 2.7, ch: 1, prod: 'sangre', d: 'Produce sangre. Roja, viva, oxigenada.' },
  taller: { n: 'Aula de anatomía', s: 3, max: 3, cost: [60, 0], g: 2.7, ch: 2, prod: 'chips', d: 'Mercy da clase con un cerebro en un frasco. Produce saber.' },
  biblio: { n: 'Biblioteca del abuelo', s: 3, max: 1, cost: [350, 350], g: 2.6, ch: 3, d: 'Tener cultura es saber dónde buscar. Cada nivel suma un 8 % a toda la producción.' },
  estacion: { n: 'Estación de Roslyn', s: 3, max: 1, cost: [560, 480], g: 2.5, ch: 4, d: 'El tren trae visitantes de todo el mundo. A más nivel, más visitas y mejores premios.' },
  parque: { n: 'Rincón de Central Park', s: 3, max: 1, cost: [720, 560], g: 2.4, ch: 5, mood: 'alegria', d: 'Un banco, una bici y olor a hojas secas. Aquí se alegra la gente.' },
  planta2: { n: 'Planta −2', s: 3, max: 1, cost: [1120, 1120], g: 2.5, ch: 6, d: 'Pasillos de azulejo blanco. Guarda más sangre y más saber.' },
  torre: { n: 'Torre de vigía', s: 3, max: 4, cost: [1440, 1120], g: 2.5, ch: 8, d: 'Dispara a quien venga a robar. Sin torres, los asaltos salen caros.' },
  z4: { n: 'La Z4', s: 3, max: 1, cost: [2400, 2880], g: 2.4, ch: 8, d: 'Conserva las almas de los pacientes. Cada nivel abre más escaños en el Parlamento.' },
  muelle: { n: 'Muelle de William', s: 3, max: 1, cost: [4800, 3520], g: 2.2, ch: 10, d: 'Un velero de ocho metros y un pirata al timón. Cada nivel suma 3 plazas de tropa y un 5 % de botín.' },
  roger: { n: 'Despacho de Roger', s: 3, max: 1, cost: [5600, 7200], g: 2.2, ch: 12, prod: 'berilo', d: 'Lupa, malaquita y un cigarrillo imaginario. Encuentra un poco de berilo.' },
  pinky: { n: 'Pizza Pinky', s: 3, max: 1, cost: [7200, 7200], g: 2.1, ch: 13, mood: 'comida', d: 'La pizzería de los amigos. Aquí se quita el hambre.' },
  resi: { n: 'Residencia', s: 3, max: 2, cost: [8000, 8800], g: 2.1, ch: 14, mood: 'descanso', d: 'Camas para dormir tras la guardia. Cada nivel suma 4 plazas de tropa.' },
  musica: { n: 'Rincón de Mont', s: 3, max: 1, cost: [12800, 12800], g: 1.9, ch: 16, mood: 'alegria', d: 'Casetes grabados de la radio. Tócalo para cambiar la música.' },
  imagine: { n: 'Strawberry Fields', s: 3, max: 1, cost: [14400, 14400], g: 1.9, ch: 17, mood: 'alegria', d: 'El mosaico de Central Park. Sube el ánimo de toda la aldea.' },
  mina: { n: 'Mina de Taylor Creek', s: 3, max: 1, cost: [28800, 28800], g: 1.7, ch: 24, prod: 'berilo', d: 'Dicen que se agotó. Nadie buscó en la otra dirección.' },
};

export const RATE = { sangre: [0, 150, 300, 560, 980, 1650, 2600], chips: [0, 150, 300, 560, 980, 1650, 2600], berilo: [0, 1, 1.6, 2.3, 3.2, 4.2, 5.5] };
export const BTIME = [0, 6, 45, 160, 400, 800, 1300];
export const QCOST = [0, 0, 2300, 10500, 30000, 55000, 100000], QGEM = [0, 0, 0, 10, 30, 60, 100];
export const QTIME = [0, 0, 90, 300, 700, 1300, 2000];
export const BASECAP = 2500, CAP2 = [0, 8000, 20000, 45000, 85000, 130000, 200000];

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
  { id: 'tesla', n: 'El inventor', d: 'Da de comer a las palomas. +25 % de saber.', z: 2, c: 5 },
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


// Objetivos: build, level, collect, mini, battle, mood, op, talk, tech, q
export const CH = [
  null,
  { n: 'Sangre y felicidad', t: 'Brand imagina la felicidad como una cascada en el día más caluroso del año. Solo hay algo mejor: que el agua sea roja. Empecemos por ahí.', g: [{ t: 'build', id: 'banco' }, { t: 'collect', r: 'sangre', n: 200 }] },
  { n: 'El Big Boom', cine: 'boom', t: 'Cuatro de Julio en la bahía. Brand tiene seis años y nunca llegó a ver la cascada de fuego. Al despertar, el mundo suena distinto.', g: [{ t: 'build', id: 'taller' }, { t: 'collect', r: 'chips', n: 200 }, { t: 'visita', n: 1 }] },
  { n: 'El despertar', t: 'En el sótano hay un frasco. Brand toca lo que guarda y oye música. Mercy irá luego al registro: la donante era pianista.', g: [{ t: 'mini', id: 'piano' }, { t: 'build', id: 'biblio' }, { t: 'nodo', id: 'bahia' }] },
  { n: 'Tripitaka', t: 'Cinco libros sagrados en dos años y, de postre, Darwin. En casa del abuelo los libros no caben en las estanterías.', g: [{ t: 'build', id: 'estacion' }, { t: 'level', id: 'banco', n: 2 }, { t: 'nodo', id: 'ajedrez' }] },
  { n: 'Naomi', t: 'Una bici, un candado y, de pronto, olor a jazmín. «Hola, chico original». El mejor día del instituto.', g: [{ t: 'build', id: 'parque' }, { t: 'talk', id: 'naomi' }, { t: 'nodo', id: 'pista' }, { t: 'q', n: 2 }] },

  { n: 'Bellevue', t: 'Escondido en una mesa con ruedas, Brand entra en el santuario de la medicina. Allí le espera un celador muy alto con auriculares.', g: [{ t: 'talk', id: 'mont' }, { t: 'build', id: 'planta2' }, { t: 'nodo', id: 'avenida' }] },
  { n: 'El 307', t: '4 de noviembre de 1996. En la planta −2 algo hace clic cada dos segundos. Nadie más puede oírlo. Sigue el sonido.', g: [{ t: 'mini', id: 'clic' }, { t: 'nodo', id: 'guardia' }], cineOut: '307' },
  { n: 'Thomas Seidel', t: 'Detrás del cajón hay una cámara que no sale en los planos: libros, polvo, una mesa de caoba y un ordenador que brilla en rojo.', g: [{ t: 'build', id: 'z4' }, { t: 'build', id: 'torre' }, { t: 'defensa', n: 1 }] },
  { n: 'Eternidad', t: 'Diez mil nombres en una pantalla y un botón: Übermitteln. ¿Y si la muerte no fuera el final? Primero hay que aprender el oficio.', g: [{ t: 'op', n: 3 }, { t: 'tech', n: 1 }, { t: 'heroe', id: 'brand', n: 10 }, { t: 'q', n: 3 }] },

  { n: 'La vida pirata, la vida mejor', t: 'William tiene dos oficios: médico y pirata. Sábado de noviembre, sol, un velero y unas nubes que nadie ha invitado.', g: [{ t: 'build', id: 'muelle' }, { t: 'nodo', id: 'b1' }] },
  { n: 'Espacio-tiempo', cine: 'laura', t: 'Laura Martinsen sostiene que el tiempo lo inventa el cerebro. El público la escucha con la boca abierta y la lengua fuera.', g: [{ t: 'talk', id: 'laura' }, { t: 'level', id: 'biblio', n: 3 }, { t: 'heroe', id: 'laura', n: 13 }] },
  { n: 'Berilo rojo', t: '¡Es bixbita! Roger casi suelta su cigarrillo imaginario. Be₃Al₂(SiO₃)₆: de los minerales más raros del mundo, y la Z4 está llena.', g: [{ t: 'build', id: 'roger' }, { t: 'collect', r: 'berilo', n: 5 }, { t: 'nodo', id: 'schultz' }] },
  { n: 'Pizza Pinky', t: '¡Aceptados los dos! Cerveza, pizza y un brindis de Roger con el candelero. Después, un paseo por Roslyn y un tren que casi se escapa.', g: [{ t: 'build', id: 'pinky' }, { t: 'mood', n: 70 }, { t: 'nodo', id: 'columbia' }] },
  { n: 'Miedo y valor', t: 'Febrero. La niebla borra las calles y Brand ve el miedo ajeno en forma de copos morados. Toca reunir un equipo.', g: [{ t: 'build', id: 'resi' }, { t: 'nodo', id: 'b2' }] },
  { n: 'Vida y muerte', t: 'Otra guardia. Entre tanto paciente, Grace y Anthony: cincuenta y cinco años juntos y una despedida de puntillas. Somos polvo de estrellas.', g: [{ t: 'op', n: 4 }, { t: 'defensa', n: 1 }, { t: 'q', n: 4 }] },

  { n: 'Tristeza', t: 'Primer ensayo con la Z4. Funciona a medias. Brand camina horas y termina en Bryant Park, donde Tesla daba de comer a las palomas.', g: [{ t: 'build', id: 'musica' }, { t: 'level', id: 'z4', n: 2 }, { t: 'nodo', id: 'bryant' }] },
  { n: 'Imagine', t: 'Una almendra, un banco de Central Park y un músico cantando a Lennon. Laura pide una promesa. Brand se la da con los dedos cruzados.', g: [{ t: 'build', id: 'imagine' }, { t: 'mood', n: 75 }] },
  { n: 'Grand Central', t: 'Entre miles de viajeros, uno destaca: Klaus, profesor de filosofía, un cuerpo sin alma. Al otro lado, en la Z4, espera una actriz sin cuerpo.', g: [{ t: 'level', id: 'resi', n: 2 }, { t: 'nodo', id: 'central' }] },
  { n: 'Übermitteln', t: 'Suena Wagner en la cámara. Siete sondas de berilo y un botón. Repite la secuencia sin fallar.', g: [{ t: 'mini', id: 'uber' }], cineOut: 'uber' },
  { n: 'Pasión', t: 'Laura escucha a Bach. Brand sonríe y calla. Por dentro ya no habla una sola voz: empieza a formarse un Parlamento.', g: [{ t: 'tech', n: 3 }, { t: 'nodo', id: 'empenyos' }] },
  { n: 'La verdad', cine: 'verdad', t: 'Dos arañas rojas en un escáner. Mercy abre el cajón 208 y cuenta, por fin, lo que pasó en julio del 78.', g: [{ t: 'talk', id: 'mercy' }, { t: 'heroe', id: 'brand', n: 24 }, { t: 'q', n: 5 }] },

  { n: 'Ex calce liberatus', t: 'Mont está en la UCI. No hay tiempo de esperar a nadie. Brand pide el bisturí que le regaló su amigo: el de su primera cirugía.', g: [{ t: 'mini', id: 'mont' }, { t: 'level', id: 'torre', n: 3 }] },
  { n: 'Venganza', t: 'Un club de apuestas en Chinatown, un rabino que cojea y un disco de rock progresivo. La pasión dulcísima.', g: [{ t: 'nodo', id: 'b3' }] },
  { n: 'Nuevo México', cine: 'nm', t: 'Pinos, tierra blanca y un Winchester. José ofrece un trato: la mitad del berilo a cambio de una cara nueva. Roswell queda cerca.', g: [{ t: 'mini', id: 'mina' }, { t: 'nodo', id: 'roswell' }, { t: 'nodo', id: 'canyon' }, { t: 'build', id: 'mina' }] },
  { n: 'Ícaro y sus nubes bajas', t: 'Misonefia: odio a las nubes bajas. Brand diseña alas, imagina una policía aérea y decide despegar.', g: [{ t: 'nodo', id: 'b4' }, { t: 'op', n: 3 }] },
  { n: 'El Presidente', cine: 'presi', t: 'Mercy pronuncia un nombre: Leonard. En el Parlamento de Brand hablan todos a la vez, hasta que alguien golpea con el mazo.', g: [{ t: 'nodo', id: 'b5' }, { t: 'q', n: 6 }] },

  { n: 'Secuestro', t: 'Un bloody mary poco picante en el Greenwich. Nora anda dando brincos y quiere enamorarse. Brand le pide ayuda, y no para algo bueno.', g: [{ t: 'talk', id: 'nora' }, { t: 'nodo', id: 'sotano' }, { t: 'level', id: 'z4', n: 4 }] },
  { n: 'Primum non nocere', t: 'Ante todo, no hacer daño. Laura abre la puerta de la cámara y para la cirugía. Demuestra que se puede operar de otra manera.', g: [{ t: 'prec', n: 85 }, { t: 'mood', n: 80 }, { t: 'nodo', id: 'cristalina' }] },
  { n: 'Todo o nada', t: 'José estrena cara y ojos azules. Brand quiere serlo todo: todas las almas, todas las voces. En sueños, una mujer pelirroja le pide que abra los ojos.', g: [{ t: 'tech', n: 7 }, { t: 'nodo', id: 'b6' }, { t: 'nodo', id: 'espejo' }] },
  { n: 'Nacimiento', t: 'Un espejo en el techo, un disco girando y quince piedras rojas. Laura entra en la sala. Esta vez, operáis juntos.', g: [{ t: 'nodo', id: 'roja' }, { t: 'mini', id: 'final' }], cineOut: 'final' },
];
export const eraOf = c => c <= 5 ? 1 : c <= 9 ? 2 : c <= 15 ? 3 : c <= 21 ? 4 : c <= 26 ? 5 : 6;

export const PATIENTS = ['un taxista del Bronx', 'una pianista con migraña', 'un pitcher de los Yankees', 'un marinero de New Rochelle', 'una profesora de Trinity', 'un quesero de Little Italy', 'una soprano nerviosa', 'un vendedor de perritos calientes', 'un veterinario de Roswell', 'una violinista de la Filarmónica'];

const p = {
  gota: '<path d="M32 5C22 20 13 29 13 41a19 19 0 0 0 38 0C51 29 42 20 32 5z" fill="#e8243f" stroke="#5c0716" stroke-width="4"/><path d="M22 40a10 10 0 0 0 8 11" fill="none" stroke="#ff9aa6" stroke-width="5" stroke-linecap="round"/>',
  chip: '<path d="M8 17c8-3 16-2 24 3 8-5 16-6 24-3v34c-8-3-16-2-24 3-8-5-16-6-24-3z" fill="#2f9fc4" stroke="#0d2c44" stroke-width="4" stroke-linejoin="round"/><path d="M13 21c6-1 12 0 17 3v24c-5-3-11-4-17-3zM51 21c-6-1-12 0-17 3v24c5-3 11-4 17-3z" fill="#e8f8ff"/><path d="M32 4l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd05a" stroke="#0d2c44" stroke-width="3" stroke-linejoin="round"/>',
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
  reloj: '<circle cx="32" cy="34" r="24" fill="#fff" stroke="#6b4250" stroke-width="6"/><path d="M32 20v15l10 6" fill="none" stroke="#6b4250" stroke-width="6" stroke-linecap="round"/>',
  trofeo: '<path d="M16 8h32v16c0 12-7 18-16 18s-16-6-16-18z" fill="#ffc545" stroke="#6a3a08" stroke-width="4" stroke-linejoin="round"/><path d="M16 14H6c0 12 5 16 12 17M48 14h10c0 12-5 16-12 17" fill="none" stroke="#e69a26" stroke-width="6"/><path d="M27 42h10v8h9v8H18v-8h9z" fill="#e69a26" stroke="#6a3a08" stroke-width="4" stroke-linejoin="round"/>',
  regalo: '<rect x="9" y="26" width="46" height="32" rx="5" fill="#e8243f" stroke="#4a0612" stroke-width="4"/><rect x="6" y="18" width="52" height="13" rx="4" fill="#ff5a6e" stroke="#4a0612" stroke-width="4"/><path d="M27 18h10v40H27z" fill="#ffd05a"/><path d="M32 18c-4-12-18-12-15-3 2 4 10 4 15 3zm0 0c4-12 18-12 15-3-2 4-10 4-15 3z" fill="none" stroke="#ffb020" stroke-width="5"/>',
  saco: '<path d="M22 16c-14 12-18 40-6 44h32c12-4 8-32-6-44z" fill="#d99a4a" stroke="#4a2410" stroke-width="4"/><path d="M20 6c5 3 19 3 24 0l-3 11H23z" fill="#b87630" stroke="#4a2410" stroke-width="4" stroke-linejoin="round"/><path d="M25 38h14M32 31v14" stroke="#fff4e2" stroke-width="5" stroke-linecap="round"/>',
  mapa: '<path d="M6 14l17-6 18 6 17-6v42l-17 6-18-6-17 6z" fill="#fff" /><path d="M23 8v42M41 14v42" stroke="#c98a2a" stroke-width="4"/>',
  equipo: '<circle cx="22" cy="20" r="11" fill="#fff"/><path d="M4 54c0-14 8-20 18-20s18 6 18 20z" fill="#fff"/><circle cx="46" cy="24" r="8" fill="#fff"/><path d="M44 54h16c0-12-6-18-15-17" fill="#fff"/>',
  lista: '<rect x="10" y="8" width="44" height="50" rx="7" fill="#fff"/><path d="M20 22l4 4 7-8M20 40l4 4 7-8M37 23h9M37 41h9" fill="none" stroke="#3f8a2d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  espada: '<path d="M52 6 26 32l6 6L58 12V6zM22 30l12 12-5 5-4-4-12 13-6-6 13-12-4-4z" fill="#fff"/>',
  escudo: '<path d="M32 6l22 8v16c0 14-9 23-22 28C19 53 10 44 10 30V14z" fill="#5fb0e0" stroke="#1c4a6a" stroke-width="4" stroke-linejoin="round"/><path d="M32 12l16 6v12c0 10-6 17-16 21z" fill="#a8dcf6"/>',
  mas: '<path d="M32 12v40M12 32h40" stroke="#fff" stroke-width="11" stroke-linecap="round"/>', menos: '<path d="M12 32h40" stroke="#fff" stroke-width="11" stroke-linecap="round"/>',
  candado: '<rect x="12" y="28" width="40" height="30" rx="7" fill="#8f7c8a"/><path d="M20 28V20a12 12 0 0 1 24 0v8" fill="none" stroke="#8f7c8a" stroke-width="7"/>',
  parl: '<path d="M8 24 32 8l24 16z" fill="#8fd6ff" stroke="#123a55" stroke-width="4" stroke-linejoin="round"/><path d="M15 28v20M26 28v20M38 28v20M49 28v20" stroke="#8fd6ff" stroke-width="6"/><path d="M8 54h48" stroke="#8fd6ff" stroke-width="7" stroke-linecap="round"/>',
};
export const svg = (k, s = '') => `<svg viewBox="0 0 64 64" ${s} aria-hidden="true">${p[k]}</svg>`;
export const svgURI = k => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${p[k]}</svg>`);
export const RI = { sangre: 'gota', chips: 'chip', berilo: 'gema', almas: 'alma' };
