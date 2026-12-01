// main.js – Einstieg im Browser: Tasten, Spielschleife, Zeichnen. Abhängig: state, input, game, render
import { createState } from './state.js';
import { pressedToDir } from './input.js';
import { step, press } from './game.js';
import { render } from './render.js';

const ctx = document.getElementById('spiel').getContext('2d');
const keys = new Set();
let s = createState();
let last = 0;

// Pfeile/A/D merken, Leertaste = Abschuss bzw. neu
document.addEventListener('keydown', (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === ' ') { e.preventDefault(); if (!e.repeat) s = press(s); return; }
  if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(k)) { e.preventDefault(); keys.add(k); }
});
document.addEventListener('keyup', (e) => { keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key); });

// Ein Frame: Richtung holen, Schritt rechnen, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, pressedToDir(keys), dt);
  render(ctx, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
