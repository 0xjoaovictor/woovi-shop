declare module 'koa-ratelimit' {
  import { Middleware } from 'koa';
  import { Redis } from 'ioredis';

  interface RateLimitOptions {
    driver: string;
    db: Redis;
    duration: number;
    max: number;
    errorMessage?: string;
    id?: (ctx: { ip: string }) => string;
    headers?: {
      remaining?: string;
      reset?: string;
      total?: string;
    };
  }

  function rateLimit(options: RateLimitOptions): Middleware;
  export = rateLimit;
}
