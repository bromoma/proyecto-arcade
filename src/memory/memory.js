import './memory.css'

const imagenes = ['manzana', 'corazon', 'estrella', 'moneda', 'trebol', 'gota']

const cartas = document.querySelectorAll('.memory-carta')
const mensaje = document.getElementById('memory-mensaje')
const botonReiniciar = document.getElementById('memory-reiniciar')

let orden = []
let primera = null
let bloqueado = false
let parejas = 0
let espera = null

function tapar(i) {
  cartas[i].querySelector('img').src = '/memory/reverso.png'
  cartas[i].classList.remove('memory-girada')
}

function repartir() {
  orden = imagenes.concat(imagenes)
  orden.sort(() => Math.random() - 0.5)

  for (let i = 0; i < cartas.length; i++) {
    tapar(i)
    cartas[i].classList.remove('memory-acertada')
  }

  clearTimeout(espera)
  primera = null
  bloqueado = false
  parejas = 0

  mensaje.textContent = 'Encuentra las 6 parejas'
}

function voltear(i) {
  const carta = cartas[i]

  if (bloqueado || carta.classList.contains('memory-girada')) {
    return
  }

  carta.querySelector('img').src = '/memory/' + orden[i] + '.png'
  carta.classList.add('memory-girada')

  if (primera === null) {
    primera = i
    return
  }

  if (orden[primera] === orden[i]) {
    cartas[primera].classList.add('memory-acertada')
    carta.classList.add('memory-acertada')
    parejas++
    primera = null

    if (parejas === imagenes.length) {
      mensaje.textContent = '¡Has encontrado todas las parejas!'
    }
  } else {
    const anterior = primera
    primera = null
    bloqueado = true

    espera = setTimeout(() => {
      tapar(anterior)
      tapar(i)
      bloqueado = false
    }, 800)
  }
}

for (let i = 0; i < cartas.length; i++) {
  cartas[i].addEventListener('click', () => {
    voltear(i)
  })
}

botonReiniciar.addEventListener('click', repartir)

repartir()
