// state.js – Anfangszustand von Blockbrecher. Abhängig: config.js, physics.js, bricks.js
import { W, PADDLE_W, PADDLE_H, PADDLE_Y, BALL_SIZE, LIVES } from './config.js';
import { followPaddle } from './physics.js';
import { createBricks } from './bricks.js';

// Schläger mittig, Ball liegt darauf, volle Mauer
export function createState() {
  const paddle = { x: (W - PADDLE_W) / 2, y: PADDLE_Y, w: PADDLE_W, h: PADDLE_H };
  return { paddle, ball: followPaddle({ size: BALL_SIZE }, paddle), stuck: true, bricks: createBricks(),
           score: 0, lives: LIVES, won: false, over: false };
}
