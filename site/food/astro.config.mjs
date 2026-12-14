// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import { remarkChecklistToLayout } from './src/lib/guide.ts';
import { remarkGlossaryTerms } from './src/lib/mdx.ts';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/food',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    react(),
    mdx({ smartypants: false, remarkPlugins: [remarkChecklistToLayout, remarkMdxMermaid, remarkGlossaryTerms] }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
