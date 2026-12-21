import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { productAt } from './src/content/productPages';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'product-pages-dev',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (
            'url' in req &&
            typeof req.url === 'string' &&
            productAt(req.url.split('?')[0].replace(/index\.html$/, ''))
          ) {
            req.url = '/index.html';
          }
          next();
        });
      },
    },
  ],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: ['index.html', 'privacidade/index.html', '404.html'],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.ts'],
  },
});
