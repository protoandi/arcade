// k79-lj-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k79-lj-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, step } from '../src/game.js';
const r = () => 0.9;
test('Spieler läuft und frisst', () => {
  const s0 = { ...createState(), player: { x: 1, y: 1, dir: 'right', next: null } };
  const s = step(s0, 0.17, r); assert.deepEqual([s.player.x, s.player.y], [2, 1]); assert.equal(s.score, 10);
  assert.ok(Math.abs(s.pTimer - 0.01) < 1e-9);
});
test('Jäger 0 läuft los, Jäger 2 wartet', () => {
  const s = step(createState(), 0.23, r);
  assert.deepEqual([s.hunters[0].x, s.hunters[0].y], [10, 8]); assert.deepEqual([s.hunters[2].x, s.hunters[2].y], [11, 8]);
});
test('Alles gefressen: gewonnen', () => {
  const s = step({ ...createState(), dots: ['2,1'], pills: [], player: { x: 1, y: 1, dir: 'right', next: null } }, 0.17, r);
  assert.equal(s.won, true); assert.equal(step(s, 0.2, r), s);
});
test('Spielende: unverändert', () => { const o = { ...createState(), over: true }; assert.equal(step(o, 0.2, r), o); });
