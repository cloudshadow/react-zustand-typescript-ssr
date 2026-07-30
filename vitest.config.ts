import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import wyw from '@wyw-in-js/vite';

// D17/P25: Linaria works under Vitest as-is -- no need to disable or downgrade
// the transform. The wyw plugin is registered so `styled` components resolve to
// real class names inside tests.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./app', import.meta.url)) },
  },
  plugins: [wyw({ include: ['**/*.{ts,tsx}'] })],
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./vitest.setup.ts'],
  },
});
