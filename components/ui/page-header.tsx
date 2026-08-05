import type { ReactNode } from 'react';

import { Breadcrumbs, type Crumb } from '@/components/ui/breadcrumbs';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}

/**
 * Shared hero band for interior pages. Renders the H1 for the route, so no page
 * should declare a second one.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'relative isolate overflow-hidden border-b border-border bg-background-alt',
        'pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36',
        className,
      )}
    >
      {/* Decorative background — hidden from assistive tech. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 glow-radial opacity-70" />
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 -z-10 opacity-[0.055] dark:opacity-[0.09]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-8 -z-10 size-72 rounded-full bg-accent/10 blur-3xl"
      />

      <Container>
        <div className="flex max-w-3xl flex-col gap-5">
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}

          <Reveal className="flex flex-col gap-5" direction="up">
            {eyebrow ? (
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-inset ring-primary/20">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
                {eyebrow}
              </span>
            ) : null}

            <h1 className="text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]">{title}</h1>

            {description ? (
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}

            {children}
          </Reveal>
        </div>
      </Container>
    </header>
  );
}
