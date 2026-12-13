import { Card } from '@chirag127/oriz-shell/ui/card';
import { type ChartSpec, formatValue } from '~/lib/chart';

interface ChartProps {
  readonly spec: ChartSpec;
}

/** Server-rendered chart shell and data table. src/scripts/charts.ts draws recharts into the box when it nears the screen. */
export function Chart({ spec }: ChartProps) {
  const kind = spec.type === 'line' ? 'Line chart' : 'Bar chart';
  return (
    <Card size="sm" className="not-prose my-8">
      <figure className="m-0 px-(--card-spacing)">
        <figcaption className="mb-3 text-sm font-semibold">{spec.title}</figcaption>
        <div
          role="img"
          aria-label={`${kind}: ${spec.title}. The same numbers are in the table below.`}
          className="h-72 w-full"
          data-oz-chart={JSON.stringify(spec)}
        />
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-medium hover:underline">
            Show the numbers as a table
          </summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="border-b py-1 pr-4 font-semibold">
                    {spec.x}
                  </th>
                  <th scope="col" className="border-b py-1 font-semibold">
                    {spec.y}
                    {spec.unit ? ` (${spec.unit})` : ''}
                  </th>
                </tr>
              </thead>
              <tbody>
                {spec.data.map((row) => (
                  <tr key={String(row[spec.x])}>
                    <td className="border-b py-1 pr-4">{String(row[spec.x])}</td>
                    <td className="border-b py-1 tabular-nums">{formatValue(row[spec.y], spec.unit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </figure>
    </Card>
  );
}
