// game.js – Leertaste und Spielschritt für Blockbrecher. Abhängig: state.js, physics.js, bricks.js
import { createState } from './state.js';
import { movePaddle, moveBall, bounceWalls, overlap, launch, followPaddle, bounceOffPaddle, lostBall } from './physics.js';
import { hitBrick, bricksLeft } from './bricks.js';

// Leertaste: nach Spielende neu, liegt der Ball, wird er abgeschossen
export function press(state) {
  if (state.over) return createState();
  if (state.stuck) return { ...state, stuck: false, ball: launch(state.ball) };
  return state;
}

// Neuer Zustand nach dt Sekunden mit Schlägerrichtung dir
export function step(state, dir, dt) {
  if (state.over) return state;
  const paddle = movePaddle(state.paddle, dir, dt);
  if (state.stuck) return { ...state, paddle, ball: followPaddle(state.ball, paddle) };
  let ball = bounceWalls(moveBall(state.ball, dt));
  if (ball.vy > 0 && overlap(ball, paddle)) ball = bounceOffPaddle(ball, paddle);
  const h = hitBrick(ball, state.bricks);
  ball = h.ball;
  let lives = state.lives, stuck = false;
  if (lostBall(ball)) { lives -= 1; stuck = true; ball = followPaddle(ball, paddle); }
  const won = bricksLeft(h.bricks) === 0;
  return { ...state, paddle, ball, bricks: h.bricks, score: state.score + h.points, lives, stuck, won, over: won || lives <= 0 };
}
