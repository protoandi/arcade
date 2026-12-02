// game.js – Spielschritt und Tastendruck für Flatterflug. Abhängig: config.js, state.js, physics.js
import { PIPE_EVERY } from './config.js';
import { createState } from './state.js';
import { applyGravity, flap, spawnPipe, movePipes, hitsPipe, hitsBounds, countPassed } from './physics.js';

// Neuer Zustand nach dt Sekunden; rand liefert Zufallszahlen in [0, 1)
export function step(state, dt, rand) {
  throw new Error('TODO k10');
}

// Taste/Klick: nach Spielende neu, sonst starten und flattern
export function press(state) {
  throw new Error('TODO k11');
}
