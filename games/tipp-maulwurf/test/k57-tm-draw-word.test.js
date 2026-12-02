// k57-tm-draw-word.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k57-tm-draw-word.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawWord } from '../src/render.js';
const mock = () => { const c = { rects: [], texts: [], styles: [], tstyles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); };
  c.fillText = (t, x, y) => { c.texts.push([t, x, y]); c.tstyles.push(c.fillStyle); };
  c.measureText = (t) => ({ width: t.length * 10 }); return c; };
test('Nichts getippt: ganzes Wort weiß, mittig', () => {
  const c = mock(); drawWord(c, { word: 'maus', typed: '' }, 100, 50);
  assert.deepEqual(c.texts, [['maus', 80, 50]]);
});
test('Richtig getippt grün, Rest weiß', () => {
  const c = mock(); drawWord(c, { word: 'maus', typed: 'ma' }, 100, 50);
  assert.deepEqual(c.texts, [['ma', 80, 50], ['us', 100, 50]]); assert.notEqual(c.tstyles[0], c.tstyles[1]);
});
test('Übung mit Fehler: grün, rot, weiß', () => {
  const c = mock(); drawWord(c, { word: 'maus', typed: 'mx' }, 100, 50);
  assert.deepEqual(c.texts.map((t) => t[0]), ['m', 'x', 'us']); assert.equal(new Set(c.tstyles).size, 3);
});
