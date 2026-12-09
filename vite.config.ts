import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import express from 'express';
import api from './app/api/index.ts';

export default defineConfig(() => {
  return {
    publicDir: 'app/public',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'rajdhara-api',
        configureServer(server) {
          server.middlewares.use('/api', express().disable('x-powered-by').use(api));
        },
      },
    ],
    resolve: {
      alias: {
        '@': import.meta.dirname,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
