import { cpSync } from 'node:fs';

import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/main.ts'],
  outDir: 'dist',
  bundle: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true,
  format: ['esm'],
  platform: 'node',
  target: 'node20',
  // Emit .mjs files so Node treats them as ESM and avoids extension-resolution errors
  outExtension: () => ({ js: '.mjs' }),
  onSuccess: async () => {
    cpSync('src/utils/translations', 'dist/translations', { recursive: true });
  },
  loader: {
    '.json': 'file',
    '.yml': 'file',
  },
});