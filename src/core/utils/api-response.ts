import { Response } from 'express';

export interface ApiResponseOptions<T = unknown> {
  res: Response;
  statusCode?: number;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export class ApiResponse {
  static success<T>({ res, statusCode = 200, message, data, meta }: ApiResponseOptions<T>) {
    return res.status(statusCode).json({
      success: true,
      statusCode,
      message,
      data: data ?? null,
      meta: meta ?? undefined,
      timestamp: new Date().toISOString(),
    });
  }

  static error({
    res,
    statusCode = 500,
    message,
    errors,
  }: {
    res: Response;
    statusCode?: number;
    message: string;
    errors?: unknown;
  }) {
    return res.status(statusCode).json({
      success: false,
      statusCode,
      message,
      errors: errors ?? null,
      timestamp: new Date().toISOString(),
    });
  }
}
