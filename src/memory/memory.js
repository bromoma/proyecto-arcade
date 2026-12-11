import './memory.css'
import { objetos, colores } from './datos.js'

const cartas = document.querySelectorAll('.memory-carta')
const botonesNivel = document.querySelectorAll('.memory-nivel')
const textoMovimientos = document.getElementById('memory-movimientos')
const textoTiempo = document.getElementById('memory-tiempo')
const mensaje = document.getElementById('memory-mensaje')
const botonReiniciar = document.getElementById('memory-reiniciar')

let nivel = 'facil'
let orden = []
let primera = null
let bloqueado = false
let movimientos = 0
let parejas = 0
let segundos = 0
let reloj = null
let espera = null

function mezclar(lista) {
  return lista.slice().sort(() => Math.random() - 0.5)
}

function elegirObjetos() {
  const mezclados = mezclar(objetos)

  if (nivel === 'facil') {
    const elegidos = []
    for (const objeto of mezclados) {
      const mismoColor = elegidos.filter((e) => e.color === objeto.color)
      if (elegidos.length < 6 && mismoColor.length < 2) {
        elegidos.push(objeto)
      }
    }
    return elegidos
  }

  if (nivel === 'medio') {
    return mezclados.slice(0, 8)
  }

  const dosColores = mezclar(colores).slice(0, 2)
  return mezclados.filter((o) => dosColores.includes(o.color)).slice(0, 8)
}

function tapar(i) {
  cartas[i].querySelector('img').src = '/memory/reverso.png'
  cartas[i].classList.remove('memory-girada')
}

function repartir() {
  const nombres = elegirObjetos().map((o) => o.nombre)
  orden = mezclar(nombres.concat(nombres))

  for (let i = 0; i < cartas.length; i++) {
    tapar(i)
    cartas[i].classList.remove('memory-acertada')
    if (i < orden.length) {
      cartas[i].classList.remove('oculta')
    } else {
      cartas[i].classList.add('oculta')
    }
  }

  clearInterval(reloj)
  clearTimeout(espera)
  reloj = null
  primera = null
  bloqueado = false
  movimientos = 0
  parejas = 0
  segundos = 0

  textoMovimientos.textContent = 'Movimientos: 0'
  textoTiempo.textContent = 'Tiempo: 0 s'
  mensaje.textContent = 'Encuentra las ' + orden.length / 2 + ' parejas'
}

function voltear(i) {
  const carta = cartas[i]

  if (bloqueado || carta.classList.contains('memory-girada')) {
    return
  }

  if (reloj === null) {
    reloj = setInterval(() => {
      segundos++
      textoTiempo.textContent = 'Tiempo: ' + segundos + ' s'
    }, 1000)
  }

  carta.querySelector('img').src = '/memory/' + orden[i] + '.png'
  carta.classList.add('memory-girada')

  if (primera === null) {
    primera = i
    return
  }

  movimientos++
  textoMovimientos.textContent = 'Movimientos: ' + movimientos

  if (orden[primera] === orden[i]) {
    cartas[primera].classList.add('memory-acertada')
    carta.classList.add('memory-acertada')
    parejas++
    primera = null

    if (parejas === orden.length / 2) {
      clearInterval(reloj)
      mensaje.textContent = '¡Ganaste en ' + movimientos + ' movimientos y ' + segundos + ' s!'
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

for (const boton of botonesNivel) {
  boton.addEventListener('click', () => {
    for (const otro of botonesNivel) {
      otro.classList.remove('memory-nivel-activo')
    }
    boton.classList.add('memory-nivel-activo')
    nivel = boton.id.replace('memory-', '')
    repartir()
  })
}

botonReiniciar.addEventListener('click', repartir)

repartir()
