import './style.css'
import gameUrl from '../juegos/Tide Turner.html?url'

const app = document.querySelector('#app') || document.body

const frame = document.createElement('iframe')
frame.src = gameUrl
frame.title = 'Tide Turner'
frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0'
frame.addEventListener('load', () => frame.contentWindow.focus())

app.replaceChildren(frame)