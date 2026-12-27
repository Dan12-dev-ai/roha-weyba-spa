import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Rollup's default chunking keeps the initial shell light and split per
// section. No custom manualChunks are needed for this four-section page.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1400,
  },
});
