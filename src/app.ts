import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'express-async-errors';
import { env } from '@config/env.config';
import { ApiResponse } from '@core/utils/api-response';
import { notFoundHandler } from '@core/middlewares/not-found.middleware';
import { errorHandler } from '@core/middlewares/error.middleware';
import authRoutes from '@modules/auth/routes/auth.routes';

const app: Application = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN === '*' ? '*' : env.CORS_ORIGIN.split(','),
    credentials: true,
  })
);

// Body Parsing Middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint
app.get('/health', (_req, res) => {
  return ApiResponse.success({
    res,
    message: `${env.APP_NAME} is healthy and running`,
    data: {
      uptime: process.uptime(),
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
  });
});

// API Core Module Routes
app.use(`${env.API_PREFIX}/auth`, authRoutes);

// 404 & Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
