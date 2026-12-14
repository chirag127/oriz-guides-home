// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkChecklistToLayout } from './lib/guide.ts';
import { loadPosts } from './lib/posts.ts';
import { remarkGlossaryPopovers, remarkLocalHubLinks, remarkMermaidBlocks } from './lib/remark.ts';

// BASE_PATH must equal BASE_PATH in lib/site.ts and assets.base_path in wrangler.jsonc.
export const BASE_PATH = '/blog/home';

const hubSlugs = new Set(loadPosts().map((post) => post.slug));

export default defineConfig({
  site: 'https://oriz.in',
  base: BASE_PATH,
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    react(),
    mdx({
      remarkPlugins: [
        remarkChecklistToLayout,
        remarkMermaidBlocks(),
        remarkLocalHubLinks(hubSlugs, BASE_PATH),
        remarkGlossaryPopovers(),
      ],
    }),
    sitemap({
      filter: (page) => !page.includes('/404') && !/\/page\/\d+\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replace(/\/$/, ''),
      },
    },
  },
});
