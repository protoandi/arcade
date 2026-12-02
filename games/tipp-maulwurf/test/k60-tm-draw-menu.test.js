// k60-tm-draw-menu.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k60-tm-draw-menu.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawMenu } from '../src/render.js';
const mock = () => { const c = { rects: [], texts: [], styles: [], tstyles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); };
  c.fillText = (t, x, y) => { c.texts.push([t, x, y]); c.tstyles.push(c.fillStyle); };
  c.measureText = (t) => ({ width: t.length * 10 }); return c; };
test('Menü zeigt Stufe und Modus', () => {
  const c = mock(); drawMenu(c, { stufe: 3, mode: 'uebung' });
  assert.deepEqual(c.rects[0], [0, 0, 800, 600]);
  assert.deepEqual(c.texts.map((t) => t[0]), ['TIPP-MAULWURF', 'STUFE 3: MITTEL', 'MODUS: ÜBUNG', '1–5 / ↑↓ STUFE · ←→ MODUS · ENTER = START']);
});
