// moles.js – Löcher und Maulwürfe: Lage, freie Löcher, Auftauchen, Ablauf der Zeit. Abhängig: config.js, words.js, level.js
import { HOLE_W, HOLE_H, GAP_X, GAP_Y, FIELD_X, FIELD_Y } from './config.js';
import { pickWord } from './words.js';
import { timeFor } from './level.js';

// Linke obere Ecke von Loch 0–8 (3 × 3, zeilenweise)
export function holePos(hole) {
  throw new Error('TODO k42');
}

// Löcher 0–8 ohne Maulwurf
export function freeHoles(moles) {
  throw new Error('TODO k43');
}

// Neuer Maulwurf in einem zufälligen freien Loch, solange weniger als p.maxMoles oben sind
export function spawnMole(moles, rand, p) {
  throw new Error('TODO k44');
}

// Restzeit aller Maulwürfe um dt verringern; abgelaufene tauchen ab (ihre Löcher in expired)
export function tickMoles(moles, dt) {
  throw new Error('TODO k45');
}
