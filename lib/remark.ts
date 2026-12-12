// Build-time remark plugins for the MDX posts: ```mermaid fences become <Mermaid />, the first mention of
// each glossary term becomes <Term /> (native HTML popover, zero runtime JS), and root-relative links are
// rewritten for the hub base path. Used by astro.config.mjs.
import type { Code, Link as MdastLink, Root, RootContent, Text } from 'mdast';
import { visitParents } from 'unist-util-visit-parents';
import { GLOSSARY, glossaryPattern } from './glossary';

export function remarkMermaidBlocks() {
  return () => (tree: Root) => {
    visitParents(tree, 'code', (node: Code, ancestors) => {
      if (node.lang?.toLowerCase() !== 'mermaid') return;
      const parent = ancestors[ancestors.length - 1];
      if (!parent || !('children' in parent)) return;
      const index = (parent.children as RootContent[]).indexOf(node);
      if (index === -1) return;
      (parent.children as unknown[])[index] = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }],
        children: [],
      };
    });
  };
}

const SKIP_ANCESTORS = new Set([
  'heading',
  'link',
  'linkReference',
  'code',
  'inlineCode',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
]);

export function remarkGlossaryPopovers() {
  const entries = GLOSSARY.map((term) => ({ term, pattern: glossaryPattern(term) }));
  return () => (tree: Root) => {
    const used = new Set<string>();
    visitParents(tree, 'text', (node: Text, ancestors) => {
      if (!node.value.trim()) return;
      if (ancestors.some((ancestor) => SKIP_ANCESTORS.has(ancestor.type))) return;
      const parent = ancestors[ancestors.length - 1];
      if (!parent || !('children' in parent)) return;

      let fragments: unknown[] = [node];
      let changed = false;

      for (const { term, pattern } of entries) {
        if (used.has(term.id)) continue;
        const nextFragments: unknown[] = [];
        for (const fragment of fragments) {
          if (used.has(term.id) || (fragment as { type?: string }).type !== 'text') {
            nextFragments.push(fragment);
            continue;
          }
          const value = (fragment as Text).value;
          const match = pattern.exec(value);
          if (!match || match.index === undefined) {
            nextFragments.push(fragment);
            continue;
          }
          used.add(term.id);
          changed = true;
          const before = value.slice(0, match.index);
          const matched = match[0];
          const after = value.slice(match.index + matched.length);
          if (before) nextFragments.push({ type: 'text', value: before });
          nextFragments.push({
            type: 'mdxJsxTextElement',
            name: 'Term',
            attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: term.id }],
            children: [{ type: 'text', value: matched }],
          });
          if (after) nextFragments.push({ type: 'text', value: after });
        }
        fragments = nextFragments;
      }

      if (!changed) return;
      const list = parent.children as unknown[];
      const index = list.indexOf(node);
      if (index === -1) return;
      list.splice(index, 1, ...fragments);
    });
  };
}

/**
 * Posts in this hub live at <base>/<slug>/. A `/blog/<slug>/` link to a post in this hub becomes
 * `<base>/<slug>/`. Any other root-relative link points at another oriz.in Worker, so it becomes an
 * absolute https://oriz.in URL and never gets the hub prefix.
 */
export function remarkLocalHubLinks(hubSlugs: ReadonlySet<string>, base: string) {
  return () => (tree: Root) => {
    visitParents(tree, 'link', (node: MdastLink) => {
      if (!node.url.startsWith('/') || node.url.startsWith('//')) return;
      const match = /^\/blog\/([a-z0-9-]+)\/?(#.*)?$/i.exec(node.url);
      const slug = match?.[1];
      if (slug && hubSlugs.has(slug)) {
        node.url = `${base}/${slug}/${match?.[2] ?? ''}`;
        return;
      }
      node.url = `https://oriz.in${node.url}`;
    });
  };
}
