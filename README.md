# Beryllium: el juego

Juego 3D para móvil basado en la novela **Beryllium**, de **Artur Díaz Carandell** (Caligrama, 2025). Un regalo de Navidad.

**Jugar:** https://llucdiazrosello.github.io/Beryllium-el-juego/

Construyes una aldea alrededor de un quirófano. Cada vez que lo subes de nivel, la historia avanza y todo cambia: Roslyn, Bellevue, Nueva York, la cámara 208, Nuevo México y Beryllium.

## Cómo se juega

- **Pulsa «Ir»** en la barra de misión: te lleva siempre a lo que toca. Hay 30 misiones, una por capítulo.
- **Recursos:** sangre, chips y berilo rojo. Toca los globos sobre los edificios para recogerlos.
- **Vecinos:** toca a cualquier personaje para charlar, invitarle o darle trabajo. Si están contentos, todo produce más.
- **Cirugías:** sigue la línea con el dedo y acierta con el pulso. Con buena precisión consigues almas.
- **Batallas:** elige equipo, toca el suelo para desplegar y usa la habilidad de cada héroe.
- **Nubes bajas:** si una se cuela en la aldea, tócala.

Un dedo mueve la cámara y dos hacen zoom. La partida se guarda sola en el navegador del móvil.

**Como una app:** abre el enlace y elige «Añadir a pantalla de inicio». Después de la primera partida también funciona sin conexión.

## Cambiar textos

- Capítulos, personajes y edificios: `src/data.js`
- Dedicatoria final y «Para papá»: `index.html`
- Cinemáticas: `src/cine.js`

## Probarlo en un ordenador

```
python3 -m http.server
```

Y abre `http://localhost:8000`. No hay que compilar nada.

## Créditos

Historia y personajes: © Artur Díaz Carandell. Motor 3D: [three.js](https://threejs.org) (MIT). Tipografías: Lilita One y Nunito (SIL OFL). Modelos, música y sonidos se generan por código.
