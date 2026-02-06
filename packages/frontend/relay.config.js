module.exports = {
  src: './src',
  language: 'typescript',
  schema: '../backend/schema.graphql',
  exclude: ['**/node_modules/**', '**/__mocks__/**', '**/__generated__/**'],
  eagerEsModules: true,
};
