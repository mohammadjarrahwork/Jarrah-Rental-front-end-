import test from 'node:test';
import assert from 'node:assert/strict';
import { assertDate, assertEmail, assertString } from '../src/utils/validation.js';

test('accepts valid user input', () => {
  assert.equal(assertString('  Mohammad  ', 'Name', { min: 2, max: 20 }), 'Mohammad');
  assert.equal(assertEmail('Student@example.com'), 'student@example.com');
  assert.equal(assertDate('2026-12-09', 'Date'), '2026-12-09');
});

test('rejects invalid email and date values', () => {
  assert.throws(() => assertEmail('not-an-email'), /valid email/);
  assert.throws(() => assertDate('2026-02-30', 'Date'), /valid date/);
});
