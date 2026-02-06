import * as Sentry from '@sentry/node';
import { nodeProfilingIntegration } from '@sentry/profiling-node';
import config from './config';
import logger from '@utils/logger';

/**
 * Initialize Sentry error tracking
 */
export function initSentry() {
  // Only initialize in production or staging
  if (!config.sentry?.dsn || config.nodeEnv === 'development') {
    logger.info('Sentry disabled in development environment');
    return;
  }

  Sentry.init({
    dsn: config.sentry.dsn,
    environment: config.nodeEnv,
    integrations: [
      // Capture unhandled promise rejections
      Sentry.captureConsoleIntegration({
        levels: ['error', 'warn'],
      }),
      // Performance monitoring
      nodeProfilingIntegration(),
      // HTTP integration
      Sentry.httpIntegration({
        breadcrumbs: true,
      }),
      // MongoDB integration
      Sentry.mongoIntegration(),
      // GraphQL integration
      Sentry.graphqlIntegration(),
    ],
    // Performance Monitoring
    tracesSampleRate: config.nodeEnv === 'production' ? 0.1 : 1.0,
    profilesSampleRate: config.nodeEnv === 'production' ? 0.1 : 1.0,

    // Error filtering
    beforeSend(event, hint) {
      // Filter out specific errors
      const error = hint.originalException;

      // Don't send 4xx errors to Sentry (except 429)
      if (error && typeof error === 'object' && 'status' in error) {
        const status = (error as { status: number }).status;
        if (status >= 400 && status < 500 && status !== 429) {
          return null;
        }
      }

      // Filter out specific error messages
      const ignoredMessages = [
        'Request aborted',
        'Request timeout',
        'Network error',
      ];

      if (
        event.message &&
        ignoredMessages.some(msg => event.message?.includes(msg))
      ) {
        return null;
      }

      return event;
    },

    // Attach additional context
    initialScope: {
      tags: {
        service: 'woovi-shop-backend',
        version: process.env.npm_package_version || 'unknown',
      },
      user: {
        segment: 'backend',
      },
    },
  });

  logger.info('Sentry initialized successfully');
}

/**
 * Capture an exception with additional context
 */
export function captureException(
  error: Error,
  context?: Record<string, unknown>
) {
  if (!Sentry.getCurrentScope()) return;

  Sentry.withScope((scope) => {
    if (context) {
      scope.setContext('additional', context);
    }
    Sentry.captureException(error);
  });
}

/**
 * Capture a message with level
 */
export function captureMessage(
  message: string,
  level: Sentry.SeverityLevel = 'info'
) {
  if (!Sentry.getCurrentScope()) return;
  Sentry.captureMessage(message, level);
}

/**
 * Add breadcrumb for tracking user actions
 */
export function addBreadcrumb(breadcrumb: Sentry.Breadcrumb) {
  if (!Sentry.getCurrentScope()) return;
  Sentry.addBreadcrumb(breadcrumb);
}

/**
 * Set user context for error tracking
 */
export function setUser(user: { id: string; email?: string; role?: string }) {
  if (!Sentry.getCurrentScope()) return;
  Sentry.setUser(user);
}

/**
 * Clear user context
 */
export function clearUser() {
  if (!Sentry.getCurrentScope()) return;
  Sentry.setUser(null);
}

/**
 * Create a Sentry span for performance monitoring
 */
export function startSpan<T>(
  name: string,
  operation: string,
  fn: () => T
): T {
  return Sentry.startSpan(
    { name, op: operation },
    fn
  );
}

/**
 * Koa middleware for Sentry error tracking
 */
export function sentryMiddleware() {
  return async (ctx: { method: string; url: string; headers: Record<string, string>; ip: string; request: { body?: unknown }; state?: { user?: unknown } }, next: () => Promise<void>) => {
    // Set request context
    Sentry.withScope((scope) => {
      scope.setContext('request', {
        method: ctx.method,
        url: ctx.url,
        headers: ctx.headers,
        ip: ctx.ip,
      });
    });

    try {
      await next();
    } catch (error) {
      // Capture the error in Sentry
      captureException(error as Error, {
        request: {
          method: ctx.method,
          url: ctx.url,
          body: ctx.request.body,
        },
        user: ctx.state?.user,
      });

      // Re-throw to let Koa handle it
      throw error;
    }
  };
}

export default {
  initSentry,
  captureException,
  captureMessage,
  addBreadcrumb,
  setUser,
  clearUser,
  startSpan,
  sentryMiddleware,
};
