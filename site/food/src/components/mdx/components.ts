import { Callout } from './Callout';
import Chart from './Chart.astro';
import GlossaryTerm from './GlossaryTerm.astro';
import Link from './Link.astro';
import Mermaid from './Mermaid.astro';
import { NotAdvice } from './NotAdvice';
import Table from './Table.astro';
import { ToolLink } from './ToolLink';

export const mdxComponents = {
  a: Link,
  table: Table,
  Callout,
  NotAdvice,
  Chart,
  ToolLink,
  Mermaid,
  GlossaryTerm,
};
