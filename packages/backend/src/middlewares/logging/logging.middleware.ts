import { Context, Next } from 'koa';
import logger from '@utils/logger';

/**
 * Request logging middleware
 */
export async function requestLogger(ctx: Context, next: Next) {
  const start = Date.now();

  // Log request
  logger.info('Incoming request', {
    method: ctx.method,
    url: ctx.url,
    ip: ctx.ip,
    userAgent: ctx.headers['user-agent'],
  });

  await next();

  // Calculate response time
  const ms = Date.now() - start;

  // Log response
  logger.info('Request completed', {
    method: ctx.method,
    url: ctx.url,
    status: ctx.status,
    responseTime: `${ms}ms`,
  });

  // Set response header
  ctx.set('X-Response-Time', `${ms}ms`);
}
