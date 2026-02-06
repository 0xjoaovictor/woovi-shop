import mongoose from 'mongoose';
import config from './config';
import logger from '@utils/logger';

export const connectDatabase = async (): Promise<void> => {
  try {
    // Prevent MongoDB injection by disabling query casting
    mongoose.set('strictQuery', true);

    await mongoose.connect(config.mongodb.uri, {
      // Use new URL parser
      // useNewUrlParser: true, // deprecated in mongoose 6+
      // useUnifiedTopology: true, // deprecated in mongoose 6+
    });

    logger.info('✅ MongoDB connected successfully');

    mongoose.connection.on('error', (error) => {
      logger.error('MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed due to app termination');
      process.exit(0);
    });
  } catch (error) {
    logger.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDatabase;
