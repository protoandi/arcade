// k28-bb-hit-brick.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k28-bb-hit-brick.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hitBrick } from '../src/bricks.js';
const bricks = [{ x: 100, y: 60, w: 58, h: 18, row: 0, alive: true }, { x: 100, y: 82, w: 58, h: 18, row: 1, alive: true }];
test('Treffer von unten: vy umgekehrt, Stein weg, Punkte nach Reihe', () => {
  const r = hitBrick({ x: 120, y: 96, size: 8, vx: 100, vy: -200 }, bricks);
  assert.equal(r.ball.vy, 200); assert.equal(r.ball.vx, 100);
  assert.equal(r.bricks[1].alive, false); assert.equal(r.bricks[0].alive, true); assert.equal(r.points, 50);
  assert.equal(bricks[1].alive, true);
});
test('Treffer von der Seite: vx umgekehrt', () => {
  const r = hitBrick({ x: 95, y: 62, size: 8, vx: 100, vy: -50 }, bricks);
  assert.equal(r.ball.vx, -100); assert.equal(r.points, 60);
});
test('Kein Treffer', () => {
  const ball = { x: 300, y: 300, size: 8, vx: 1, vy: 1 }; const r = hitBrick(ball, bricks);
  assert.equal(r.ball, ball); assert.equal(r.points, 0);
});
