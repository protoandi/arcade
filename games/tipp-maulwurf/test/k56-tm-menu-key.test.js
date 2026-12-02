// k56-tm-menu-key.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k56-tm-menu-key.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { menuKey } from '../src/game.js';
const m = { stufe: 2, mode: 'arcade' };
test('Stufe wählen', () => {
  assert.deepEqual(menuKey(m, '4'), { stufe: 4, mode: 'arcade' });
  assert.equal(menuKey(m, 'ArrowUp').stufe, 3); assert.equal(menuKey(m, 'ArrowDown').stufe, 1);
  assert.equal(menuKey({ ...m, stufe: 5 }, 'ArrowUp').stufe, 5); assert.equal(menuKey({ ...m, stufe: 1 }, 'ArrowDown').stufe, 1);
});
test('Modus wechseln, andere Tasten ohne Wirkung', () => {
  assert.equal(menuKey(m, 'ArrowLeft').mode, 'uebung'); assert.equal(menuKey({ ...m, mode: 'uebung' }, 'ArrowRight').mode, 'arcade');
  assert.equal(menuKey(m, '9'), m); assert.equal(menuKey(m, 'x'), m);
});
