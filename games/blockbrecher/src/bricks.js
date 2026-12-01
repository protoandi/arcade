// bricks.js – Steinmauer anlegen, Treffer auswerten, Reststeine zählen. Abhängig: config.js, physics.js
import { ROWS, COLS, BRICK_W, BRICK_H, BRICK_GAP, BRICK_TOP, BRICK_LEFT } from './config.js';
import { overlap } from './physics.js';

// ROWS × COLS Steine, Reihe 0 oben
export function createBricks() {
  const out = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      out.push({ x: BRICK_LEFT + col * (BRICK_W + BRICK_GAP), y: BRICK_TOP + row * (BRICK_H + BRICK_GAP), w: BRICK_W, h: BRICK_H, row, alive: true });
    }
  }
  return out;
}

// Anzahl der Steine, die noch stehen
export function bricksLeft(bricks) {
  return bricks.filter((b) => b.alive).length;
}

// Erster getroffener Stein fällt; Ball prallt an der Seite mit der kleineren Überlappung ab
export function hitBrick(ball, bricks) {
  const i = bricks.findIndex((b) => b.alive && overlap(ball, b));
  if (i < 0) return { ball, bricks, points: 0 };
  const b = bricks[i];
  const ox = Math.min(ball.x + ball.size, b.x + b.w) - Math.max(ball.x, b.x);
  const oy = Math.min(ball.y + ball.size, b.y + b.h) - Math.max(ball.y, b.y);
  const nb = ox < oy ? { ...ball, vx: -ball.vx } : { ...ball, vy: -ball.vy };
  return { ball: nb, bricks: bricks.map((x, j) => (j === i ? { ...x, alive: false } : x)), points: (ROWS - b.row) * 10 };
}
