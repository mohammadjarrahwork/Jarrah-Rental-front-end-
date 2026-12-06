import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../utils/errors.js';

export const createToken = (user) => jwt.sign(
  { sub: user.id, role: user.role, email: user.email },
  env.jwtSecret,
  { expiresIn: '2h' },
);

export const authenticate = asyncHandler(async (request, _response, next) => {
  const header = request.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw new AppError('Authentication is required.', 401);

  try {
    request.user = jwt.verify(header.slice(7), env.jwtSecret);
    next();
  } catch {
    throw new AppError('Your session is invalid or expired. Please log in again.', 401);
  }
});

export const authorize = (...roles) => (request, _response, next) => {
  if (!request.user || !roles.includes(request.user.role)) {
    next(new AppError('You do not have permission to access this resource.', 403));
    return;
  }
  next();
};
