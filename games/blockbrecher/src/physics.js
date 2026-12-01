// physics.js – Schläger und Ball: Bewegung, Abprall, Kollision; reine Funktionen. Abhängig: config.js
import { W, H, PADDLE_SPEED, BALL_SPEED } from './config.js';

// Begrenzt v auf den Bereich [min, max]
export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

// Schläger um dir (-1, 0, 1) für dt Sekunden waagerecht bewegen, bleibt im Feld
export function movePaddle(paddle, dir, dt) {
  return { ...paddle, x: clamp(paddle.x + dir * PADDLE_SPEED * dt, 0, W - paddle.w) };
}

// Ball um seine Geschwindigkeit für dt Sekunden bewegen
export function moveBall(ball, dt) {
  return { ...ball, x: ball.x + ball.vx * dt, y: ball.y + ball.vy * dt };
}

// Abprall an linker, rechter und oberer Wand (unten fällt der Ball hinaus)
export function bounceWalls(ball) {
  let b = { ...ball };
  if (b.x < 0) b = { ...b, x: 0, vx: Math.abs(b.vx) };
  if (b.x + b.size > W) b = { ...b, x: W - b.size, vx: -Math.abs(b.vx) };
  if (b.y < 0) b = { ...b, y: 0, vy: Math.abs(b.vy) };
  return b;
}

// true, wenn Ball (x, y, size) und Rechteck (x, y, w, h) sich überlappen
export function overlap(ball, r) {
  return ball.x < r.x + r.w && ball.x + ball.size > r.x && ball.y < r.y + r.h && ball.y + ball.size > r.y;
}

// Abschuss schräg nach rechts oben
export function launch(ball) {
  return { ...ball, vx: BALL_SPEED * 0.6, vy: -BALL_SPEED * 0.8 };
}

// Ball liegt mittig auf dem Schläger (vor dem Abschuss)
export function followPaddle(ball, paddle) {
  return { ...ball, x: paddle.x + paddle.w / 2 - ball.size / 2, y: paddle.y - ball.size, vx: 0, vy: 0 };
}

// Abprall vom Schläger: Winkel nach Trefferpunkt (Rand = 60°), Tempo bleibt
export function bounceOffPaddle(ball, paddle) {
  const off = clamp((ball.x + ball.size / 2 - (paddle.x + paddle.w / 2)) / (paddle.w / 2), -1, 1);
  const speed = Math.hypot(ball.vx, ball.vy);
  const a = off * Math.PI / 3;
  return { ...ball, vx: speed * Math.sin(a), vy: -speed * Math.cos(a), y: paddle.y - ball.size };
}

// true, wenn der Ball unten aus dem Feld gefallen ist
export function lostBall(ball) {
  throw new Error('TODO k25');
}
