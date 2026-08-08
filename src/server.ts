import app from './app';
import { env } from '@config/env.config';
import { connectDatabase } from '@config/database.config';

const PORT = env.PORT;

const startServer = async () => {
  // Connect to MongoDB
  await connectDatabase();

  const server = app.listen(PORT, () => {
    console.log(`================================================`);
    console.log(`🚀 ${env.APP_NAME} active on port ${PORT}`);
    console.log(`🏥 Environment: ${env.NODE_ENV}`);
    console.log(`🔗 Auth API: http://localhost:${PORT}${env.API_PREFIX}/auth`);
    console.log(`================================================`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`⚠️ Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log('🛑 HTTP Server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
};

startServer();
