import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  root: path.resolve(__dirname, '.'),
  publicDir: path.resolve(__dirname, 'public'),
  server: {
    port: 5173
  },
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    sourcemap: true,
    target: 'es2020'
  },
  resolve: {
    alias: {
      '@core': path.resolve(__dirname, 'src/core'),
      '@ui': path.resolve(__dirname, 'src/ui'),
      '@data': path.resolve(__dirname, '../data')
    }
  }
});
