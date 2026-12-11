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
- Minijuegos: apuestas, ruleta, Flappy Bird y uno más.

## Cómo se usa

(Por completar)

## Equipo y responsabilidades

| Integrante | Rama | Responsabilidad |
|---|---|---|
| Manu | `manu` | Menú principal y registro de jugadores |
| Neus | `neus` | Minijuego de apuestas |
| Mark | `mark` | Minijuego Ruleta |
| Khurt | `khurt` | Minijuego Flappy Bird |
| Demian | `demian` | Minijuego (por decidir) |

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