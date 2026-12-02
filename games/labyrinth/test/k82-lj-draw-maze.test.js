// k82-lj-draw-maze.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k82-lj-draw-maze.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawMaze } from '../src/render.js';
import { createState } from '../src/game.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Hintergrund, Wände, Punkte, Pillen', () => {
  const c = mock(); const s = createState(); drawMaze(c, s);
  const walls = s.maze.walls.flat().filter(Boolean).length;
  assert.equal(c.rects.length, 1 + walls + 151 + 4);
  assert.deepEqual(c.rects[0], [0, 0, 588, 488]); assert.deepEqual(c.rects[1], [0, 40, 28, 28]);
  assert.deepEqual(c.rects[1 + walls], [40, 80, 4, 4]); assert.deepEqual(c.rects.at(-4), [36, 132, 12, 12]);
});
