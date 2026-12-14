// The one MDX pipeline used by the build (lib/mdx/render.tsx) and by the compile test.
import type { CompileOptions } from '@mdx-js/mdx';
import { remarkHeading } from 'fumadocs-core/mdx-plugins/remark-heading';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import GithubSlugger from 'github-slugger';
import type { Root } from 'mdast';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { remarkChecklistToLayout } from '../guide';
import { remarkGlossary } from './remark-glossary';

export function mdxOptions(): Pick<CompileOptions, 'remarkPlugins' | 'rehypePlugins' | 'development'> {
  // One slugger per document, so repeated headings get -1, -2 suffixes inside a post only.
  const sluggers = new WeakMap<Root, GithubSlugger>();
  const slug = (root: Root, _heading: unknown, text: string): string => {
    let slugger = sluggers.get(root);
    if (!slugger) {
      slugger = new GithubSlugger();
      sluggers.set(root, slugger);
    }
    return slugger.slug(text);
  };
  return {
    development: false,
    remarkPlugins: [remarkChecklistToLayout, remarkGfm, remarkMath, [remarkHeading, { slug }], remarkMdxMermaid, remarkGlossary],
    // Math renders at build time to MathML only: no KaTeX CSS, fonts or client JS.
    rehypePlugins: [[rehypeKatex, { output: 'mathml' }]],
  };
}
