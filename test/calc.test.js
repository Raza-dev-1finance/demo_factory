import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatRupees, futureValue, summarise, validate } from '../src/calc.js';

test('zero rate returns only the deposits', () => {
  assert.equal(futureValue(1000, 0, 2), 24000);
});

test('matches adding up month by month', () => {
  let balance = 0;
  for (let month = 0; month < 120; month += 1) balance = (balance + 5000) * (1 + 0.08 / 12);
  assert.ok(Math.abs(futureValue(5000, 8, 10) - balance) < 0.01);
});

test('deposits plus growth equal the total', () => {
  const { deposited, growth, total } = summarise(5000, 8, 10);
  assert.equal(deposited, 600000);
  assert.ok(Math.abs(deposited + growth - total) < 0.01);
});

test('accepts valid values and rejects bad ones', () => {
  assert.deepEqual(validate({ monthly: 5000, rate: 8, years: 10 }), {});
  assert.deepEqual(Object.keys(validate({ monthly: NaN, rate: 31, years: 1.5 })), ['monthly', 'rate', 'years']);
});

test('formats rupees with Indian grouping', () => {
  assert.equal(formatRupees(1234567), '₹12,34,567');
});
