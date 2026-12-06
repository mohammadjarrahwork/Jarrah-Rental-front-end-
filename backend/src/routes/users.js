import express from 'express';
import { query } from '../db/pool.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { asyncHandler } from '../utils/errors.js';

const router = express.Router();

router.get('/', authenticate, authorize('admin'), asyncHandler(async (_request, response) => {
  const result = await query('SELECT id, full_name AS fullName, email, role, created_at AS createdAt FROM users ORDER BY created_at DESC');
  response.json({ data: result.rows });
}));

export default router;
