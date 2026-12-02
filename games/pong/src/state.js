// state.js – Anfangszustand des Spiels. Abhängig: config.js
import { WIDTH, HEIGHT, PADDLE_W, PADDLE_H, PADDLE_MARGIN, BALL_SIZE, BALL_SPEED } from './config.js';

// Liefert einen neuen Spielzustand (Schläger, Ball, Punkte, Flags)
export function createState() {
  return {
    left:  { x: PADDLE_MARGIN, y: (HEIGHT - PADDLE_H) / 2, w: PADDLE_W, h: PADDLE_H },
    right: { x: WIDTH - PADDLE_MARGIN - PADDLE_W, y: (HEIGHT - PADDLE_H) / 2, w: PADDLE_W, h: PADDLE_H },
    ball:  { x: (WIDTH - BALL_SIZE) / 2, y: (HEIGHT - BALL_SIZE) / 2, size: BALL_SIZE, vx: BALL_SPEED, vy: 0 },
    score: { left: 0, right: 0 },
    paused: false, over: false, winner: null,
  };
}
