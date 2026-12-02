// k17-toggle-pause.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k17-toggle-pause.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { togglePause } from '../src/game.js';
import { createState } from '../src/state.js';
test('Pause umschalten', () => {
  const s = createState();
  assert.equal(togglePause(s).paused, true);
  assert.equal(togglePause(togglePause(s)).paused, false);
  assert.equal(s.paused, false);
});
test('nach Spielende keine Pause', () => {
  const o = { ...createState(), over: true };
  assert.equal(togglePause(o).paused, false);
});
