// k16-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k16-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
import { createState } from '../src/state.js';
const none = { left: 0, right: 0 };
test('Ball und Schläger bewegen sich', () => {
  const s = step(createState(), { left: 1, right: -1 }, 0.1);
  assert.equal(s.ball.x, 425); assert.equal(s.left.y, 250); assert.equal(s.right.y, 170);
});
test('Abprall am linken Schläger', () => {
  const s0 = createState(); s0.ball = { x: 35, y: 245, size: 10, vx: -300, vy: 0 };
  const s = step(s0, none, 0.02);
  assert.ok(s.ball.vx > 0); assert.equal(s.ball.x, 32);
});
test('Tor für rechts, Ball zurück in die Mitte', () => {
  const s0 = createState(); s0.ball = { x: -5, y: 100, size: 10, vx: -300, vy: 0 };
  const s = step(s0, none, 0.1);
  assert.deepEqual(s.score, { left: 0, right: 1 }); assert.equal(s.ball.x, 395); assert.equal(s.ball.vx, -300);
});
test('Sieg beendet das Spiel', () => {
  const s0 = createState(); s0.score = { left: 4, right: 0 }; s0.ball = { x: 799, y: 100, size: 10, vx: 300, vy: 0 };
  const s = step(s0, none, 0.1);
  assert.equal(s.over, true); assert.equal(s.winner, 'left');
});
test('Pause und Spielende: unverändert', () => {
  const p = { ...createState(), paused: true }; assert.equal(step(p, { left: 1, right: 1 }, 0.1), p);
  const o = { ...createState(), over: true };  assert.equal(step(o, none, 0.1), o);
});
