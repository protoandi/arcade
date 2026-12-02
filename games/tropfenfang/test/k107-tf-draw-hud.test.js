// k107-tf-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k107-tf-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Laufendes Spiel: Punkte und Leben', () => {
  const c = mock(); drawHud(c, { ...createState(), score: 7, lives: 2 }, 3);
  assert.deepEqual(c.texts, ['7', '♥♥']);
});
test('Spielende: GAME OVER, Rekord, Neustart-Hinweis', () => {
  const c = mock(); drawHud(c, { ...createState(), score: 4, lives: 0, over: true }, 9);
  assert.deepEqual(c.texts, ['4', '', 'GAME OVER', 'REKORD 9', 'LEERTASTE = NEU']);
});
