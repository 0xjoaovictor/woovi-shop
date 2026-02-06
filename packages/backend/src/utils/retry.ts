import logger from './logger';

export interface RetryOptions {
  maxAttempts?: number;
  initialDelay?: number;
  maxDelay?: number;
  backoffFactor?: number;
  retryableErrors?: string[];
  onRetry?: (error: Error, attempt: number) => void;
}

const DEFAULT_OPTIONS: Required<RetryOptions> = {
  maxAttempts: 3,
  initialDelay: 1000,
  maxDelay: 30000,
  backoffFactor: 2,
  retryableErrors: [
    'ECONNREFUSED',
    'ETIMEDOUT',
    'ENOTFOUND',
    'ENETUNREACH',
    'EAI_AGAIN',
    'ECONNRESET',
    'EPIPE',
  ],
  onRetry: (error, attempt) => {
    logger.warn(`Retry attempt ${attempt} after error:`, { error: error.message });
  },
};

/**
 * Implements exponential backoff retry logic
 * @param fn - The async function to retry
 * @param options - Retry configuration options
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const config = { ...DEFAULT_OPTIONS, ...options };
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const err = error instanceof Error ? error : new Error(String(error));
      const errWithCode = error as { code?: string; response?: { status: number } };

      // Check if this is the last attempt
      if (attempt === config.maxAttempts) {
        logger.error(`All ${config.maxAttempts} retry attempts failed`, {
          error: err.message,
          stack: err.stack,
        });
        throw error;
      }

      // Check if error is retryable
      const isRetryable =
        (errWithCode.code != null && config.retryableErrors.includes(errWithCode.code)) ||
        (errWithCode.response?.status != null && errWithCode.response.status >= 500) ||
        errWithCode.response?.status === 429;

      if (!isRetryable) {
        logger.error('Non-retryable error encountered', {
          error: err.message,
          code: errWithCode.code,
          status: errWithCode.response?.status,
        });
        throw error;
      }

      // Calculate delay with exponential backoff
      const delay = Math.min(
        config.initialDelay * Math.pow(config.backoffFactor, attempt - 1),
        config.maxDelay
      );

      // Call onRetry callback
      config.onRetry(err, attempt);

      logger.info(`Retrying in ${delay}ms (attempt ${attempt}/${config.maxAttempts})...`);

      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * HTTP-specific retry wrapper with additional HTTP error handling
 */
export async function withHttpRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const httpOptions: RetryOptions = {
    ...options,
    retryableErrors: [
      ...(options.retryableErrors || DEFAULT_OPTIONS.retryableErrors),
      'ECONNABORTED',
      'ENETDOWN',
    ],
  };

  return withRetry(fn, httpOptions);
}

/**
 * Database-specific retry wrapper with transaction support
 */
export async function withDbRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const dbOptions: RetryOptions = {
    ...options,
    maxAttempts: options.maxAttempts || 3,
    initialDelay: options.initialDelay || 100,
    retryableErrors: [
      ...(options.retryableErrors || []),
      'MongoNetworkError',
      'MongoServerError',
    ],
    onRetry: (error, attempt) => {
      logger.warn(`Database retry attempt ${attempt}`, {
        error: error.message,
        name: error.name,
      });
    },
  };

  return withRetry(fn, dbOptions);
}

/**
 * Woovi API specific retry wrapper
 */
export async function withWooviRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const wooviOptions: RetryOptions = {
    maxAttempts: 5,
    initialDelay: 2000,
    maxDelay: 60000,
    backoffFactor: 2,
    ...options,
    onRetry: (error, attempt) => {
      logger.warn(`Woovi API retry attempt ${attempt}`, {
        error: error.message,
        attempt,
      });

      // Call custom onRetry if provided
      if (options.onRetry) {
        options.onRetry(error, attempt);
      }
    },
  };

  return withHttpRetry(fn, wooviOptions);
}

/**
 * Decorator for adding retry logic to class methods
 */
export function Retry(options: RetryOptions = {}) {
  return function (
    _target: unknown,
    _propertyName: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: unknown[]) {
      return withRetry(
        () => originalMethod.apply(this, args),
        options
      );
    };

    return descriptor;
  };
}

/**
 * Circuit breaker pattern implementation for preventing cascading failures
 */
export class CircuitBreaker {
  private failures = 0;
  private lastFailureTime: number | null = null;
  private state: 'closed' | 'open' | 'half-open' = 'closed';

  constructor(
    private readonly threshold = 5,
    private readonly operationTimeout = 60000,
    private readonly resetTimeout = 30000
  ) {}

  /** Get the configured operation timeout */
  getOperationTimeout(): number {
    return this.operationTimeout;
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - (this.lastFailureTime || 0) > this.resetTimeout) {
        this.state = 'half-open';
        logger.info('Circuit breaker moving to half-open state');
      } else {
        throw new Error('Circuit breaker is open - service unavailable');
      }
    }

    try {
      const result = await fn();

      if (this.state === 'half-open') {
        this.state = 'closed';
        this.failures = 0;
        logger.info('Circuit breaker closed - service recovered');
      }

      return result;
    } catch (error) {
      this.failures++;
      this.lastFailureTime = Date.now();

      if (this.failures >= this.threshold) {
        this.state = 'open';
        logger.error(`Circuit breaker opened after ${this.failures} failures`);
      }

      throw error;
    }
  }

  reset(): void {
    this.failures = 0;
    this.lastFailureTime = null;
    this.state = 'closed';
    logger.info('Circuit breaker manually reset');
  }
}

export default {
  withRetry,
  withHttpRetry,
  withDbRetry,
  withWooviRetry,
  Retry,
  CircuitBreaker,
};