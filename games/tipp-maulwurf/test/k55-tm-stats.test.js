// k55-tm-stats.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k55-tm-stats.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stats } from '../src/game.js';
test('Treffsicherheit und WPM', () => {
  assert.deepEqual(stats({ chars: 0, errors: 0, time: 0 }), { accuracy: 100, wpm: 0 });
  assert.deepEqual(stats({ chars: 150, errors: 50, time: 60 }), { accuracy: 75, wpm: 30 });
  assert.deepEqual(stats({ chars: 100, errors: 0, time: 30 }), { accuracy: 100, wpm: 40 });
});
