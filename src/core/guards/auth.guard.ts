import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from '@core/errors/app.error';
import { JwtUtil } from '@core/utils/jwt.util';

export const authenticate = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Authentication token missing or invalid');
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = JwtUtil.verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (_error) {
    throw new UnauthorizedError('Invalid or expired authentication token');
  }
};
