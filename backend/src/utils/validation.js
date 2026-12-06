import { AppError } from './errors.js';

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const assertString = (value, field, { min = 1, max = 255 } = {}) => {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) {
    throw new AppError(`${field} must be between ${min} and ${max} characters.`, 400);
  }
  return value.trim();
};

export const assertEmail = (value) => {
  const email = assertString(value, 'Email', { min: 5, max: 255 }).toLowerCase();
  if (!isValidEmail(email)) throw new AppError('Please provide a valid email address.', 400);
  return email;
};

export const assertPositiveNumber = (value, field) => {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) throw new AppError(`${field} must be a non-negative number.`, 400);
  return number;
};

export const assertId = (value, field = 'ID') => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new AppError(`${field} must be a positive integer.`, 400);
  return id;
};

export const assertDate = (value, field) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new AppError(`${field} must use YYYY-MM-DD format.`, 400);
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new AppError(`${field} is not a valid date.`, 400);
  }
  return value;
};

export const assertEnum = (value, field, allowed) => {
  if (!allowed.includes(value)) throw new AppError(`${field} must be one of: ${allowed.join(', ')}.`, 400);
  return value;
};
