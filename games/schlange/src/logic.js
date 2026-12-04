// logic.js – Regeln der Schlange als reine Funktionen: Kopf, Wand, Drehung, Tempo, Futter. Abhängig: config.js
import { COLS, ROWS, STEP_BASE, STEP_MIN, STEP_FASTER } from './config.js';

// Neues Kopffeld nach einem Schritt in Richtung dir
export function nextHead(head, dir) {
  throw new Error('TODO k111');
}

// true, wenn das Feld außerhalb des Spielfelds liegt
export function hitsWall(p) {
  throw new Error('TODO k112');
}

// Neue Richtung: Umkehren auf der Stelle ist verboten
export function turn(dir, wanted) {
  throw new Error('TODO k113');
}

// Sekunden zwischen zwei Schritten
export function stepInterval(score) {
  throw new Error('TODO k114');
}

// Freies Feld für das Futter aus einer Zufallszahl r in [0, 1)
export function placeFood(snake, r) {
  throw new Error('TODO k115');
}
