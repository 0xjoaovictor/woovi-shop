import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import helmet from 'koa-helmet';
import rateLimit from 'koa-ratelimit';
import config from '@config/config';
import redisClient from '@config/redis';
import { errorHandler } from '@middlewares/error/error.middleware';
import { requestLogger } from '@middlewares/logging/logging.middleware';
import { timeoutMiddleware } from '@middlewares/timeout/timeout.middleware';
import { sentryMiddleware } from '@config/sentry';

/**
 * Configure all middleware for the application
 */
export function setupMiddleware(app: Koa) {
  // Sentry error tracking - should be first
  if (config.sentry?.dsn) {
    app.use(sentryMiddleware());
  }

  // Error handling
  app.use(errorHandler);

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: config.nodeEnv === 'production' ? undefined : false,
      crossOriginEmbedderPolicy: false,
    })
  );

  // CORS configuration
  app.use(
    cors({
      origin: config.cors.origin,
      credentials: true,
      allowMethods: ['GET', 'POST', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Rate limiting
  const rateLimitMiddleware = rateLimit({
    driver: 'redis',
    db: redisClient,
    duration: config.rateLimit.windowMs,
    max: config.rateLimit.maxRequests,
    errorMessage: 'Too many requests, please try again later',
    id: (ctx: { ip: string }) => ctx.ip,
    headers: {
      remaining: 'Rate-Limit-Remaining',
      reset: 'Rate-Limit-Reset',
      total: 'Rate-Limit-Total',
    },
  });

  app.use(rateLimitMiddleware);

  // Body parser with size limits
  app.use(
    bodyParser({
      jsonLimit: '1mb',
      formLimit: '1mb',
      textLimit: '1mb',
    })
  );

  // Request timeout
  app.use(timeoutMiddleware(30000));

  // Request logging
  app.use(requestLogger);
}