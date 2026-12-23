# Beryllium: el juego

Juego 3D para móvil basado en la novela **Beryllium**, de **Artur Díaz Carandell** (Caligrama, 2025). Un regalo de Navidad.

**Jugar:** https://llucdiazrosello.github.io/Beryllium-el-juego/

Construyes una aldea alrededor de un quirófano. Cada vez que lo subes de nivel, la historia avanza y todo cambia: Roslyn, Bellevue, Nueva York, la cámara 208, Nuevo México y Beryllium.

## Cómo se juega

- **Pulsa «Ir»** en la barra de misión: te lleva siempre a lo que toca. Hay 30 misiones, una por capítulo.
- **Recursos:** sangre, saber y berilo rojo. Cada fábrica tiene un depósito: cuando pone LLENO, deja de producir hasta que lo recoges.
- **Quirófano:** subirlo de nivel cambia de aldea. La barra «Próxima aldea» dice lo que falta.
- **Equipo:** Brand y ocho compañeros suben de nivel, aprenden ataques y llevan objetos. Brand reparte puntos entre sus cinco sentidos.
- **Mapa:** 25 lugares que conquistar, con duelos por turnos (Cuerpo vence a Mente, Mente a Alma, Alma a Cuerpo) y asaltos con tropa. Además, tres aldeas ajenas que saquear siempre que quieras.
- **Duelos:** toca cuando el círculo encaje para pegar más fuerte o bloquear.
- **Asaltos:** despliega la tropa y toca un edificio para que los héroes vayan a por él.
- **Defensa:** de vez en cuando vienen a robarte. Toca a los ladrones y construye torres de vigía.
- **Visitantes:** llegan de Barcelona, Kioto, Praga o Valencia para comerciar, curarse, retarte o robarte.
- **Vecinos y cirugías:** charla con ellos, dales trabajo y opera a quien lo necesite.

Un dedo mueve la cámara; dos dedos o los botones + y − hacen zoom. La partida se guarda sola en el navegador del móvil.

**Como una app:** abre el enlace y elige «Añadir a pantalla de inicio». Después de la primera partida también funciona sin conexión.

## Cambiar textos

- Capítulos, personajes y edificios: `src/data.js`
- Dedicatoria final y «Para papá»: `index.html`
- Rivales, mapa y visitantes: `src/mundo.js`
- Héroes, ataques y objetos: `src/heroes.js`
- Cinemáticas: `src/cine.js`

## Modelos 3D

Los modelos de `modelos/` se generan con Blender desde la carpeta `arte/`: `node arte/lista.mjs`, `python arte/hornear.py <salida>` (con `bpy`) y `node arte/empaquetar.mjs <salida> modelos`. Para jugar no hace falta.

## Probarlo en un ordenador

```
python3 -m http.server
```

Y abre `http://localhost:8000`. No hay que compilar nada.

## Créditos

Historia y personajes: © Artur Díaz Carandell. Motor 3D: [three.js](https://threejs.org) (MIT). Tipografías: Lilita One y Nunito (SIL OFL). Modelos hechos con Blender. Música y sonidos generados por código.
