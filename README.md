# Proyecto Arcade

Aplicación web con estilo de máquina recreativa: un menú principal con registro de jugadores y cuatro minijuegos.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Después abre en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Funcionalidades

- Registro de jugadores: crear, ver, editar y borrar.
- Filtros combinados y ordenación de la lista.
- Validación del formulario con mensajes en pantalla.
- Panel de resumen que se actualiza solo.
- Minijuegos: apuestas, ruleta, Flappy Bird y Memory Pixel.

## Cómo se usa

(Por completar)

## Minijuegos

### Memory Pixel (Demian)

Juego de memoria con cartas de estilo pixel art de 16 bits. Hay que encontrar todas las parejas con el menor número de movimientos y en el menor tiempo posible.

**Cómo jugar**

1. Abre `http://localhost:5173/memory.html` con el servidor de desarrollo en marcha.
2. Elige un nivel: Fácil, Medio o Difícil.
3. Pulsa una carta para darle la vuelta y después otra.
4. Si las dos cartas son iguales, se quedan boca arriba con borde verde.
5. Si no son iguales, se vuelven a tapar después de un momento.
6. Cuando encuentras todas las parejas, el juego muestra los movimientos y el tiempo.
7. Con el botón Reiniciar se reparten cartas nuevas.

**Niveles**

| Nivel | Cartas | Cómo se eligen las imágenes |
|---|---|---|
| Fácil | 12 (6 parejas) | Como máximo 2 objetos del mismo color |
| Medio | 16 (8 parejas) | 8 objetos al azar |
| Difícil | 16 (8 parejas) | Solo objetos de 2 colores, por ejemplo manzana, corazón y fresa, que se parecen mucho |

Hay 32 objetos en 4 colores (rojo, amarillo, verde y azul), 8 de cada color.

**Reglas que comprueba el juego**

- No se puede pulsar dos veces la misma carta.
- No se pueden abrir más cartas mientras se tapan dos cartas distintas.
- Las cartas acertadas ya no se pueden volver a pulsar.
- El tiempo empieza con la primera carta y se para al ganar.

**Archivos**

| Archivo | Qué contiene |
|---|---|
| `memory.html` | Página del juego: botones de nivel, marcador y 16 cartas |
| `src/memory/memory.js` | Lógica del juego |
| `src/memory/datos.js` | Lista de los 32 objetos con su nombre y color |
| `src/memory/memory.css` | Estilo del juego |
| `public/memory/` | Imágenes de los objetos y del reverso de la carta |

## Equipo y responsabilidades

| Integrante | Rama | Responsabilidad |
|---|---|---|
| Manu | `manu` | Menú principal y registro de jugadores |
| Neus | `neus` | Minijuego de apuestas |
| Mark | `mark` | Minijuego Ruleta |
| Khurt | `khurt` | Minijuego Flappy Bird |
| Demian | `demian` | Minijuego Memory Pixel |

## Forma de trabajo

- Cada integrante trabaja en su propia rama.
- Commits pequeños y con mensajes claros.
- El trabajo terminado se integra en `main` mediante Pull Request.
- Las tareas se organizan en el tablero de Trello.

## Juegos
### Branch khurt | Tide Turner

Un juego arcade de un solo botón al estilo flappy. Guías a una medusa por los huecos entre corales. La novedad: **la marea cambia** y la gravedad se invierte.

Todo está en un único archivo, `Tide Turner.html` (HTML, CSS y JavaScript puro sobre un `<canvas>`). No necesita compilación ni dependencias, salvo una fuente opcional de Google Fonts que, si no carga, se sustituye por la fuente del sistema.

### Cómo se juega

| Control | Acción |
|---|---|
| Toque, clic, Espacio o Flecha arriba | Nadar (un impulso corto hacia arriba) |
| Lo mismo tras perder | Reiniciar |

- Pasa por los huecos entre los corales para ganar un punto por cada puerta.
- Cada **5 puertas** aparece un aviso durante 1,2 segundos y después la gravedad se invierte.
- Tras la inversión, la gravedad te tira hacia arriba y nadar te empuja hacia abajo.
- Las **perlas** (aproximadamente 1 de cada 4 puertas) te dan un escudo de un solo golpe. Si chocas con un coral o con el borde teniendo escudo, este se rompe en lugar de acabar la partida.
- La mejor puntuación se guarda en el `localStorage` del navegador.