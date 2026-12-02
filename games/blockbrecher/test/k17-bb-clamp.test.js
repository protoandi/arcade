// k17-bb-clamp.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k17-bb-clamp.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/physics.js';
test('clamp', () => { assert.equal(clamp(5, 0, 10), 5); assert.equal(clamp(-3, 0, 10), 0); assert.equal(clamp(12, 0, 10), 10); });
