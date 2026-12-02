// k01-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k01-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual([c.WIDTH, c.HEIGHT, c.PADDLE_W, c.PADDLE_H, c.PADDLE_MARGIN, c.PADDLE_SPEED, c.BALL_SIZE, c.BALL_SPEED, c.WIN_SCORE],
                   [800, 500, 12, 80, 20, 400, 10, 300, 5]);
});
