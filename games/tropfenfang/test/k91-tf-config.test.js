// k91-tf-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k91-tf-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { W: 480, H: 640, BUCKET_W: 80, BUCKET_H: 16, BUCKET_Y: 590, BUCKET_SPEED: 380, DROP_R: 10,
    FALL_BASE: 140, FALL_STEP: 20, SPAWN_BASE: 1.0, SPAWN_STEP: 0.08, SPAWN_MIN: 0.35, LIVES: 3, PER_LEVEL: 8,
    POISON_CHANCE: 0.15, GOLD_CHANCE: 0.10, GOLD_POINTS: 5 });
});
