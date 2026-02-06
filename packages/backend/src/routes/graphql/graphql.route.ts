import { Context } from 'koa';
import { getGraphQLParameters, processRequest } from 'graphql-helix';
import { validate } from 'graphql';
import depthLimit from 'graphql-depth-limit';
import schema from '@graphql/schema';
import { getAuthContext } from '@middlewares/auth/auth.middleware';
import { createLoaders } from '@graphql/loaders';

const MAX_QUERY_DEPTH = 10;

/**
 * GraphQL endpoint handler with query depth limiting
 */
export async function graphqlRoute(ctx: Context) {
  const request = {
    body: ctx.request.body,
    headers: ctx.headers,
    method: ctx.method,
    query: ctx.query,
  };

  const { operationName, query, variables } = getGraphQLParameters(request);

  // Validate query depth before processing
  if (query) {
    const { parse } = await import('graphql');
    try {
      const document = parse(query);
      const depthErrors = validate(schema, document, [depthLimit(MAX_QUERY_DEPTH)]);
      if (depthErrors.length > 0) {
        ctx.status = 400;
        ctx.body = {
          errors: depthErrors.map((err) => ({
            message: `Query exceeds maximum depth of ${MAX_QUERY_DEPTH}`,
            extensions: { code: 'QUERY_TOO_DEEP', details: err.message },
          })),
        };
        return;
      }
    } catch {
      // parse errors will be caught by graphql-helix
    }
  }

  // Get auth context and create per-request DataLoaders
  const authContext = await getAuthContext(ctx);
  const loaders = createLoaders();

  const result = await processRequest({
    operationName,
    query,
    variables,
    request,
    schema,
    contextFactory: () => ({
      ...authContext,
      loaders,
      req: ctx.request,
      res: ctx.response,
    }),
  });

  // Handle GraphQL result based on type
  if (result.type === 'RESPONSE') {
    ctx.status = result.status;
    result.headers.forEach(({ name, value }) => {
      ctx.set(name, value);
    });
    ctx.body = result.payload;
  } else {
    // MULTIPART_RESPONSE and PUSH require streaming - not supported in basic setup
    ctx.status = 400;
    ctx.body = { error: 'Subscriptions are not supported on this endpoint' };
  }
}
