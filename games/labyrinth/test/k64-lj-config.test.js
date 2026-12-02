// k64-lj-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k64-lj-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { TILE: 28, COLS: 21, ROWS: 16, HUD: 40, W: 588, H: 488, PLAYER_EVERY: 0.16, HUNTER_EVERY: 0.22,
    SCARED_TIME: 6, LIVES: 3, DIRS: { up: [0, -1], left: [-1, 0], down: [0, 1], right: [1, 0] } });
});
