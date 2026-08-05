import { Quote } from 'lucide-react';

import { Rating } from '@/components/ui/rating';
import type { Testimonial } from '@/types';
import { cn, getInitials } from '@/lib/utils';

/** Review tile with an initials avatar — no external image request needed. */
export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'group relative flex h-full flex-col rounded-3xl border border-border bg-card p-7',
        'shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)]',
        'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]',
        className,
      )}
    >
      <Quote
        className="absolute right-6 top-6 size-9 text-primary/10 transition-colors duration-500 group-hover:text-primary/20"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pr-10">
        <Rating value={testimonial.rating} />
        <span className="rounded-full bg-muted px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
          {testimonial.course}
        </span>
      </div>

      <blockquote className="mt-4 flex-1">
        <p className="text-[0.95rem] leading-relaxed text-muted-foreground">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-border pt-5">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-sm font-bold text-primary"
        >
          {getInitials(testimonial.name)}
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="font-display text-sm font-bold text-foreground">{testimonial.name}</span>
          <span className="text-xs leading-relaxed text-muted-foreground">
            {testimonial.role} · {testimonial.country}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
