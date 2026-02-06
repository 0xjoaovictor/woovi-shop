import 'koa';

declare module 'koa' {
  interface Request {
    body?: Record<string, unknown>;
  }
}
