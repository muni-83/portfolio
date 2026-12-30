import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Using relative base path ('./') keeps the built dist/ folder compatible with
// both GitHub Pages (project subpath) and Vercel (root domain).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
