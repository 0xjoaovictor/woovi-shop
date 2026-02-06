import Koa from 'koa';
import config from '@config/config';
import connectDatabase from '@config/database';
import logger from '@utils/logger';
import routes from '@routes/routes';
import { setupMiddleware } from '@/setup/middleware';
import { setupShutdownHandlers } from '@/setup/shutdown';
import { initSentry } from '@config/sentry';

/**
 * Create and configure Koa application
 */
function createApp(): Koa {
  const app = new Koa();

  // Global error event handler
  app.on('error', (err) => {
    logger.error('Application error:', {
      error: err.message,
      stack: err.stack,
    });
  });

  // Setup all middleware
  setupMiddleware(app);

  // Apply routes
  app.use(routes.routes()).use(routes.allowedMethods());

  return app;
}

/**
 * Start the server
 */
async function startServer() {
  try {
    logger.info('Starting Woovi Shop Backend...');

    // Initialize Sentry for error tracking
    initSentry();

    // Connect to database
    await connectDatabase();

    // Create app
    const app = createApp();

    // Setup shutdown handlers
    setupShutdownHandlers();

    // Start listening
    const server = app.listen(config.port, () => {
      logger.info('✅ Server started successfully');
      logger.info(`🚀 Server running on http://localhost:${config.port}`);
      logger.info(`📊 GraphQL endpoint: http://localhost:${config.port}/graphql`);
      logger.info(`🔔 Webhook endpoint: http://localhost:${config.port}/webhooks/woovi`);
      logger.info(`🏷️  Environment: ${config.nodeEnv}`);
      logger.info(`💚 Woovi Shop Backend is ready!`);
    });

    // Handle server errors
    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.syscall !== 'listen') {
        throw error;
      }

      switch (error.code) {
        case 'EACCES':
          logger.error(`Port ${config.port} requires elevated privileges`);
          process.exit(1);
          break;
        case 'EADDRINUSE':
          logger.error(`Port ${config.port} is already in use`);
          process.exit(1);
          break;
        default:
          throw error;
      }
    });

    return server;
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Start the application
if (require.main === module) {
  startServer();
}

export { createApp, startServer };
export default createApp();