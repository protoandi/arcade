// k32-bb-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k32-bb-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
import { createState } from '../src/state.js';
test('Ball liegt: folgt dem Schläger', () => {
  const s = step(createState(), 1, 0.1);
  assert.equal(s.paddle.x, 325); assert.equal(s.ball.x, 366); assert.equal(s.stuck, true);
});
test('Stein getroffen: Punkte', () => {
  const s0 = { ...createState(), stuck: false, ball: { x: 20, y: 200, size: 8, vx: 0, vy: -300 } };
  const s = step(s0, 0, 0.1);
  assert.equal(s.score, 10); assert.ok(s.ball.vy > 0); assert.equal(s.bricks.filter((b) => b.alive).length, 59);
});
test('Ball verloren: Leben weg, Ball liegt wieder', () => {
  const s = step({ ...createState(), stuck: false, ball: { x: 20, y: 478, size: 8, vx: 0, vy: 300 } }, 0, 0.1);
  assert.equal(s.lives, 2); assert.equal(s.stuck, true); assert.equal(s.ball.y, 432);
});
test('Letztes Leben: Spielende', () => {
  const s = step({ ...createState(), lives: 1, stuck: false, ball: { x: 20, y: 478, size: 8, vx: 0, vy: 300 } }, 0, 0.1);
  assert.equal(s.over, true); assert.equal(s.won, false);
});
test('Letzter Stein: gewonnen', () => {
  const s0 = createState(); const bricks = s0.bricks.map((b, i) => ({ ...b, alive: i === 50 }));
  const s = step({ ...s0, bricks, stuck: false, ball: { x: 20, y: 200, size: 8, vx: 0, vy: -300 } }, 0, 0.1);
  assert.equal(s.won, true); assert.equal(s.over, true);
});
test('Spielende: unverändert', () => { const o = { ...createState(), over: true }; assert.equal(step(o, 1, 0.1), o); });
test('Schläger lenkt ab', () => {
  const s = step({ ...createState(), stuck: false, ball: { x: 316, y: 430, size: 8, vx: 0, vy: 300 } }, 0, 0.01);
  assert.ok(s.ball.vy < 0); assert.equal(s.ball.y, 432);
});
