import express from 'express';
import bcrypt from 'bcryptjs';
import { query } from '../db/pool.js';
import { authenticate, createToken } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { assertEmail, assertString } from '../utils/validation.js';

const router = express.Router();

const publicUser = (user) => ({
  id: user.id,
  fullName: user.full_name,
  email: user.email,
  role: user.role,
  createdAt: user.created_at,
});

router.post('/signup', asyncHandler(async (request, response) => {
  const fullName = assertString(request.body.fullName, 'Full name', { min: 2, max: 120 });
  const email = assertEmail(request.body.email);
  const password = assertString(request.body.password, 'Password', { min: 8, max: 72 });
  const passwordHash = await bcrypt.hash(password, 12);
  const insertResult = await query(
    'INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)',
    [fullName, email, passwordHash],
  );
  const result = await query('SELECT id, full_name, email, role, created_at FROM users WHERE id = ?', [insertResult.insertId]);
  const user = publicUser(result.rows[0]);
  response.status(201).json({ data: { user, token: createToken(user) }, message: 'Account created successfully.' });
}));

router.post('/login', asyncHandler(async (request, response) => {
  const email = assertEmail(request.body.email);
  const password = assertString(request.body.password, 'Password', { min: 1, max: 72 });
  const result = await query('SELECT * FROM users WHERE email = ?', [email]);
  const userRecord = result.rows[0];
  if (!userRecord || !(await bcrypt.compare(password, userRecord.password_hash))) {
    throw new AppError('Email or password is incorrect.', 401);
  }
  const user = publicUser(userRecord);
  response.json({ data: { user, token: createToken(user) }, message: 'Logged in successfully.' });
}));

router.get('/me', authenticate, asyncHandler(async (request, response) => {
  const result = await query('SELECT id, full_name, email, role, created_at FROM users WHERE id = ?', [request.user.sub]);
  if (!result.rows[0]) throw new AppError('User account was not found.', 404);
  response.json({ data: { user: publicUser(result.rows[0]) } });
}));

export default router;
