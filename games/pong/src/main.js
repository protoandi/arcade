// main.js – Einstieg im Browser: Tastatur, Spielschleife, Zeichnen. Abhängig: game, render, state, ai, input
import { step, togglePause } from './game.js';
import { render } from './render.js';
import { createState } from './state.js';
import { aiMove } from './ai.js';
import { pressedToDirs } from './input.js';

const ctx = document.getElementById('pong').getContext('2d');
const keys = new Set();
let s = createState();
let last = 0;

// Tasten: p = Pause, Leertaste = Neustart, sonst merken (klein, damit Shift nicht hängen bleibt)
const GAME_KEYS = ['w', 's', 'arrowup', 'arrowdown', 'p', ' '];
const norm = (k) => (k.length === 1 ? k.toLowerCase() : k);
document.addEventListener('keydown', (e) => {
  if (!GAME_KEYS.includes(e.key.toLowerCase())) return;
  e.preventDefault();
  if (e.repeat) return;
  if (e.key.toLowerCase() === 'p') s = togglePause(s);
  else if (e.key === ' ') s = createState();
  else keys.add(norm(e.key));
});

document.addEventListener('keyup', (e) => {
  keys.delete(norm(e.key));
});

// Ein Frame: Richtungen holen (rechts = Computer), Schritt rechnen, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  const d = pressedToDirs(keys);
  d.right = aiMove(s.right, s.ball);
  s = step(s, d, dt);
  render(ctx, s);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
