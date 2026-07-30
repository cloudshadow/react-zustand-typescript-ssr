import { fileURLToPath } from 'node:url';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import wyw from '@wyw-in-js/vite';

export default defineConfig({
  resolve: {
    // Vite 7 does not read `paths` from tsconfig, so the `@` alias used across
    // app/ must be declared here too. Keep it in sync with tsconfig.json.
    alias: {
      '@': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
  plugins: [
    // D3'/P25: the Linaria (wyw-in-js) plugin MUST come before reactRouter().
    // wyw-in-js 2.3+ transforms TS/JSX with its built-in Oxc pipeline, so no
    // babel presets are required.
    wyw({ include: ['**/*.{ts,tsx}'] }),
    reactRouter(),
  ],
});
