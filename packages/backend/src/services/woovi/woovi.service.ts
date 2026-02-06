import crypto from 'crypto';
import config from '@config/config';
import logger from '@utils/logger';
import Order, { OrderStatus } from '@models/Order/Order.model';
import Product from '@models/Product/Product.model';
import { withWooviRetry, withDbRetry } from '@utils/retry';
import { isWebhookProcessed, markWebhookProcessed } from '@services/cache/cache.service';

// Only import and create client if we have credentials
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let wooviClient: any = null;
const WOOVI_ENABLED = !!config.woovi.appId && config.woovi.appId !== 'your-woovi-app-id';

if (WOOVI_ENABLED) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { createClient } = require('@woovi/node-sdk');
    wooviClient = createClient({
      appId: config.woovi.appId,
      baseUrl: config.woovi.apiUrl,
    });
    logger.info('Woovi SDK initialized', {
      baseUrl: config.woovi.apiUrl
    });
  } catch (error) {
    logger.warn('Failed to initialize Woovi SDK:', error);
  }
} else {
  logger.warn('Woovi SDK not configured - using mock implementation for development');
}

export interface CreateChargeInput {
  value: number;
  correlationID: string;
  comment?: string;
  customer?: {
    name: string;
    email: string;
    taxID?: string;
  };
}

export interface ChargeResponse {
  correlationID: string;
  brCode: string; // PIX copy-paste code
  qrCodeImage: string; // QR code image URL
  pixKey: string;
  expiresIn: number;
}

export const createPixCharge = async (input: CreateChargeInput): Promise<ChargeResponse> => {
  try {
    logger.info('Creating PIX charge', {
      correlationID: input.correlationID,
      enabled: WOOVI_ENABLED
    });

    // If Woovi is not configured, return mock data for development
    if (!WOOVI_ENABLED || !wooviClient) {
      logger.warn('Using mock PIX charge for development - configure WOOVI_APP_ID for real charges');

      // Generate mock PIX data for development
      const mockCorrelationId = input.correlationID || `mock-${Date.now()}`;
      const mockPixKey = `00020126330014BR.GOV.BCB.PIX0111${Date.now()}`;

      return {
        correlationID: mockCorrelationId,
        brCode: mockPixKey,
        qrCodeImage: `data:image/svg+xml;base64,${Buffer.from(`
          <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
            <rect width="200" height="200" fill="white"/>
            <rect x="10" y="10" width="180" height="180" fill="#00D69D"/>
            <text x="100" y="90" text-anchor="middle" fill="white" font-size="16" font-weight="bold">
              MOCK QR CODE
            </text>
            <text x="100" y="110" text-anchor="middle" fill="white" font-size="12">
              R$ ${(input.value || 0).toFixed(2)}
            </text>
            <text x="100" y="130" text-anchor="middle" fill="white" font-size="10">
              Development Mode
            </text>
          </svg>
        `).toString('base64')}`,
        pixKey: mockPixKey,
        expiresIn: 1800,
      };
    }

    // Create real charge using Woovi SDK with retry logic
    const charge = await withWooviRetry(async () => {
      return await wooviClient.charge.create({
        value: Math.round(input.value * 100), // Convert to cents
        correlationID: input.correlationID,
        comment: input.comment || 'Woovi Shop Purchase',
        customer: input.customer
          ? {
              name: input.customer.name,
              email: input.customer.email,
              taxID: input.customer.taxID,
            }
          : undefined,
        expiresIn: 1800, // 30 minutes in seconds
      });
    }, {
      onRetry: (error, attempt) => {
        logger.warn(`Retrying Woovi charge creation (attempt ${attempt})`, {
          correlationID: input.correlationID,
          error: error.message,
        });
      },
    });

    // Woovi SDK returns { charge: { ... }, correlationID, brCode }
    const chargeData = charge.charge || charge;

    logger.info('PIX charge created successfully', {
      correlationID: charge.correlationID,
      qrCodeImage: chargeData.qrCodeImage,
    });

    return {
      correlationID: charge.correlationID,
      brCode: charge.brCode,
      qrCodeImage: chargeData.qrCodeImage,
      pixKey: chargeData.pixKey,
      expiresIn: chargeData.expiresIn,
    };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logger.error('Error creating PIX charge after all retries:', { error: errorMessage });
    throw new Error(`Failed to create PIX charge: ${errorMessage}`);
  }
};

interface WebhookPayload {
  event: string;
  charge?: {
    correlationID: string;
    [key: string]: unknown;
  };
}

export const handleWooviWebhook = async (payload: WebhookPayload): Promise<void> => {
  try {
    logger.info('Processing Woovi webhook', { event: payload.event });

    const { charge, event } = payload;

    if (!charge || !charge.correlationID) {
      logger.warn('Invalid webhook payload: missing correlationID');
      return;
    }

    // Idempotency check: prevent duplicate processing (Redis-backed, survives restarts)
    const idempotencyKey = `${event}:${charge.correlationID}`;
    if (await isWebhookProcessed(idempotencyKey)) {
      logger.info('Webhook already processed (idempotent skip)', {
        event,
        correlationID: charge.correlationID,
      });
      return;
    }

    const order = await withDbRetry(async () => {
      return await Order.findOne({ wooviCorrelationId: charge.correlationID });
    });

    if (!order) {
      logger.warn('Order not found for correlationID', { correlationID: charge.correlationID });
      return;
    }

    // Handle different webhook events
    switch (event) {
      case 'OPENPIX:CHARGE_COMPLETED':
        if (order.status !== OrderStatus.PAID) {
          order.status = OrderStatus.PAID;
          order.paidAt = new Date();
          await withDbRetry(async () => await order.save());

          logger.info('Order marked as paid', {
            orderNumber: order.orderNumber,
            correlationID: charge.correlationID,
          });
        }
        break;

      case 'OPENPIX:CHARGE_EXPIRED':
        if (order.status === OrderStatus.WAITING_PAYMENT) {
          order.status = OrderStatus.EXPIRED;
          await withDbRetry(async () => await order.save());

          // Restore stock with retry logic
          for (const item of order.items) {
            await withDbRetry(async () => {
              return await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: item.quantity },
              });
            });
          }

          logger.info('Order marked as expired and stock restored', {
            orderNumber: order.orderNumber,
          });
        }
        break;

      default:
        logger.info('Unhandled webhook event', { event });
    }

    // Mark webhook as processed in Redis (persists across restarts, TTL: 24h)
    await markWebhookProcessed(idempotencyKey);
  } catch (error) {
    logger.error('Error handling Woovi webhook:', error);
    throw error;
  }
};

export const validateWebhookSignature = (payload: string, signature: string): boolean => {
  // Woovi uses HMAC-SHA256 for webhook validation
  // Uses timingSafeEqual to prevent timing attacks
  const expectedSignature = crypto
    .createHmac('sha256', config.webhook.secret)
    .update(payload)
    .digest('hex');

  if (signature.length !== expectedSignature.length) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(signature, 'hex'),
    Buffer.from(expectedSignature, 'hex')
  );
};

export default {
  createPixCharge,
  handleWooviWebhook,
  validateWebhookSignature,
};
