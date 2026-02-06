import { Context, Next } from 'koa';

/**
 * Request timeout middleware
 */
export function timeoutMiddleware(timeout: number = 30000) {
  return async (ctx: Context, next: Next) => {
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Request timeout')), timeout);
    });

    try {
      await Promise.race([next(), timeoutPromise]);
    } catch (error: unknown) {
      if (error instanceof Error && error.message === 'Request timeout') {
        ctx.status = 408;
        ctx.body = {
          error: 'Request timeout',
          message: `Request exceeded ${timeout}ms timeout`,
        };
      } else {
        throw error;
      }
    }
  };
}
