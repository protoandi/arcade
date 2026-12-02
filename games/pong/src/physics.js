// physics.js – Bewegung und Kollision, reine Funktionen (geben neue Objekte zurück). Abhängig: config.js
import { WIDTH, HEIGHT, PADDLE_SPEED, BALL_SIZE, BALL_SPEED } from './config.js';

// Begrenzt v auf den Bereich [min, max]
export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

// Bewegt einen Schläger um dir (-1, 0, 1) für dt Sekunden, bleibt im Spielfeld
export function movePaddle(paddle, dir, dt) {
  return { ...paddle, y: clamp(paddle.y + dir * PADDLE_SPEED * dt, 0, HEIGHT - paddle.h) };
}

// Bewegt den Ball um seine Geschwindigkeit für dt Sekunden
export function moveBall(ball, dt) {
  return { ...ball, x: ball.x + ball.vx * dt, y: ball.y + ball.vy * dt };
}

// Lässt den Ball an Ober- und Unterkante abprallen
export function bounceWalls(ball) {
  if (ball.y < 0) {
    return { ...ball, y: 0, vy: Math.abs(ball.vy) };
  }
  if (ball.y + ball.size > HEIGHT) {
    return { ...ball, y: HEIGHT - ball.size, vy: -Math.abs(ball.vy) };
  }
  return { ...ball };
}

// true, wenn sich Ball und Schläger überlappen
export function hitsPaddle(ball, paddle) {
  return ball.x < paddle.x + paddle.w && ball.x + ball.size > paddle.x &&
         ball.y < paddle.y + paddle.h && ball.y + ball.size > paddle.y;
}

// Ball prallt vom Schläger ab: Richtung umkehren, Winkel je nach Trefferpunkt, 5 % schneller
export function bounceOffPaddle(ball, paddle) {
  const off = clamp((ball.y + ball.size / 2 - (paddle.y + paddle.h / 2)) / (paddle.h / 2), -1, 1);
  const speed = Math.hypot(ball.vx, ball.vy) * 1.05;
  const dir = paddle.x < WIDTH / 2 ? 1 : -1;
  const a = off * Math.PI / 4;
  return { ...ball, vx: dir * speed * Math.cos(a), vy: speed * Math.sin(a),
           x: dir === 1 ? paddle.x + paddle.w : paddle.x - ball.size };
}

// Neuer Ball in der Mitte, fliegt waagerecht in Richtung direction (1 = rechts, -1 = links)
export function resetBall(direction) {
  return { x: (WIDTH - BALL_SIZE) / 2, y: (HEIGHT - BALL_SIZE) / 2, size: BALL_SIZE, vx: direction * BALL_SPEED, vy: 0 };
}
