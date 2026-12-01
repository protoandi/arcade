// state.js – Anfangszustand von Flatterflug. Abhängig: config.js
import { GROUND, BIRD_SIZE } from './config.js';

// Neuer Zustand: Vogel in der Mitte, keine Röhren, noch nicht gestartet
export function createState() {
  return { bird: { y: (GROUND - BIRD_SIZE) / 2, vy: 0 }, pipes: [], timer: 0, score: 0, started: false, over: false };
}
