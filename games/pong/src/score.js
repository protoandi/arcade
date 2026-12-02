// score.js – Tore, Punkte, Sieger. Abhängig: config.js
import { WIDTH, WIN_SCORE } from './config.js';

// 'left' oder 'right' = wer den Punkt bekommt, null = kein Tor
export function checkGoal(ball) {
  if (ball.x + ball.size < 0) return 'right';
  if (ball.x > WIDTH) return 'left';
  return null;
}

// Neuer Punktestand mit +1 für side
export function addPoint(score, side) {
  return { ...score, [side]: score[side] + 1 };
}

// 'left', 'right' oder null
export function winner(score, winScore = WIN_SCORE) {
  if (score.left >= winScore) return 'left';
  if (score.right >= winScore) return 'right';
  return null;
}
