// @ts-check
// Static site served by its own assets-only Worker at oriz.in/blog/style/.
// `base` here must equal assets.base_path in wrangler.jsonc. out/ is flat (out/index.html is /blog/style/).
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/style',
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') },
    },
  },
});
