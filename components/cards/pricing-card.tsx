import { Check, Sparkles, X } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import type { PricingPlan } from '@/types';
import { cn, formatCurrency } from '@/lib/utils';

interface PricingCardProps {
  plan: PricingPlan;
  className?: string;
}

/** Plan tile. The highlighted plan lifts and gains a gradient border. */
export function PricingCard({ plan, className }: PricingCardProps) {
  const highlighted = Boolean(plan.highlighted);

  return (
    <article
      className={cn(
        'relative flex h-full flex-col rounded-4xl border p-7 transition-all duration-500 ease-[var(--ease-out-soft)] sm:p-8',
        highlighted
          ? 'border-primary/40 bg-card shadow-[var(--shadow-lift)] lg:-translate-y-4 lg:scale-[1.02]'
          : 'border-border bg-card shadow-[var(--shadow-soft)] hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[var(--shadow-card)]',
        className,
      )}
    >
      {highlighted ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-4xl bg-gradient-to-b from-primary/10 to-transparent"
          />
          <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary-foreground shadow-[var(--shadow-glow)]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {plan.badge ?? 'Recommended'}
          </span>
        </>
      ) : null}

      <header className="flex flex-col gap-2">
        <h3 className="font-display text-xl font-bold">{plan.name}</h3>
        <p className="min-h-[2.75rem] text-sm leading-relaxed text-muted-foreground">
          {plan.tagline}
        </p>
      </header>

      <div className="mt-5 flex items-end gap-2">
        <span className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-[2.75rem]">
          {formatCurrency(plan.price)}
        </span>
        <span className="pb-1.5 text-sm font-medium text-muted-foreground">
          {plan.billingPeriod}
        </span>

        {plan.compareAtPrice ? (
          <span className="pb-1.5 text-sm text-muted-foreground line-through decoration-danger/60">
            {formatCurrency(plan.compareAtPrice)}
          </span>
        ) : null}
      </div>

      <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-primary">
        {plan.billingNote}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-muted p-4 text-xs">
        <div>
          <dt className="text-muted-foreground">Frequency</dt>
          <dd className="mt-0.5 font-semibold text-foreground">{plan.classesPerWeek}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Class length</dt>
          <dd className="mt-0.5 font-semibold text-foreground">{plan.classLength}</dd>
        </div>
      </dl>

      <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}

        {plan.excluded?.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 opacity-60">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"
            >
              <X className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-muted-foreground line-through">{feature}</span>
            <span className="sr-only">Not included</span>
          </li>
        ))}
      </ul>

      <ButtonLink
        href="/free-trial"
        variant={highlighted ? 'primary' : 'outline'}
        fullWidth
        className="mt-8"
      >
        {plan.ctaLabel}
      </ButtonLink>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Starts with 3 free trial classes
      </p>
    </article>
  );
}
