import express from 'express';
import { query } from '../db/pool.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { assertEmail, assertId, assertString } from '../utils/validation.js';

const router = express.Router();

router.post('/', asyncHandler(async (request, response) => {
  const name = assertString(request.body.name, 'Name', { min: 2, max: 120 });
  const email = assertEmail(request.body.email);
  const message = assertString(request.body.message, 'Message', { min: 5, max: 3000 });
  const userId = request.user?.sub || null;
  const insertResult = await query(
    'INSERT INTO contact_messages (user_id, name, email, message) VALUES (?, ?, ?, ?)',
    [userId, name, email, message],
  );
  const result = await query('SELECT id, name, email, message, created_at AS createdAt FROM contact_messages WHERE id = ?', [insertResult.insertId]);
  response.status(201).json({ data: result.rows[0], message: 'Thank you. Your message has been sent.' });
}));

router.get('/', authenticate, authorize('admin'), asyncHandler(async (_request, response) => {
  const result = await query('SELECT id, user_id AS userId, name, email, message, created_at AS createdAt FROM contact_messages ORDER BY created_at DESC');
  response.json({ data: result.rows });
}));

router.delete('/:id', authenticate, authorize('admin'), asyncHandler(async (request, response) => {
  const id = assertId(request.params.id, 'Message ID');
  const result = await query('DELETE FROM contact_messages WHERE id = ?', [id]);
  if (result.affectedRows === 0) throw new AppError('Message was not found.', 404);
  response.json({ data: { id }, message: 'Message deleted successfully.' });
}));

export default router;
