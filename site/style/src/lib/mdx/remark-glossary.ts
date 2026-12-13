// Wraps the first use of each glossary term in a post as <Term id="..."> (an MDX JSX text element).
// Skips headings, links, code and JSX attributes, so only running text gets a popover.
import type { Nodes, Parent, PhrasingContent, Root, Text } from 'mdast';
import type { MdxJsxTextElement } from 'mdast-util-mdx-jsx';
import { GLOSSARY } from '../glossary';

const SKIP = new Set([
  'heading',
  'link',
  'linkReference',
  'code',
  'inlineCode',
  'mdxJsxTextElement',
  'html',
  'yaml',
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface Matcher {
  readonly id: string;
  readonly regex: RegExp;
}

// Longest patterns first so "GI tags" wins over "GI tag".
const MATCHERS: readonly Matcher[] = GLOSSARY.flatMap((entry) =>
  entry.match.map((pattern) => ({
    id: entry.id,
    regex: new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(pattern)}(?![\\p{L}\\p{N}])`, 'u'),
    length: pattern.length,
  })),
)
  .sort((a, b) => b.length - a.length)
  .map(({ id, regex }) => ({ id, regex }));

function termNode(id: string, value: string): MdxJsxTextElement {
  return {
    type: 'mdxJsxTextElement',
    name: 'Term',
    attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
    children: [{ type: 'text', value }],
  };
}

/** Splits one text node at the earliest unused term. Returns null when nothing matches. */
function splitText(node: Text, used: Set<string>): PhrasingContent[] | null {
  let best: { id: string; index: number; text: string } | null = null;
  for (const matcher of MATCHERS) {
    if (used.has(matcher.id)) continue;
    const found = matcher.regex.exec(node.value);
    if (found && (best === null || found.index < best.index)) {
      best = { id: matcher.id, index: found.index, text: found[0] };
    }
  }
  if (!best) return null;
  used.add(best.id);
  const before = node.value.slice(0, best.index);
  const after = node.value.slice(best.index + best.text.length);
  const parts: PhrasingContent[] = [];
  if (before) parts.push({ type: 'text', value: before });
  parts.push(termNode(best.id, best.text));
  if (after) {
    const tail: Text = { type: 'text', value: after };
    parts.push(...(splitText(tail, used) ?? [tail]));
  }
  return parts;
}

function walk(parent: Parent, used: Set<string>): void {
  const next: Nodes[] = [];
  for (const child of parent.children as Nodes[]) {
    if (child.type === 'text') {
      const parts = splitText(child, used);
      next.push(...(parts ?? [child]));
      continue;
    }
    if (!SKIP.has(child.type) && 'children' in child) walk(child as Parent, used);
    next.push(child);
  }
  (parent as { children: Nodes[] }).children = next;
}

export function remarkGlossary() {
  return (tree: Root): void => {
    walk(tree, new Set());
  };
}
