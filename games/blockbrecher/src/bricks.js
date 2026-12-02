// bricks.js – Steinmauer anlegen, Treffer auswerten, Reststeine zählen. Abhängig: config.js, physics.js
import { ROWS, COLS, BRICK_W, BRICK_H, BRICK_GAP, BRICK_TOP, BRICK_LEFT } from './config.js';
import { overlap } from './physics.js';

// ROWS × COLS Steine, Reihe 0 oben
export function createBricks() {
  throw new Error('TODO k26');
}

// Anzahl der Steine, die noch stehen
export function bricksLeft(bricks) {
  throw new Error('TODO k27');
}

// Erster getroffener Stein fällt; Ball prallt an der Seite mit der kleineren Überlappung ab
export function hitBrick(ball, bricks) {
  throw new Error('TODO k28');
}
