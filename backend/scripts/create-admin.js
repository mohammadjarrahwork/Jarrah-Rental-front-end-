import bcrypt from 'bcryptjs';
import { query, pool } from '../src/db/pool.js';

const fullName = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL?.toLowerCase();
const password = process.env.ADMIN_PASSWORD;

if (!fullName || !email || !password || password.length < 8) {
  console.error('Set ADMIN_NAME, ADMIN_EMAIL, and an ADMIN_PASSWORD with at least 8 characters.');
  process.exitCode = 1;
} else {
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    await query(
      `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name), password_hash = VALUES(password_hash), role = 'admin'`,
      [fullName, email, passwordHash],
    );
    console.log(`Admin account ready for ${email}.`);
  } catch (error) {
    console.error('Could not create admin account:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
