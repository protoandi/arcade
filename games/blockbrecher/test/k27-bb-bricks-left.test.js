// k27-bb-bricks-left.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k27-bb-bricks-left.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bricksLeft } from '../src/bricks.js';
test('Reststeine', () => { assert.equal(bricksLeft([{ alive: true }, { alive: false }, { alive: true }]), 2); assert.equal(bricksLeft([]), 0); });
