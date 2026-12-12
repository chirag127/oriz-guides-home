import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-shell/ui/alert';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

type CalloutType = 'info' | 'tip' | 'warning';

const STYLES: Record<CalloutType, string> = {
  info: 'border-sky-600 bg-sky-50 dark:border-sky-400 dark:bg-sky-950/40',
  tip: 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-950/40',
  warning: 'border-amber-600 bg-amber-50 dark:border-amber-400 dark:bg-amber-950/40',
};

const ICONS: Record<CalloutType, ReactNode> = {
  info: <Info className="size-5 shrink-0" aria-hidden="true" />,
  tip: <Lightbulb className="size-5 shrink-0" aria-hidden="true" />,
  warning: <TriangleAlert className="size-5 shrink-0" aria-hidden="true" />,
};

interface CalloutProps {
  readonly type?: CalloutType;
  readonly title?: string;
  readonly children?: ReactNode;
}

/** A labelled note box. Posts use it for disclaimers ("not medical advice") and warnings. */
export function Callout({ type = 'info', title, children }: CalloutProps) {
  const kind: CalloutType = type in STYLES ? type : 'info';
  return (
    <Alert
      role="note"
      aria-label={title ?? 'Note'}
      className={`my-6 rounded-lg border-l-4 px-4 py-3 text-foreground ${STYLES[kind]}`}
    >
      {title && ICONS[kind]}
      {title && <AlertTitle className="m-0 font-semibold">{title}</AlertTitle>}
      <AlertDescription className="text-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </AlertDescription>
    </Alert>
  );
}
