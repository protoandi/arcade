// k38-tm-words-between.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k38-tm-words-between.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordsBetween } from '../src/words.js';
test('Nur Wörter der passenden Länge', () => {
  const w = wordsBetween(3, 3);
  assert.ok(w.includes('arm') && w.includes('zoo')); assert.ok(w.every((x) => x.length === 3));
  assert.ok(wordsBetween(12, 12).includes('regenschirm') === false);
  assert.ok(wordsBetween(11, 12).includes('regenschirm'));
  assert.deepEqual(wordsBetween(20, 30), []);
});
