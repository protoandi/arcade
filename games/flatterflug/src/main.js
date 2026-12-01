// main.js – Einstieg im Browser: Leertaste/Klick, Spielschleife, Rekord im localStorage. Abhängig: state, game, render
import { createState } from './state.js';
import { step, press } from './game.js';
import { render } from './render.js';

const canvas = document.getElementById('spiel');
const ctx = canvas.getContext('2d');
let s = createState();
let best = Number(localStorage.getItem('flatterflug-rekord') || 0);
let last = 0;

// Leertaste oder Pfeil hoch = flattern, Klick ebenso
document.addEventListener('keydown', (e) => {
  if (e.code !== 'Space' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  if (!e.repeat) s = press(s);
});
canvas.addEventListener('pointerdown', () => { s = press(s); });

// Ein Frame: Schritt rechnen, Rekord merken, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, dt, Math.random);
  if (s.score > best) { best = s.score; localStorage.setItem('flatterflug-rekord', String(best)); }
  render(ctx, s, best);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
