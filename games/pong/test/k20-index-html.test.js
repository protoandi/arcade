// k20-index-html.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k20-index-html.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('index.html mit Canvas und Modul', () => {
  const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(h, /<canvas[^>]*id="pong"/);
  assert.match(h, /width="800"/); assert.match(h, /height="500"/);
  assert.match(h, /<script[^>]*type="module"[^>]*src="src\/main\.js"/);
});
