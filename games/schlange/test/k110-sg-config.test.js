// k110-sg-config.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k110-sg-config.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/config.js';
test('Spielwerte', () => {
  assert.deepEqual({ ...C }, { COLS: 16, ROWS: 16, CELL: 30, W: 480, H: 480, STEP_BASE: 0.18, STEP_MIN: 0.07, STEP_FASTER: 0.01, START_LEN: 3 });
});
