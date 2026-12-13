// The <Chart spec={...} /> contract used in posts. Checked in tests for every post.
import * as v from 'valibot';

export const ChartSpecSchema = v.object({
  type: v.picklist(['bar', 'line']),
  title: v.pipe(v.string(), v.minLength(5)),
  /** Key of the category or x value in each data row. */
  x: v.string(),
  /** Key of the numeric value in each data row. */
  y: v.string(),
  unit: v.optional(v.string()),
  data: v.pipe(v.array(v.record(v.string(), v.union([v.string(), v.number()]))), v.minLength(2)),
});

export type ChartSpec = v.InferOutput<typeof ChartSpecSchema>;

export function checkChartSpec(spec: unknown): ChartSpec {
  const result = v.safeParse(ChartSpecSchema, spec);
  if (!result.success) {
    throw new Error(`Invalid chart spec: ${result.issues.map((issue) => issue.message).join('; ')}`);
  }
  const parsed = result.output;
  for (const row of parsed.data) {
    if (!(parsed.x in row)) throw new Error(`Chart "${parsed.title}": a row has no "${parsed.x}" key`);
    if (typeof row[parsed.y] !== 'number') {
      throw new Error(`Chart "${parsed.title}": "${parsed.y}" must be a number in every row`);
    }
  }
  return parsed;
}

export function formatValue(value: string | number | undefined, unit?: string): string {
  if (value === undefined) return '';
  if (typeof value === 'string') return value;
  const text = value.toLocaleString('en-IN');
  if (!unit) return text;
  if (unit === '%') return `${text}%`;
  if (unit === 'Rs') return `Rs ${text}`;
  return `${text} ${unit}`;
}
