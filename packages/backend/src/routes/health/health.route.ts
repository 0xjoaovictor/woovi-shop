import { Context } from 'koa';
import mongoose from 'mongoose';
import redisClient from '@config/redis';

/**
 * Health check endpoint handler
 * Checks connectivity to MongoDB and Redis
 */
export async function healthRoute(ctx: Context) {
  const mongoStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  let redisStatus = 'disconnected';
  try {
    const pong = await redisClient.ping();
    redisStatus = pong === 'PONG' ? 'connected' : 'disconnected';
  } catch {
    redisStatus = 'disconnected';
  }

  const isHealthy = mongoStatus === 'connected';

  ctx.status = isHealthy ? 200 : 503;
  ctx.body = {
    status: isHealthy ? 'ok' : 'degraded',
    service: 'woovi-shop-backend',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
    dependencies: {
      mongodb: mongoStatus,
      redis: redisStatus,
    },
  };
}
