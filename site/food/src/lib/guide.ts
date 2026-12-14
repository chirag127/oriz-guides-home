// Guide data for the shared oriz-shell GuideLayout. The checklist is the post's own checklist section
// (a heading with "checklist" in it, followed by a list). Nothing is invented: no section, no checklist.
// The build removes that section from the post body, so the layout is the only place it shows.
import type { Root } from 'mdast';

const ITEM = /^(?:[-*+]|\d{1,9}[.)])\s+(.*)$/;
const HEADING = /^##\s+(.+?)\s*#*\s*$/;
const FENCE = /^\s*(?:```|~~~)/;
const CHECKLIST = /checklist/i;
const MIN_ITEMS = 2;

export function plainText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*|__|[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

interface Section {
  readonly items: string[];
  /** First line (the heading) and one past the last line of the section. */
  readonly start: number;
  readonly end: number;
}

function findChecklist(lines: readonly string[]): Section | undefined {
  const n = lines.length;
  let fenced = false;
  for (let i = 0; i < n; i += 1) {
    const line = lines[i] ?? '';
    if (FENCE.test(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const heading = HEADING.exec(line);
    if (!heading || !CHECKLIST.test(plainText(heading[1] ?? ''))) continue;

    let j = i + 1;
    while (j < n && !(lines[j] ?? '').trim()) j += 1;
    const items: string[] = [];
    let end = j;
    while (j < n) {
      const current = lines[j] ?? '';
      const item = ITEM.exec(current);
      if (item) {
        items.push(item[1] ?? '');
        j += 1;
        end = j;
      } else if (!current.trim()) {
        let k = j;
        while (k < n && !(lines[k] ?? '').trim()) k += 1;
        if (k < n && ITEM.test(lines[k] ?? '')) j = k;
        else break;
      } else if (/^\s+\S/.test(current) && items.length > 0) {
        items[items.length - 1] += ` ${current.trim()}`;
        j += 1;
        end = j;
      } else {
        break;
      }
    }
    if (items.length >= MIN_ITEMS) {
      const clean = items.map((text) => plainText(text.replace(/^\[[ xX]\]\s+/, ''))).filter(Boolean);
      return { items: clean, start: i, end };
    }
  }
  return undefined;
}

const toLines = (body: string): string[] => body.replace(/\r\n?/g, '\n').split('\n');

/** Items of the post's own checklist section, or an empty list when the post has none. */
export function extractChecklist(body: string): string[] {
  return findChecklist(toLines(body))?.items ?? [];
}

const textOf = (node: unknown): string => {
  const n = node as { value?: unknown; children?: unknown[] };
  if (typeof n.value === 'string') return n.value;
  return (n.children ?? []).map(textOf).join('');
};

/** Remark plugin: drops the checklist section that `extractChecklist` returns, so it shows once. */
export function remarkChecklistToLayout() {
  return (tree: Root): void => {
    const kids = tree.children;
    for (let i = 0; i < kids.length - 1; i += 1) {
      const node = kids[i];
      const next = kids[i + 1];
      if (
        node?.type === 'heading' &&
        node.depth === 2 &&
        CHECKLIST.test(textOf(node)) &&
        next?.type === 'list' &&
        next.children.length >= MIN_ITEMS
      ) {
        kids.splice(i, 2);
        return;
      }
    }
  };
}
