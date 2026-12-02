// k07-ff-hits-pipe.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k07-ff-hits-pipe.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hitsPipe } from '../src/physics.js';
const pipe = { x: 110, gapY: 200, passed: false };
test('In der Lücke: kein Treffer', () => { assert.equal(hitsPipe({ y: 250, vy: 0 }, pipe), false); });
test('Oben oder unten an der Röhre: Treffer', () => {
  assert.equal(hitsPipe({ y: 190, vy: 0 }, pipe), true);
  assert.equal(hitsPipe({ y: 350, vy: 0 }, pipe), true);
});
test('Röhre noch weit weg: kein Treffer', () => { assert.equal(hitsPipe({ y: 0, vy: 0 }, { x: 300, gapY: 200 }), false); });
