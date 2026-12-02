// k16-bb-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k16-bb-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { W: 640, H: 480, PADDLE_W: 90, PADDLE_H: 12, PADDLE_Y: 440, PADDLE_SPEED: 500, BALL_SIZE: 8,
    BALL_SPEED: 320, ROWS: 6, COLS: 10, BRICK_W: 58, BRICK_H: 18, BRICK_GAP: 4, BRICK_TOP: 60, BRICK_LEFT: 12, LIVES: 3 });
});
