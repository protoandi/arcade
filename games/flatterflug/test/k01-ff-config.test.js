// k01-ff-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k01-ff-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { W: 480, H: 640, GROUND: 600, GRAVITY: 1500, FLAP: -450, BIRD_X: 120, BIRD_SIZE: 24,
    PIPE_W: 70, GAP: 170, PIPE_SPEED: 180, PIPE_EVERY: 1.5, MARGIN: 60 });
});
