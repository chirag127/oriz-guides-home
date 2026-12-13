/** Server-rendered diagram shell with a text version. src/scripts/mermaid.ts draws the SVG when it nears the screen. */
export function Mermaid({ chart }: { readonly chart: string }) {
  return (
    <figure className="not-prose my-8">
      <div
        role="img"
        aria-label="Diagram. A text version is below it."
        className="flex min-h-40 items-center justify-center overflow-x-auto rounded-lg border bg-card p-4 [&_svg]:h-auto [&_svg]:max-w-full"
        data-oz-mermaid={chart}
      >
        <p className="text-sm text-muted-foreground">Loading diagram...</p>
      </div>
      <details className="mt-2 text-sm" data-pagefind-ignore="all">
        <summary className="cursor-pointer font-medium hover:underline">Show the diagram as text</summary>
        <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-3 text-xs">
          <code>{chart}</code>
        </pre>
      </details>
    </figure>
  );
}
