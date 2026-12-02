// render.js – zeichnet den Zustand auf einen Canvas-2D-Kontext. Abhängig: config.js
import { WIDTH, HEIGHT } from './config.js';

// Zeichnet Feld, Schläger, Ball, Punkte und ggf. den Sieger
export function render(ctx, state) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#fff';
  ctx.fillRect(state.left.x, state.left.y, state.left.w, state.left.h);
  ctx.fillRect(state.right.x, state.right.y, state.right.w, state.right.h);
  ctx.fillRect(state.ball.x, state.ball.y, state.ball.size, state.ball.size);
  ctx.font = '32px monospace';
  ctx.fillText(String(state.score.left), WIDTH / 4, 40);
  ctx.fillText(String(state.score.right), WIDTH * 3 / 4, 40);
  if (state.over) {
    ctx.fillText(state.winner === 'left' ? 'Links gewinnt' : 'Rechts gewinnt', WIDTH / 2 - 100, HEIGHT / 2);
  }
}
