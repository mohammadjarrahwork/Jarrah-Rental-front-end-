import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool, query } from './pool.js';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, '../..');

try {
  const schema = await fs.readFile(path.join(projectDirectory, 'schema.sql'), 'utf8');
  const seed = await fs.readFile(path.join(projectDirectory, 'seed.sql'), 'utf8');
  const statements = `${schema}\n${seed}`
    .split(/;\s*(?=\r?\n|$)/)
    .map((statement) => statement.trim())
    .filter(Boolean);
  for (const statement of statements) await query(statement);
  console.log('Database schema and seed data are ready.');
} catch (error) {
  console.error('Database initialization failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
