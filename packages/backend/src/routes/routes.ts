import Router from '@koa/router';
import { graphqlRoute } from '@routes/graphql/graphql.route';
import { healthRoute } from '@routes/health/health.route';
import { webhookRoute } from '@routes/webhook/webhook.route';

const router = new Router();

// Health check
router.get('/health', healthRoute);

// GraphQL endpoint
router.all('/graphql', graphqlRoute);

// Webhook endpoints
router.post('/webhooks/woovi', webhookRoute);

export default router;