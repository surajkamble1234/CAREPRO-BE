import { Request, Response, NextFunction } from 'express';
import { AppError } from '@core/errors/app.error';
import { ApiResponse } from '@core/utils/api-response';
import { env } from '@config/env.config';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    return ApiResponse.error({
      res,
      statusCode: err.statusCode,
      message: err.message,
      errors: err.errors,
    });
  }

  if (err instanceof ZodError) {
    return ApiResponse.error({
      res,
      statusCode: 400,
      message: 'Validation Error',
      errors: err.errors,
    });
  }

  console.error('💥 Unhandled Exception:', err);

  const statusCode = 500;
  const message = env.NODE_ENV === 'production' ? 'Internal server error' : err.message;

  return ApiResponse.error({
    res,
    statusCode,
    message,
    errors: env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};
