import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBookingAmounts, differenceInDays } from '../src/utils/booking.js';

test('calculates scheduled rental days across calendar dates', () => {
  assert.equal(differenceInDays('2026-12-01', '2026-12-05'), 4);
});

test('calculates a refund for an early return', () => {
  const result = calculateBookingAmounts({
    pickupDate: '2026-12-01',
    returnDate: '2026-12-06',
    actualReturnDate: '2026-12-04',
    pricePerDay: 50,
  });
  assert.equal(result.scheduledDays, 5);
  assert.equal(result.actualDays, 3);
  assert.equal(result.totalCost, 250);
  assert.equal(result.refundAmount, 100);
  assert.equal(result.lateChargeAmount, 0);
});

test('calculates late rental and the ten percent late fee', () => {
  const result = calculateBookingAmounts({
    pickupDate: '2026-12-01',
    returnDate: '2026-12-03',
    actualReturnDate: '2026-12-05',
    pricePerDay: 100,
  });
  assert.equal(result.scheduledDays, 2);
  assert.equal(result.actualDays, 4);
  assert.equal(result.lateChargeAmount, 220);
});
