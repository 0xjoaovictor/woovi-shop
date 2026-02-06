import redisClient from '@config/redis';
import logger from '@utils/logger';

/**
 * Redis-backed caching service for the Woovi Shop application.
 *
 * Provides a structured caching layer on top of the Redis client,
 * with key prefixing, TTL management, and JSON serialization.
 *
 * Used for:
 * - Product catalog caching (reduces MongoDB load)
 * - Webhook idempotency (prevents duplicate payment processing)
 * - Session/query caching for frequently accessed data
 */

const DEFAULT_TTL = 300; // 5 minutes in seconds
const CACHE_PREFIX = 'woovi:';

// Key prefixes for different cache namespaces
const NAMESPACES = {
  PRODUCT: `${CACHE_PREFIX}product:`,
  PRODUCTS_LIST: `${CACHE_PREFIX}products:`,
  ORDER: `${CACHE_PREFIX}order:`,
  WEBHOOK: `${CACHE_PREFIX}webhook:`,
} as const;

/**
 * Get a cached value by key
 */
export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const data = await redisClient.get(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  } catch (error) {
    logger.error('Redis cache get error:', { key, error });
    return null;
  }
}

/**
 * Set a cached value with optional TTL
 */
export async function cacheSet<T>(key: string, value: T, ttlSeconds = DEFAULT_TTL): Promise<void> {
  try {
    const serialized = JSON.stringify(value);
    if (ttlSeconds > 0) {
      await redisClient.setex(key, ttlSeconds, serialized);
    } else {
      await redisClient.set(key, serialized);
    }
  } catch (error) {
    logger.error('Redis cache set error:', { key, error });
  }
}

/**
 * Delete a cached value
 */
export async function cacheDel(key: string): Promise<void> {
  try {
    await redisClient.del(key);
  } catch (error) {
    logger.error('Redis cache del error:', { key, error });
  }
}

/**
 * Delete all keys matching a pattern (e.g., invalidate all product caches)
 */
export async function cacheInvalidatePattern(pattern: string): Promise<void> {
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(...keys);
      logger.info(`Cache invalidated: ${keys.length} keys matching ${pattern}`);
    }
  } catch (error) {
    logger.error('Redis cache invalidate pattern error:', { pattern, error });
  }
}

// --- Product Cache ---

/**
 * Cache a single product by slug (most common lookup pattern)
 */
export async function cacheProduct(slug: string, product: unknown): Promise<void> {
  await cacheSet(`${NAMESPACES.PRODUCT}${slug}`, product, 600); // 10 min
}

/**
 * Get a cached product by slug
 */
export async function getCachedProduct<T>(slug: string): Promise<T | null> {
  return cacheGet<T>(`${NAMESPACES.PRODUCT}${slug}`);
}

/**
 * Invalidate all product caches (after create/update/delete)
 */
export async function invalidateProductCache(): Promise<void> {
  await cacheInvalidatePattern(`${NAMESPACES.PRODUCT}*`);
  await cacheInvalidatePattern(`${NAMESPACES.PRODUCTS_LIST}*`);
}

// --- Webhook Idempotency ---

const WEBHOOK_TTL = 86400; // 24 hours

/**
 * Check if a webhook has already been processed (idempotency check).
 * Returns true if the webhook was already processed.
 */
export async function isWebhookProcessed(webhookId: string): Promise<boolean> {
  try {
    const key = `${NAMESPACES.WEBHOOK}${webhookId}`;
    const exists = await redisClient.exists(key);
    return exists === 1;
  } catch (error) {
    logger.error('Redis webhook check error:', { webhookId, error });
    // Fail open: if Redis is down, allow processing (better to duplicate than to miss)
    return false;
  }
}

/**
 * Mark a webhook as processed (set idempotency key)
 */
export async function markWebhookProcessed(webhookId: string): Promise<void> {
  try {
    const key = `${NAMESPACES.WEBHOOK}${webhookId}`;
    await redisClient.setex(key, WEBHOOK_TTL, '1');
  } catch (error) {
    logger.error('Redis webhook mark error:', { webhookId, error });
  }
}
