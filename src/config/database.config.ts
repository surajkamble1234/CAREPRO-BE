import mongoose from 'mongoose';
import { env } from '@config/env.config';

export const connectDatabase = async (): Promise<void> => {
  const mongoUri = env.DATABASE_URL || 'mongodb://127.0.0.1:27017/carepro_hms';

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri);
    console.log(`🍃 MongoDB connected successfully: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB disconnected.');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB Connection Event Error:', err);
});
