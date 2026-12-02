// ai.js – Computergegner für den rechten Schläger. Keine Abhängigkeiten.

// Richtung (-1, 0, 1), mit der der Schläger dem Ball folgt
export function aiMove(paddle, ball) {
  const c = paddle.y + paddle.h / 2;
  const t = ball.y + ball.size / 2;
  if (t < c - 10) return -1;
  if (t > c + 10) return 1;
  return 0;
}
