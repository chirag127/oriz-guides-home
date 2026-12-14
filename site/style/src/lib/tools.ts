// Tools that posts embed with <ToolLink app="..." tool="..." />. They live in the oriz.in tool apps.
// URL pattern oriz.in/<app>/<tool>/ follows the 10-app plan; an unknown pair fails the build.
import { SITE_ORIGIN } from './site';

export interface ToolInfo {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

// Moved tools: app/tool pairs whose new oriz.in path differs from /<app>/<tool>/.
const MOVED: Readonly<Record<string, string>> = {
  'design/size-converter': '/tools/convert/',
  'images/bg-remove': '/tools/images/remove-background/',
};

const TOOLS: Readonly<Record<string, Omit<ToolInfo, 'href'>>> = {
  'design/size-converter': {
    title: 'Size converter',
    description: 'Convert clothing, shoe, ring and bangle sizes between India, UK, US and EU charts.',
  },
  'money/gold-making-charges': {
    title: 'Gold making-charge calculator',
    description: 'Work out the gold value, making charges and 3% GST on a jewellery bill before you pay.',
  },
  'money/unit-price': {
    title: 'Unit price calculator',
    description:
      'Compare packs by price per ml or per gram, so a bigger bottle or a combo offer is judged fairly.',
  },
  'images/compress': {
    title: 'Image compressor',
    description: 'Shrink photos of products, bills and unboxing evidence to a size that upload forms accept.',
  },
  'images/bg-remove': {
    title: 'Background remover',
    description: 'Cut out the background of a product photo on your device, for resale listings.',
  },
};

export function getTool(app: string, tool: string): ToolInfo {
  const key = `${app}/${tool}`;
  const info = TOOLS[key];
  if (!info) throw new Error(`Unknown tool "${key}" in <ToolLink>. Add it to lib/tools.ts.`);
  return { ...info, href: `${SITE_ORIGIN}${MOVED[key] ?? `/${app}/${tool}/`}` };
}

export const TOOL_KEYS: readonly string[] = Object.keys(TOOLS);
