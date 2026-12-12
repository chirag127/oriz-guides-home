import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-shell/ui/alert';
import { Scale, Stethoscope } from 'lucide-react';
import type { ReactNode } from 'react';

export interface NotAdviceProps {
  readonly kind?: 'health' | 'legal' | string;
  readonly children?: ReactNode;
}

export function NotAdvice({ kind = 'health', children }: NotAdviceProps) {
  const isLegal = kind === 'legal';
  const Icon = isLegal ? Scale : Stethoscope;
  const heading = isLegal
    ? 'General consumer information, not legal advice'
    : 'General information, not medical advice';

  return (
    <Alert role="note" aria-label={heading} className="not-prose my-6 bg-muted/60 leading-relaxed">
      <Icon className="text-muted-foreground" aria-hidden="true" />
      <AlertTitle className="font-semibold">{heading}</AlertTitle>
      <AlertDescription className="[&>p]:m-0">{children}</AlertDescription>
    </Alert>
  );
}
