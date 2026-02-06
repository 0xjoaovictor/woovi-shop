import { Context, Next } from 'koa';
import logger from '@utils/logger';

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
}

/**
 * Global error handling middleware
 */
export async function errorHandler(ctx: Context, next: Next) {
  try {
    await next();
  } catch (err: unknown) {
    const error: HttpError = err instanceof Error
      ? err as HttpError
      : Object.assign(new Error(String(err)));

    logger.error('Request error:', {
      error: error.message,
      stack: error.stack,
      path: ctx.path,
      method: ctx.method,
    });

    // Set status code
    ctx.status = error.status || error.statusCode || 500;

    // Prepare error response
    const isDevelopment = process.env.NODE_ENV !== 'production';

    ctx.body = {
      error: {
        message: error.message || 'Internal Server Error',
        status: ctx.status,
        ...(isDevelopment && { stack: error.stack }),
      },
      timestamp: new Date().toISOString(),
    };

    // Emit error event
    ctx.app.emit('error', err, ctx);
  }
}
