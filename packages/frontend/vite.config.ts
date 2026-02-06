import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-relay', { eagerEsModules: true }]],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@atoms': path.resolve(__dirname, './src/atoms'),
      '@types': path.resolve(__dirname, './src/types'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@mutations': path.resolve(__dirname, './src/mutations'),
    },
  },
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/graphql': {
        // In Docker, use the service name (backend:4000) via PROXY_TARGET.
        // Falls back to VITE_API_URL or localhost for local dev.
        target: process.env.PROXY_TARGET || process.env.VITE_API_URL || 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
