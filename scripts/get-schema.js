#!/usr/bin/env node

const fs = require('fs');
const { getIntrospectionQuery, buildClientSchema, printSchema } = require('graphql');

async function fetchSchema() {
  try {
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: getIntrospectionQuery(),
      }),
    });

    const { data } = await response.json();

    if (!data) {
      throw new Error('Failed to fetch schema');
    }

    // Build a client schema from the introspection result
    const schema = buildClientSchema(data);

    // Print the schema to SDL
    const sdl = printSchema(schema);

    // Write to file
    fs.writeFileSync('./packages/backend/schema.graphql', sdl, 'utf-8');
    console.log('Schema successfully generated at packages/backend/schema.graphql');
  } catch (error) {
    console.error('Error fetching schema:', error.message);
    process.exit(1);
  }
}

fetchSchema();