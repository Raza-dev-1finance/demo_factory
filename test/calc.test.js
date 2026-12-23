import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatRupees, futureValue, summarise, validate, yearlyBreakdown } from '../src/calc.js';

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

const formatRow = ({ deposited, growth, total }) => [deposited, growth, total].map(formatRupees);

test('breakdown has one row per year in order', () => {
  const years = yearlyBreakdown(5000, 8, 10).map((row) => row.year);
  assert.deepEqual(years, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('breakdown rows are cumulative to the end of each year', () => {
  const rows = yearlyBreakdown(5000, 8, 10);
  assert.deepEqual(formatRow(rows[0]), ['₹60,000', '₹2,665', '₹62,665']);
  assert.deepEqual(formatRow(rows[4]), ['₹3,00,000', '₹69,834', '₹3,69,834']);
});

test('last breakdown row matches the summary', () => {
  const last = yearlyBreakdown(5000, 8, 10).at(-1);
  assert.deepEqual(last, { year: 10, ...summarise(5000, 8, 10) });
  assert.deepEqual(formatRow(last), ['₹6,00,000', '₹3,20,828', '₹9,20,828']);
});

test('breakdown at a zero rate has no growth', () => {
  assert.deepEqual(yearlyBreakdown(1000, 0, 2), [
    { year: 1, deposited: 12000, growth: 0, total: 12000 },
    { year: 2, deposited: 24000, growth: 0, total: 24000 },
  ]);
});

test('breakdown for one year is a single row equal to the summary', () => {
  assert.deepEqual(yearlyBreakdown(5000, 8, 1), [{ year: 1, ...summarise(5000, 8, 1) }]);
});

test('breakdown covers the longest allowed period', () => {
  assert.equal(yearlyBreakdown(5000, 8, 40).length, 40);
});
