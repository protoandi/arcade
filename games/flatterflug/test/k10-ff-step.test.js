// k10-ff-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k10-ff-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
import { createState } from '../src/state.js';
const r = () => 0.5;
test('Vor dem Start und nach Spielende: unverändert', () => {
  const s = createState(); assert.equal(step(s, 0.1, r), s);
  const o = { ...createState(), started: true, over: true }; assert.equal(step(o, 0.1, r), o);
});
test('Schwerkraft, Röhre nach PIPE_EVERY', () => {
  const s = step({ ...createState(), started: true, timer: 1.45 }, 0.1, r);
  assert.equal(s.bird.vy, 150); assert.equal(s.pipes.length, 1); assert.equal(s.pipes[0].gapY, 215);
  assert.ok(Math.abs(s.timer - 0.05) < 1e-9); assert.equal(s.over, false);
});
test('Punkt für passierte Röhre', () => {
  const s = step({ ...createState(), started: true, pipes: [{ x: 50, gapY: 100, passed: false }] }, 0.01, r);
  assert.equal(s.score, 1);
});
test('Boden beendet das Spiel', () => {
  const s = step({ ...createState(), started: true, bird: { y: 590, vy: 0 } }, 0.01, r);
  assert.equal(s.over, true);
});
