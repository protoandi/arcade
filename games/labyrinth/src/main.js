// main.js – Einstieg im Browser: Richtungstasten, Leertaste, Spielschleife. Abhängig: game, actors, render
import { createState, step, setDir, press } from './game.js';
import { keyToDir } from './actors.js';
import { render } from './render.js';

const ctx = document.getElementById('spiel').getContext('2d');
let s = createState();
let last = 0;

// Pfeile/WASD merken die Richtung, Leertaste = neu bzw. weiter
document.addEventListener('keydown', (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const dir = keyToDir(k);
  if (dir) s = setDir(s, dir);
  else if (k === ' ') s = press(s);
  else return;
  e.preventDefault();
});

// Ein Frame: Schritt rechnen, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, dt, Math.random);
  render(ctx, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
