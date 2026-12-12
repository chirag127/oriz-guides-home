import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '~': resolve(process.cwd(), 'src'),
    },
  },
  test: {
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', 'out/**'],
    environment: 'node',
    testTimeout: 60_000,
  },
});
