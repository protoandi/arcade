// k120-sg-draw-scene.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k120-sg-draw-scene.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../src/render.js';
function fake() {
  const c = { rects: [], fillStyle: '' };
  c.fillRect = (x, y, w, h) => c.rects.push({ x, y, w, h, f: c.fillStyle });
  return c;
}
test('Hintergrund, Futter und jedes Schlangenfeld werden gezeichnet', () => {
  const c = fake();
  drawScene(c, { snake: [{ x: 8, y: 8 }, { x: 7, y: 8 }], food: { x: 12, y: 3 }, score: 0, over: false });
  assert.deepEqual([c.rects[0].x, c.rects[0].y, c.rects[0].w, c.rects[0].h], [0, 0, 480, 480]);
  assert.equal(c.rects.length, 4);
  const futter = c.rects.find(r => r.x === 12 * 30 + 1 && r.y === 3 * 30 + 1);
  const kopf = c.rects.find(r => r.x === 8 * 30 + 1 && r.y === 8 * 30 + 1);
  assert.ok(futter && kopf);
  assert.deepEqual([futter.w, futter.h, kopf.w, kopf.h], [28, 28, 28, 28]);
  assert.notEqual(futter.f, kopf.f);
  assert.notEqual(kopf.f, c.rects[0].f);
});
test('Ohne Futter (volles Feld) wird nur Hintergrund und Schlange gezeichnet', () => {
  const c = fake();
  drawScene(c, { snake: [{ x: 1, y: 1 }], food: null, score: 0, over: false });
  assert.equal(c.rects.length, 2);
});
