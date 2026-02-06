#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { printSchema } = require('graphql');
const schema = require('./dist/graphql/schema').default;

const schemaString = printSchema(schema);

fs.writeFileSync(
  path.join(__dirname, 'schema.graphql'),
  schemaString,
  'utf-8'
);

console.log('Schema generated successfully at schema.graphql');