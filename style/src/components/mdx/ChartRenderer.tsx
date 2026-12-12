import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { type ChartSpec, formatValue } from '~/lib/chart';

const AXIS = { fontSize: 12, fill: 'var(--muted-foreground)' };
const TOOLTIP = {
  contentStyle: {
    background: 'var(--popover)',
    color: 'var(--popover-foreground)',
    border: '1px solid var(--border)',
    borderRadius: 8,
  },
  labelStyle: { color: 'var(--popover-foreground)', fontWeight: 600 },
  itemStyle: { color: 'var(--popover-foreground)' },
};

/** The recharts drawing for <Chart>. Loaded lazily; animations respect reduced motion. */
export default function ChartRenderer({ spec }: { readonly spec: ChartSpec }) {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const format = (value: unknown) => formatValue(value as number, spec.unit);
  // Long units (such as '% of eventual result') crowd the axis; show them in the tooltip and table only.
  const tick = (value: unknown) =>
    formatValue(value as number, spec.unit && spec.unit.length <= 3 ? spec.unit : undefined);
  const common = { data: spec.data, margin: { top: 8, right: 12, bottom: 4, left: 4 } };
  return (
    <ResponsiveContainer width="100%" height="100%">
      {spec.type === 'line' ? (
        <LineChart {...common}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey={spec.x} tick={AXIS} stroke="var(--border)" />
          <YAxis tick={AXIS} stroke="var(--border)" width={56} tickFormatter={tick} />
          <Tooltip {...TOOLTIP} formatter={format} />
          <Line
            type="monotone"
            dataKey={spec.y}
            stroke="var(--chart-1)"
            strokeWidth={2.5}
            dot={{ r: 3, fill: 'var(--chart-1)' }}
            isAnimationActive={!reduced}
          />
        </LineChart>
      ) : (
        <BarChart {...common}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey={spec.x} tick={AXIS} stroke="var(--border)" interval={0} />
          <YAxis tick={AXIS} stroke="var(--border)" width={56} tickFormatter={tick} />
          <Tooltip {...TOOLTIP} formatter={format} cursor={{ fill: 'var(--accent)' }} />
          <Bar dataKey={spec.y} fill="var(--chart-1)" radius={[4, 4, 0, 0]} isAnimationActive={!reduced} />
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
