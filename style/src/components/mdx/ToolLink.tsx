import { Card, CardContent } from '@chirag127/oriz-shell/ui/card';
import { ArrowRight, Wrench } from 'lucide-react';
import { getTool } from '~/lib/tools';

interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
}

/** A card that links a post to a free oriz.in tool. An unknown tool fails the build. */
export function ToolLink({ app, tool }: ToolLinkProps) {
  const info = getTool(app, tool);
  return (
    <Card size="sm" className="not-prose group relative my-6 transition-colors hover:bg-accent">
      <CardContent className="flex items-start gap-3">
        <Wrench className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="min-w-0">
          <span className="block font-semibold">{info.title}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{info.description}</span>
          <a
            href={info.href}
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            Open the free tool
            <ArrowRight
              className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </span>
      </CardContent>
    </Card>
  );
}
