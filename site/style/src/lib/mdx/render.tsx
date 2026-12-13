// Compiles a post body to a React component at build time (server only). The output is static HTML;
// only the client parts (charts, diagrams) hydrate.
import { compile, run } from '@mdx-js/mdx';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import { VFile } from 'vfile';
import { mdxOptions } from './options';

export interface TocEntry {
  readonly title: string;
  readonly url: string;
  readonly depth: number;
}

export interface CompiledPost {
  readonly Content: MDXContent;
  /** h2 and h3 headings, for the on-page table of contents. */
  readonly toc: readonly TocEntry[];
}

function plainTitle(title: unknown): string {
  if (typeof title === 'string') return title;
  if (typeof title === 'number') return String(title);
  if (Array.isArray(title)) return title.map(plainTitle).join('');
  if (title && typeof title === 'object' && 'props' in title) {
    return plainTitle((title as { props: { children?: unknown } }).props.children);
  }
  return '';
}

const cache = new Map<string, Promise<CompiledPost>>();

async function build(path: string, body: string): Promise<CompiledPost> {
  const file = await compile(new VFile({ path, value: body }), {
    ...mdxOptions(),
    outputFormat: 'function-body',
  });
  const toc = (file.data.toc ?? [])
    .filter((item) => item.depth === 2 || item.depth === 3)
    .map((item) => ({ title: plainTitle(item.title), url: item.url, depth: item.depth }));
  const mod = await run(String(file), { ...runtime, baseUrl: import.meta.url });
  return { Content: mod.default, toc };
}

export function compilePost(path: string, body: string): Promise<CompiledPost> {
  let pending = cache.get(path);
  if (!pending) {
    pending = build(path, body);
    cache.set(path, pending);
  }
  return pending;
}
