import { Context } from 'koa';
import logger from '@utils/logger';
import { validateWebhookSignature, handleWooviWebhook } from '@services/woovi/woovi.service';

/**
 * Woovi webhook endpoint handler
 */
export async function webhookRoute(ctx: Context) {
  try {
    const signature = ctx.headers['x-webhook-signature'] as string;
    const body = ctx.request.body as Record<string, unknown>;
    const payload = JSON.stringify(body);

    // Validate webhook signature
    if (!validateWebhookSignature(payload, signature)) {
      logger.warn('Invalid webhook signature received', {
        ip: ctx.ip,
        signature,
      });
      ctx.status = 401;
      ctx.body = { error: 'Invalid signature' };
      return;
    }

    // Process webhook - cast body to expected shape
    const webhookPayload = {
      event: body.event as string,
      charge: body.charge as { correlationID: string; [key: string]: unknown } | undefined,
    };

    await handleWooviWebhook(webhookPayload);

    ctx.status = 200;
    ctx.body = { success: true, processed: true };

    logger.info('Webhook processed successfully', {
      event: webhookPayload.event,
      correlationId: webhookPayload.charge?.correlationID,
    });
  } catch (error: unknown) {
    const err = error as Error;
    logger.error('Error processing webhook:', {
      error: err.message,
      stack: err.stack,
      payload: ctx.request.body,
    });

    ctx.status = 500;
    ctx.body = {
      error: 'Webhook processing failed',
      message: err.message,
    };
  }
}
