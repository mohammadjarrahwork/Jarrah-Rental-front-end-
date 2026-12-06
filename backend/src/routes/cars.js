import express from 'express';
import { query } from '../db/pool.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { assertId, assertPositiveNumber, assertString } from '../utils/validation.js';

const router = express.Router();
const carFields = 'id, brand, category, name, image_url AS imageUrl, alt_text AS altText, price_per_day AS pricePerDay, details, is_available AS isAvailable';

const normalizeCar = (car) => {
  if (!car) return car;
  let details = car.details;
  if (typeof details === 'string') {
    try { details = JSON.parse(details); } catch { details = []; }
  }
  return { ...car, details: Array.isArray(details) ? details : [], isAvailable: Boolean(car.isAvailable) };
};

const findCar = async (id) => {
  const result = await query(`SELECT ${carFields} FROM cars WHERE id = ?`, [id]);
  return normalizeCar(result.rows[0]);
};

const readCarInput = (body, partial = false) => {
  const input = {};
  if (!partial || body.brand !== undefined) input.brand = assertString(body.brand, 'Brand', { min: 2, max: 100 });
  if (!partial || body.category !== undefined) input.category = assertString(body.category, 'Category', { min: 2, max: 80 });
  if (!partial || body.name !== undefined) input.name = assertString(body.name, 'Name', { min: 2, max: 120 });
  if (!partial || body.imageUrl !== undefined) input.imageUrl = assertString(body.imageUrl, 'Image URL', { min: 1, max: 500 });
  if (!partial || body.altText !== undefined) input.altText = assertString(body.altText, 'Alt text', { min: 2, max: 160 });
  if (!partial || body.pricePerDay !== undefined) input.pricePerDay = assertPositiveNumber(body.pricePerDay, 'Price per day');
  if (!partial || body.details !== undefined) {
    if (!Array.isArray(body.details) || body.details.some((detail) => typeof detail !== 'string')) {
      throw new AppError('Details must be an array of text values.', 400);
    }
    input.details = body.details.map((detail) => detail.trim()).filter(Boolean).slice(0, 20);
  }
  if (body.isAvailable !== undefined) {
    if (typeof body.isAvailable !== 'boolean') throw new AppError('Availability must be true or false.', 400);
    input.isAvailable = body.isAvailable;
  }
  return input;
};

router.get('/', asyncHandler(async (request, response) => {
  const values = [];
  const filters = [];
  if (request.query.search) {
    values.push(`%${String(request.query.search).trim()}%`);
    filters.push('(LOWER(brand) LIKE LOWER(?) OR LOWER(name) LIKE LOWER(?) OR LOWER(category) LIKE LOWER(?))');
    values.push(`%${String(request.query.search).trim()}%`, `%${String(request.query.search).trim()}%`);
  }
  if (request.query.brand) {
    values.push(String(request.query.brand));
    filters.push('brand = ?');
  }
  if (request.query.category) {
    values.push(String(request.query.category));
    filters.push('category = ?');
  }
  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const result = await query(`SELECT ${carFields} FROM cars ${where} ORDER BY alt_text ASC`, values);
  response.json({ data: result.rows.map(normalizeCar) });
}));

router.get('/:id', asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Car ID');
  const car = await findCar(id);
  if (!car) throw new AppError('Car was not found.', 404);
  response.json({ data: car });
}));

router.post('/', authenticate, authorize('admin'), asyncHandler(async (request, response) => {
  const input = readCarInput(request.body);
  const result = await query(
    `INSERT INTO cars (brand, category, name, image_url, alt_text, price_per_day, details, is_available)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [input.brand, input.category, input.name, input.imageUrl, input.altText, input.pricePerDay, JSON.stringify(input.details), input.isAvailable ?? true],
  );
  response.status(201).json({ data: await findCar(result.insertId), message: 'Car created successfully.' });
}));

router.put('/:id', authenticate, authorize('admin'), asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Car ID');
  const input = readCarInput(request.body, true);
  const entries = Object.entries(input);
  if (entries.length === 0) throw new AppError('At least one car field is required.', 400);
  const columnMap = { imageUrl: 'image_url', altText: 'alt_text', pricePerDay: 'price_per_day', isAvailable: 'is_available' };
  const assignments = entries.map(([key]) => `${columnMap[key] || key} = ?`);
  const values = entries.map(([key, value]) => key === 'details' ? JSON.stringify(value) : value);
  values.push(id);
  const result = await query(`UPDATE cars SET ${assignments.join(', ')} WHERE id = ?`, values);
  if (result.affectedRows === 0 && !(await findCar(id))) throw new AppError('Car was not found.', 404);
  response.json({ data: await findCar(id), message: 'Car updated successfully.' });
}));

router.delete('/:id', authenticate, authorize('admin'), asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Car ID');
  const result = await query('DELETE FROM cars WHERE id = ?', [id]);
  if (result.affectedRows === 0) throw new AppError('Car was not found.', 404);
  response.json({ data: { id }, message: 'Car deleted successfully.' });
}));

export default router;
