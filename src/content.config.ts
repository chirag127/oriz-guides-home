// Renders the MDX bodies. Frontmatter is validated by lib/posts.ts (valibot), so the schema here is loose.
// The glob loader uses the frontmatter `slug` as the entry id.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content' }),
  schema: z.looseObject({ slug: z.string() }),
});

export const collections = { posts };
