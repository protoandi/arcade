// k37-tm-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k37-tm-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { W: 800, H: 600, HOLE_W: 180, HOLE_H: 120, GAP_X: 40, GAP_Y: 40, FIELD_X: 90, FIELD_Y: 110,
    LIVES: 5, WORDS_PER_LEVEL: 10, SPAWN_GAP: 0.8, REACTION: 1 });
});
