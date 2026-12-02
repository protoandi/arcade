// k77-lj-collide.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k77-lj-collide.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, collide } from '../src/game.js';
const at = (s, x, y) => ({ ...s, hunters: s.hunters.map((h, i) => (i === 0 ? { ...h, x, y } : h)) });
test('Kein Zusammenstoß', () => { const s = createState(); assert.equal(collide(s), s); });
test('Gefangen: Leben weg, alle zurück', () => {
  const s0 = at({ ...createState(), player: { x: 1, y: 1, dir: 'up', next: null } }, 1, 1);
  const s = collide(s0); assert.equal(s.lives, 2); assert.deepEqual([s.player.x, s.player.y], [10, 10]); assert.equal(s.over, false);
  assert.equal(collide({ ...s0, lives: 1 }).over, true);
});
test('Verängstigt: Jäger gefressen', () => {
  const s = collide(at({ ...createState(), scared: 3, player: { x: 1, y: 1, dir: null, next: null } }, 1, 1));
  assert.equal(s.score, 200); assert.equal(s.lives, 3); assert.deepEqual([s.hunters[0].x, s.hunters[0].y], [9, 8]); assert.equal(s.player.x, 1);
});
