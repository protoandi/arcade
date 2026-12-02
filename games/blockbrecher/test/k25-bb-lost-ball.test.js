// k25-bb-lost-ball.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k25-bb-lost-ball.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lostBall } from '../src/physics.js';
test('Ball verloren', () => { assert.equal(lostBall({ y: 481 }), true); assert.equal(lostBall({ y: 470 }), false); });
