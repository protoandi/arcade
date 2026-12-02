// k22-bb-launch.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k22-bb-launch.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { launch } from '../src/physics.js';
test('Abschuss', () => { assert.deepEqual(launch({ x: 1, y: 2, size: 8, vx: 0, vy: 0 }), { x: 1, y: 2, size: 8, vx: 192, vy: -256 }); });
