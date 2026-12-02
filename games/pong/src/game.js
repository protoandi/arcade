// game.js – ein Spielschritt aus allen Bausteinen. Abhängig: physics.js, score.js
import { movePaddle, moveBall, bounceWalls, hitsPaddle, bounceOffPaddle, resetBall } from './physics.js';
import { checkGoal, addPoint, winner } from './score.js';

// Neuer Zustand nach dt Sekunden mit den Richtungen dirs = { left, right }
export function step(state, dirs, dt) {
  if (state.paused || state.over) return state;
  const left = movePaddle(state.left, dirs.left, dt);
  const right = movePaddle(state.right, dirs.right, dt);
  let ball = bounceWalls(moveBall(state.ball, dt));
  let score = state.score;
  if (ball.vx < 0 && hitsPaddle(ball, left)) ball = bounceOffPaddle(ball, left);
  if (ball.vx > 0 && hitsPaddle(ball, right)) ball = bounceOffPaddle(ball, right);
  const g = checkGoal(ball);
  if (g) { score = addPoint(score, g); ball = resetBall(g === 'left' ? 1 : -1); }
  const w = winner(score);
  return { ...state, left, right, ball, score, over: w !== null, winner: w };
}

// Pause ein/aus (nicht nach Spielende)
export function togglePause(state) {
  if (state.over) return { ...state };
  return { ...state, paused: !state.paused };
}
