import type { ReactNode } from 'react';

import { Reveal } from '@/components/ui/reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  /** Heading level — keeps the document outline correct on every page. */
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children?: ReactNode;
  tone?: 'default' | 'inverse';
}

/** Consistent eyebrow + title + description block used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  as: Heading = 'h2',
  className,
  children,
  tone = 'default',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        centered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em]',
            tone === 'inverse'
              ? 'bg-white/15 text-white ring-1 ring-inset ring-white/25'
              : 'bg-primary-soft text-primary ring-1 ring-inset ring-primary/20',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'size-1.5 rotate-45',
              tone === 'inverse' ? 'bg-white' : 'bg-accent',
            )}
          />
          {eyebrow}
        </span>
      ) : null}

      <Heading
        className={cn(
          'max-w-3xl text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]',
          tone === 'inverse' && 'text-white',
        )}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed sm:text-lg',
            tone === 'inverse' ? 'text-white/85' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </Reveal>
  );
}
