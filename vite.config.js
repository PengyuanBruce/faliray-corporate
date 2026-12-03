import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `VITE_BASE` lets the GitHub Pages build mount the app under /<repo>/ while the
// local dev server keeps serving from the root.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1'
  }
});
