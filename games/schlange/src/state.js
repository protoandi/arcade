// state.js – Spielzustand der Schlange und ein Bewegungsschritt. Einfache JSON-fähige Objekte, Kopf der Schlange zuerst. Abhängig: config.js, logic.js
import { COLS, ROWS, START_LEN } from './config.js';
import { nextHead, hitsWall, turn, placeFood } from './logic.js';

// Neuer Zustand: Schlange in der Mitte nach rechts, Futter vor ihr
export function createState() {
  throw new Error('TODO k116');
}

// Ein Bewegungsschritt der Schlange; rand liefert Zufallszahlen in [0, 1)
export function tick(state, wanted, rand) {
  throw new Error('TODO k117');
}
