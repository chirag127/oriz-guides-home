import { Badge } from '@chirag127/oriz-shell/ui/badge';
import { buttonVariants } from '@chirag127/oriz-shell/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { resolveToolHref } from '@/lib/routes';

export interface ToolLinkProps {
  readonly app: string;
  readonly tool?: string;
  readonly label: string;
}

export function ToolLink({ app, tool, label }: ToolLinkProps) {
  const href = resolveToolHref(app, tool);

  return (
    <div className="not-prose my-5">
      <a
        href={href}
        data-plain-link="true"
        className={`${buttonVariants({ variant: 'outline', size: 'lg' })} group h-auto w-full justify-between py-3 sm:w-auto`}
      >
        <span>
          <Badge variant="secondary" className="mr-2 uppercase tracking-wide">
            Tool
          </Badge>
          {label}
        </span>
        <ArrowUpRight
          className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
