// state.js – Spielzustand von Tropfenfang und Auswertung der Tropfen. Einfache JSON-fähige Objekte. Abhängig: config.js, physics.js
import { W, BUCKET_W, LIVES, GOLD_POINTS } from './config.js';
import { caughtBy, missed } from './physics.js';

// Neuer Zustand: Eimer in der Mitte, keine Tropfen, volle Leben
export function createState() {
  throw new Error('TODO k102');
}

// Gefangene und verpasste Tropfen auswerten, übrige bleiben
export function resolveDrops(state) {
  throw new Error('TODO k103');
}
