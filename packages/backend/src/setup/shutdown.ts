import mongoose from 'mongoose';
import logger from '@utils/logger';
import redisClient from '@config/redis';

/**
 * Graceful shutdown handler
 */
export async function gracefulShutdown(signal: string) {
  logger.info(`Received ${signal} signal, initiating graceful shutdown...`);

  const shutdownTimeout = setTimeout(() => {
    logger.error('Graceful shutdown timeout, forcing exit');
    process.exit(1);
  }, 30000); // 30 second timeout

  try {
    // Close MongoDB connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed');
    }

    // Close Redis connection
    await new Promise((resolve) => {
      redisClient.quit((err) => {
        if (err) {
          logger.error('Error closing Redis connection:', err);
        } else {
          logger.info('Redis connection closed');
        }
        resolve(undefined);
      });
    });

    // Clear timeout
    clearTimeout(shutdownTimeout);

    logger.info('Graceful shutdown completed');
    process.exit(0);
  } catch (error) {
    logger.error('Error during graceful shutdown:', error);
    clearTimeout(shutdownTimeout);
    process.exit(1);
  }
}

/**
 * Setup shutdown handlers
 */
export function setupShutdownHandlers() {
  // Handle different shutdown signals
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  // Handle uncaught exceptions
  process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error);
    gracefulShutdown('UNCAUGHT_EXCEPTION');
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
    gracefulShutdown('UNHANDLED_REJECTION');
  });
}