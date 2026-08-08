import { Request, Response, NextFunction } from 'express';
import { NotFoundError } from '@core/errors/app.error';

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
};
