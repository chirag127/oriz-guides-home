import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-shell/ui/alert';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

export interface CalloutProps {
  readonly type?: 'tip' | 'warn' | 'info' | string;
  readonly title?: string;
  readonly children?: ReactNode;
}

const STYLES: Record<string, { border: string; bg: string; label: string }> = {
  tip: {
    border: 'border-emerald-600/40 dark:border-emerald-400/40',
    bg: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    label: 'Tip',
  },
  warn: {
    border: 'border-amber-600/50 dark:border-amber-400/40',
    bg: 'bg-amber-50/75 dark:bg-amber-950/30',
    label: 'Important',
  },
  info: {
    border: 'border-border',
    bg: 'bg-muted/60',
    label: 'Note',
  },
};

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const key = type === 'tip' || type === 'warn' ? type : 'info';
  const style = STYLES[key] ?? STYLES.info;
  const Icon = key === 'tip' ? Lightbulb : key === 'warn' ? TriangleAlert : Info;

  return (
    <Alert
      role="note"
      className={`not-prose my-6 border-l-4 ${style?.border ?? ''} ${style?.bg ?? ''} leading-relaxed text-foreground`}
    >
      <Icon aria-hidden="true" />
      <AlertTitle className="font-semibold">{title ?? style?.label}</AlertTitle>
      <AlertDescription className="space-y-2 text-foreground [&>p]:m-0">{children}</AlertDescription>
    </Alert>
  );
}
