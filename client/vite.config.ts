import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5199,
    host: '0.0.0.0',
    proxy: {
      '/api': 'http://127.0.0.1:3199',
    },
  },
  preview: {
    port: 3199,
    host: '0.0.0.0',
  },
});
