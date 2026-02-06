import {
  Environment,
  Network,
  RecordSource,
  Store,
  FetchFunction,
} from 'relay-runtime';

// In development, use the Vite proxy (/graphql) so the request goes through
// the dev server, avoiding CORS issues and working correctly inside Docker.
// In production, VITE_API_URL should be set to the backend origin.
const HTTP_ENDPOINT = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/graphql`
  : '/graphql';

const fetchQuery: FetchFunction = async (operation, variables) => {
  const token = localStorage.getItem('authToken');

  let response: Response;
  try {
    response = await fetch(HTTP_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
        query: operation.text,
        variables,
      }),
    });
  } catch (networkError) {
    console.error(`[Relay] Network error for ${operation.name}:`, networkError);
    throw new Error(
      'Unable to connect to the server. Please check your connection and try again.',
    );
  }

  if (!response.ok) {
    console.error(`[Relay] HTTP ${response.status} for ${operation.name}`);
    throw new Error(
      `Server returned ${response.status}. Please try again later.`,
    );
  }

  let json;
  try {
    json = await response.json();
  } catch {
    console.error(`[Relay] Invalid JSON response for ${operation.name}`);
    throw new Error('Received an invalid response from the server.');
  }

  if (json.errors) {
    console.error(`[Relay] GraphQL errors for ${operation.name}:`, json.errors);
    throw new Error(json.errors[0].message);
  }

  return json;
};

function createRelayEnvironment() {
  return new Environment({
    network: Network.create(fetchQuery),
    store: new Store(new RecordSource()),
  } as ConstructorParameters<typeof Environment>[0]);
}

export const RelayEnvironment = createRelayEnvironment();

export default RelayEnvironment;
