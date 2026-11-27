import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greeting } from '../src/core.js';

test('greeting mentions Compass', () => {
  assert.match(greeting(), /Compass/);
});
