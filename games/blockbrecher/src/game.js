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
  throw new Error('TODO k32');
}
