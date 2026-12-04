// k121-sg-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k121-sg-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
function fake() {
  const c = { texts: [], fillStyle: '', font: '', textAlign: '' };
  c.fillText = (t) => c.texts.push(String(t));
  return c;
}
test('Punkte werden angezeigt, kein Spielende-Text im Spiel', () => {
  const c = fake();
  drawHud(c, { score: 7, over: false, snake: [], food: null }, 12);
  assert.ok(c.texts.includes('7'));
  assert.ok(!c.texts.some(t => t.includes('GAME OVER')));
});
test('Spielende zeigt Hinweis und Rekord', () => {
  const c = fake();
  drawHud(c, { score: 7, over: true, snake: [], food: null }, 12);
  assert.ok(c.texts.some(t => t.includes('GAME OVER')));
  assert.ok(c.texts.some(t => t.includes('REKORD 12')));
});
