import * as v from 'valibot';

const IsoDate = v.pipe(v.string(), v.isoDate('Use a YYYY-MM-DD date.'));

/** Frontmatter every post must carry (see okf/decisions.md, "YMYL and sensitive-page rules"). */
export const FrontmatterSchema = v.object({
  title: v.pipe(v.string(), v.minLength(10)),
  description: v.pipe(v.string(), v.minLength(30)),
  slug: v.pipe(
    v.string(),
    v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase words joined by hyphens.'),
  ),
  hub: v.literal('style'),
  category: v.string(),
  subcategory: v.string(),
  // YAML reads a bare tag such as 925 as a number; tags are labels, so keep them as strings.
  tags: v.array(v.pipe(v.union([v.string(), v.number()]), v.transform(String), v.minLength(1))),
  type: v.picklist(['pillar', 'supporting']),
  tldr: v.pipe(v.string(), v.minLength(30)),
  author: v.pipe(v.string(), v.minLength(1)),
  published: IsoDate,
  updated: IsoDate,
  lastChecked: IsoDate,
  ymyl: v.boolean(),
  /** True turns every ad off on the page (AdSense safety for medical or hazardous topics). */
  sensitive: v.boolean(),
  sources: v.array(v.pipe(v.string(), v.url())),
});

export type Frontmatter = v.InferOutput<typeof FrontmatterSchema>;

export function parseFrontmatter(data: unknown, file: string): Frontmatter {
  const result = v.safeParse(FrontmatterSchema, data);
  if (!result.success) {
    const issues = result.issues
      .map((issue) => `${v.getDotPath(issue) ?? '(root)'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid frontmatter in ${file}: ${issues}`);
  }
  return result.output;
}
