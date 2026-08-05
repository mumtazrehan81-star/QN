import { Check, Minus } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { planComparison, pricingPlans } from '@/constants/pricing';
import { cn } from '@/lib/utils';

/**
 * Feature matrix comparing every plan.
 *
 * Uses a real `<table>` with scoped headers so screen readers can associate each
 * cell with both its plan and its feature. It scrolls horizontally inside its
 * own container on narrow screens rather than forcing the page to scroll.
 */
export function PlanComparison({ className }: { className?: string }) {
  return (
    <section className={cn('section-y', className)} aria-labelledby="comparison-heading">
      <Container>
        <SectionHeading
          eyebrow="Compare Plans"
          title={<span id="comparison-heading">Every difference, side by side</span>}
          description="The same certified teachers and the same one-to-one format on every plan — what changes is frequency, lesson length and the level of academic support."
        />

        <Reveal className="mt-14">
          <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)]">
            <table className="w-full min-w-[42rem] border-collapse text-sm">
              <caption className="sr-only">
                Comparison of the Monthly, Quarterly and Family plans
              </caption>

              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-6 py-5 text-left font-display text-base font-bold">
                    Feature
                  </th>

                  {pricingPlans.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className={cn(
                        'px-6 py-5 text-center font-display text-base font-bold',
                        plan.highlighted && 'bg-primary-soft text-primary',
                      )}
                    >
                      {plan.name}
                      {plan.badge ? (
                        <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-wide text-accent">
                          {plan.badge}
                        </span>
                      ) : null}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {planComparison.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-muted/50">
                    <th
                      scope="row"
                      className="px-6 py-4 text-left font-medium text-foreground"
                    >
                      {row.feature}
                    </th>

                    {pricingPlans.map((plan) => {
                      const value = row.values[plan.id];

                      return (
                        <td
                          key={plan.id}
                          className={cn(
                            'px-6 py-4 text-center text-muted-foreground',
                            plan.highlighted && 'bg-primary-soft/40',
                          )}
                        >
                          {typeof value === 'boolean' ? (
                            value ? (
                              <>
                                <Check
                                  className="mx-auto size-5 text-primary"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                />
                                <span className="sr-only">Included</span>
                              </>
                            ) : (
                              <>
                                <Minus
                                  className="mx-auto size-5 text-muted-foreground/50"
                                  aria-hidden="true"
                                />
                                <span className="sr-only">Not included</span>
                              </>
                            )
                          ) : (
                            <span className="font-medium text-foreground">{value}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
