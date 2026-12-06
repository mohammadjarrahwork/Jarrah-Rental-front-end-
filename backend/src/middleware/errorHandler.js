import { AppError } from '../utils/errors.js';

export const notFound = (request, _response, next) => {
  next(new AppError(`Route not found: ${request.method} ${request.originalUrl}`, 404));
};

export const errorHandler = (error, _request, response, _next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') {
    response.status(409).json({ message: 'A record with this unique value already exists.' });
    return;
  }
  if (error.code === 'ER_ROW_IS_REFERENCED_2' || error.code === 'ER_ROW_IS_REFERENCED') {
    response.status(409).json({ message: 'This record is referenced by another record and cannot be changed.' });
    return;
  }
  if (error.code === 'ER_NO_REFERENCED_ROW_2' || error.code === 'ER_CHECK_CONSTRAINT_VIOLATED') {
    response.status(400).json({ message: 'The supplied data violates a database rule.' });
    return;
  }
  const statusCode = error.statusCode || 500;
  response.status(statusCode).json({
    message: statusCode === 500 ? 'An unexpected server error occurred.' : error.message,
    ...(statusCode === 500 && process.env.NODE_ENV !== 'production' ? { debug: error.message } : {}),
    ...(error.details ? { details: error.details } : {}),
  });
};
