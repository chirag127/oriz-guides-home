// Server-only MDX components. Links resolve at build time; a broken /blog/ link fails the build.
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { checkChartSpec } from '~/lib/chart';
import { getPosts } from '~/lib/content/load';
import { resolveContentHref } from '~/lib/links';
import { withBase } from '~/lib/site';
import { Callout } from './Callout';
import { Chart } from './Chart';
import { Mermaid } from './Mermaid';
import { Term } from './Term';
import { ToolLink } from './ToolLink';

let slugs: ReadonlySet<string> | undefined;

function postSlugs(): ReadonlySet<string> {
  slugs ??= new Set(getPosts().map((post) => post.slug));
  return slugs;
}

function Table(props: ComponentProps<'table'>) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a wide table must be scrollable with the keyboard.
    <section className="oz-table my-6 overflow-x-auto" aria-label="Table" tabIndex={0}>
      <table {...props} className="my-0" />
    </section>
  );
}

function ContentLink({ href = '', children, ...rest }: ComponentProps<'a'>) {
  const resolved = resolveContentHref(href, postSlugs());
  if (resolved.kind === 'internal') {
    return (
      <a href={withBase(resolved.path)} {...rest}>
        {children}
      </a>
    );
  }
  if (resolved.kind === 'anchor') {
    return (
      <a href={resolved.href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={resolved.href} rel="noopener" {...rest}>
      {children}
    </a>
  );
}

function CheckedChart({ spec }: { readonly spec: unknown }) {
  return <Chart spec={checkChartSpec(spec)} />;
}

const COMPONENTS: MDXComponents = {
  a: ContentLink,
  table: Table,
  Callout,
  Chart: CheckedChart,
  Mermaid,
  Term,
  ToolLink,
};

export function mdxComponents(): MDXComponents {
  return COMPONENTS;
}
