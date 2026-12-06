import mysql from 'mysql2/promise';
import { env } from '../config/env.js';

export const pool = mysql.createPool({
  host: env.dbHost,
  port: env.dbPort,
  database: env.dbName,
  user: env.dbUser,
  password: env.dbPassword,
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
  namedPlaceholders: false,
});

export const query = async (text, params = []) => {
  const [result] = await pool.query(text, params);
  return {
    rows: Array.isArray(result) ? result : [],
    insertId: result.insertId,
    affectedRows: result.affectedRows,
  };
};
