import express from 'express';
import { query } from '../db/pool.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { calculateBookingAmounts } from '../utils/booking.js';
import { assertDate, assertEnum, assertId } from '../utils/validation.js';

const router = express.Router();
const bookingFields = `
  b.id, b.user_id AS userId, b.car_id AS carId, b.pickup_date AS pickupDate,
  b.return_date AS returnDate, b.actual_return_date AS actualReturnDate,
  b.scheduled_days AS scheduledDays, b.actual_days AS actualDays,
  b.price_per_day AS pricePerDay, b.total_cost AS totalCost,
  b.refund_amount AS refundAmount, b.late_charge_amount AS lateChargeAmount,
  b.status, b.created_at AS createdAt, c.name AS carName, c.image_url AS imageUrl,
  u.full_name AS customerName, u.email AS customerEmail`;

const readDates = (body, { includeActual = true } = {}) => {
  const pickupDate = assertDate(body.pickupDate, 'Pick-up date');
  const returnDate = assertDate(body.returnDate, 'Return date');
  const actualReturnDate = body.actualReturnDate ? assertDate(body.actualReturnDate, 'Actual return date') : null;
  const amounts = calculateBookingAmounts({
    pickupDate,
    returnDate,
    actualReturnDate: includeActual ? actualReturnDate : null,
    pricePerDay: Number(body.pricePerDay),
  });
  if (amounts.scheduledDays <= 0) throw new AppError('Return date must be after pick-up date.', 400);
  if (includeActual && actualReturnDate && amounts.actualDays < 0) throw new AppError('Actual return date cannot be before pick-up date.', 400);
  return { pickupDate, returnDate, actualReturnDate, amounts };
};

const findBooking = async (id) => {
  const result = await query(`SELECT ${bookingFields} FROM bookings b JOIN cars c ON c.id = b.car_id JOIN users u ON u.id = b.user_id WHERE b.id = ?`, [id]);
  return result.rows[0];
};

router.use(authenticate);

router.post('/', asyncHandler(async (request, response) => {
  const carId = assertId(request.body.carId, 'Car ID');
  const carResult = await query('SELECT id, price_per_day FROM cars WHERE id = ? AND is_available = TRUE', [carId]);
  const car = carResult.rows[0];
  if (!car) throw new AppError('The selected car is not available.', 409);
  const dates = readDates({ ...request.body, pricePerDay: car.price_per_day }, { includeActual: true });
  const result = await query(
    `INSERT INTO bookings (user_id, car_id, pickup_date, return_date, actual_return_date, scheduled_days, actual_days, price_per_day, total_cost, refund_amount, late_charge_amount, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [request.user.sub, carId, dates.pickupDate, dates.returnDate, dates.actualReturnDate, dates.amounts.scheduledDays, dates.amounts.actualDays, car.price_per_day, dates.amounts.totalCost, dates.amounts.refundAmount, dates.amounts.lateChargeAmount, dates.actualReturnDate ? 'completed' : 'confirmed'],
  );
  const booking = await findBooking(result.insertId);
  response.status(201).json({ data: booking, message: 'Booking created successfully.' });
}));

router.get('/', asyncHandler(async (request, response) => {
  const values = request.user.role === 'admin' ? [] : [request.user.sub];
  const condition = request.user.role === 'admin' ? '' : 'WHERE b.user_id = ?';
  const result = await query(`SELECT ${bookingFields} FROM bookings b JOIN cars c ON c.id = b.car_id JOIN users u ON u.id = b.user_id ${condition} ORDER BY b.created_at DESC`, values);
  response.json({ data: result.rows });
}));

router.get('/:id', asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Booking ID');
  const booking = await findBooking(id);
  if (!booking) throw new AppError('Booking was not found.', 404);
  if (request.user.role !== 'admin' && booking.userId !== request.user.sub) throw new AppError('You cannot access this booking.', 403);
  response.json({ data: booking });
}));

router.put('/:id', asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Booking ID');
  const existing = await findBooking(id);
  if (!existing) throw new AppError('Booking was not found.', 404);
  if (request.user.role !== 'admin' && existing.userId !== request.user.sub) throw new AppError('You cannot modify this booking.', 403);

  const isAdmin = request.user.role === 'admin';
  const carResult = await query('SELECT price_per_day FROM cars WHERE id = ?', [existing.carId]);
  const pricePerDay = Number(carResult.rows[0].price_per_day);
  const dates = readDates({
    pickupDate: request.body.pickupDate ?? existing.pickupDate,
    returnDate: request.body.returnDate ?? existing.returnDate,
    actualReturnDate: isAdmin ? (request.body.actualReturnDate ?? existing.actualReturnDate) : null,
    pricePerDay,
  }, { includeActual: isAdmin });
  const status = isAdmin && request.body.status ? assertEnum(request.body.status, 'Status', ['confirmed', 'active', 'completed', 'cancelled']) : existing.status;
  const result = await query(
    `UPDATE bookings SET pickup_date = ?, return_date = ?, actual_return_date = ?,
     scheduled_days = ?, actual_days = ?, total_cost = ?, refund_amount = ?,
     late_charge_amount = ?, status = ? WHERE id = ?`,
    [dates.pickupDate, dates.returnDate, dates.actualReturnDate, dates.amounts.scheduledDays, dates.amounts.actualDays, dates.amounts.totalCost, dates.amounts.refundAmount, dates.amounts.lateChargeAmount, status, id],
  );
  const booking = await findBooking(id);
  response.json({ data: booking, message: 'Booking updated successfully.' });
}));

router.delete('/:id', asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Booking ID');
  const existing = await findBooking(id);
  if (!existing) throw new AppError('Booking was not found.', 404);
  if (request.user.role !== 'admin' && existing.userId !== request.user.sub) throw new AppError('You cannot cancel this booking.', 403);
  await query('UPDATE bookings SET status = \'cancelled\' WHERE id = ?', [id]);
  response.json({ data: { id }, message: 'Booking cancelled successfully.' });
}));

export default router;
